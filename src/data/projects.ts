export type ProjectCategory =
  | 'all'
  | 'product-packaging'
  | 'architecture-space'
  | 'culture-publishing'
  | 'travel-experience';

export type LayoutPattern =
  | 'asymmetric-split'
  | 'apothecary-seal'
  | 'botanical-centered'
  | 'brutalist-modular'
  | 'foil-framed'
  | 'swiss-grid'
  | 'alpine-horizon';

export interface ColorSwatch {
  name: string;
  hex: string;
  role: string;
  textOnSwatch: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface LogoAnalysis {
  conceptTitle: string;
  symbolism: string;
  geometryRule: string;
  clearspaceRule: string;
  usageVariants: string[];
}

export interface LayoutAnalysis {
  title: string;
  gridSpec: string;
  hierarchy: string;
  whitespaceShare: string;
  columnsCount: string;
  focalAnchor: string;
  pattern: LayoutPattern;
}

export interface CollateralSpecs {
  contactEmail: string;
  contactPhone: string;
  studioAddress: string;
  stationeryTitle: string;
  letterheadHeadline: string;
  letterheadBody: string;
  packagingTitle: string;
  packagingSpec: string;
  bagAndBoxTitle: string;
  bagAndBoxSpec: string;
  digitalOrPrintTitle: string;
  editionTag: string;
  appWidgetLabel: string;
  appWidgetValue: string;
  appCtaLabel: string;
  uniformItemTitle: string;
  uniformMaterialSpec: string;
  signageTitle: string;
  signageSpec: string;
  posterHeadline: string;
  staffRoleLabel: string;
  tapeRepeatLabel: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  brandName: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  clientLocation: string;
  imagePath: string;
  imageAlt: string;
  collateralCaption: string;
  collateralSpecs: CollateralSpecs;
  artisticFontFamily: string;
  artisticFontName: string;
  artisticFontStyle: string;
  artisticFontTracking: string;
  artisticFontItalic?: boolean;
  specimenSample: string;
  palette: {
    surface: string;
    surfaceElevated: string;
    ink: string;
    inkMuted: string;
    accent: string;
    inkOnAccent: string;
    border: string;
  };
  swatches: ColorSwatch[];
  logoAnalysis: LogoAnalysis;
  layoutAnalysis: LayoutAnalysis;
  summary: string;
  challenge: string;
  direction: string;
  deliverables: string[];
  metrics: ProjectMetric[];
}

export const CATEGORY_FILTERS: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'Tất cả (07)' },
  { id: 'product-packaging', label: 'Sản phẩm & Bao bì' },
  { id: 'architecture-space', label: 'Kiến trúc & Vật liệu' },
  { id: 'culture-publishing', label: 'Văn hóa & Ấn phẩm' },
  { id: 'travel-experience', label: 'Du lịch & Trải nghiệm' },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'skycamping',
    index: '01',
    brandName: 'SKYCAMPING ADVENTURE',
    tagline: 'Du lịch cắm trại cao nguyên',
    category: 'travel-experience',
    categoryLabel: 'Du lịch & Trải nghiệm',
    year: '2026',
    clientLocation: 'Mộc Châu — Sơn La',
    imagePath: './src/assets/images/skycamping_studio_kit_1796495568984.jpg',
    imageAlt: 'Bình giữ nhiệt và hộp chào mừng',
    collateralCaption: '',
    collateralSpecs: {
      contactEmail: 'hanhtrinh@skycamping.vn',
      contactPhone: '+84 212 386 7200',
      studioAddress: 'Rừng Thông Bản Áng, Đông Sang, Mộc Châu, Sơn La',
      stationeryTitle: 'Thẻ thành viên & Thẻ treo hành lý du lịch',
      letterheadHeadline: 'Cẩm nang an toàn cung đường & Lịch trình săn mây',
      letterheadBody: 'Tuyến cắm trại nghỉ dưỡng cao nguyên ở độ cao 1.450m giữa đồi chè xanh ngát, rừng thông Bản Áng và biển mây sáng sớm Mộc Châu, thiết kế cân bằng giữa khám phá thiên nhiên và tiện nghi tinh gọn.',
      packagingTitle: 'Bảng định danh kim loại & Thẻ độ cao',
      packagingSpec: 'Nhôm sơn tĩnh điện xanh trời 1.5mm · Khắc tọa độ khu trại',
      bagAndBoxTitle: 'Hộp kit chào mừng & Bộ dụng cụ dã ngoại',
      bagAndBoxSpec: 'Carton ép lì 1200gsm · Bình giữ nhiệt xanh thông',
      digitalOrPrintTitle: 'Ứng dụng bản đồ cung đường & Đặt lều trực tuyến',
      editionTag: 'Mùa săn mây 2026 · Mộc Châu',
      appWidgetLabel: 'Tọa độ bãi trại cao nguyên',
      appWidgetValue: '1.450m · Biển mây 05:30',
      appCtaLabel: 'Đặt lịch cắm trại & Lịch trình',
      uniformItemTitle: 'Áo nỉ dã ngoại xanh thông & Túi đeo vải canvas trời mây',
      uniformMaterialSpec: 'Cotton nỉ 340gsm · Túi ripstop chống ẩm',
      signageTitle: 'Biển cột chỉ dẫn cung đường & Áp phích sảnh đón khách',
      signageSpec: 'Thép sơn xanh 3mm · Khung nhôm in ảnh thực tế',
      posterHeadline: 'Chạm tầng mây đại ngàn giữa thảo nguyên Mộc Châu',
      staffRoleLabel: 'Hướng dẫn viên bản địa · Mộc Châu',
      tapeRepeatLabel: 'SKYCAMPING ADVENTURE · SCP MOC CHAU EXPEDITION',
    },
    artisticFontFamily: "'Quicksand', sans-serif",
    artisticFontName: 'Quicksand',
    artisticFontStyle: 'Nét bo tròn mềm mại, thoáng đãng',
    artisticFontTracking: '-0.01em',
    specimenSample: 'Săn mây trên đỉnh đại ngàn giữa trời xanh.',
    palette: {
      surface: '#ECF4F6',
      surfaceElevated: '#DCE9EE',
      ink: '#0F3931',
      inkMuted: '#2C564D',
      accent: '#0369A1',
      inkOnAccent: '#F8FCFE',
      border: 'rgba(15, 57, 49, 0.16)',
    },
    swatches: [
      { name: 'Mây', hex: '#ECF4F6', role: 'Nền chính & Giấy cẩm nang', textOnSwatch: '#0F3931' },
      { name: 'Bầu Trời', hex: '#0369A1', role: 'Bầu trời & Điểm nhấn nhận diện', textOnSwatch: '#F8FCFE' },
      { name: 'Rừng Thông', hex: '#0F3931', role: 'Rừng thông, Chữ chính & Khung chỉ dẫn', textOnSwatch: '#ECF4F6' },
    ],
    logoAnalysis: {
      conceptTitle: 'Biểu trưng chữ nghệ thuật SCP',
      symbolism:
        'Ba chữ S-C-P đại diện cho tên thương hiệu, uốn mềm như lối mòn thảo nguyên, vòm mây từ chữ P.',
      geometryRule:
        'Dựng chỉ từ 4 nét cong đồng độ dày với đầu nét bo tròn thân thiện, chân chữ hoàn toàn thoáng sạch để tập trung ánh nhìn hướng lên vòm trời cao nguyên, sắc nét ở mọi tỷ lệ in ấn.',
      clearspaceRule: 'Vùng an toàn tối thiểu xung quanh bằng bề dày một nét chữ S-C-P.',
      usageVariants: [
        'In nổi sắc nét trên hộp chào đón và bình giữ nhiệt đồng bộ',
        'Thêu đồng bộ bên ngực trái áo nỉ hướng dẫn viên và mặt túi vải dã ngoại',
        'Tích hợp làm dấu hiệu định vị trên cột chỉ dẫn cung đường và bản đồ số 3D',
      ],
    },
    layoutAnalysis: {
      title: 'Bố cục chân trời địa hình phân tầng',
      gridSpec: 'Khối tọa độ kỹ thuật & Đường chân trời ngang',
      hierarchy:
        'Thanh tọa độ độ cao 1.450m Mộc Châu mở đầu ở đỉnh khung, nhường khoảng thở rộng cho tên SKYCAMPING ADVENTURE bằng Quicksand bo tròn mềm mại kết hợp ảnh thực tế trước khi dẫn xuống điểm nhấn màu xanh bầu trời.',
      whitespaceShare: '44%',
      columnsCount: 'Đa phân khu',
      focalAnchor: 'Khối chữ nghệ thuật SCP vươn vòm mây',
      pattern: 'alpine-horizon',
    },
    summary:
      'Xây dựng toàn diện bản sắc thương hiệu, biểu trưng SCP và hệ thống ứng dụng thực địa cho doanh nghiệp du lịch trải nghiệm — glamping cao nguyên SKYCAMPING ADVENTURE.',
    challenge:
      'Thị trường du lịch cắm trại thường dùng hình ảnh lều tam giác rập khuôn hoặc phông chữ cứng nhắc thiếu hơi thở thiên nhiên. SKYCAMPING ADVENTURE cần một nhận diện mềm mại, tối giản chuẩn hãng du lịch trải nghiệm hiện đại.',
    direction:
      'Biến thể 3 chữ cái SCP theo dòng chảy mềm mại kết hợp cùng phông chữ Quicksand hiện đại, đặt trên bảng màu Mây — Bầu Trời — Rừng Thông tạo cảm giác tự do và thư thái.',
    deliverables: [
      'Biểu trưng chữ nghệ thuật SCP & Cẩm nang nhận diện',
      'Bộ kit chào đón dã ngoại & Bình giữ nhiệt đồng bộ',
      'Hệ thống thẻ thành viên, thẻ hành lý & Cẩm nang cung đường',
      'Biển chỉ dẫn khu trại, đồng phục hướng dẫn viên & App đặt lịch',
    ],
    metrics: [
      { value: '2.400+', label: 'Lượt khách trải nghiệm mùa săn mây đầu tiên' },
      { value: '96%', label: 'Tỷ lệ nhận diện biểu trưng SCP trên mạng xã hội' },
      { value: '04', label: 'Điểm cắm trại cao nguyên áp dụng đồng bộ' },
    ],
  },
  {
    id: 'khora',
    index: '02',
    brandName: 'KHORA',
    tagline: 'Loa điêu khắc gốm thủ công & Hệ thống nhận diện tối giản',
    category: 'product-packaging',
    categoryLabel: 'Sản phẩm & Bao bì',
    year: '2025',
    clientLocation: 'TP. Hồ Chí Minh',
    imagePath: './src/assets/images/khora_clean_studio_v2_1796154365886.jpg',
    imageAlt: 'Loa không dây gốm đen nhám KHORA và hộp cứng đen trên phiến đá bazan',
    collateralCaption: 'Hệ thống nhận diện KHORA đồng bộ một biểu trưng duy nhất trên hộp cứng, túi đựng sản phẩm, danh thiếp cotton đen, thẻ nhôm seri và tiêu đề thư kỹ thuật.',
    collateralSpecs: {
      contactEmail: 'studio@khora-audio.vn',
      contactPhone: '+84 28 3910 8801',
      studioAddress: '42 Thảo Điền, TP. Thủ Đức, TP.HCM',
      stationeryTitle: 'Thẻ bảo hành & Danh thiếp cotton đen 600gsm',
      letterheadHeadline: 'Chứng nhận hiệu chuẩn âm học nguyên khối',
      letterheadBody: 'Mỗi thân loa KHORA được nung ở 1.240°C tại xưởng gốm Bình Dương và đo đáp tuyến tần số độc lập trước khi đóng gói.',
      packagingTitle: 'Tem nhôm khắc laser & Thẻ niêm phong hộp',
      packagingSpec: 'Nhôm anod hóa 1.2mm · Khắc mã lô sản xuất',
      bagAndBoxTitle: 'Hộp cứng âm thanh & Túi vải boutique đen',
      bagAndBoxSpec: 'Carton đen nhuộm xơ 1200gsm · In lụa cam nhiệt lò',
      digitalOrPrintTitle: 'Giao diện ứng dụng KHORA Acoustic',
      editionTag: 'Phiên bản 01 · Kèm số seri',
      appWidgetLabel: 'Đáp tuyến phòng nghe',
      appWidgetValue: '38 Hz – 22 kHz',
      appCtaLabel: 'Hiệu chỉnh âm thanh',
      uniformItemTitle: 'Áo thun xưởng gốm & Túi vải kỹ thuật viên',
      uniformMaterialSpec: 'Cotton 280gsm đen bazan · Thêu logo ngực trái',
      signageTitle: 'Biển hộp thép đen sơn tĩnh điện mặt tiền',
      signageSpec: 'Thép 3mm · Chữ & biểu trưng cắt CNC phát sáng gián tiếp',
      posterHeadline: 'Âm thanh điêu khắc từ đất nung nguyên khối',
      staffRoleLabel: 'Kỹ sư âm học · Xưởng Thảo Điền',
      tapeRepeatLabel: 'KHORA AUDIO · ĐÓNG GÓI CHỐNG SỐC',
    },
    artisticFontFamily: "'Unbounded', sans-serif",
    artisticFontName: 'Unbounded',
    artisticFontStyle: 'Hình khối vị lai rộng, góc cạnh điêu khắc',
    artisticFontTracking: '-0.03em',
    specimenSample: 'Âm vang từ đất nung nguyên khối.',
    palette: {
      surface: '#111214',
      surfaceElevated: '#1C1E22',
      ink: '#F7F7F5',
      inkMuted: '#B4B7BF',
      accent: '#FF4D1C',
      inkOnAccent: '#111214',
      border: 'rgba(247, 247, 245, 0.14)',
    },
    swatches: [
      { name: 'Đá Bazan', hex: '#111214', role: 'Nền chính & Vỏ gốm', textOnSwatch: '#F7F7F5' },
      { name: 'Cam Nhiệt Lò', hex: '#FF4D1C', role: 'Điểm nhấn nhận diện', textOnSwatch: '#111214' },
      { name: 'Sứ Mộc', hex: '#F7F7F5', role: 'Chữ & Thông số kỹ thuật', textOnSwatch: '#111214' },
    ],
    logoAnalysis: {
      conceptTitle: 'Buồng cộng hưởng bát giác mở & Tâm phát âm',
      symbolism:
        'Biểu trưng gồm khung bát giác hở hai khe thoát âm đối xứng theo phương ngang, ôm trọn vòng sóng âm và lõi tròn cam nhiệt lò đại diện cho củ loa phát âm và sức nóng lò nung.',
      geometryRule:
        'Dựng trên lưới vuông 8:8, hai vạch định vị trục đứng giúp căn tâm chuẩn xác khi dập chìm lên lưới loa và in lụa lên nắp hộp.',
      clearspaceRule: 'Vùng an toàn tối thiểu bằng 1/4 đường kính vòng tròn lõi.',
      usageVariants: [
        'Dập chìm sắc nét ngay chính diện mặt lưới loa gốm đen nhám',
        'In lụa hai màu Sứ Mộc — Cam Nhiệt Lò đồng nhất trên nắp hộp và túi vải',
        'Thu gọn làm biểu tượng ứng dụng điều khiển và tem seri kim loại',
      ],
    },
    layoutAnalysis: {
      title: 'Bố cục phân tách bất đối xứng 5:7',
      gridSpec: 'Lưới 12 cột · Tỷ lệ khối chữ/ảnh 5:7 · Đường gióng biên trái cứng',
      hierarchy:
        'Mắt người xem được dẫn từ thông số kỹ thuật mảnh ở góc trên trái, dừng lại tại khối tên KHORA dáng rộng, rồi trượt sang vùng ảnh sản phẩm lớn chiếm 58% diện tích khung hình.',
      whitespaceShare: '38%',
      columnsCount: '12 cột',
      focalAnchor: 'Khối ảnh loa gốm & Điểm tâm cam',
      pattern: 'asymmetric-split',
    },
    summary:
      'Xây dựng toàn bộ ngôn ngữ thương hiệu, kiểu dáng bề mặt gốm và hộp cứng bảo vệ cho dòng loa Hi-Fi không dây chế tác thủ công tại xưởng gốm Bình Dương.',
    challenge:
      'Thị trường thiết bị âm thanh thường bị thống trị bởi kim loại lạnh và đèn LED phô trương. KHORA cần một diện mạo thể hiện được sự tĩnh tại của vật liệu đất nung nhưng vẫn mang độ chính xác cơ khí.',
    direction:
      'Kết hợp font Unbounded dáng rộng như khối cộng hưởng âm thanh cùng bảng màu đen bazan tương phản gắt với sắc cam nhiệt lò nung, tạo cảm giác vừa nguyên bản vừa tiên phong.',
    deliverables: [
      'Chiến lược & Định vị thương hiệu',
      'Logo dập chìm trên thân gốm',
      'Thiết kế hộp cứng & Khuôn xốp bảo vệ',
      'Sổ hướng dẫn sử dụng & Thẻ bảo hành',
    ],
    metrics: [
      { value: '1.200', label: 'Sản phẩm đặt trước trong 3 tuần đầu' },
      { value: '+64%', label: 'Tỷ lệ nhận diện tại triển lãm Audio' },
      { value: '04', label: 'Hạng mục bao bì không nhựa' },
    ],
  },
  {
    id: 'vuon-suong',
    index: '03',
    brandName: 'VƯỜN SƯƠNG',
    tagline: 'Nước hoa thực vật cao nguyên & Hộp quà dập nổi thủ công',
    category: 'product-packaging',
    categoryLabel: 'Sản phẩm & Bao bì',
    year: '2025',
    clientLocation: 'Đà Lạt',
    imagePath: './src/assets/images/vuon_suong_clean_studio_v2_1796154367206.jpg',
    imageAlt: 'Chai nước hoa thủy tinh xanh rêu VƯỜN SƯƠNG nắp đồng thau cùng hộp giấy rêu thông đặt trên phiến đá',
    collateralCaption: 'Bộ nhận diện VƯỜN SƯƠNG đồng nhất ấn triện giọt sương — nhành thông trên nhãn chai, hộp ép kim đồng, túi boutique, que thử mùi và chứng từ A4.',
    collateralSpecs: {
      contactEmail: 'atelier@vuonsuong.vn',
      contactPhone: '+84 263 382 1904',
      studioAddress: '14 Đường Trần Hưng Đạo, Đà Lạt',
      stationeryTitle: 'Danh thiếp giấy dó ngà & Que thử hương',
      letterheadHeadline: 'Ghi chép chưng cất tinh dầu thông cao nguyên',
      letterheadBody: 'Chiết xuất chậm bằng hơi nước từ lá thông ba lá, rêu sồi và gỗ tuyết tùng thu hái sau cơn mưa sương buổi sớm tại Lâm Đồng.',
      packagingTitle: 'Thẻ hương dập nổi & Dấu sáp đồng thau',
      packagingSpec: 'Giấy bông 380gsm · Ép kim đồng thau',
      bagAndBoxTitle: 'Hộp nước hoa rêu thông & Túi giấy quai lụa',
      bagAndBoxSpec: 'Giấy mỹ thuật xanh rêu 350gsm · Ép nhũ vàng mờ',
      digitalOrPrintTitle: 'Phong bì thư nghiệm hương & Cẩm nang',
      editionTag: 'Mẻ chưng cất số 14 · Đà Lạt',
      appWidgetLabel: 'Tầng hương chủ đạo',
      appWidgetValue: 'Thông ba lá · Rêu đá · Tuyết tùng',
      appCtaLabel: 'Đặt lịch thử hương',
      uniformItemTitle: 'Tạp dề vải lanh điều chế & Túi tote thực vật',
      uniformMaterialSpec: 'Vải lanh thô 320gsm · Thêu chỉ đồng thau mờ',
      signageTitle: 'Biển hiệu đồng thau xước mờ gắn tường đá',
      signageSpec: 'Đồng thau 4mm ăn mòn hóa học · Chốt nổi 18mm',
      posterHeadline: 'Tinh dầu chưng cất từ rừng thông sương sớm',
      staffRoleLabel: 'Nghệ nhân điều hương · Đà Lạt',
      tapeRepeatLabel: 'VƯỜN SƯƠNG · BÀO CHẾ THỰC VẬT ĐÀ LẠT',
    },
    artisticFontFamily: "'Cormorant Garamond', serif",
    artisticFontName: 'Cormorant Garamond',
    artisticFontStyle: 'Serif cổ điển nét mảnh, nhịp điệu thi ca',
    artisticFontTracking: '0.02em',
    artisticFontItalic: true,
    specimenSample: 'Hơi thở rừng thông trong buổi sớm mai.',
    palette: {
      surface: '#13261B',
      surfaceElevated: '#1C3627',
      ink: '#F5F1E8',
      inkMuted: '#C5CEBE',
      accent: '#D9B36C',
      inkOnAccent: '#13261B',
      border: 'rgba(217, 179, 108, 0.25)',
    },
    swatches: [
      { name: 'Rêu Thông Đêm', hex: '#13261B', role: 'Thủy tinh & Hộp chính', textOnSwatch: '#F5F1E8' },
      { name: 'Đồng Thau Cổ', hex: '#D9B36C', role: 'Nắp chai & Ép kim', textOnSwatch: '#13261B' },
      { name: 'Giấy Dó Ngà', hex: '#F5F1E8', role: 'Nhãn giấy & Chữ', textOnSwatch: '#13261B' },
    ],
    logoAnalysis: {
      conceptTitle: 'Vòm thực vật kép & Giọt sương lá thông',
      symbolism:
        'Khung vòm bo tròn kép gợi nhớ đến nhãn lọ dược thảo cổ điển. Bên trong là giọt sương buổi sớm treo trên hai tầng nhánh thông chữ V đối xứng, biểu đạt tinh chất rừng cao nguyên.',
      geometryRule:
        'Tỷ lệ khung vòm dọc 3:4, góc mở lá thông 90° đồng nhất xuyên suốt từ nhãn chai 50ml đến hộp quà và danh thiếp.',
      clearspaceRule: 'Khoảng đệm xung quanh bằng đúng 1/2 bán kính cung vòm trên.',
      usageVariants: [
        'In sắc rêu thông trên nhãn giấy dó ngà mặt trước chai thủy tinh',
        'Ép kim vàng đồng thau trên nắp hộp cứng và túi giấy boutique',
        'Dấu sáp niêm phong phong bì thư nghiệm hương gửi khách hàng thân thiết',
      ],
    },
    layoutAnalysis: {
      title: 'Bố cục trục tâm bào chế cổ điển',
      gridSpec: 'Lưới đối xứng 1 trục tâm · Tỷ lệ nhãn 3:4 · Lề thở rộng xung quanh',
      hierarchy:
        'Toàn bộ yếu tố chữ và biểu trưng được neo thẳng hàng theo trục giữa, mô phỏng bố cục trang sách thảo mộc thế kỷ 19 để tạo cảm giác tĩnh lặng, đáng tin cậy.',
      whitespaceShare: '46%',
      columnsCount: '1 trục tâm',
      focalAnchor: 'Nhãn giấy ngà & Ấn triện giọt sương',
      pattern: 'apothecary-seal',
    },
    summary:
      'Bộ nhận diện và bao bì cho thương hiệu điều chế mùi hương thủ công từ tinh dầu thông, rêu đá và gỗ tuyết tùng bản địa.',
    challenge:
      'Truyền tải chất thơ ẩm ướt của rừng sương Đà Lạt qua xúc giác bao bì mà không rơi vào lối mòn mỹ phẩm thảo mộc đại trà.',
    direction:
      'Sử dụng Cormorant Garamond với các nét vát mảnh tinh tế, kỹ thuật dập nổi không mực họa tiết cành thông trên giấy mỹ thuật nhuộm xanh rêu sẫm, đối lập với ánh vàng đồng thau xước mờ.',
    deliverables: [
      'Hệ thống nhận diện & Nhãn chai nước hoa',
      'Minh họa thực vật dập nổi trên hộp cứng',
      'Thiết kế nắp đồng thau tiện CNC',
      'Bộ thẻ thử mùi & Túi giấy không cán màng',
    ],
    metrics: [
      { value: '18', label: 'Cửa hàng chọn lọc phân phối độc quyền' },
      { value: '3.4x', label: 'Tăng trưởng đơn hàng quà tặng cuối năm' },
      { value: '100%', label: 'Giấy tái chế & mực gốc thực vật' },
    ],
  },
  {
    id: 'tram-may',
    index: '04',
    brandName: 'TRẠM MÂY',
    tagline: 'Trà Ô Long ủ lạnh đóng chai & Bao bì quà tặng đương đại',
    category: 'product-packaging',
    categoryLabel: 'Sản phẩm & Bao bì',
    year: '2024',
    clientLocation: 'Bảo Lộc — Hà Nội',
    imagePath: './src/assets/images/tram_may_clean_studio_v2_1796154368344.jpg',
    imageAlt: 'Hai chai thủy tinh mờ trà ủ lạnh TRẠM MÂY xanh ngọc và hổ phách bên hộp xách giấy ngà và chén gốm',
    collateralCaption: 'Hệ thống nhận diện TRẠM MÂY giữ nguyên một ấn triện vuông bo góc thống nhất trên nhãn 2 dòng trà, hộp xách 2 chai, vòng lót ly và ấn phẩm quầy bar.',
    collateralSpecs: {
      contactEmail: 'chao@trammay.vn',
      contactPhone: '+84 24 3719 5520',
      studioAddress: '28 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội',
      stationeryTitle: 'Thẻ ghi chú hương trà & Bưu thiếp quầy bar',
      letterheadHeadline: 'Bảng phân tích hương vị Ô Long ủ lạnh 18 giờ',
      letterheadBody: 'Lá trà hái tay tại đồi cao 1.100m ở Bảo Lộc được ủ lạnh liên tục trong nước suối tinh khiết để giữ trọn hậu ngọt thanh mát.',
      packagingTitle: 'Vòng niêm phong cổ chai & Thẻ treo đôi',
      packagingSpec: 'Giấy ngà 320gsm · Mực đỏ chu sa Pantone',
      bagAndBoxTitle: 'Hộp xách 2 chai & Túi quà quai giấy xoắn',
      bagAndBoxSpec: 'Carton ngà không tẩy trắng · Ấn triện đỏ chu sa',
      digitalOrPrintTitle: 'Thực đơn quầy bar & Đế lót ly gốm',
      editionTag: 'Thu hoạch vụ Xuân · Bảo Lộc',
      appWidgetLabel: 'Thời gian ủ lạnh chuẩn',
      appWidgetValue: '18 giờ · Nước suối 4°C',
      appCtaLabel: 'Đặt bộ 6 chai ủ lạnh',
      uniformItemTitle: 'Áo sơ mi pha chế cổ tàu & Túi giữ nhiệt quầy trà',
      uniformMaterialSpec: 'Cotton linen mộc 240gsm · Túi giữ nhiệt 4°C',
      signageTitle: 'Đèn hộp tròn treo hiên gỗ',
      signageSpec: 'Mica sữa khuếch tán · Viền thép sơn Ngọc Lục Bảo',
      posterHeadline: 'Mười tám giờ ủ lạnh giữ trọn hậu ngọt đồi trà',
      staffRoleLabel: 'Nghệ nhân pha trà · Trạm Hoàn Kiếm',
      tapeRepeatLabel: 'TRẠM MÂY · TRÀ Ô LONG Ủ LẠNH BẢO LỘC',
    },
    artisticFontFamily: "'Chonburi', serif",
    artisticFontName: 'Chonburi',
    artisticFontStyle: 'Thư pháp điêu khắc đương đại, chân chữ uốn lượn',
    artisticFontTracking: '0.01em',
    specimenSample: 'Mười tám giờ ủ lạnh giữ trọn hương mây.',
    palette: {
      surface: '#F6F4EC',
      surfaceElevated: '#ECE8DC',
      ink: '#064E3B',
      inkMuted: '#36584D',
      accent: '#B91C1C',
      inkOnAccent: '#FAF9F5',
      border: 'rgba(6, 78, 59, 0.16)',
    },
    swatches: [
      { name: 'Sứ Trắng Ngà', hex: '#F6F4EC', role: 'Hộp xách & Nền trình bày', textOnSwatch: '#064E3B' },
      { name: 'Ngọc Lục Bảo', hex: '#064E3B', role: 'Nhãn trà xanh & Chữ chính', textOnSwatch: '#FAF9F5' },
      { name: 'Đỏ Chu Sa', hex: '#B91C1C', role: 'Nhãn hồng trà & Ấn triện', textOnSwatch: '#FAF9F5' },
    ],
    logoAnalysis: {
      conceptTitle: 'Mây & Ba búp trà non',
      symbolism:
        'Khung vuông bo góc kép, ôm gọn ba búp trà non vươn lên giữa những dải sóng mây Bảo Lộc đối xứng ở tầng trên và dưới.',
      geometryRule:
        'Khung triện tỷ lệ 1:1 bo góc 1/5 cạnh vuông, ba lá trà hội tụ trục tâm giúp biểu trưng không bị rối nét khi thu nhỏ xuống 20mm trên thẻ treo.',
      clearspaceRule: 'Khoảng trống tối thiểu xung quanh bằng chiều cao một búp trà.',
      usageVariants: [
        'Ấn triện hai màu Ngọc Lục Bảo — Đỏ Chu Sa trên mặt chính hộp xách giấy ngà',
        'Phiên bản đơn sắc tương ứng theo từng hương vị trên nhãn chai thủy tinh mờ',
        'In chuyển nhiệt sắc nét lên đế lót ly gốm và bưu thiếp quầy bar',
      ],
    },
    layoutAnalysis: {
      title: 'Bố cục đối xứng song hành 2 dòng hương',
      gridSpec: 'Lưới 2 khung song lập 6:6 · Khung nhãn viền mảnh cắt góc',
      hierarchy:
        'Đặt hai sắc thái đối lập (Ngọc Lục Bảo và Đỏ Chu Sa) đứng cạnh nhau trên nền Sứ Trắng, dẫn dắt người xem so sánh trực diện hương vị từ tên dòng trà tới con số 18 giờ ủ lạnh.',
      whitespaceShare: '42%',
      columnsCount: '2 khung song lập',
      focalAnchor: 'Nhãn cặp đối lập Xanh Ngọc / Đỏ Chu Sa',
      pattern: 'botanical-centered',
    },
    summary:
      'Tái định nghĩa trải nghiệm thưởng trà Ô Long truyền thống thành thức uống ủ lạnh đóng chai thủy tinh dành cho thế hệ đô thị mới.',
    challenge:
      'Tạo sự khác biệt rõ rệt giữa các dòng trà ủ lạnh trên kệ trưng bày, đồng thời tôn vinh nghệ thuật trà đạo Á Đông theo cách trẻ trung, tinh sạch.',
    direction:
      'Kiểu chữ Chonburi có độ tương phản nét dày-mỏng đầy kịch tính giúp tên thương hiệu nổi bật trên khung nhãn cổ điển cắt góc. Cặp màu đối lập Xanh Ngọc Lục Bảo và Đỏ Chu Sa trên nền Sứ Trắng tạo dấu ấn thị giác tức thì.',
    deliverables: [
      'Thiết kế kiểu chữ & Nhãn chai thủy tinh mờ',
      'Kết cấu hộp xách 2 chai không dùng keo dán',
      'Hệ thống biểu tượng lá trà & Ấn triện dòng sản phẩm',
      'Bộ ảnh thương mại & POSM tại quầy',
    ],
    metrics: [
      { value: '45.000', label: 'Chai tiêu thụ trong quý ra mắt' },
      { value: '02', label: 'Giải thưởng bao bì đồ uống khu vực' },
      { value: '+82%', label: 'Nhận diện thương hiệu trên kệ bán lẻ' },
    ],
  },
  {
    id: 'khoi-09',
    index: '05',
    brandName: 'KHỐI 09',
    tagline: 'Đèn kiến trúc bê tông đúc khuôn & Bộ ấn phẩm kỹ thuật',
    category: 'architecture-space',
    categoryLabel: 'Kiến trúc & Vật liệu',
    year: '2024',
    clientLocation: 'Đà Nẵng',
    imagePath: './src/assets/images/khoi_09_clean_studio_v2_1796154369422.jpg',
    imageAlt: 'Đèn bàn bê tông kiến trúc KHỐI 09 bên cạnh bìa hồ sơ than chì và thẻ mẫu vàng công nghiệp trên nền bê tông thô',
    collateralCaption: 'Bộ nhận diện KHỐI 09 đồng nhất khối chữ L công xôn và nêm sáng 45° xuyên suốt hồ sơ kiến trúc, phiếu mẫu vật liệu, danh thiếp, thẻ treo dệt và tài liệu kỹ thuật A4.',
    collateralSpecs: {
      contactEmail: 'duan@khoi09.vn',
      contactPhone: '+84 236 389 0909',
      studioAddress: '09 Bạch Đằng, Hải Châu, Đà Nẵng',
      stationeryTitle: 'Danh thiếp dập chìm & Phiếu thông số chiếu sáng',
      letterheadHeadline: 'Hồ sơ kỹ thuật chiếu sáng công trình nội thất',
      letterheadBody: 'Vỏ đèn đúc nguyên khối từ hỗn hợp xi măng mịn gia cường sợi thủy tinh, tích hợp mô-đun LED 2700K CRI > 95 bảo hành 5 năm.',
      packagingTitle: 'Thẻ treo dệt vàng & Bảng seri đồng bộ',
      packagingSpec: 'Thẻ vải dệt mật độ cao · Kẹp đinh tán đồng',
      bagAndBoxTitle: 'Thùng hộp vận chuyển & Bìa hồ sơ dự án B2B',
      bagAndBoxSpec: 'Vải lanh đen than · In lưới vàng công trường',
      digitalOrPrintTitle: 'Bìa hồ sơ bản vẽ kiến trúc A4',
      editionTag: 'Mã cấu kiện K09-A · Đúc khuôn',
      appWidgetLabel: 'Nhiệt màu mô-đun LED',
      appWidgetValue: '2700K · CRI 96+',
      appCtaLabel: 'Tải hồ sơ CAD / BIM',
      uniformItemTitle: 'Áo khoác công trình & Túi đựng bản vẽ A3',
      uniformMaterialSpec: 'Canvas chống thấm 420gsm · Nhãn dệt vàng phản quang',
      signageTitle: 'Biển bê tông đúc nổi gắn cột sảnh showroom',
      signageSpec: 'Bê tông sợi thủy tinh 25mm · Chèn thanh đồng & vàng mờ',
      posterHeadline: 'Kiến trúc ánh sáng từ bê tông đúc nguyên khối',
      staffRoleLabel: 'Kiến trúc sư dự án · Studio Đà Nẵng',
      tapeRepeatLabel: 'KHỐI 09 · VẬT LIỆU CHIẾU SÁNG KIẾN TRÚC',
    },
    artisticFontFamily: "'Big Shoulders Display', sans-serif",
    artisticFontName: 'Big Shoulders Display',
    artisticFontStyle: 'Chữ cô đặc cao vút phong cách áp phích công nghiệp',
    artisticFontTracking: '0.02em',
    specimenSample: 'Ánh sáng tạc từ khuôn đúc kiến trúc.',
    palette: {
      surface: '#1C1E22',
      surfaceElevated: '#272A30',
      ink: '#F4F4F6',
      inkMuted: '#B3B8C2',
      accent: '#FACC15',
      inkOnAccent: '#141518',
      border: 'rgba(244, 244, 246, 0.14)',
    },
    swatches: [
      { name: 'Xi Măng Than', hex: '#1C1E22', role: 'Bìa hồ sơ & Vật liệu thô', textOnSwatch: '#F4F4F6' },
      { name: 'Vàng Công Trường', hex: '#FACC15', role: 'Điểm nhấn kỹ thuật', textOnSwatch: '#141518' },
      { name: 'Phấn Trắng', hex: '#F4F4F6', role: 'Trang bản vẽ & Chữ', textOnSwatch: '#1C1E22' },
    ],
    logoAnalysis: {
      conceptTitle: 'Khối công xôn chữ L & Chùm sáng 45°',
      symbolism:
        'Chuyển thể trực tiếp kết cấu công xôn của đèn bàn bê tông đúc khuôn: khối chữ L kiến trúc vát cạnh ôm trọn tam giác chùm sáng vàng công nghiệp nghiêng 45° bên trong góc vuông.',
      geometryRule:
        'Dựng hoàn toàn trên lưới vuông với đường cắt chéo 45°, giữ nguyên một tỷ lệ hình học duy nhất trên mọi kích thước in ấn và khắc CNC.',
      clearspaceRule: 'Vùng bảo vệ bằng đúng bề rộng cột đứng của khối chữ L.',
      usageVariants: [
        'In sắc trắng — vàng công trường chính giữa bìa cứng hồ sơ dự án kiến trúc',
        'Phiên bản đơn sắc đen trên phiếu mẫu vật liệu màu vàng công nghiệp',
        'Khắc chìm kèm mã seri dưới đáy đèn bê tông và trên thẻ dệt sản phẩm',
      ],
    },
    layoutAnalysis: {
      title: 'Bố cục mô-đun bản vẽ kỹ thuật',
      gridSpec: 'Lưới Bento 12 cột 6 hàng · Ô bảng thông số chia ngăn hairline',
      hierarchy:
        'Cột trái phủ vàng công nghiệp đóng vai trò chỉ mục phân loại, trong khi các ô bên phải sắp xếp theo cấu trúc bảng kỹ thuật kiến trúc với cỡ chữ Big Shoulders Display vươn cao.',
      whitespaceShare: '28%',
      columnsCount: '12 cột × 6 hàng',
      focalAnchor: 'Cột chỉ mục Vàng Công Trường & Ảnh đèn khối',
      pattern: 'brutalist-modular',
    },
    summary:
      'Thiết kế nhận diện thương hiệu, hệ thống tài liệu kỹ thuật cho kiến trúc sư và ấn phẩm giới thiệu dòng đèn bê tông đúc nguyên khối.',
    challenge:
      'Biến vật liệu bê tông vốn thô ráp, nặng nề trở thành một thương hiệu chiếu sáng nội thất cao cấp được giới kiến trúc sư tin dùng.',
    direction:
      'Sử dụng font Big Shoulders Display vươn cao như cột trụ kết cấu, kết hợp bố cục lưới bản vẽ kỹ thuật và sắc vàng công nghiệp tương phản mạnh trên nền xám xi măng.',
    deliverables: [
      'Cẩm nang nhận diện thương hiệu (Brand Guidelines)',
      'Bộ hồ sơ dự án dành cho kiến trúc sư',
      'Danh thiếp dập chìm trên giấy cotton 600gsm',
      'Hệ thống tem nhãn thông số điện & Bao bì gỗ',
    ],
    metrics: [
      { value: '32', label: 'Văn phòng kiến trúc đặt hàng định kỳ' },
      { value: '14', label: 'Khách sạn boutique lắp đặt sản phẩm' },
      { value: '+110%', label: 'Yêu cầu báo giá dự án B2B sau 6 tháng' },
    ],
  },
  {
    id: 'dat-do',
    index: '06',
    brandName: 'ĐẤT ĐỎ',
    tagline: 'Sô-cô-la vùng Tây Nguyên',
    category: 'product-packaging',
    categoryLabel: 'Sản phẩm & Bao bì',
    year: '2024',
    clientLocation: 'Đắk Lắk',
    imagePath: './src/assets/images/dat_do_clean_studio_v2_1796154370596.jpg',
    imageAlt: 'Ba thanh sô-cô-la thủ công ĐẤT ĐỎ bọc giấy màu đất nung, nâu ca cao và kem mộc đặt trên khay gỗ óc chó cùng trái ca cao Đắk Lắk',
    collateralCaption: 'Hệ sinh thái nhận diện ĐẤT ĐỎ nhất quán biểu trưng thoi thổ cẩm — hạt ca cao trên ba dòng thanh 70%–75%–65%, hộp quà bazan, túi boutique và hồ sơ nông hộ.',
    collateralSpecs: {
      contactEmail: 'nongtrai@datdo-cacao.vn',
      contactPhone: '+84 262 395 4412',
      studioAddress: '18 Phan Chu Trinh, Buôn Ma Thuột',
      stationeryTitle: 'Thẻ câu chuyện nông hộ & Danh thiếp giấy gân',
      letterheadHeadline: 'Hồ sơ truy xuất nguồn gốc hạt ca cao Tây Nguyên',
      letterheadBody: 'Thu hoạch từ 12 vườn ca cao trồng xen canh dưới tán cây mắc ca ở độ cao 600m, lên men tự nhiên 6 ngày trong thùng gỗ sao.',
      packagingTitle: 'Đai giấy niêm phong thanh 70% & 75%',
      packagingSpec: 'Giấy gân mỹ thuật 250gsm · Ép nhũ đồng',
      bagAndBoxTitle: 'Hộp quà tuyển chọn & Túi giấy kraft Đắk Lắk',
      bagAndBoxSpec: 'Giấy gân bazan 320gsm · Ép nhũ san hô & kem',
      digitalOrPrintTitle: 'Thẻ xuất xứ nông trại Tây Nguyên',
      editionTag: 'Mùa vụ 2024 · Đất đỏ Bazan',
      appWidgetLabel: 'Vùng nguyên liệu đơn vùng',
      appWidgetValue: 'Độ cao 600m · Lên men 6 ngày',
      appCtaLabel: 'Khám phá mùa vụ 2024',
      uniformItemTitle: 'Tạp dề xưởng rang xay & Túi vải kraft cao cấp',
      uniformMaterialSpec: 'Vải bố nhuộm nâu ca cao · In chuyển nhiệt nhũ san hô',
      signageTitle: 'Biển gỗ óc chó khắc chìm & Khung đồng mặt tiền',
      signageSpec: 'Gỗ tự nhiên xử lý dầu · Biểu trưng đồng cắt CNC',
      posterHeadline: 'Hương vị nguyên bản từ đất đỏ bazan Tây Nguyên',
      staffRoleLabel: 'Chuyên gia rang xay · Buôn Ma Thuột',
      tapeRepeatLabel: 'ĐẤT ĐỎ · CA CAO ĐƠN VÙNG ĐẮK LẮK',
    },
    artisticFontFamily: "'Fraunces', serif",
    artisticFontName: 'Fraunces',
    artisticFontStyle: 'Serif đầy đặn, đường cong ấm áp thủ công',
    artisticFontTracking: '-0.02em',
    specimenSample: 'Vị nguyên bản từ vùng đất bazan màu mỡ.',
    palette: {
      surface: '#2A150F',
      surfaceElevated: '#3D2018',
      ink: '#FDF6EE',
      inkMuted: '#D6BFB4',
      accent: '#F47C5B',
      inkOnAccent: '#22100B',
      border: 'rgba(244, 124, 91, 0.24)',
    },
    swatches: [
      { name: 'Ca Cao Rang', hex: '#2A150F', role: 'Nền chính & Bao bì 75%', textOnSwatch: '#FDF6EE' },
      { name: 'San Hô Đất', hex: '#F47C5B', role: 'Bao bì 70% & Điểm nhấn', textOnSwatch: '#22100B' },
      { name: 'Kem Vani', hex: '#FDF6EE', role: 'Chữ & Nhãn xuất xứ', textOnSwatch: '#2A150F' },
    ],
    logoAnalysis: {
      conceptTitle: 'Hình thoi thổ cẩm & Lõi hạt ca cao tách đôi',
      symbolism:
        'Ba lớp hình thoi đồng tâm lồng nhau gợi họa tiết dệt thổ cẩm Tây Nguyên, hội tụ về hạt ca cao tách đôi ở tâm tượng trưng cho nguồn nguyên liệu vùng Đắk Lắk.',
      geometryRule:
        'Các cạnh xoay chuẩn góc 45° với khoảng hở đều giữa ba lớp khung.',
      clearspaceRule: 'Vùng bảo vệ bốn phía bằng 1/2 cạnh hình thoi lõi trung tâm.',
      usageVariants: [
        'Đặt đồng bộ tại tâm khung nhãn trên cả ba dòng thanh 70%, 75% và 65% ca cao',
        'Ép nhũ đồng trên hộp quà bazan, túi giấy và dấu niêm phong',
        'In đồng nhất trên thẻ truy xuất nông hộ và danh thiếp studio',
      ],
    },
    layoutAnalysis: {
      title: 'Bố cục khung viền đóng dấu thủ công',
      gridSpec: 'Khung 2 lớp đồng tâm · Trục dọc chia vùng xuất xứ & hàm lượng',
      hierarchy:
        'Đường khung kép dẫn mắt vào trung tâm nơi đặt tên vùng trồng và logo ép kim, phần chân bao bì neo chặt thông số hàm lượng ca cao bằng chữ Fraunces đậm.',
      whitespaceShare: '34%',
      columnsCount: 'Khung lồng 2 lớp',
      focalAnchor: 'Khung chữ tâm ép kim & Hoa văn góc',
      pattern: 'foil-framed',
    },
    summary:
      'Xây dựng câu chuyện thương hiệu và bộ bao bì giấy dập nổi lấy cảm hứng từ thổ nhưỡng đất đỏ bazan và hoa văn dệt thổ cẩm hình học.',
    challenge:
      'Đưa hạt ca cao lên men thủ công tại Đắk Lắk xuất hiện xứng tầm trên kệ đặc sản quốc tế mà vẫn giữ được hơi thở bản địa chân thực.',
    direction:
      'Kiểu chữ Fraunces mềm mại gợi sự tan chảy của bơ ca cao, kết hợp đường viền hình học khắc chìm và kỹ thuật ép nhũ đồng trên giấy gân mộc nhuộm màu đất đỏ.',
    deliverables: [
      'Đặt tên dòng sản phẩm & Phân loại hàm lượng ca cao',
      'Thiết kế khuôn dập nổi & Ép kim bao bì thanh sô-cô-la',
      'Bản đồ vùng trồng & Thẻ câu chuyện nông hộ',
      'Hộp quà trưng bày tại điểm bán',
    ],
    metrics: [
      { value: '06', label: 'Thị trường xuất khẩu tại châu Á & Âu' },
      { value: '94%', label: 'Khách hàng ghi nhớ hoa văn bao bì' },
      { value: '+52%', label: 'Doanh số dòng hộp quà tặng đặc sản' },
    ],
  },
  {
    id: 'vong-am',
    index: '07',
    brandName: 'VỌNG ÂM',
    tagline: 'Hãng đĩa than độc lập & Ấn phẩm lưu trữ âm nhạc',
    category: 'culture-publishing',
    categoryLabel: 'Văn hóa & Ấn phẩm',
    year: '2025',
    clientLocation: 'Hà Nội',
    imagePath: './src/assets/images/vong_am_clean_studio_v2_1796154369260.jpg',
    imageAlt: 'Bìa đĩa than VỌNG ÂM xanh coban lưới 6x4 cùng đĩa vinyl xanh trong suốt nhãn đỏ giao hưởng',
    collateralCaption: 'Bộ nhận diện VỌNG ÂM thống nhất biểu trưng rãnh đĩa & thanh ngang giao hưởng từ bìa LP, nhãn đĩa vinyl, hộp đĩa/túi canvas đến thẻ phát hành và thông cáo A4.',
    collateralSpecs: {
      contactEmail: 'luutru@vongam-records.vn',
      contactPhone: '+84 24 3942 7708',
      studioAddress: '63 Hàng Bông, Hoàn Kiếm, Hà Nội',
      stationeryTitle: 'Thẻ đeo đêm diễn & Bưu thiếp phát hành đĩa',
      letterheadHeadline: 'Thông cáo phát hành lưu trữ âm thanh độc lập',
      letterheadBody: 'Chuỗi bản thu trực tiếp không chỉnh sửa tại không gian công nghiệp cũ ở Hà Nội, khắc trực tiếp lên đĩa vinyl 180g giới hạn 500 bản.',
      packagingTitle: 'Nhãn tâm đĩa than & Vỏ trượt lưu trữ',
      packagingSpec: 'Giấy mỹ thuật không tráng 300gsm · In offset 2 màu',
      bagAndBoxTitle: 'Hộp bìa đĩa LP & Túi vải triển lãm Hà Nội',
      bagAndBoxSpec: 'Canvas thô 380gsm & Bìa lưới coban 6×4',
      digitalOrPrintTitle: 'Áp phích đêm diễn & Thẻ VIP lưu diễn',
      editionTag: 'Mã lưu trữ VA-014 · 500 bản',
      appWidgetLabel: 'Ấn bản đang phát trực tuyến',
      appWidgetValue: 'Mặt A · 33 RPM · 180g Vinyl',
      appCtaLabel: 'Nghe bản thu lưu trữ',
      uniformItemTitle: 'Áo thun lưu diễn quá khổ & Túi đựng đĩa 12"',
      uniformMaterialSpec: 'Cotton nặng 300gsm coban · In lụa lưới 6×4',
      signageTitle: 'Biển hộp neon dịu & Bảng lịch diễn mặt tiền',
      signageSpec: 'Nhôm sơn tĩnh điện xanh coban · Điểm nhấn đỏ giao hưởng',
      posterHeadline: 'Đêm diễn thu âm trực tiếp tại nhà máy cũ Hà Nội',
      staffRoleLabel: 'Giám tuyển âm thanh · Hãng đĩa Hà Nội',
      tapeRepeatLabel: 'VỌNG ÂM RECORDS · BẢN THU ĐỘC LẬP',
    },
    artisticFontFamily: "'Yeseva One', serif",
    artisticFontName: 'Yeseva One',
    artisticFontStyle: 'Serif sân khấu tương phản đậm-mảnh giàu nhịp điệu',
    artisticFontTracking: '-0.01em',
    specimenSample: 'Lưu giữ thanh âm độc lập trên từng rãnh đĩa.',
    palette: {
      surface: '#0E2459',
      surfaceElevated: '#17347A',
      ink: '#F8FAFC',
      inkMuted: '#C7D4F0',
      accent: '#FF6B7D',
      inkOnAccent: '#0E2459',
      border: 'rgba(248, 250, 252, 0.18)',
    },
    swatches: [
      { name: 'Coban', hex: '#0E2459', role: 'Bìa đĩa & Màu đĩa vinyl', textOnSwatch: '#F8FAFC' },
      { name: 'Đỏ Giao Hưởng', hex: '#FF6B7D', role: 'Ô lưới nhấn & Tiêu đề', textOnSwatch: '#0E2459' },
      { name: 'Trắng Ngà', hex: '#F8FAFC', role: 'Lưới bố cục & Tạp chí', textOnSwatch: '#0E2459' },
    ],
    logoAnalysis: {
      conceptTitle: 'Hai vòng rãnh đĩa & Thanh ngang giao hưởng',
      symbolism:
        'Hai vòng tròn đồng tâm đứt đoạn mô phỏng rãnh ghi âm trên mặt đĩa LP, cắt ngang bởi thanh chữ nhật đỏ giao hưởng và tâm trục đĩa — giữ nguyên cấu trúc nhận diện ở mọi tỷ lệ.',
      geometryRule:
        'Hai vòng rãnh cố định tỷ lệ đường kính 1 : 2 : 3 quanh tâm trục, thanh ngang đỏ bằng đúng 1/10 chiều cao tổng thể để vừa khít ô lưới bìa đĩa 6×4.',
      clearspaceRule: 'Khoảng trống tối thiểu bằng đường kính nhãn tâm đĩa màu đỏ.',
      usageVariants: [
        'Neo trong ô lưới trên cùng bên trái của bìa đĩa than 12 inch',
        'In đồng nhất trên nhãn tâm đĩa vinyl màu đỏ giao hưởng và túi canvas',
        'Thu gọn trên thẻ đeo và bưu thiếp phát hành',
      ],
    },
    layoutAnalysis: {
      title: 'Bố cục lưới ô nhịp Thụy Sĩ 6×4',
      gridSpec: 'Lưới vuông 6 cột × 4 hàng · Đường phân chia trắng ngà 1.5pt',
      hierarchy:
        'Hệ ô vuông nghiêm ngặt đóng vai trò khuông nhạc cố định. Các ô màu đỏ được kích hoạt theo nhịp điệu từng album, trong khi khối tên Yeseva One chiếm trọn vùng trung tâm 4×2.',
      whitespaceShare: '30%',
      columnsCount: '6 cột × 4 hàng',
      focalAnchor: 'Khối chữ 4×2 & Các ô nhịp Đỏ Giao Hưởng',
      pattern: 'swiss-grid',
    },
    summary:
      'Hệ thống nhận diện thị giác, thiết kế bìa đĩa than giới hạn và tạp chí triển lãm cho hãng thu âm độc lập chuyên lưu trữ nhạc thể nghiệm.',
    challenge:
      'Tạo nên một ngôn ngữ đồ họa có tính hệ thống để áp dụng xuyên suốt hàng chục phát hành đĩa than, nhưng mỗi ấn phẩm vẫn giữ được chất nghệ thuật riêng.',
    direction:
      'Lấy cảm hứng từ cấu trúc ô nhịp khuông nhạc, sử dụng lưới vuông nghiêm ngặt tương phản cùng chữ Yeseva One đầy phóng khoáng và cặp màu Coban — Đỏ Son đầy năng lượng.',
    deliverables: [
      'Nhận diện hãng đĩa & Hệ thống lưới bìa LP',
      'Thiết kế nhãn tâm đĩa & Đĩa vinyl màu trong suốt',
      'Tạp chí triển lãm âm thanh 48 trang',
      'Áp phích lụa khổ lớn cho đêm diễn',
    ],
    metrics: [
      { value: '500', label: 'Bản đĩa giới hạn hết sạch trong 48 giờ' },
      { value: '08', label: 'Ấn phẩm triển lãm lưu trữ quốc gia' },
      { value: '100%', label: 'Đồng bộ từ bìa đĩa tới không gian diễn' },
    ],
  },
];
