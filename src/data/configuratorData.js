/**
 * Car Interior Studio - Configuration & Data Structure
 * REVOX 3D Automotive Interior Configurator
 */

export const CATEGORIES = [
  { id: 'seats', label: 'Ghế da', componentId: 'driverSeat', icon: 'Armchair' },
  { id: 'dashboard', label: 'Táp-lô', componentId: 'dashboard', icon: 'Gauge' },
  { id: 'doors', label: 'Táp-li cửa', componentId: 'doorPanels', icon: 'DoorClosed' },
  { id: 'steering', label: 'Vô lăng', componentId: 'steeringWheel', icon: 'Disc' },
  { id: 'roof', label: 'Trần xe', componentId: 'headliner', icon: 'SunMedium' },
  { id: 'floor', label: 'Sàn xe', componentId: 'floorCarpeting', icon: 'Grid' },
  { id: 'trim', label: 'Chi tiết trang trí', componentId: 'decorativeTrims', icon: 'Sparkles' }
];

export const COMPONENTS = [
  {
    id: 'driverSeat',
    name: 'Ghế lái (Driver Seat)',
    category: 'seats',
    cameraPosition: [-0.65, 0.95, 0.45],
    cameraTarget: [-0.42, 0.45, -0.05],
    description: 'Ghế lái bọc da công thái học với đệm ôm hông thể thao và đỡ lưng'
  },
  {
    id: 'passengerSeat',
    name: 'Ghế phụ (Passenger Seat)',
    category: 'seats',
    cameraPosition: [0.65, 0.95, 0.45],
    cameraTarget: [0.42, 0.45, -0.05],
    description: 'Ghế hành khách phía trước tiêu chuẩn VIP'
  },
  {
    id: 'rearSeats',
    name: 'Hàng ghế sau (Rear Seats)',
    category: 'seats',
    cameraPosition: [0.0, 1.25, 1.3],
    cameraTarget: [0.0, 0.5, -0.95],
    description: 'Băng ghế sau tỷ lệ 60:40 kèm bệ tỳ tay gập trung tâm'
  },
  {
    id: 'dashboard',
    name: 'Bảng táp-lô (Dashboard)',
    category: 'dashboard',
    cameraPosition: [-0.05, 0.95, 0.75],
    cameraTarget: [0.0, 0.65, 0.55],
    description: 'Mặt táp-lô bọc da cao cấp kết hợp dải ốp vân trang trí'
  },
  {
    id: 'steeringWheel',
    name: 'Vô lăng thể thao (Steering Wheel)',
    category: 'steering',
    cameraPosition: [-0.42, 0.92, 0.48],
    cameraTarget: [-0.42, 0.72, 0.40],
    description: 'Vô lăng 3 chấu thể thao đáy phẳng D-cut với lẫy chuyển số'
  },
  {
    id: 'doorPanels',
    name: 'Táp-li cửa (Door Panels)',
    category: 'doors',
    cameraPosition: [-1.15, 0.85, 0.25],
    cameraTarget: [-0.92, 0.55, 0.05],
    description: 'Ốp da táp-li cửa trước và sau tích hợp bệ tỳ tay và dải LED viền'
  },
  {
    id: 'centreConsole',
    name: 'Bệ trung tâm (Centre Console)',
    category: 'trim',
    cameraPosition: [0.0, 1.05, 0.6],
    cameraTarget: [0.0, 0.45, 0.15],
    description: 'Cụm điều khiển trung tâm bọc da, cần số điện tử và khay đựng cốc'
  },
  {
    id: 'headliner',
    name: 'Trần xe (Headliner)',
    category: 'roof',
    cameraPosition: [0.0, 0.55, 0.1],
    cameraTarget: [0.0, 1.35, -0.1],
    description: 'Trần xe bọc nỉ da lộn Alcantara hoặc vải dạ dệt chống nóng'
  },
  {
    id: 'armrests',
    name: 'Bệ tỳ tay (Armrests)',
    category: 'seats',
    cameraPosition: [0.0, 0.9, 0.4],
    cameraTarget: [0.0, 0.52, 0.05],
    description: 'Tỳ tay trung tâm mở đôi cánh bướm và đệm tỳ tay 4 cánh cửa'
  },
  {
    id: 'floorCarpeting',
    name: 'Sàn xe & Thảm (Floor Carpeting)',
    category: 'floor',
    cameraPosition: [-0.3, 1.0, 0.7],
    cameraTarget: [-0.35, 0.1, 0.1],
    description: 'Sàn xe đúc khuôn 3D với thảm trải nhung dày dặn có logo REVOX thêu'
  }
];

export const LEATHER_COLORS = [
  { id: 'black', name: 'Black', hex: '#171717', family: 'Black / Grey', finish: 'Satin Matte' },
  { id: 'jet-black', name: 'Jet Black', hex: '#252525', family: 'Black / Grey', finish: 'Deep Matte' },
  { id: 'charcoal', name: 'Charcoal', hex: '#454545', family: 'Black / Grey', finish: 'Semi-Gloss' },
  { id: 'graphite', name: 'Graphite', hex: '#555454', family: 'Black / Grey', finish: 'Satin Matte' },
  { id: 'ash-grey', name: 'Ash Grey', hex: '#85827C', family: 'Neutral', finish: 'Smooth Natural' },
  { id: 'stone-grey', name: 'Stone Grey', hex: '#AAA69E', family: 'Neutral', finish: 'OEM Matte' },
  { id: 'ivory', name: 'Ivory', hex: '#E9E1D2', family: 'Beige', finish: 'Luxury Warm' },
  { id: 'cream', name: 'Cream', hex: '#E5D6BA', family: 'Beige', finish: 'Semi-Aniline' },
  { id: 'beige', name: 'Beige', hex: '#C9B18D', family: 'Beige', finish: 'Classic OEM' },
  { id: 'camel', name: 'Camel', hex: '#A8794F', family: 'Brown', finish: 'Warm Natural' },
  { id: 'cognac', name: 'Cognac', hex: '#955D3B', family: 'Brown', finish: 'Rich Saddle' },
  { id: 'chocolate-brown', name: 'Chocolate Brown', hex: '#50372D', family: 'Brown', finish: 'Deep Luxury' },
  { id: 'burgundy', name: 'Burgundy', hex: '#682D36', family: 'Red', finish: 'Wine Satin' },
  { id: 'wine-red', name: 'Wine Red', hex: '#762F39', family: 'Red', finish: 'Sport Gloss' },
  { id: 'navy', name: 'Navy', hex: '#25374A', family: 'Blue / Green', finish: 'Deep Ocean' },
  { id: 'forest-green', name: 'Forest Green', hex: '#35483C', family: 'Blue / Green', finish: 'Heritage British' }
];

export const COLOR_FAMILIES = [
  'Tất cả',
  'Neutral',
  'Black / Grey',
  'Brown',
  'Beige',
  'Red',
  'Blue / Green'
];

export const MATERIALS = [
  {
    id: 'nappa',
    name: 'Da Nappa',
    tag: 'Premium Luxury',
    desc: 'Da tự nhiên nguyên tấm hảo hạng, hạt vân siêu mịn, sờ chạm êm ái đàn hồi cao.',
    category: 'Da thật cao cấp',
    roughness: 0.38,
    metalness: 0.05,
    clearcoat: 0.15,
    bumpScale: 0.02,
    textureType: 'nappa',
    priceAddition: 14500000,
    badge: 'Khuyên Dùng'
  },
  {
    id: 'nappa-semi-aniline',
    name: 'Da Nappa Semi-Aniline',
    tag: 'Ultra Luxury',
    desc: 'Lớp nhuộm aniline tự nhiên giữ trọn vân da nguyên bản, bề mặt bán mờ mượt mà.',
    category: 'Da thật siêu cấp',
    roughness: 0.42,
    metalness: 0.03,
    clearcoat: 0.1,
    bumpScale: 0.025,
    textureType: 'semi-aniline',
    priceAddition: 18500000,
    badge: 'VIP Flagship'
  },
  {
    id: 'microfiber',
    name: 'Da Microfiber',
    tag: 'Hi-Tech Durability',
    desc: 'Da sợi tổng hợp công nghệ nano vi sợi, bề mặt đồng nhất, chống trầy xước và bền bỉ.',
    category: 'Da sợi nhân tạo',
    roughness: 0.45,
    metalness: 0.02,
    clearcoat: 0.05,
    bumpScale: 0.015,
    textureType: 'microfiber',
    priceAddition: 9800000,
    badge: 'Bền Nhất'
  },
  {
    id: 'pu',
    name: 'Da PU',
    tag: 'Flexible & Clean',
    desc: 'Da nhân tạo phủ polyurethane cao cấp, hạt vân sắc nét, dễ lau chùi, đa dạng màu sắc.',
    category: 'Da công nghệ tổng hợp',
    roughness: 0.5,
    metalness: 0.05,
    clearcoat: 0.2,
    bumpScale: 0.03,
    textureType: 'pu',
    priceAddition: 6500000,
    badge: 'Tiết Kiệm'
  },
  {
    id: 'industrial',
    name: 'Da công nghiệp',
    tag: 'Automotive Grade',
    desc: 'Cấu trúc dệt vân da công nghiệp chịu nhiệt độ cao, thích hợp khí hậu nhiệt đới nắng nóng.',
    category: 'Vật liệu nội thất tiêu chuẩn',
    roughness: 0.55,
    metalness: 0.04,
    clearcoat: 0.08,
    bumpScale: 0.035,
    textureType: 'industrial',
    priceAddition: 7200000,
    badge: 'Tiêu Chuẩn'
  },
  {
    id: 'alcantara',
    name: 'Da lộn Alcantara',
    tag: 'Sport & Racing',
    desc: 'Vật liệu da lộn sang trọng của xe thể thao, bề mặt mờ chống trượt tay lái và cách âm.',
    category: 'Vật liệu siêu xe',
    roughness: 0.85,
    metalness: 0.01,
    clearcoat: 0.0,
    bumpScale: 0.04,
    textureType: 'alcantara',
    priceAddition: 16800000,
    badge: 'Thể Thao'
  },
  {
    id: 'leather-fabric',
    name: 'Da phối vải',
    tag: 'Contemporary Design',
    desc: 'Sự kết hợp giữa da cao cấp ở viền ôm và vải dệt thể thao thoáng khí ở lòng ghế.',
    category: 'Phối phong cách hiện đại',
    roughness: 0.6,
    metalness: 0.02,
    clearcoat: 0.05,
    bumpScale: 0.05,
    textureType: 'fabric',
    priceAddition: 11200000,
    badge: 'Hiện Đại'
  }
];

export const STITCHING_COLORS = [
  { id: 'white', name: 'White', hex: '#FFFFFF' },
  { id: 'black', name: 'Black', hex: '#1C1C1E' },
  { id: 'beige', name: 'Beige', hex: '#D6C7AE' },
  { id: 'red', name: 'Red', hex: '#E02424' },
  { id: 'burgundy', name: 'Burgundy', hex: '#7E1D2D' },
  { id: 'orange', name: 'Orange', hex: '#F97316' },
  { id: 'yellow', name: 'Yellow', hex: '#EAB308' },
  { id: 'blue', name: 'Blue', hex: '#2563EB' },
  { id: 'grey', name: 'Grey', hex: '#9CA3AF' }
];

export const STITCHING_STYLES = [
  {
    id: 'standard',
    name: 'Standard Stitch',
    desc: 'Đường may chỉ đơn mảnh tinh tế, phong cách cổ điển nguyên bản OEM.',
    previewIcon: 'Line',
    priceAddition: 0
  },
  {
    id: 'double',
    name: 'Double Stitch',
    desc: 'Đường may chỉ đôi song song đối xứng, tăng độ chịu lực mép ghế.',
    previewIcon: 'Columns',
    priceAddition: 800000
  },
  {
    id: 'diamond',
    name: 'Diamond Stitch',
    desc: 'Họa tiết trần trám quả trám sang trọng phong cách Bentley/Maybach.',
    previewIcon: 'Diamond',
    priceAddition: 2800000,
    badge: 'Hot'
  },
  {
    id: 'cross',
    name: 'Cross Stitch',
    desc: 'Mũi may chữ X đan chéo thủ công sắc sảo trên viền đệm và táp-li.',
    previewIcon: 'X',
    priceAddition: 1500000
  },
  {
    id: 'sport',
    name: 'Sport Stitch',
    desc: 'Đường may khí động học gợn sóng nhấn viền lưng ghế xe thể thao.',
    previewIcon: 'Activity',
    priceAddition: 2200000
  }
];

export const DASHBOARD_FINISHES = [
  { id: 'piano-black', name: 'Piano Black', desc: 'Sơn đen bóng gương sang trọng sâu thẳm', hex: '#0B0C0E', roughness: 0.1, metalness: 0.2, clearcoat: 1.0, type: 'gloss' },
  { id: 'carbon-fiber', name: 'Carbon Fiber', desc: 'Vân sợi carbon dệt 2x2 thể thao siêu nhẹ', hex: '#1C1E22', roughness: 0.25, metalness: 0.4, clearcoat: 0.9, type: 'carbon' },
  { id: 'brushed-alu', name: 'Brushed Aluminium', desc: 'Nhôm phay xước công nghệ hàng không', hex: '#C0C5CC', roughness: 0.35, metalness: 0.85, clearcoat: 0.2, type: 'metal' },
  { id: 'dark-wood', name: 'Dark Wood', desc: 'Gỗ óc chó đen Walnut vân sọc quý phái', hex: '#2B1E16', roughness: 0.4, metalness: 0.05, clearcoat: 0.6, type: 'wood' },
  { id: 'natural-wood', name: 'Natural Wood', desc: 'Gỗ sồi mộc tự nhiên tông ấm Scandinavian', hex: '#785338', roughness: 0.5, metalness: 0.02, clearcoat: 0.3, type: 'wood' },
  { id: 'matte-black', name: 'Matte Black', desc: 'Đen mờ nhung chống chói nắng kính lái', hex: '#1E2024', roughness: 0.7, metalness: 0.08, clearcoat: 0.0, type: 'matte' }
];

export const DECORATIVE_ACCENTS = [
  { id: 'chrome', name: 'Chrome', hex: '#E2E8F0', roughness: 0.08, metalness: 0.95 },
  { id: 'black-chrome', name: 'Black Chrome', hex: '#334155', roughness: 0.15, metalness: 0.9 },
  { id: 'satin-silver', name: 'Satin Silver', hex: '#CBD5E1', roughness: 0.3, metalness: 0.8 },
  { id: 'gold', name: 'Champagne Gold', hex: '#D4AF37', roughness: 0.2, metalness: 0.85 },
  { id: 'dark-titanium', name: 'Dark Titanium', hex: '#475569', roughness: 0.25, metalness: 0.75 }
];

export const AMBIENT_LIGHTING_COLORS = [
  { id: 'ice-blue', name: 'Ice Blue', hex: '#00E5FF', glow: '#00E5FF' },
  { id: 'warm-white', name: 'Warm White', hex: '#FFF2D6', glow: '#FFE8B2' },
  { id: 'red', name: 'Neon Red', hex: '#FF2A3B', glow: '#FF1744' },
  { id: 'purple', name: 'Ultra Violet', hex: '#B026FF', glow: '#D500F9' },
  { id: 'amber', name: 'Luxury Amber', hex: '#FF9500', glow: '#FF9100' },
  { id: 'green', name: 'Electric Green', hex: '#00E676', glow: '#00E676' }
];

export const STEERING_MATERIALS = [
  { id: 'smooth-nappa', name: 'Da Nappa Mịn', desc: 'Cầm nắm êm ái, bọc viền may thủ công' },
  { id: 'perforated', name: 'Da Nappa Đục Lỗ', desc: 'Thoát khí bàn tay, phong cách BMW M / AMG' },
  { id: 'alcantara-sport', name: 'Alcantara Thể Thao', desc: 'Độ bám vô lăng đỉnh cao khi vào cua' },
  { id: 'carbon-trim', name: 'Ốp Vành Carbon', desc: 'Gù thể thao 2 đầu và vát đáy carbon bóng' }
];

export const DEFAULT_CONFIGURATION = {
  driverSeat: {
    color: '#955D3B', // Cognac
    material: 'nappa',
    stitchingColor: '#FFFFFF',
    stitchingStyle: 'diamond'
  },
  passengerSeat: {
    color: '#955D3B',
    material: 'nappa',
    stitchingColor: '#FFFFFF',
    stitchingStyle: 'diamond'
  },
  rearSeats: {
    color: '#955D3B',
    material: 'nappa',
    stitchingColor: '#FFFFFF',
    stitchingStyle: 'diamond'
  },
  dashboard: {
    color: '#252525', // Jet Black
    material: 'nappa',
    finish: 'carbon-fiber',
    stitchingColor: '#E02424',
    stitchingStyle: 'double'
  },
  steeringWheel: {
    color: '#171717',
    material: 'perforated',
    finish: 'carbon-fiber',
    stitchingColor: '#E02424',
    stitchingStyle: 'sport'
  },
  doorPanels: {
    color: '#955D3B',
    material: 'nappa',
    finish: 'carbon-fiber',
    stitchingColor: '#FFFFFF',
    stitchingStyle: 'double'
  },
  centreConsole: {
    color: '#252525',
    material: 'nappa',
    finish: 'carbon-fiber',
    stitchingColor: '#E02424',
    stitchingStyle: 'double'
  },
  headliner: {
    color: '#171717', // Black Alcantara
    material: 'alcantara'
  },
  armrests: {
    color: '#955D3B',
    material: 'nappa',
    stitchingColor: '#FFFFFF',
    stitchingStyle: 'double'
  },
  floorCarpeting: {
    color: '#171717',
    pipingColor: '#E02424'
  },
  accentTrim: 'dark-titanium',
  ambientLighting: 'ice-blue'
};

export const BASE_VEHICLE_PRICE = 28000000; // 28,000,000 VND gói nội thất tiêu chuẩn

