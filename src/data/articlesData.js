export const articleCategories = [
  { id: "all", name: "Tất cả bài viết" },
  { id: "phuc-hoi-da", name: "Phục hồi da nội thất" },
  { id: "son-nhua", name: "Sơn nhựa nội thất" },
  { id: "doi-mau", name: "Đổi màu khoang lái" },
  { id: "garage", name: "Cẩm nang Garage" },
  { id: "dao-tao", name: "Đào tạo nghề 3 tháng" },
  { id: "vat-tu", name: "Vật tư & Thiết bị" }
];

export const documentSections = [
  {
    id: "tong-quan",
    title: "Tổng quan ngành",
    desc: "Dành cho người mới: công việc, vật liệu, sản phẩm và giới hạn phục hồi.",
    linkText: "Bắt đầu tìm hiểu ↗",
    icon: "book-open"
  },
  {
    id: "nang-luc",
    title: "Năng lực và hồ sơ hình ảnh",
    desc: "Tìm hiểu phạm vi hoạt động REVOX, các nhóm sản phẩm và hình ảnh đang có.",
    linkText: "Xem hồ sơ giới thiệu ↗",
    icon: "award"
  },
  {
    id: "catalogue",
    title: "Catalogue sản phẩm",
    desc: "36 sản phẩm riêng cho da, nhựa và nỉ, kèm hình bao bì và sản phẩm kết hợp.",
    linkText: "Mở catalogue REVOX ↗",
    icon: "file-text"
  },
  {
    id: "hop-tac",
    title: "Hồ sơ đầu tư và hợp tác",
    desc: "Những nội dung cần tập hợp trước khi trao đổi phương án; hỗ trợ gara phát triển.",
    linkText: "Xem khung chuẩn bị hồ sơ ↗",
    icon: "briefcase"
  },
  {
    id: "cam-nang",
    title: "Cẩm nang garage",
    desc: "Từ tiếp nhận, chọn hệ và thử mẫu đến thi công, kiểm tra và bàn giao hoàn thiện.",
    linkText: "Xem cẩm nang xưởng ↗",
    icon: "wrench"
  }
];

export const workDocCards = [
  { title: "Quy trình da, nhựa và nỉ", desc: "Trình tự theo từng hệ; phân loại chi tiết các bước xử lý bề mặt." },
  { title: "Bảng màu và mẫu thử", desc: "Bảng sơn nhựa VPL và sơn da DL-1; đối chiếu mẫu sơn thực tế theo ánh sáng." },
  { title: "Sales kit và biểu mẫu", desc: "Bảng giá tạm, mẫu tư vấn khách hàng, báo giá và phiếu theo dõi công việc." },
  { title: "Tài liệu kỹ thuật", desc: "Bảng thông số an toàn SDS, thông số thi công TDS cho từng dòng hóa chất." },
  { title: "Câu hỏi thường gặp", desc: "Giải đáp các thắc mắc thường gặp về độ bền, chế độ bảo hành và quy trình thi công." },
  { title: "Thư viện tài liệu và hình ảnh", desc: "Kho tư liệu ảnh chất lượng cao trước & sau hoàn thiện để garage giới thiệu khách." }
];

export const articlesData = [
  {
    id: "phuc-hoi-da-noi-that-o-to",
    title: "Phục Hồi Da Nội Thất Ô Tô: Nhận Biết Tình Trạng & Quy Trình Xử Lý Chuẩn",
    slug: "phuc-hoi-da-noi-that-o-to",
    category: "phuc-hoi-da",
    categoryName: "Phục hồi da nội thất",
    isFeatured: true,
    publishedAt: "03 Tháng 11, 2026",
    author: {
      name: "Đội Kỹ Thuật REVOX",
      role: "Chuyên Gia Phục Hồi Nội Thất Ô Tô",
      avatar: "/images/about/about-02.jpg"
    },
    readTime: "6 phút đọc",
    views: "4.120 lượt xem",
    image: "/images/blog/blog-04.jpg",
    summary: "Nhận biết tình trạng bạc màu, trầy xước và phạm vi cần xử lý trước khi chọn phương án phục hồi bằng hệ sơn da gốc nước REVOX DL-1.",
    toc: [
      { id: "nhan-biet", title: "1. Nhận biết các cấp độ hư hỏng trên da ô tô" },
      { id: "he-son-goc-nuoc", title: "2. Tại sao phải dùng hệ sơn da gốc nước?" },
      { id: "cac-buoc-xu-ly", title: "3. Các bước xử lý chuẩn REVOX" },
      { id: "luu-y-ban-giao", title: "4. Tiêu chí bàn giao và bảo dưỡng định kỳ" }
    ],
    contentHtml: `
      <p class="lead text-lg font-medium text-revox-dark/90 leading-relaxed">
        Ghế da ô tô sau một thời gian vận hành trong điều kiện nắng nóng và mồ hôi thường gặp các hiện tượng bạc màu, nứt chân chim hoặc sờn mép. Việc nhận biết chính xác phạm vi hư hỏng giúp garage và kỹ thuật viên lựa chọn đúng vật tư, tránh việc phải bọc lại da làm mất đi phom ghế zin và đường chỉ nguyên bản của nhà sản xuất.
      </p>

      <h3 id="nhan-biet" class="text-2xl font-bold text-revox-dark mt-8 mb-4">1. Nhận biết các cấp độ hư hỏng trên da ô tô</h3>
      <p class="text-revox-dark/80 leading-relaxed mb-4">
        Cần phân loại tình trạng bề mặt da thành 3 mức độ:
      </p>
      <ul class="list-disc pl-6 space-y-2 text-revox-dark/80 mb-6">
        <li><strong>Cấp độ 1 - Bẩn và mờ xỉn nhẹ:</strong> Da bám mồ hôi, bụi bẩn và dầu nhờn, lớp phủ bóng ngoài cùng bị mòn nhẹ. Chỉ cần làm sạch bằng dung dịch dịu nhẹ 403D và dưỡng mềm bằng 305D.</li>
        <li><strong>Cấp độ 2 - Bạc màu và trầy xước nông:</strong> Mất lớp màu bảo vệ, lộ cốt da bên dưới nhưng sợi collagen chưa bị đứt rách. Cần dùng lớp lót tăng bám 1608D và phun dặm sơn màu REVOX DL-1.</li>
        <li><strong>Cấp độ 3 - Nứt rạn sâu và rách mép:</strong> Da bị chai cứng, xuất hiện các vết nứt chân chim sâu hoặc rách toạc do chịu lực. Cần bả kem mềm 1230D, dán keo 1225D và dùng chất sao chép vân 2009D A+B trước khi sơn màu.</li>
      </ul>

      <h3 id="he-son-goc-nuoc" class="text-2xl font-bold text-revox-dark mt-8 mb-4">2. Tại sao phải dùng hệ sơn da gốc nước?</h3>
      <p class="text-revox-dark/80 leading-relaxed mb-4">
        Hệ sơn da REVOX DL-1 và 1307A là dòng sơn Polyurethane gốc nước chuyên dụng. Không giống như sơn công nghiệp pha xăng thơm làm da bị cứng queo và bốc mùi độc hại, sơn gốc nước có độ co giãn cao, liên kết dẻo dai theo chuyển động của đệm mút và tuyệt đối an toàn cho sức khỏe trong khoang xe kín.
      </p>

      <h3 id="cac-buoc-xu-ly" class="text-2xl font-bold text-revox-dark mt-8 mb-4">3. Các bước xử lý chuẩn REVOX</h3>
      <p class="text-revox-dark/80 leading-relaxed mb-4">
        Quy trình xử lý bao gồm: Làm sạch sâu bề mặt -> Xử lý nứt rạn và tái tạo vân -> Phủ lót tăng bám 1608D -> Phun sơn màu DL-1 -> Khóa phủ bảo vệ mờ 1208D-2 kết hợp chất liên kết ngang 2008D.
      </p>

      <h3 id="luu-y-ban-giao" class="text-2xl font-bold text-revox-dark mt-8 mb-4">4. Tiêu chí bàn giao và bảo dưỡng định kỳ</h3>
      <p class="text-revox-dark/80 leading-relaxed">
        Bề mặt hoàn thiện phải đạt độ mờ satin tự nhiên, sờ êm mịn không dính tay, hạt vân da liền mạch với vùng nguyên bản. Khuyên khách hàng bảo dưỡng định kỳ mỗi 3-6 tháng bằng kem dưỡng da REVOX 801D.
      </p>
    `
  },
  {
    id: "gara-trien-khai-dich-vu-phuc-hoi-noi-that",
    title: "Gara Triển Khai Dịch Vụ Phục Hồi Nội Thất: Những Điều Cần Chuẩn Bị",
    slug: "gara-trien-khai-dich-vu-phuc-hoi-noi-that",
    category: "garage",
    categoryName: "Cẩm nang Garage",
    isFeatured: false,
    publishedAt: "01 Tháng 11, 2026",
    author: {
      name: "Ban Kỹ Thuật REVOX",
      role: "Phát Triển Đối Tác Xưởng",
      avatar: "/images/about/solution-01.jpg"
    },
    readTime: "5 phút đọc",
    views: "3.280 lượt xem",
    image: "/images/blog/blog-08.jpg",
    summary: "Hướng dẫn các garage ô tô chuẩn bị trang thiết bị, phòng sơn sạch và chuyển giao kỹ thuật để mở thêm mảng dịch vụ sơn và phục hồi nội thất ô tô sinh lời cao.",
    toc: [
      { id: "tai-sao-nen-mo", title: "1. Tại sao garage nên bổ sung dịch vụ nội thất?" },
      { id: "thiet-bi-can-co", title: "2. Danh mục thiết bị tối thiểu cần đầu tư" },
      { id: "ho-tro-tu-revox", title: "3. Gói hỗ trợ chuyển giao toàn diện từ REVOX" }
    ],
    contentHtml: `
      <p class="lead text-lg font-medium text-revox-dark/90 leading-relaxed">
        Phục hồi nội thất ô tô đang là dịch vụ có biên lợi nhuận cao và nhu cầu lớn tại các trung tâm thành phố. Khi xe vào làm đồng sơn ngoại thất hoặc bảo dưỡng định kỳ, chủ xe thường có nhu cầu xử lý các chi tiết nội thất xuống cấp. Tận dụng mặt bằng và thợ sẵn có là bước đi tối ưu cho mọi garage.
      </p>
      <h3 id="tai-sao-nen-mo" class="text-2xl font-bold text-revox-dark mt-8 mb-4">1. Tại sao garage nên bổ sung dịch vụ nội thất?</h3>
      <p class="text-revox-dark/80 leading-relaxed mb-4">
        Chi phí phụ tùng thay mới (táp-lô, cụm nút bấm, ghế da) chính hãng rất đắt đỏ. Dịch vụ phục hồi giúp khách hàng tiết kiệm 70-80% chi phí, tỷ lệ chốt đơn dịch vụ đạt trên 85% và giữ chân khách hàng trọn đời cho xưởng.
      </p>
      <h3 id="thiet-bi-can-co" class="text-2xl font-bold text-revox-dark mt-8 mb-4">2. Danh mục thiết bị tối thiểu cần đầu tư</h3>
      <p class="text-revox-dark/80 leading-relaxed mb-4">
        Garage không cần đầu tư buồng sơn lớn tốn kém. Chỉ cần: Máy nén khí có lọc tách nước tốt, súng phun sơn mini béc 0.8mm, máy sấy nhiệt cầm tay, bộ dụng cụ dập vân da và tủ vật tư sơn nội thất REVOX tiêu chuẩn.
      </p>
      <h3 id="ho-tro-tu-revox" class="text-2xl font-bold text-revox-dark mt-8 mb-4">3. Gói hỗ trợ chuyển giao toàn diện từ REVOX</h3>
      <p class="text-revox-dark/80 leading-relaxed">
        REVOX đồng hành đào tạo kỹ thuật viên tại xưởng trong 3-5 ngày, cung cấp bảng mã màu pha chuẩn, tài liệu quy trình SOP và hỗ trợ kỹ thuật trực tiếp qua điện thoại, video bất cứ khi nào garage gặp ca khó.
      </p>
    `
  },
  {
    id: "chon-son-va-vat-tu-noi-that-o-to",
    title: "Chọn Sơn Và Vật Tư Cho Nội Thất Ô Tô: Đúng Bề Mặt, Đúng Chức Năng",
    slug: "chon-son-va-vat-tu-noi-that-o-to",
    category: "vat-tu",
    categoryName: "Vật tư & Thiết bị",
    isFeatured: false,
    publishedAt: "28 Tháng 10, 2026",
    author: {
      name: "REVOX Lab",
      role: "Kỹ Thuật Vật Liệu",
      avatar: "/images/about/solution-02.jpg"
    },
    readTime: "5 phút đọc",
    views: "2.740 lượt xem",
    image: "/images/blog/blog-09.jpg",
    summary: "Cách xác định nhóm sản phẩm, bề mặt thi công và tài liệu cần kiểm tra trước khi chọn vật tư chuẩn xác cho xưởng.",
    toc: [
      { id: "phan-biet-nhua", title: "1. Phân biệt nhựa PP, ABS, POM, PA6" },
      { id: "he-son-da", title: "2. Hệ sơn da và các phụ gia liên kết" },
      { id: "phu-gia-chuyen-dung", title: "3. Tầm quan trọng của chất làm mờ và chất tạo màng" }
    ],
    contentHtml: `
      <p class="lead text-lg font-medium text-revox-dark/90 leading-relaxed">
        Sai lầm lớn nhất của thợ mới vào nghề là dùng một loại sơn cho tất cả các chi tiết. Nhựa PP khác hoàn toàn nhựa ABS; da trơn khác da lộn và nỉ. Chọn sai hệ lót hoặc phụ gia sẽ dẫn đến bong tróc ngay sau vài tuần sử dụng.
      </p>
      <h3 id="phan-biet-nhua" class="text-2xl font-bold text-revox-dark mt-8 mb-4">1. Phân biệt nhựa PP, ABS, POM, PA6</h3>
      <p class="text-revox-dark/80 leading-relaxed mb-4">
        Nhựa PP có năng lượng bề mặt rất thấp, bắt buộc phải dùng sơn lót chuyên dụng LPP. Đối với các chi tiết cơ khí bằng POM hoặc PA6, cần dùng sơn lót LPOM để tạo chân bám phân tử trước khi phủ sơn màu VPL.
      </p>
      <h3 id="he-son-da" class="text-2xl font-bold text-revox-dark mt-8 mb-4">2. Hệ sơn da và các phụ gia liên kết</h3>
      <p class="text-revox-dark/80 leading-relaxed mb-4">
        Hệ sơn da gồm: Lót tăng bám 1608D -> Sơn màu DL-1 -> Lớp phủ hoàn thiện 1208D-2 kết hợp chất liên kết ngang 2008D. Chất liên kết ngang giúp màng sơn chống mồ hôi muối và tăng độ bền cọ xát gấp nhiều lần.
      </p>
      <h3 id="phu-gia-chuyen-dung" class="text-2xl font-bold text-revox-dark mt-8 mb-4">3. Tầm quan trọng của chất làm mờ và chất tạo màng</h3>
      <p class="text-revox-dark/80 leading-relaxed">
        Để nội thất xe sang không bị bóng loáng giả tạo, chất làm mờ gốc nước 1218D cho phép kỹ thuật viên tùy chỉnh độ mờ satin từ 5% đến 15% chuẩn xác như xe vừa xuất xưởng.
      </p>
    `
  },
  {
    id: "lo-trinh-hoc-son-noi-that-o-to-3-thang",
    title: "Lộ Trình Khóa Học Thực Hành Sơn Nội Thất Ô Tô 3 Tháng Tại REVOX",
    slug: "lo-trinh-hoc-son-noi-that-o-to-3-thang",
    category: "dao-tao",
    categoryName: "Đào tạo nghề 3 tháng",
    isFeatured: false,
    publishedAt: "25 Tháng 10, 2026",
    author: {
      name: "Trung Tâm Đào Tạo REVOX",
      role: "Giảng Viên Kỹ Thuật",
      avatar: "/images/training/class-01.jpg"
    },
    readTime: "7 phút đọc",
    views: "5.190 lượt xem",
    image: "/images/training/class-01.jpg",
    summary: "Các mục tiêu nên làm rõ trước khi tham gia chương trình học và thực hành sơn nội thất ô tô 3 tháng: từ phân biệt vật liệu, xử lý rạn nứt đến kỹ năng pha màu mắt.",
    toc: [
      { id: "thang-1", title: "Tháng 1: Nhận biết vật liệu & Kỹ thuật xử lý bề mặt cốt" },
      { id: "thang-2", title: "Tháng 2: Kỹ năng pha màu mắt & Kỹ thuật phun sơn chuyên nghiệp" },
      { id: "thang-3", title: "Tháng 3: Thực chiến trên xe thật & Xử lý các ca bệnh phức tạp" }
    ],
    contentHtml: `
      <p class="lead text-lg font-medium text-revox-dark/90 leading-relaxed">
        Khóa học thực hành sơn nội thất ô tô 3 tháng tại xưởng kỹ thuật REVOX Đà Nẵng được thiết kế theo phương pháp cầm tay chỉ việc. 80% thời lượng là thực hành trực tiếp trên các chi tiết xe thật dưới sự hướng dẫn của các kỹ thuật viên dày dặn kinh nghiệm.
      </p>
      <h3 id="thang-1" class="text-2xl font-bold text-revox-dark mt-8 mb-4">Tháng 1: Nhận biết vật liệu & Kỹ thuật xử lý bề mặt cốt</h3>
      <p class="text-revox-dark/80 leading-relaxed mb-4">
        Học viên làm quen với cấu trúc các loại da ô tô (da nappa, da lộn, da nhân tạo) và các gốc nhựa (PP, ABS, POM). Thực hành kỹ thuật tẩy keo táp-lô dính, bả vá rạn nứt đàn hồi và tự tay chế tạo khuôn dập sao chép vân da.
      </p>
      <h3 id="thang-2" class="text-2xl font-bold text-revox-dark mt-8 mb-4">Tháng 2: Kỹ năng pha màu mắt & Kỹ thuật phun sơn chuyên nghiệp</h3>
      <p class="text-revox-dark/80 leading-relaxed mb-4">
        Rèn luyện kỹ năng so màu dưới ánh sáng tự nhiên và đèn cân màu chuyên dụng. Sử dụng thành thạo súng phun sơn mini, kiểm soát áp lực gió và độ dày màng sơn để giữ trọn vẹn vân da và lỗ thông gió nguyên bản.
      </p>
      <h3 id="thang-3" class="text-2xl font-bold text-revox-dark mt-8 mb-4">Tháng 3: Thực chiến trên xe thật & Xử lý các ca bệnh phức tạp</h3>
      <p class="text-revox-dark/80 leading-relaxed">
        Trực tiếp tiếp nhận và hoàn thiện các ca xe thực tế: phục hồi vô lăng mòn bóng, đổi màu nội thất toàn diện từ đen sang be, phủ khóa bảo vệ và kiểm tra nghiệm thu bàn giao theo tiêu chuẩn 10 điểm của REVOX.
      </p>
    `
  },
  {
    id: "doi-mau-noi-that-o-to-can-chuan-bi-gi",
    title: "Đổi Màu Nội Thất Ô Tô Cần Chuẩn Bị Gì? Kinh Nghiệm Thi Công Liền Mạch",
    slug: "doi-mau-noi-that-o-to-can-chuan-bi-gi",
    category: "doi-mau",
    categoryName: "Đổi màu khoang lái",
    isFeatured: false,
    publishedAt: "20 Tháng 10, 2026",
    author: {
      name: "Chuyên Gia Thiết Kế REVOX",
      role: "Tư Vấn Phong Cách Nội Thất",
      avatar: "/images/about/solution-04.jpg"
    },
    readTime: "5 phút đọc",
    views: "3.670 lượt xem",
    image: "/images/color-change/before-after-01.jpg",
    summary: "Xác định phạm vi, màu tham chiếu và tiêu chí bàn giao trước khi bắt đầu đổi màu nội thất ô tô giúp không gian xe sang trọng và đồng bộ tuyệt đối.",
    toc: [
      { id: "xac-dinh-pham-vi", title: "1. Xác định phạm vi thi công" },
      { id: "chon-mau-phu-hop", title: "2. Chọn tone màu phù hợp với ngoại thất và phong cách chủ xe" },
      { id: "tieu-chuan-ban-giao", title: "3. Tiêu chuẩn bàn giao và độ bền liên kết" }
    ],
    contentHtml: `
      <p class="lead text-lg font-medium text-revox-dark/90 leading-relaxed">
        Đổi màu nội thất là giải pháp làm mới toàn diện khoang lái mà không cần can thiệp thay thế linh kiện cơ khí. Tuy nhiên, để một chiếc xe sau khi đổi màu nhìn tự nhiên và sang trọng, việc lập kế hoạch và thống nhất tiêu chí thi công là yếu tố quyết định.
      </p>
      <h3 id="xac-dinh-pham-vi" class="text-2xl font-bold text-revox-dark mt-8 mb-4">1. Xác định phạm vi thi công</h3>
      <p class="text-revox-dark/80 leading-relaxed mb-4">
        Cần phân định rõ các chi tiết cần đổi màu: Ghế da, táp-pi cửa, táp-lô nửa dưới, bệ tỳ tay trung tâm, ốp cột và trần nỉ. Các chi tiết nhựa đen chịu va đập như bậc cửa có thể giữ lại màu đen nguyên bản để tạo điểm nhấn tương phản.
      </p>
      <h3 id="chon-mau-phu-hop" class="text-2xl font-bold text-revox-dark mt-8 mb-4">2. Chọn tone màu phù hợp với ngoại thất và phong cách chủ xe</h3>
      <p class="text-revox-dark/80 leading-relaxed mb-4">
        Những tone màu được ưa chuộng nhất hiện nay gồm: Nâu da bò Saddle Brown (sang trọng, ấm cúng), Kem be Silk Beige (không gian thoáng đãng), Đỏ rượu Bordeaux Red (thể thao, cá tính) và Cam Hermes cá tính.
      </p>
      <h3 id="tieu-chuan-ban-giao" class="text-2xl font-bold text-revox-dark mt-8 mb-4">3. Tiêu chuẩn bàn giao và độ bền liên kết</h3>
      <p class="text-revox-dark/80 leading-relaxed">
        Lớp sơn mới phải ăn sâu vào chân bám vật liệu, không bị bong rộp khi phơi nắng, không làm bít tắc quạt thông gió của ghế và được bảo hành độ bền màu lên đến 3 - 5 năm.
      </p>
    `
  }
];
