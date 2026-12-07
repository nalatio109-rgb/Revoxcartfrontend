# REVOX – Website Thương Hiệu Sơn & Phục Hồi Nội Thất Ô Tô

Website chính thức của thương hiệu **REVOX VIỆT NAM**, chuyên cung cấp hệ sơn da Nappa gốc nước, sơn nhựa táp-lô tái tạo vân OEM, vật tư và giải pháp chuyển giao công nghệ phục hồi nội thất ô tô cao cấp.

Được xây dựng bằng **ReactJS (JSX)**, **Vite**, **Tailwind CSS** và **React Router DOM**.

---

## I. HỆ THỐNG MÀU SẮC & PHONG CÁCH THIẾT KẾ (BRAND GUIDELINES)

- **Phong cách:** *Premium Automotive Technology* – hiện đại, sang trọng, tinh tế và mang chiều sâu kỹ thuật công nghệ cao.
- **Bảng màu nhận diện:**
  - **Đỏ chủ đạo (Primary Red):** `#C91F2C` (nút CTA, điểm nhấn, đường viền active)
  - **Đen xanh đậm (Deep Dark):** `#17202D` (Section chiều sâu, nền card công nghệ)
  - **Trắng (Clean White):** `#FFFFFF` (Nền chủ đạo thanh lịch)
  - **Xám nhạt (Light Grey):** `#F4F5F7` (Nền section đan xen)
  - **Xám trung tính (Neutral Grey):** `#A5AAB2` (Đường phân cách, text phụ)

---

## II. DANH SÁCH TRANG & TÍNH NĂNG ĐÃ TRIỂN KHAI

### 1. Trang Chủ (`/`)
Bao gồm đầy đủ 12 Section theo yêu cầu định hướng thiết kế:
1. **Header / Pill Navigation:** Thanh bo tròn sticky, hiệu ứng blur nền kính, gạch chân đỏ menu active, nút nhận tư vấn & icon báo giá nhanh.
2. **Hero Banner:** Nhãn `SƠN NỘI THẤT Ô TÔ · REVOX`, tiêu đề lớn, 2 CTA hành động, đồ họa chiều sâu công nghệ ô tô và thanh thông số cốt lõi (100% OEM, >350% co giãn, 50.000+ xe, bảo hành 5 năm).
3. **Giới thiệu thương hiệu (About REVOX):** Bố cục 50/50 hình ảnh thực tế kết hợp 3 điểm năng lực công nghệ lõi.
4. **Danh mục sản phẩm nổi bật:** Grid 4 cột hiển thị sản phẩm tiêu biểu, bộ lọc tab nhanh, hiệu ứng zoom và nâng card khi hover.
5. **Giải pháp chuyên môn:** 3 thẻ Feature Cards lớn dành cho Garage, Detailing Studio và Kỹ thuật viên độc lập.
6. **Điểm nổi bật của sản phẩm:** So sánh 2 cột với danh sách 5 ưu điểm kỹ thuật đã được kiểm nghiệm thực tế.
7. **Dự án thực tế (Showcase):** Nền đen công nghệ `#17202D`, tích hợp thanh kéo tương tác **Before / After** so sánh trực quan ghế da trước và sau phục hồi.
8. **Quy trình ứng dụng 4 bước:** Timeline ngang gồm: Kiểm tra bề mặt -> Chuẩn bị vật liệu -> Sơn & phục hồi -> Hoàn thiện & kiểm tra.
9. **Đối tác & Khách hàng:** Lưới đối tác gara toàn quốc kèm nhận xét đánh giá (testimony) của các chủ xưởng.
10. **Tin tức & Kiến thức:** Bố cục tạp chí (Magazine) với bài viết tiêu điểm 50% diện tích và 3 bài viết kỹ thuật bên cạnh.
11. **CTA tư vấn nền đen:** Nhấn mạnh thông điệp chuyển giao công nghệ và hotline kỹ thuật 24/7.
12. **Footer 4 cột:** Thông tin công ty, chứng nhận ISO 9001, các danh mục sản phẩm, liên kết nhanh, hotline và mạng xã hội.

### 2. Trang Giới Thiệu (`/gioi-thieu`)
- Hero banner và breadcrumb.
- Câu chuyện thương hiệu: Hành trình xử lý da và nhựa lão hóa tại khí hậu nhiệt đới.
- Tầm nhìn – Sứ mệnh – Giá trị cốt lõi (3 card ngang).
- Năng lực cơ sở vật chất: Phòng thí nghiệm R&D, máy kiểm tra mài mòn Martindale, trung tâm đào tạo 500m².
- Đội ngũ chuyên gia và kỹ thuật viên Master.
- Lời cam kết chất lượng trên nền đen xanh đậm.

### 3. Trang Sản Phẩm (`/san-pham`) & Chi Tiết Sản Phẩm (`/san-pham/:id`)
- Thanh chuyển đổi danh mục: Sơn da, Sơn nhựa, Dung dịch phục hồi, Vật tư thi công.
- Thanh tìm kiếm và bộ lọc bề mặt (Ghế da, Nhựa mềm táp-lô, Vật tư thiết bị).
- Lưới sản phẩm 4 cột trên desktop, responsive mượt mà trên mobile.
- **Trang chi tiết sản phẩm:**
  - Gallery hình ảnh đa góc chụp với thumbnail chọn ảnh.
  - Bộ chọn bảng mã màu da ô tô OEM (**Color Swatch Selector**) chuẩn xác theo mã xe Mercedes, BMW, Porsche, Audi, Lexus, Range Rover.
  - Hệ thống tab chi tiết: *Mô tả tổng quan, Bảng thông số kỹ thuật, Hướng dẫn thi công SOP, Tài liệu TDS & MSDS download*.
  - Khối sản phẩm liên quan cùng nhóm và nút yêu cầu báo giá nhanh.

### 4. Trang Giải Pháp (`/giai-phap`)
- Giới thiệu chi tiết giải pháp cho 3 nhóm đối tượng:
  - **Garage ô tô:** Gia tăng doanh thu dịch vụ, tận dụng mặt bằng và thợ sẵn có.
  - **Detailing Studio:** Định vị phân khúc cao cấp cho xe sang, bảo toàn 100% da zin.
  - **Kỹ thuật viên tự do:** Đào tạo nghề thực chiến 1 kèm 1, vali đồ nghề di động.
- Quy trình chuẩn hóa 4 bước thi công đạt chuẩn ISO.
- Gói combo sản phẩm đề xuất kèm theo từng giải pháp.

### 5. Trang Dự Án Thực Tế (`/du-an`) & Chi Tiết Dự Án (`/du-an/:id`)
- Bộ lọc theo dòng xe (Mercedes-Maybach, Porsche, BMW, Range Rover, Lexus, VinFast) và hạng mục thi công.
- Tích hợp thanh trượt so sánh tương tác **Before/After Slider** trên từng card dự án.
- **Trang chi tiết từng ca phục hồi:**
  - Slider so sánh kích thước lớn.
  - Phân tích tình trạng ban đầu của xe.
  - Thách thức kỹ thuật đặt ra và giải pháp mã sơn REVOX đã áp dụng.
  - Quy trình 5 bước thi công thực tế tại xưởng.
  - Kết quả nghiệm thu và đánh giá độ bền.

### 6. Trang Kiến Thức & Cẩm Nang Kỹ Thuật (`/kien-thuc`) & Chi Tiết Bài Viết (`/kien-thuc/:id`)
- Phong cách tạp chí chuyên ngành ô tô.
- Danh mục: *Kỹ thuật sơn da, Xử lý nhựa lão hóa, Bí quyết pha màu OEM, Cẩm nang Detailing, Tiêu chuẩn chất lượng*.
- Bài viết chi tiết có **Mục lục (Table of Contents)** nhảy link, callout box lưu ý kỹ thuật, thông tin chuyên gia tác giả và bài viết cùng chuyên đề.

### 7. Trang Báo Giá (`/bao-gia`)
- Bảng báo giá niêm yết theo các quy cách đóng gói (250ml, 500ml, 1000ml, Can 5L).
- 3 gói chuyển giao trọn gói: *Gói Khởi Đầu Workshop, Gói Detailing Studio Pro, Gói Garage Toàn Diện*.
- **Form gửi yêu cầu báo giá chuyên sâu:** Tự động điền gói lựa chọn, validation đầy đủ, thông báo gửi thành công và cam kết gửi bảng giá trong 15 phút.

### 8. Trang Liên Hệ (`/lien-he`)
- Thông tin trụ sở chính, Trung tâm R&D & Đào tạo, Chi nhánh miền Nam.
- Hotline kinh doanh và Hotline kỹ thuật 24/7.
- Form liên hệ gửi thông điệp trực tiếp.
- Bản đồ số Google Maps trực quan.
- Bộ câu hỏi thường gặp (**FAQ**) với hiệu ứng Accordion mượt mà.

### 9. Tiện Ích Toàn Trang (Global Widgets)
- **Sticky Pill Navbar:** Thu nhỏ nhẹ khi cuộn trang, giữ nền kính mờ `glass-pill`.
- **Mobile Drawer:** Menu trượt mượt mà cho thiết bị di động.
- **Consultation Modal:** Popup đăng ký nhận tư vấn và báo giá nhanh có thể kích hoạt ở bất kỳ nút nào.
- **Floating Contact Widgets:** Nút gọi điện thoại, Chat Zalo chuyên gia, Nút báo giá nhanh, Nút cuộn lên đầu trang (Back to top).

---

## III. CẤU TRÚC THƯ MỤC DỰ ÁN

```
d:\sonnotthatoto\
├── dist/                      # Bản build production tối ưu (HTML/CSS/JS)
├── node_modules/              # Dependencies
├── public/                    # Static assets
├── src/
│   ├── assets/                # Hình ảnh, icons
│   ├── components/
│   │   └── common/            # Reusable components
│   │       ├── Badge.jsx
│   │       ├── BeforeAfterSlider.jsx   # Kéo trượt so sánh Trước/Sau
│   │       ├── Breadcrumb.jsx
│   │       ├── ColorSwatchSelector.jsx # Bảng mã màu da OEM
│   │       ├── ProductCard.jsx
│   │       └── SectionHeading.jsx
│   ├── data/                  # Dữ liệu nội dung thực tế (NO Lorem Ipsum)
│   │   ├── articlesData.js
│   │   ├── companyInfo.js
│   │   ├── faqData.js
│   │   ├── pricingData.js
│   │   ├── productsData.js
│   │   ├── projectsData.js
│   │   └── solutionsData.js
│   ├── layouts/               # Layouts dùng chung
│   │   ├── ConsultationModal.jsx
│   │   ├── Footer.jsx
│   │   ├── MobileDrawer.jsx
│   │   ├── Navbar.jsx
│   │   ├── QuickContactWidget.jsx
│   │   └── RootLayout.jsx
│   ├── pages/                 # Toàn bộ 8 trang chính và trang chi tiết
│   │   ├── About/AboutPage.jsx
│   │   ├── Contact/ContactPage.jsx
│   │   ├── Home/
│   │   │   ├── components/    # 10 Component section cho trang chủ
│   │   │   └── HomePage.jsx
│   │   ├── Knowledge/
│   │   │   ├── ArticleDetailPage.jsx
│   │   │   └── KnowledgePage.jsx
│   │   ├── Pricing/PricingPage.jsx
│   │   ├── Products/
│   │   │   ├── ProductDetailPage.jsx
│   │   │   └── ProductsPage.jsx
│   │   ├── Projects/
│   │   │   ├── ProjectDetailPage.jsx
│   │   │   └── ProjectsPage.jsx
│   │   └── Solutions/SolutionsPage.jsx
│   ├── services/
│   │   └── apiService.js      # Chuẩn bị sẵn API Service kết nối backend
│   ├── App.jsx                # React Router cấu hình toàn bộ URL
│   ├── index.css              # Custom utility classes & Tailwind base
│   └── main.jsx
├── index.html                 # Semantic HTML & Open Graph SEO meta tags
├── package.json
├── postcss.config.js
├── tailwind.config.js         # Custom theme colors (revox-red, revox-dark...)
└── vite.config.js
```

---

## IV. HƯỚNG DẪN CÀI ĐẶT & CHẠY DỰ ÁN

1. **Khởi chạy môi trường phát triển (Dev Server):**
   ```bash
   npm run dev
   ```
   Mở trình duyệt truy cập: `http://localhost:3000`

2. **Đóng gói sản phẩm (Production Build):**
   ```bash
   npm run build
   ```
   Thư mục `dist/` sẽ chứa toàn bộ mã nguồn tối ưu sẵn sàng deploy lên Vercel, Netlify hoặc Hosting của doanh nghiệp.

3. **Xem trước bản đóng gói (Preview):**
   ```bash
   npm run preview
   ```

#   R e v o x f r o n t e n d  
 #   R e v o x c a r t f r o n t e n d  
 