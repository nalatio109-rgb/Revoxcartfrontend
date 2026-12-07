export const productPriceTable = [
  {
    category: "Sơn da ô tô cao cấp",
    items: [
      { name: "REVOX LeatherCoat Pro (Sơn da Nappa gốc nước)", pack250: "380.000đ", pack500: "680.000đ", pack1000: "1.250.000đ", pack5000: "5.500.000đ", note: "Đủ 12 màu OEM hoặc pha màu theo VIN xe" },
      { name: "REVOX Nano Matte Topcoat (Khóa bảo vệ mờ satin)", pack250: "320.000đ", pack500: "580.000đ", pack1000: "1.050.000đ", pack5000: "4.600.000đ", note: "Kháng mài mòn, chống bóng dầu mồ hôi" },
      { name: "REVOX Leather Primer Ultra (Lót tăng bám dính)", pack250: "290.000đ", pack500: "520.000đ", pack1000: "950.000đ", pack5000: "4.200.000đ", note: "Thẩm thấu sâu vào sợi collagen" }
    ]
  },
  {
    category: "Sơn nhựa & Phục hồi táp-lô",
    items: [
      { name: "REVOX PlasticGrain OEM (Sơn nhựa sần nội thất)", pack250: "--", pack500: "590.000đ", pack1000: "1.080.000đ", pack5000: "4.800.000đ", note: "Chuyên trị táp-lô dính nhờn, tạo hạt sần zin" },
      { name: "REVOX Plastic Adhesion Promoter (Lót kích bám PP/ABS)", pack250: "350.000đ (Chai xịt)", pack500: "--", pack1000: "920.000đ", pack5000: "4.100.000đ", note: "Khô nhanh 3 phút, bám dính siêu cấp" }
    ]
  },
  {
    category: "Dung dịch xử lý & Hóa chất chuyên dụng",
    items: [
      { name: "REVOX Sticky Meltdown Remover (Tẩy keo cao su dính)", pack250: "--", pack500: "450.000đ", pack1000: "790.000đ", pack5000: "3.400.000đ", note: "Phân rã cao su chảy dính trong 90 giây" },
      { name: "REVOX Leather Deep Cleanse (Làm sạch sâu da pH 6.8)", pack250: "--", pack500: "320.000đ", pack1000: "550.000đ", pack5000: "2.300.000đ", note: "Tạo bọt tuyết dày, không hại nỉ đệm" },
      { name: "REVOX Degreaser & Stripper (Tẩy màng sơn cũ & dầu mỡ)", pack250: "--", pack500: "320.000đ", pack1000: "580.000đ", pack5000: "2.500.000đ", note: "Bay hơi kiểm soát, mở lỗ chân lông da" },
      { name: "REVOX SoftTouch Conditioner (Kem dưỡng mềm da collagen)", pack250: "340.000đ", pack500: "590.000đ", pack1000: "1.050.000đ", pack5000: "--", note: "Chiết xuất collagen tự nhiên, chống khô nứt" }
    ]
  },
  {
    category: "Vật tư & Thiết bị thi công",
    items: [
      { name: "REVOX Precision Pro HVLP Gun (Béc 0.8mm)", pack250: "--", pack500: "--", pack1000: "2.850.000đ/Cây", pack5000: "--", note: "Thân nhôm mạ chrome, sương siêu mịn" },
      { name: "REVOX Elastic Leather Filler (Bột dẻo vá nứt da)", pack250: "360.000đ (Hũ 250g)", pack500: "650.000đ (500g)", pack1000: "1.150.000đ (1kg)", pack5000: "--", note: "Co giãn 350%, không co ngót nứt vỡ" },
      { name: "Bộ khuôn dập vân da Platinum RTV Matrix (8 mẫu)", pack250: "--", pack500: "--", pack1000: "1.650.000đ/Bộ", pack5000: "--", note: "Vân Nappa, Dakota, Porsche, Range Rover" }
    ]
  }
];

export const partnershipPackages = [
  {
    id: "starter",
    name: "Gói Khởi Đầu Workshop",
    target: "Dành cho xưởng nhỏ, thợ làm nghề mới bắt đầu",
    badge: "Phổ biến nhất",
    priceEstimate: "12.500.000đ",
    originalPrice: "15.800.000đ",
    desc: "Đầy đủ vật tư và hóa chất cốt lõi để tiếp nhận ngay các ca sửa chữa dặm vá ghế da, xử lý rạn nứt và táp-lô dính chảy.",
    features: [
      "01 Súng phun sơn mini REVOX Precision HVLP 0.8mm",
      "03 Chai sơn da LeatherCoat Pro 500ml (Đen, Nâu bò, Be)",
      "01 Chai lót da Leather Primer Ultra 500ml",
      "01 Chai phủ bóng mờ Nano Matte Topcoat 500ml",
      "01 Chai tẩy nhựa dính Sticky Meltdown Remover 500ml",
      "01 Hũ kem vá nứt dẻo Elastic Leather Filler 250g",
      "Bộ 4 mẫu khuôn dập vân da thông dụng",
      "Khóa chuyển giao kỹ thuật trực tuyến 1-1 + Tài liệu SOP"
    ],
    highlight: false
  },
  {
    id: "studio-pro",
    name: "Gói Detailing Studio Pro",
    target: "Dành cho trung tâm chăm sóc xe cao cấp",
    badge: "Khuyên dùng xe sang",
    priceEstimate: "28.000.000đ",
    originalPrice: "35.000.000đ",
    desc: "Giải pháp toàn diện biến Studio của bạn thành điểm đến phục hồi nội thất chuyên nghiệp cho Mercedes, Porsche, BMW, Lexus.",
    features: [
      "02 Súng phun sơn mini HVLP chuyên biệt (Sơn màu + Topcoat)",
      "Bộ 12 tinh màu cơ bản REVOX Master Mix pha mọi mã màu",
      "Hệ thống hóa chất làm sạch, dưỡng mềm, tẩy màng cũ dung tích 1L",
      "02 Hũ kem vá nứt đàn hồi Elastic Filler 500g",
      "Bộ khuôn dập vân da đầy đủ 8 mẫu xe sang + Hợp chất lấy dấu tại chỗ",
      "02 Chai sơn nhựa sần táp-lô PlasticGrain OEM 1L",
      "Đào tạo trực tiếp 2 ngày tại REVOX Training Center hoặc tại xưởng",
      "Chứng nhận đối tác ủy quyền REVOX Partner Studio",
      "Hỗ trợ kỹ thuật pha màu 24/7 qua video call"
    ],
    highlight: true
  },
  {
    id: "garage-master",
    name: "Gói Garage Toàn Diện",
    target: "Dành cho xưởng dịch vụ lớn & chuỗi Garage",
    badge: "Giải pháp trọn gói",
    priceEstimate: "55.000.000đ",
    originalPrice: "68.000.000đ",
    desc: "Thiết lập trạm phục hồi nội thất quy mô công nghiệp với sản lượng cao, chiết khấu vật tư cấp Tổng Đại Lý và bảo trợ thương hiệu.",
    features: [
      "Bộ trạm pha màu vi tính tự động kèm cân tiểu ly điện tử 0.01g",
      "Toàn bộ hóa chất, sơn màu dung tích can lớn 5L tiết kiệm 35% chi phí",
      "04 Súng phun sơn HVLP chuyên dụng và phụ kiện lọc khí",
      "Bộ dụng cụ tháo lắp nội thất chuyên dụng chống trầy",
      "Đào tạo chuyển giao tay nghề cho tối đa 4 kỹ thuật viên của Garage",
      "Setup quy trình tiếp nhận, báo giá và kiểm định chất lượng 10 điểm",
      "Độc quyền khu vực phân phối và hưởng chính sách đại lý cấp 1",
      "Bảo hành vật tư và cam kết hoàn vốn trong 45 ngày"
    ],
    highlight: false
  }
];

export const quoteProcessSteps = [
  {
    step: "01",
    title: "Tiếp Nhận Yêu Cầu",
    desc: "Chuyên viên REVOX ghi nhận thông tin nhu cầu, dòng xe hoặc quy mô xưởng của quý khách."
  },
  {
    step: "02",
    title: "Tư Vấn Định Lượng Kỹ Thuật",
    desc: "Kỹ sư phân tích định mức vật tư tiêu hao phù hợp nhất với ngân sách và công suất hoạt động."
  },
  {
    step: "03",
    title: "Gửi Bảng Báo Giá Chi Tiết (15 Phút)",
    desc: "Gửi báo giá chính xác kèm chính sách chiết khấu đối tác, quà tặng và tài liệu kỹ thuật qua Zalo/Email."
  },
  {
    step: "04",
    title: "Giao Hàng & Chuyển Giao Quy Trình",
    desc: "Giao hàng hỏa tốc toàn quốc, kèm video hướng dẫn hoặc chuyên viên kỹ thuật hỗ trợ trực tiếp tại xưởng."
  }
];

