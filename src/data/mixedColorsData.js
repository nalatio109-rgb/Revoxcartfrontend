export const MIXED_COLOR_GROUPS = [
  { id: 'all', name: 'Tất cả', dot: '#C91F2C' },
  { id: 'oem', name: 'Màu hãng xe', dot: '#17202D' },
  { id: 'white-beige', name: 'Trắng & Be', dot: '#DECBA8' },
  { id: 'gray-black', name: 'Xám & Đen', dot: '#5E646B' },
  { id: 'brown', name: 'Nâu & Cognac', dot: '#8E5332' },
  { id: 'red-pink', name: 'Đỏ & Hồng', dot: '#B32433' },
  { id: 'orange-yellow', name: 'Cam & Vàng', dot: '#EA8C2D' },
  { id: 'green-mint', name: 'Xanh lá & Mint', dot: '#3E7A56' },
  { id: 'blue-purple', name: 'Xanh dương & Tím', dot: '#2A4B7C' }
];

export const mixedColorsData = [
  // RV-22001P -> RV-22040P (Màu hãng xe - Ảnh 1)
  { code: 'RV-22001P', name: 'Trắng ngà BMW5', hex: '#DDD6CE', group: 'white-beige', isOem: true },
  { code: 'RV-22002P', name: 'Be xám BMW7', hex: '#BFB5AC', group: 'white-beige', isOem: true },
  { code: 'RV-22003P', name: 'Trắng mây Range Rover', hex: '#D0D0CE', group: 'white-beige', isOem: true },
  { code: 'RV-22004P', name: 'Xám sáng Buick', hex: '#BABBB9', group: 'gray-black', isOem: true },
  { code: 'RV-22005P', name: 'Xám trắng Buick', hex: '#C2C5C6', group: 'gray-black', isOem: true },

  { code: 'RV-22006P', name: 'Be nhạt XPeng', hex: '#CBC5BE', group: 'white-beige', isOem: true },
  { code: 'RV-22007P', name: 'Xám sage Cayenne', hex: '#8A8C86', group: 'gray-black', isOem: true },
  { code: 'RV-22008P', name: 'Be xám Song PLUS', hex: '#BDB6AD', group: 'white-beige', isOem: true },
  { code: 'RV-22009P', name: 'Be vàng Audi', hex: '#D2BD93', group: 'white-beige', isOem: true },
  { code: 'RV-22010P', name: 'Trắng kem Macaron', hex: '#F4ECDD', group: 'white-beige', isOem: true },

  { code: 'RV-22011P', name: 'Be đào Audi', hex: '#CBA27E', group: 'white-beige', isOem: true },
  { code: 'RV-22012P', name: 'Be lanh Alphard', hex: '#EEDBB6', group: 'white-beige', isOem: true },
  { code: 'RV-22013P', name: 'Cam nâu XPeng', hex: '#E0884E', group: 'orange-yellow', isOem: true },
  { code: 'RV-22014P', name: 'Cam Velar', hex: '#F69A58', group: 'orange-yellow', isOem: true },
  { code: 'RV-22015P', name: 'Nâu tan Jaguar', hex: '#DE7F59', group: 'brown', isOem: true },

  { code: 'RV-22016P', name: 'Cam Maybach', hex: '#FA5E35', group: 'orange-yellow', isOem: true },
  { code: 'RV-22017P', name: 'Cam đỏ Dolphin', hex: '#DB502C', group: 'orange-yellow', isOem: true },
  { code: 'RV-22018P', name: 'Cam truffle BMW', hex: '#A56147', group: 'brown', isOem: true },
  { code: 'RV-22019P', name: 'Nâu caramel Lexus', hex: '#A66F45', group: 'brown', isOem: true },
  { code: 'RV-22020P', name: 'Cam đất Audi', hex: '#94492C', group: 'brown', isOem: true },

  { code: 'RV-22021P', name: 'Cam nâu BMW8', hex: '#AE6637', group: 'brown', isOem: true },
  { code: 'RV-22022P', name: 'Nâu cam Lexus', hex: '#8B4D30', group: 'brown', isOem: true },
  { code: 'RV-22023P', name: 'Nâu be Song PLUS', hex: '#8A634C', group: 'brown', isOem: true },
  { code: 'RV-22024P', name: 'Nâu Maserati', hex: '#8A543E', group: 'brown', isOem: true },
  { code: 'RV-22025P', name: 'Be hồng Sihao', hex: '#B59286', group: 'white-beige', isOem: true },

  { code: 'RV-22026P', name: 'Nâu đỏ BMW3', hex: '#634141', group: 'brown', isOem: true },
  { code: 'RV-22027P', name: 'Nâu sâu Audi', hex: '#62432D', group: 'brown', isOem: true },
  { code: 'RV-22028P', name: 'Đỏ rượu Evoque', hex: '#5C2C3C', group: 'red-pink', isOem: true },
  { code: 'RV-22029P', name: 'Nâu đen Audi', hex: '#4B413F', group: 'brown', isOem: true },
  { code: 'RV-22030P', name: 'Đỏ nâu Lexus', hex: '#5D151A', group: 'red-pink', isOem: true },

  { code: 'RV-22031P', name: 'Đỏ trầm BMW3', hex: '#9B4240', group: 'red-pink', isOem: true },
  { code: 'RV-22032P', name: 'Đỏ đất Mercedes', hex: '#BD756B', group: 'red-pink', isOem: true },
  { code: 'RV-22033P', name: 'Đỏ Bentley', hex: '#DF453B', group: 'red-pink', isOem: true },
  { code: 'RV-22034P', name: 'Đỏ XPeng', hex: '#E3453B', group: 'red-pink', isOem: true },
  { code: 'RV-22035P', name: 'Đỏ AMG', hex: '#D64245', group: 'red-pink', isOem: true },

  { code: 'RV-22036P', name: 'Đỏ Lincoln', hex: '#DC4B3F', group: 'red-pink', isOem: true },
  { code: 'RV-22037P', name: 'Đỏ Macan', hex: '#B02E44', group: 'red-pink', isOem: true },
  { code: 'RV-22038P', name: 'Đỏ Changan', hex: '#A41634', group: 'red-pink', isOem: true },
  { code: 'RV-22039P', name: 'Cam Range Rover', hex: '#DF2212', group: 'orange-yellow', isOem: true },
  { code: 'RV-22040P', name: 'Đỏ Lexus', hex: '#CC000A', group: 'red-pink', isOem: true },

  // RV-22041P -> RV-22080P (Ảnh 2)
  { code: 'RV-22041P', name: 'Đỏ Wuling', hex: '#AF040B', group: 'red-pink', isOem: true },
  { code: 'RV-22042P', name: 'Vàng xanh Macaron', hex: '#E6DC78', group: 'orange-yellow', isOem: true },
  { code: 'RV-22043P', name: 'Vàng chanh Sihao', hex: '#E8E323', group: 'orange-yellow', isOem: true },
  { code: 'RV-22044P', name: 'Vàng sáng Macaron', hex: '#FED430', group: 'orange-yellow', isOem: true },
  { code: 'RV-22045P', name: 'Vàng Nano EV', hex: '#FCE036', group: 'orange-yellow', isOem: true },

  { code: 'RV-22046P', name: 'Vàng kem Wuling', hex: '#FBD252', group: 'orange-yellow', isOem: true },
  { code: 'RV-22047P', name: 'Mint avocado Macaron', hex: '#94BA9D', group: 'green-mint', isOem: true },
  { code: 'RV-22048P', name: 'Xanh lá Dolphin', hex: '#419B26', group: 'green-mint', isOem: true },
  { code: 'RV-22049P', name: 'Xanh aqua Lumin', hex: '#71D2E2', group: 'green-mint', isOem: true },
  { code: 'RV-22050P', name: 'Mint ngọc Vito', hex: '#50CDD2', group: 'green-mint', isOem: true },

  { code: 'RV-22051P', name: 'Xanh ngọc Vito', hex: '#00C4A7', group: 'green-mint', isOem: true },
  { code: 'RV-22052P', name: 'Xanh phấn Nano EV', hex: '#A5BBD1', group: 'blue-purple', isOem: true },
  { code: 'RV-22053P', name: 'Xanh denim Dolphin', hex: '#5B7C9F', group: 'blue-purple', isOem: true },
  { code: 'RV-22054P', name: 'Xanh sáng Little Ant', hex: '#7795B3', group: 'blue-purple', isOem: true },
  { code: 'RV-22055P', name: 'Xanh tím Velar', hex: '#6C6E91', group: 'blue-purple', isOem: true },

  { code: 'RV-22056P', name: 'Xanh Cayenne', hex: '#4B6384', group: 'blue-purple', isOem: true },
  { code: 'RV-22057P', name: 'Xanh Audi R8', hex: '#4A597A', group: 'blue-purple', isOem: true },
  { code: 'RV-22058P', name: 'Xanh Bentley', hex: '#3E5272', group: 'blue-purple', isOem: true },
  { code: 'RV-22059P', name: 'Xanh đậm Mercedes', hex: '#23375B', group: 'blue-purple', isOem: true },
  { code: 'RV-22060P', name: 'Xanh navy Buick', hex: '#1B3162', group: 'blue-purple', isOem: true },

  { code: 'RV-22061P', name: 'Xanh navy Infiniti', hex: '#222F56', group: 'blue-purple', isOem: true },
  { code: 'RV-22062P', name: 'Xanh midnight Lincoln', hex: '#2A3346', group: 'blue-purple', isOem: true },
  { code: 'RV-22063P', name: 'Xanh đen Macaron', hex: '#213044', group: 'blue-purple', isOem: true },
  { code: 'RV-22064P', name: 'Xanh đen Song PLUS', hex: '#2C2E39', group: 'gray-black', isOem: true },
  { code: 'RV-22065P', name: 'Xám xanh Song PLUS', hex: '#4A4E53', group: 'gray-black', isOem: true },

  { code: 'RV-22066P', name: 'Đen Alphard', hex: '#383B40', group: 'gray-black', isOem: true },
  { code: 'RV-22067P', name: 'Đen Evoque', hex: '#191918', group: 'gray-black', isOem: true },
  { code: 'RV-22068P', name: 'Hồng Neta', hex: '#F3B4BE', group: 'red-pink', isOem: true },
  { code: 'RV-22069P', name: 'Hồng Macaron', hex: '#FBA7B4', group: 'red-pink', isOem: true },
  { code: 'RV-22070P', name: 'Hồng Sihao', hex: '#D88393', group: 'red-pink', isOem: true },

  { code: 'RV-22071P', name: 'Hồng nude QQ', hex: '#CFA4A6', group: 'red-pink', isOem: true },
  { code: 'RV-22072P', name: 'Tím hồng Dolphin', hex: '#AA8B98', group: 'blue-purple', isOem: true },
  { code: 'RV-22073P', name: 'Trắng sứ', hex: '#EAE8E2', group: 'white-beige', isOem: false },
  { code: 'RV-22074P', name: 'Trắng băng', hex: '#E4E8E9', group: 'white-beige', isOem: false },
  { code: 'RV-22075P', name: 'Trắng sữa', hex: '#EAE2D6', group: 'white-beige', isOem: false },

  { code: 'RV-22076P', name: 'Trắng ngà', hex: '#DFD5BF', group: 'white-beige', isOem: false },
  { code: 'RV-22077P', name: 'Trắng phấn', hex: '#DFDCD5', group: 'white-beige', isOem: false },
  { code: 'RV-22078P', name: 'Trắng vỏ sò', hex: '#DFD1C6', group: 'white-beige', isOem: false },
  { code: 'RV-22079P', name: 'Trắng lanh', hex: '#D4CEBE', group: 'white-beige', isOem: false },
  { code: 'RV-22080P', name: 'Trắng khói', hex: '#D2D5D0', group: 'white-beige', isOem: false },

  // RV-22081P -> RV-22120P (Ảnh 3)
  { code: 'RV-22081P', name: 'Be sáng', hex: '#D9C5A8', group: 'white-beige', isOem: false },
  { code: 'RV-22082P', name: 'Be kem', hex: '#DFC59C', group: 'white-beige', isOem: false },
  { code: 'RV-22083P', name: 'Be cát', hex: '#C8B08F', group: 'white-beige', isOem: false },
  { code: 'RV-22084P', name: 'Be champagne', hex: '#CCB596', group: 'white-beige', isOem: false },
  { code: 'RV-22085P', name: 'Be hồng', hex: '#C9ABA0', group: 'white-beige', isOem: false },

  { code: 'RV-22086P', name: 'Be mật ong', hex: '#BE9D70', group: 'white-beige', isOem: false },
  { code: 'RV-22087P', name: 'Be nude', hex: '#BC9F8D', group: 'white-beige', isOem: false },
  { code: 'RV-22088P', name: 'Be đậm', hex: '#A88C6D', group: 'white-beige', isOem: false },
  { code: 'RV-22089P', name: 'Greige sáng', hex: '#C5BFB5', group: 'white-beige', isOem: false },
  { code: 'RV-22090P', name: 'Greige trung tính', hex: '#B4ABA0', group: 'white-beige', isOem: false },

  { code: 'RV-22091P', name: 'Greige ấm', hex: '#B2A190', group: 'white-beige', isOem: false },
  { code: 'RV-22092P', name: 'Greige lạnh', hex: '#A0A29F', group: 'gray-black', isOem: false },
  { code: 'RV-22093P', name: 'Taupe nhạt', hex: '#AC9C90', group: 'brown', isOem: false },
  { code: 'RV-22094P', name: 'Taupe nấm', hex: '#998B80', group: 'brown', isOem: false },
  { code: 'RV-22095P', name: 'Taupe đậm', hex: '#807166', group: 'brown', isOem: false },

  { code: 'RV-22096P', name: 'Greige đá', hex: '#8E8880', group: 'gray-black', isOem: false },
  { code: 'RV-22097P', name: 'Xám sương', hex: '#D3D5D2', group: 'gray-black', isOem: false },
  { code: 'RV-22098P', name: 'Xám bạc thường', hex: '#BFC2C4', group: 'gray-black', isOem: false },
  { code: 'RV-22099P', name: 'Xám trung tính', hex: '#979A99', group: 'gray-black', isOem: false },
  { code: 'RV-22100P', name: 'Xám ấm', hex: '#A09A91', group: 'gray-black', isOem: false },

  { code: 'RV-22101P', name: 'Xám lạnh', hex: '#929BA3', group: 'gray-black', isOem: false },
  { code: 'RV-22102P', name: 'Xám đá', hex: '#767B7E', group: 'gray-black', isOem: false },
  { code: 'RV-22103P', name: 'Xám graphite', hex: '#4C5053', group: 'gray-black', isOem: false },
  { code: 'RV-22104P', name: 'Đen than', hex: '#282C30', group: 'gray-black', isOem: false },
  { code: 'RV-22105P', name: 'Nâu camel sáng', hex: '#C49C6F', group: 'brown', isOem: false },

  { code: 'RV-22106P', name: 'Nâu camel', hex: '#B3885A', group: 'brown', isOem: false },
  { code: 'RV-22107P', name: 'Caramel mật', hex: '#B58246', group: 'brown', isOem: false },
  { code: 'RV-22108P', name: 'Caramel rang', hex: '#A46A3C', group: 'brown', isOem: false },
  { code: 'RV-22109P', name: 'Cognac sáng', hex: '#B9784B', group: 'brown', isOem: false },
  { code: 'RV-22110P', name: 'Cognac cổ điển', hex: '#985A34', group: 'brown', isOem: false },

  { code: 'RV-22111P', name: 'Nâu yên ngựa', hex: '#885334', group: 'brown', isOem: false },
  { code: 'RV-22112P', name: 'Cognac đậm', hex: '#76402A', group: 'brown', isOem: false },
  { code: 'RV-22113P', name: 'Nâu latte', hex: '#A3866E', group: 'brown', isOem: false },
  { code: 'RV-22114P', name: 'Nâu mocha', hex: '#8D715E', group: 'brown', isOem: false },
  { code: 'RV-22115P', name: 'Nâu hạt dẻ', hex: '#7A4E36', group: 'brown', isOem: false },

  { code: 'RV-22116P', name: 'Nâu óc chó', hex: '#634A3B', group: 'brown', isOem: false },
  { code: 'RV-22117P', name: 'Nâu chocolate', hex: '#52372C', group: 'brown', isOem: false },
  { code: 'RV-22118P', name: 'Nâu cà phê', hex: '#43352B', group: 'brown', isOem: false },
  { code: 'RV-22119P', name: 'Nâu espresso', hex: '#342B26', group: 'brown', isOem: false },
  { code: 'RV-22120P', name: 'Nâu đen', hex: '#262120', group: 'brown', isOem: false },

  // RV-22121P -> RV-22160P (Ảnh 4)
  { code: 'RV-22121P', name: 'Đỏ đô sáng', hex: '#89464E', group: 'red-pink', isOem: false },
  { code: 'RV-22122P', name: 'Đỏ rượu', hex: '#72313B', group: 'red-pink', isOem: false },
  { code: 'RV-22123P', name: 'Đỏ Bordeaux', hex: '#602A33', group: 'red-pink', isOem: false },
  { code: 'RV-22124P', name: 'Đỏ oxblood', hex: '#4D2225', group: 'red-pink', isOem: false },
  { code: 'RV-22125P', name: 'Đỏ mận', hex: '#5B3141', group: 'red-pink', isOem: false },

  { code: 'RV-22126P', name: 'Đỏ nâu', hex: '#6E392E', group: 'red-pink', isOem: false },
  { code: 'RV-22127P', name: 'Đỏ anh đào trầm', hex: '#852D3D', group: 'red-pink', isOem: false },
  { code: 'RV-22128P', name: 'Đỏ đô đen', hex: '#3C2127', group: 'red-pink', isOem: false },
  { code: 'RV-22129P', name: 'Đỏ tươi', hex: '#BD252F', group: 'red-pink', isOem: false },
  { code: 'RV-22130P', name: 'Đỏ scarlet', hex: '#C64030', group: 'red-pink', isOem: false },

  { code: 'RV-22131P', name: 'Đỏ ruby', hex: '#9D283E', group: 'red-pink', isOem: false },
  { code: 'RV-22132P', name: 'Đỏ gạch', hex: '#A44E3D', group: 'red-pink', isOem: false },
  { code: 'RV-22133P', name: 'Đỏ đất', hex: '#955C48', group: 'red-pink', isOem: false },
  { code: 'RV-22134P', name: 'Đỏ terracotta', hex: '#BA6548', group: 'red-pink', isOem: false },
  { code: 'RV-22135P', name: 'Đỏ san hô', hex: '#D36B63', group: 'red-pink', isOem: false },

  { code: 'RV-22136P', name: 'Đỏ son đậm', hex: '#9E2B26', group: 'red-pink', isOem: false },
  { code: 'RV-22137P', name: 'Hồng phấn', hex: '#E1C0C4', group: 'red-pink', isOem: false },
  { code: 'RV-22138P', name: 'Hồng nude', hex: '#C6A39B', group: 'red-pink', isOem: false },
  { code: 'RV-22139P', name: 'Hồng đất', hex: '#AE8480', group: 'red-pink', isOem: false },
  { code: 'RV-22140P', name: 'Hồng đào', hex: '#E2B4A1', group: 'red-pink', isOem: false },

  { code: 'RV-22141P', name: 'Hồng hoa hồng', hex: '#C8929D', group: 'red-pink', isOem: false },
  { code: 'RV-22142P', name: 'Hồng khói', hex: '#AA969C', group: 'red-pink', isOem: false },
  { code: 'RV-22143P', name: 'Hồng mauve', hex: '#A17182', group: 'red-pink', isOem: false },
  { code: 'RV-22144P', name: 'Hồng berry', hex: '#A35A73', group: 'red-pink', isOem: false },
  { code: 'RV-22145P', name: 'Cam đào nhạt', hex: '#ECC39E', group: 'orange-yellow', isOem: false },

  { code: 'RV-22146P', name: 'Cam mơ', hex: '#E2A97A', group: 'orange-yellow', isOem: false },
  { code: 'RV-22147P', name: 'Cam san hô', hex: '#D47F60', group: 'orange-yellow', isOem: false },
  { code: 'RV-22148P', name: 'Cam tươi', hex: '#E07932', group: 'orange-yellow', isOem: false },
  { code: 'RV-22149P', name: 'Cam bí ngô', hex: '#C67B39', group: 'orange-yellow', isOem: false },
  { code: 'RV-22150P', name: 'Cam cháy', hex: '#AA5A32', group: 'orange-yellow', isOem: false },

  { code: 'RV-22151P', name: 'Cam đồng thường', hex: '#A46A4A', group: 'orange-yellow', isOem: false },
  { code: 'RV-22152P', name: 'Cam đất đậm', hex: '#88533B', group: 'orange-yellow', isOem: false },
  { code: 'RV-22153P', name: 'Vàng kem', hex: '#E6D39D', group: 'orange-yellow', isOem: false },
  { code: 'RV-22154P', name: 'Vàng bơ', hex: '#E3C67A', group: 'orange-yellow', isOem: false },
  { code: 'RV-22155P', name: 'Vàng cát', hex: '#CCB174', group: 'orange-yellow', isOem: false },

  { code: 'RV-22156P', name: 'Vàng mật ong', hex: '#C59A43', group: 'orange-yellow', isOem: false },
  { code: 'RV-22157P', name: 'Vàng đất', hex: '#B48844', group: 'orange-yellow', isOem: false },
  { code: 'RV-22158P', name: 'Vàng mustard', hex: '#A48836', group: 'orange-yellow', isOem: false },
  { code: 'RV-22159P', name: 'Vàng nghệ', hex: '#CAA432', group: 'orange-yellow', isOem: false },
  { code: 'RV-22160P', name: 'Vàng olive', hex: '#858043', group: 'orange-yellow', isOem: false },

  // RV-22161P -> RV-22200P (Ảnh 5)
  { code: 'RV-22161P', name: 'Mint sữa', hex: '#D3E1D4', group: 'green-mint', isOem: false },
  { code: 'RV-22162P', name: 'Mint nhạt', hex: '#BAD5C2', group: 'green-mint', isOem: false },
  { code: 'RV-22163P', name: 'Mint bạc hà', hex: '#94C4A8', group: 'green-mint', isOem: false },
  { code: 'RV-22164P', name: 'Mint lạnh', hex: '#A6D7D0', group: 'green-mint', isOem: false },
  { code: 'RV-22165P', name: 'Mint xám', hex: '#AABBB0', group: 'green-mint', isOem: false },

  { code: 'RV-22166P', name: 'Mint sage', hex: '#A3B8A2', group: 'green-mint', isOem: false },
  { code: 'RV-22167P', name: 'Mint ngọc', hex: '#7DB7AA', group: 'green-mint', isOem: false },
  { code: 'RV-22168P', name: 'Mint đậm', hex: '#639C89', group: 'green-mint', isOem: false },
  { code: 'RV-22169P', name: 'Xanh sage nhạt', hex: '#B9C3A3', group: 'green-mint', isOem: false },
  { code: 'RV-22170P', name: 'Xanh sage', hex: '#93A080', group: 'green-mint', isOem: false },

  { code: 'RV-22171P', name: 'Xanh olive', hex: '#7E8654', group: 'green-mint', isOem: false },
  { code: 'RV-22172P', name: 'Xanh rêu', hex: '#69744F', group: 'green-mint', isOem: false },
  { code: 'RV-22173P', name: 'Xanh lá cổ điển', hex: '#4F7A52', group: 'green-mint', isOem: false },
  { code: 'RV-22174P', name: 'Xanh lá chai', hex: '#345B49', group: 'green-mint', isOem: false },
  { code: 'RV-22175P', name: 'Xanh rừng', hex: '#30483B', group: 'green-mint', isOem: false },

  { code: 'RV-22176P', name: 'Xanh avocado', hex: '#A3B474', group: 'green-mint', isOem: false },
  { code: 'RV-22177P', name: 'Xanh trời nhạt', hex: '#B9CEDD', group: 'blue-purple', isOem: false },
  { code: 'RV-22178P', name: 'Xanh da trời', hex: '#86B3CC', group: 'blue-purple', isOem: false },
  { code: 'RV-22179P', name: 'Xanh denim', hex: '#60829F', group: 'blue-purple', isOem: false },
  { code: 'RV-22180P', name: 'Xanh slate', hex: '#6D7E8A', group: 'blue-purple', isOem: false },

  { code: 'RV-22181P', name: 'Xanh cobalt', hex: '#345C94', group: 'blue-purple', isOem: false },
  { code: 'RV-22182P', name: 'Xanh midnight', hex: '#30435B', group: 'blue-purple', isOem: false },
  { code: 'RV-22183P', name: 'Xanh navy', hex: '#28384A', group: 'blue-purple', isOem: false },
  { code: 'RV-22184P', name: 'Xanh đen', hex: '#232C36', group: 'blue-purple', isOem: false },
  { code: 'RV-22185P', name: 'Xanh aqua nhạt', hex: '#C6DFDA', group: 'green-mint', isOem: false },

  { code: 'RV-22186P', name: 'Xanh ngọc sáng', hex: '#90C4BD', group: 'green-mint', isOem: false },
  { code: 'RV-22187P', name: 'Xanh turquoise', hex: '#64AEB0', group: 'green-mint', isOem: false },
  { code: 'RV-22188P', name: 'Xanh teal', hex: '#4B8989', group: 'green-mint', isOem: false },
  { code: 'RV-22189P', name: 'Xanh ngọc lá', hex: '#548E7E', group: 'green-mint', isOem: false },
  { code: 'RV-22190P', name: 'Xanh petrol', hex: '#3C656C', group: 'blue-purple', isOem: false },

  { code: 'RV-22191P', name: 'Xanh teal xám', hex: '#7D9292', group: 'blue-purple', isOem: false },
  { code: 'RV-22192P', name: 'Xanh ngọc đậm', hex: '#335351', group: 'green-mint', isOem: false },
  { code: 'RV-22193P', name: 'Tím lavender nhạt', hex: '#CFC5D6', group: 'blue-purple', isOem: false },
  { code: 'RV-22194P', name: 'Tím lilac', hex: '#B4A1C2', group: 'blue-purple', isOem: false },
  { code: 'RV-22195P', name: 'Tím oải hương', hex: '#9E8AB0', group: 'blue-purple', isOem: false },

  { code: 'RV-22196P', name: 'Tím khói', hex: '#8B828E', group: 'blue-purple', isOem: false },
  { code: 'RV-22197P', name: 'Tím mauve trầm', hex: '#8A677A', group: 'blue-purple', isOem: false },
  { code: 'RV-22198P', name: 'Tím violet', hex: '#77538C', group: 'blue-purple', isOem: false },
  { code: 'RV-22199P', name: 'Tím mận', hex: '#624455', group: 'blue-purple', isOem: false },
  { code: 'RV-22200P', name: 'Tím đêm', hex: '#3C3649', group: 'blue-purple', isOem: false }
];
