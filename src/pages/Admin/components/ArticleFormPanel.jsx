import React, { useState, useEffect, useRef } from 'react';
import {
  Save,
  Upload,
  Image as ImageIcon,
  AlertCircle,
  Loader2,
  BookOpen,
  PencilLine,
  RotateCcw,
  X,
  Link2,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Quote,
  Undo2,
  Redo2,
  RemoveFormatting,
  Link as LinkIcon,
  Unlink
} from 'lucide-react';

const DEFAULT_BLOG_IMAGE = '/images/blog/blog-04.jpg';

const slugifyHeading = (text = '', fallbackIdx = 1) => {
  const s = String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return s || `muc-${fallbackIdx}`;
};

const formatTodayVi = () => {
  const d = new Date();
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${day} Tháng ${month}, ${d.getFullYear()}`;
};

const extractTocAndNormalizeHtml = (rawHtml = '') => {
  const trimmed = String(rawHtml || '').trim();
  if (!trimmed || typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return { contentHtml: trimmed, toc: [] };
  }

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${trimmed}</div>`, 'text/html');
    const root = doc.body.firstElementChild;
    if (!root) return { contentHtml: trimmed, toc: [] };

    const toc = [];
    const usedIds = new Set();
    const headings = root.querySelectorAll('h2, h3');

    headings.forEach((h, idx) => {
      const title = (h.textContent || '').trim();
      if (!title) return;
      let anchorId = h.getAttribute('id') || slugifyHeading(title, idx + 1);
      if (usedIds.has(anchorId)) {
        anchorId = `${anchorId}-${idx + 1}`;
      }
      usedIds.add(anchorId);
      h.setAttribute('id', anchorId);
      toc.push({ id: anchorId, title });
    });

    return {
      contentHtml: root.innerHTML.trim(),
      toc
    };
  } catch {
    return { contentHtml: trimmed, toc: [] };
  }
};

const buildInitialForm = (article) => {
  if (!article) {
    return {
      title: '',
      image: '',
      summary: '',
      publishedAt: formatTodayVi(),
      contentHtml: ''
    };
  }

  return {
    title: article.title || '',
    image: article.image || '',
    summary: article.summary || '',
    publishedAt: article.publishedAt || formatTodayVi(),
    contentHtml: article.contentHtml || ''
  };
};

const compressImageToDataUrl = (file, maxSize = 1080, quality = 0.82) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Định dạng ảnh không hợp lệ.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width >= height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

const FONT_SIZE_OPTIONS = [
  { label: '11px', value: '11px' },
  { label: '12px', value: '12px' },
  { label: '13px', value: '13px' },
  { label: '14px', value: '14px' },
  { label: '15px', value: '15px' },
  { label: '16px', value: '16px' },
  { label: '17px (Chuẩn)', value: '17px' },
  { label: '18px', value: '18px' },
  { label: '20px', value: '20px' },
  { label: '22px', value: '22px' },
  { label: '24px', value: '24px' },
  { label: '28px', value: '28px' },
  { label: '32px', value: '32px' },
  { label: '36px', value: '36px' }
];

const BLOCK_FORMAT_OPTIONS = [
  { label: 'Đoạn văn', value: 'P' },
  { label: 'Tiêu đề lớn (H2)', value: 'H2' },
  { label: 'Tiêu đề mục (H3)', value: 'H3' }
];

export const ArticleFormPanel = ({ initialArticle, onSave, onCancelEdit, onClosePanel }) => {
  const [form, setForm] = useState(() => buildInitialForm(initialArticle));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingInlineImg, setUploadingInlineImg] = useState(false);
  const [showImageUrlBox, setShowImageUrlBox] = useState(false);
  const [inlineImageUrl, setInlineImageUrl] = useState('');
  const [inlineImageCaption, setInlineImageCaption] = useState('');
  const [showLinkBox, setShowLinkBox] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkText, setLinkText] = useState('');
  const [linkNewTab, setLinkNewTab] = useState(true);

  const coverInputRef = useRef(null);
  const inlineImgInputRef = useRef(null);
  const editorRef = useRef(null);
  const savedRangeRef = useRef(null);

  const isEditing = Boolean(initialArticle);

  useEffect(() => {
    const next = buildInitialForm(initialArticle);
    setForm(next);
    setError('');
    setSaving(false);
    setShowImageUrlBox(false);
    setInlineImageUrl('');
    setInlineImageCaption('');
    setShowLinkBox(false);
    setLinkUrl('');
    setLinkText('');
    setLinkNewTab(true);
    if (editorRef.current) {
      editorRef.current.innerHTML = next.contentHtml || '';
    }
  }, [initialArticle]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const saveSelection = () => {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || !editorRef.current) return;
    const range = sel.getRangeAt(0);
    if (editorRef.current.contains(range.commonAncestorContainer)) {
      savedRangeRef.current = range.cloneRange();
    }
  };

  const restoreSelection = () => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    const sel = window.getSelection();
    if (savedRangeRef.current && sel) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    }
  };

  const syncEditorToState = () => {
    if (!editorRef.current) return;
    const html = editorRef.current.innerHTML;
    setForm((prev) => ({ ...prev, contentHtml: html }));
    if (error) setError('');
  };

  const runCommand = (cmd, value = null) => {
    restoreSelection();
    document.execCommand(cmd, false, value);
    saveSelection();
    syncEditorToState();
  };

  const applyBlockTag = (tag) => {
    restoreSelection();
    document.execCommand('formatBlock', false, `<${tag}>`);
    saveSelection();
    syncEditorToState();
  };

  const applyFontSize = (pxValue) => {
    if (!pxValue) return;
    restoreSelection();
    document.execCommand('fontSize', false, '7');
    if (editorRef.current) {
      const fontNodes = editorRef.current.querySelectorAll('font[size="7"]');
      fontNodes.forEach((node) => {
        const span = document.createElement('span');
        span.style.fontSize = pxValue;
        span.innerHTML = node.innerHTML;
        node.parentNode?.replaceChild(span, node);
      });
    }
    saveSelection();
    syncEditorToState();
  };

  const insertImageAtCursor = (src, caption = '') => {
    const cleanSrc = String(src || '').trim();
    if (!cleanSrc || !editorRef.current) return;

    restoreSelection();
    const safeCaption = caption.trim();
    const figureHtml = `
      <figure class="revox-article-figure">
        <img src="${cleanSrc}" alt="${safeCaption || 'Ảnh minh họa bài viết REVOX'}" />
        ${safeCaption ? `<figcaption>${safeCaption}</figcaption>` : ''}
      </figure>
      <p><br></p>
    `;

    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editorRef.current.contains(sel.getRangeAt(0).commonAncestorContainer)) {
      document.execCommand('insertHTML', false, figureHtml);
    } else {
      editorRef.current.insertAdjacentHTML('beforeend', figureHtml);
    }
    saveSelection();
    syncEditorToState();
  };

  const handleUploadInlineImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Vui lòng chỉ chọn tệp hình ảnh (JPG, PNG, WebP).');
      return;
    }

    setUploadingInlineImg(true);
    setError('');
    try {
      const dataUrl = await compressImageToDataUrl(file, 1080, 0.82);
      insertImageAtCursor(dataUrl);
    } catch (err) {
      setError(err.message || 'Không thể chèn ảnh vào bài viết.');
    } finally {
      setUploadingInlineImg(false);
      if (inlineImgInputRef.current) inlineImgInputRef.current.value = '';
    }
  };

  const handleInsertInlineUrl = () => {
    if (!inlineImageUrl.trim()) return;
    insertImageAtCursor(inlineImageUrl.trim(), inlineImageCaption.trim());
    setInlineImageUrl('');
    setInlineImageCaption('');
    setShowImageUrlBox(false);
  };

  const handleOpenLinkBox = () => {
    saveSelection();
    const sel = window.getSelection();
    const selectedStr = sel ? sel.toString().trim() : '';
    setShowImageUrlBox(false);
    setShowLinkBox((prev) => {
      const nextOpen = !prev;
      if (nextOpen) {
        setLinkText(selectedStr);
        setLinkUrl('');
        setLinkNewTab(true);
      }
      return nextOpen;
    });
  };

  const handleApplyLink = () => {
    const rawUrl = linkUrl.trim();
    if (!rawUrl || !editorRef.current) return;

    const normalizedUrl = /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(rawUrl)
      ? rawUrl
      : `https://${rawUrl}`;
    const displayLabel = linkText.trim() || rawUrl;
    const safeUrl = normalizedUrl.replace(/"/g, '&quot;');
    const safeLabel = displayLabel
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    const targetAttr = linkNewTab ? ' target="_blank" rel="noopener noreferrer"' : '';
    const anchorHtml = `<a href="${safeUrl}"${targetAttr}>${safeLabel}</a>`;

    restoreSelection();
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editorRef.current.contains(sel.getRangeAt(0).commonAncestorContainer)) {
      document.execCommand('insertHTML', false, anchorHtml);
    } else {
      editorRef.current.insertAdjacentHTML('beforeend', anchorHtml);
    }
    saveSelection();
    syncEditorToState();
    setLinkUrl('');
    setLinkText('');
    setShowLinkBox(false);
  };

  const handleResetForm = () => {
    const empty = buildInitialForm(null);
    setForm(empty);
    setError('');
    if (editorRef.current) {
      editorRef.current.innerHTML = '';
    }
    if (isEditing && onCancelEdit) {
      onCancelEdit();
    }
  };

  const handleUploadCover = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Vui lòng chỉ chọn tệp hình ảnh (JPG, PNG, WebP).');
      return;
    }

    setUploadingCover(true);
    setError('');
    try {
      const dataUrl = await compressImageToDataUrl(file, 960, 0.82);
      handleChange('image', dataUrl);
    } catch (err) {
      setError(err.message || 'Không thể xử lý ảnh bìa.');
    } finally {
      setUploadingCover(false);
      if (coverInputRef.current) coverInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError('Vui lòng nhập tiêu đề bài viết.');
      return;
    }

    if (!form.summary.trim()) {
      setError('Vui lòng nhập mô tả tóm tắt ngắn cho bài viết.');
      return;
    }

    const rawHtml = editorRef.current ? editorRef.current.innerHTML : form.contentHtml;
    const plainCheck = (editorRef.current?.textContent || '').trim();
    const hasImages = Boolean(editorRef.current?.querySelector('img'));

    if (!plainCheck && !hasImages) {
      setError('Vui lòng nhập nội dung bài viết.');
      return;
    }

    const { contentHtml, toc } = extractTocAndNormalizeHtml(rawHtml);

    setSaving(true);
    setError('');

    try {
      const payload = {
        title: form.title.trim(),
        category: initialArticle?.category || 'phuc-hoi-da',
        image: form.image.trim() || DEFAULT_BLOG_IMAGE,
        summary: form.summary.trim(),
        publishedAt: form.publishedAt.trim() || formatTodayVi(),
        readTime: initialArticle?.readTime || '5 phút đọc',
        isFeatured: Boolean(initialArticle?.isFeatured),
        author: {
          name: initialArticle?.author?.name || 'Đội Kỹ Thuật REVOX',
          role: initialArticle?.author?.role || 'Chuyên Gia Phục Hồi Nội Thất Ô Tô',
          avatar: initialArticle?.author?.avatar || '/images/about/about-02.jpg'
        },
        toc,
        contentHtml
      };

      await onSave(payload);
      if (!isEditing) {
        const empty = buildInitialForm(null);
        setForm(empty);
        if (editorRef.current) editorRef.current.innerHTML = '';
      }
    } catch (err) {
      setError(err?.message || 'Không thể lưu bài viết. Vui lòng thử lại.');
    } finally {
      setSaving(false);
    }
  };

  const previewCover = form.image.trim() || DEFAULT_BLOG_IMAGE;

  const toolbarBtnCls =
    'w-8 h-8 rounded-lg flex items-center justify-center text-slate-700 hover:bg-white hover:text-revox-red hover:shadow-xs transition cursor-pointer shrink-0';

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-slate-100 bg-slate-50/70">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-revox-red text-white flex items-center justify-center shadow-red-glow shrink-0">
            {isEditing ? <PencilLine className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              {isEditing ? 'Chỉnh sửa bài viết Blog' : 'Thêm bài viết Blog mới'}
            </h2>
            <p className="text-xs text-slate-500">
              {isEditing
                ? `Đang chỉnh sửa: ${initialArticle.title}`
                : 'Soạn thảo tự do trong 1 ô: chỉnh cỡ chữ, in đậm, in nghiêng, căn lề và chèn ảnh trực tiếp'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleResetForm}
            className="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Hủy sửa' : 'Làm mới'}</span>
          </button>

          {onClosePanel && (
            <button
              type="button"
              onClick={onClosePanel}
              aria-label="Thu gọn biểu mẫu"
              className="w-9 h-9 rounded-xl bg-white hover:bg-red-50 border border-slate-200 text-slate-500 hover:text-revox-red flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-6">
        {error && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-revox-red text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Cover Image + Meta */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Ảnh bìa bài viết (Tỷ lệ 16:10)
              </label>

              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 mb-3">
                <img
                  src={previewCover}
                  alt="Xem trước ảnh bìa bài viết"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = DEFAULT_BLOG_IMAGE;
                  }}
                />
                {form.image && (
                  <button
                    type="button"
                    onClick={() => handleChange('image', '')}
                    title="Xóa ảnh bìa hiện tại"
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 hover:bg-revox-red text-white flex items-center justify-center transition cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <input
                ref={coverInputRef}
                type="file"
                accept="image/*"
                onChange={handleUploadCover}
                className="hidden"
              />

              <button
                type="button"
                disabled={uploadingCover}
                onClick={() => coverInputRef.current?.click()}
                className="w-full py-2.5 px-3.5 rounded-xl bg-slate-900 hover:bg-revox-red text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60"
              >
                {uploadingCover ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Đang nén ảnh...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-3.5 h-3.5" />
                    <span>Tải ảnh bìa từ máy</span>
                  </>
                )}
              </button>

              <div className="relative mt-2.5">
                <Link2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={form.image.startsWith('data:') ? '' : form.image}
                  onChange={(e) => handleChange('image', e.target.value)}
                  placeholder="Hoặc dán đường dẫn URL ảnh..."
                  className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-revox-red focus:bg-white transition"
                />
              </div>
            </div>

            {/* Meta field: Ngày đăng */}
            <div className="pt-2 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Ngày đăng
              </label>
              <input
                type="text"
                value={form.publishedAt}
                onChange={(e) => handleChange('publishedAt', e.target.value)}
                placeholder="05 Tháng 12, 2026"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-revox-red focus:bg-white transition"
              />
            </div>
          </div>

          {/* Right Column: Title, Summary & Single Unified Rich Text Editor */}
          <div className="lg:col-span-8 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Tiêu đề bài viết <span className="text-revox-red">*</span>
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="VD: Quy Trình Phục Hồi Ghế Da Nappa Chuẩn OEM Tại Xưởng..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:border-revox-red focus:bg-white transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Tóm tắt ngắn (Hiển thị trên thẻ bài viết) <span className="text-revox-red">*</span>
              </label>
              <textarea
                rows={2}
                value={form.summary}
                onChange={(e) => handleChange('summary', e.target.value)}
                placeholder="Tóm tắt 1-2 câu nội dung chính để người đọc nắm nhanh ý chính của bài viết..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 leading-relaxed focus:outline-none focus:border-revox-red focus:bg-white transition"
              />
            </div>

            {/* Single Unified Rich Text Editor Box */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Nội dung bài viết <span className="text-revox-red">*</span>
                </label>
                <span className="text-[11px] text-slate-400">
                  Các dòng định dạng Tiêu đề (H2/H3) sẽ tự tạo Mục lục
                </span>
              </div>

              <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white focus-within:border-revox-red transition">
                {/* Editor Formatting Toolbar */}
                <div className="bg-slate-50 border-b border-slate-200 px-2.5 py-2 flex flex-wrap items-center gap-1">
                  {/* Block Style Selector (P / H2 / H3) */}
                  <select
                    aria-label="Kiểu bố cục văn bản"
                    defaultValue="P"
                    onMouseDown={saveSelection}
                    onChange={(e) => {
                      applyBlockTag(e.target.value);
                      e.target.value = 'P';
                    }}
                    className="h-8 px-2 rounded-lg bg-white border border-slate-200 text-[11.5px] font-bold text-slate-700 focus:outline-none focus:border-revox-red cursor-pointer"
                  >
                    <option value="P" disabled>Kiểu chữ</option>
                    {BLOCK_FORMAT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  {/* Font Size Selector */}
                  <select
                    aria-label="Cỡ chữ"
                    defaultValue=""
                    onMouseDown={saveSelection}
                    onChange={(e) => {
                      applyFontSize(e.target.value);
                      e.target.value = '';
                    }}
                    className="h-8 px-2 rounded-lg bg-white border border-slate-200 text-[11.5px] font-bold text-slate-700 focus:outline-none focus:border-revox-red cursor-pointer"
                  >
                    <option value="" disabled>Cỡ chữ</option>
                    {FONT_SIZE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <div className="w-px h-5 bg-slate-200 mx-0.5" />

                  {/* Bold / Italic / Underline */}
                  <button
                    type="button"
                    title="In đậm (Ctrl+B)"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCommand('bold');
                    }}
                    className={toolbarBtnCls}
                  >
                    <Bold className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="In nghiêng (Ctrl+I)"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCommand('italic');
                    }}
                    className={toolbarBtnCls}
                  >
                    <Italic className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Gạch chân (Ctrl+U)"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCommand('underline');
                    }}
                    className={toolbarBtnCls}
                  >
                    <Underline className="w-4 h-4" />
                  </button>

                  <div className="w-px h-5 bg-slate-200 mx-0.5" />

                  {/* Insert / Remove Link */}
                  <button
                    type="button"
                    title="Gắn link vào chữ đang chọn"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleOpenLinkBox();
                    }}
                    className={`h-8 px-2 rounded-lg text-[11.5px] font-bold inline-flex items-center gap-1 transition cursor-pointer shrink-0 ${
                      showLinkBox
                        ? 'bg-revox-red text-white'
                        : 'text-slate-700 hover:bg-white hover:text-revox-red hover:shadow-xs'
                    }`}
                  >
                    <LinkIcon className="w-3.5 h-3.5" />
                    <span>Gắn link</span>
                  </button>
                  <button
                    type="button"
                    title="Bỏ link khỏi chữ đang chọn"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCommand('unlink');
                    }}
                    className={toolbarBtnCls}
                  >
                    <Unlink className="w-3.5 h-3.5" />
                  </button>

                  <div className="w-px h-5 bg-slate-200 mx-0.5" />

                  {/* Alignment */}
                  <button
                    type="button"
                    title="Căn trái"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCommand('justifyLeft');
                    }}
                    className={toolbarBtnCls}
                  >
                    <AlignLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Căn giữa"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCommand('justifyCenter');
                    }}
                    className={toolbarBtnCls}
                  >
                    <AlignCenter className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Căn phải"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCommand('justifyRight');
                    }}
                    className={toolbarBtnCls}
                  >
                    <AlignRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Căn đều 2 bên"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCommand('justifyFull');
                    }}
                    className={toolbarBtnCls}
                  >
                    <AlignJustify className="w-4 h-4" />
                  </button>

                  <div className="w-px h-5 bg-slate-200 mx-0.5" />

                  {/* Lists & Quote */}
                  <button
                    type="button"
                    title="Danh sách gạch đầu dòng"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCommand('insertUnorderedList');
                    }}
                    className={toolbarBtnCls}
                  >
                    <List className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Danh sách đánh số"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCommand('insertOrderedList');
                    }}
                    className={toolbarBtnCls}
                  >
                    <ListOrdered className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    title="Trích dẫn nổi bật"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applyBlockTag('BLOCKQUOTE');
                    }}
                    className={toolbarBtnCls}
                  >
                    <Quote className="w-4 h-4" />
                  </button>

                  <div className="w-px h-5 bg-slate-200 mx-0.5" />

                  {/* Insert Inline Image from Device */}
                  <input
                    ref={inlineImgInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleUploadInlineImage}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={uploadingInlineImg}
                    title="Chèn ảnh từ máy vào bài viết"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      saveSelection();
                      inlineImgInputRef.current?.click();
                    }}
                    className="h-8 px-2.5 rounded-lg bg-revox-red/10 hover:bg-revox-red text-revox-red hover:text-white text-[11.5px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer shrink-0 disabled:opacity-60"
                  >
                    {uploadingInlineImg ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <ImageIcon className="w-3.5 h-3.5" />
                    )}
                    <span>Thêm ảnh</span>
                  </button>

                  {/* Insert Inline Image via URL */}
                  <button
                    type="button"
                    title="Chèn ảnh bằng đường dẫn URL"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      saveSelection();
                      setShowImageUrlBox((prev) => !prev);
                    }}
                    className={`h-8 px-2 rounded-lg text-[11.5px] font-bold inline-flex items-center gap-1 transition cursor-pointer shrink-0 ${
                      showImageUrlBox
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-revox-red hover:text-revox-red'
                    }`}
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    <span>URL ảnh</span>
                  </button>

                  <div className="w-px h-5 bg-slate-200 mx-0.5" />

                  {/* Undo / Redo / Clear Format */}
                  <button
                    type="button"
                    title="Hoàn tác (Ctrl+Z)"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCommand('undo');
                    }}
                    className={toolbarBtnCls}
                  >
                    <Undo2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Làm lại (Ctrl+Y)"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCommand('redo');
                    }}
                    className={toolbarBtnCls}
                  >
                    <Redo2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Xóa định dạng vùng chọn"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      runCommand('removeFormat');
                    }}
                    className={toolbarBtnCls}
                  >
                    <RemoveFormatting className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Optional Inline Hyperlink Bar */}
                {showLinkBox && (
                  <div className="px-3 py-2.5 bg-blue-50/70 border-b border-blue-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <input
                      type="text"
                      value={linkText}
                      onChange={(e) => setLinkText(e.target.value)}
                      placeholder="Chữ hiển thị (tự lấy chữ đã bôi đen)"
                      className="sm:w-52 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-revox-red"
                    />
                    <input
                      type="text"
                      value={linkUrl}
                      onChange={(e) => setLinkUrl(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleApplyLink();
                        }
                      }}
                      placeholder="Đường dẫn URL (https://... hoặc /san-pham/...)"
                      className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-revox-red"
                    />
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 cursor-pointer shrink-0 select-none">
                      <input
                        type="checkbox"
                        checked={linkNewTab}
                        onChange={(e) => setLinkNewTab(e.target.checked)}
                        className="w-3.5 h-3.5 rounded accent-revox-red cursor-pointer"
                      />
                      <span>Mở tab mới</span>
                    </label>
                    <button
                      type="button"
                      onClick={handleApplyLink}
                      className="px-3.5 py-1.5 rounded-lg bg-revox-red hover:bg-revox-red-hover text-white text-xs font-bold transition cursor-pointer shrink-0"
                    >
                      Gắn link
                    </button>
                  </div>
                )}

                {/* Optional Inline Image URL Bar */}
                {showImageUrlBox && (
                  <div className="px-3 py-2.5 bg-red-50/60 border-b border-red-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <input
                      type="text"
                      value={inlineImageUrl}
                      onChange={(e) => setInlineImageUrl(e.target.value)}
                      placeholder="Dán đường dẫn ảnh (https://... hoặc /images/...)"
                      className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-revox-red"
                    />
                    <input
                      type="text"
                      value={inlineImageCaption}
                      onChange={(e) => setInlineImageCaption(e.target.value)}
                      placeholder="Chú thích ảnh (tùy chọn)"
                      className="sm:w-48 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-revox-red"
                    />
                    <button
                      type="button"
                      onClick={handleInsertInlineUrl}
                      className="px-3.5 py-1.5 rounded-lg bg-revox-red hover:bg-revox-red-hover text-white text-xs font-bold transition cursor-pointer shrink-0"
                    >
                      Chèn ảnh
                    </button>
                  </div>
                )}

                {/* Unified Editable Article Surface */}
                <div
                  ref={editorRef}
                  contentEditable
                  suppressContentEditableWarning
                  data-placeholder="Bắt đầu viết toàn bộ nội dung bài viết tại đây... Bạn có thể bôi đen chữ để in đậm, in nghiêng, đổi cỡ chữ, căn lề hoặc bấm 'Thêm ảnh' để chèn ảnh minh họa ngay vào vị trí con trỏ."
                  onInput={syncEditorToState}
                  onKeyUp={saveSelection}
                  onMouseUp={saveSelection}
                  onBlur={() => {
                    saveSelection();
                    syncEditorToState();
                  }}
                  className="revox-article revox-editor-surface min-h-[380px] max-h-[680px] overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 focus:outline-none text-[15px] leading-relaxed"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-100">
          {isEditing && (
            <button
              type="button"
              onClick={handleResetForm}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
            >
              Hủy chỉnh sửa
            </button>
          )}
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-xl bg-revox-red hover:bg-revox-red-hover text-white text-xs font-bold shadow-red-glow inline-flex items-center gap-2 transition cursor-pointer disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Đang lưu bài viết...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{isEditing ? 'Lưu thay đổi bài viết' : 'Đăng bài viết mới'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
