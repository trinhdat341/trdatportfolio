import { Language } from '../utils/region';

export type PosterDiscipline =
  | 'all'
  | 'fashion'
  | 'food-beverage'
  | 'entertainment'
  | 'travel'
  | 'esports'
  | 'ecommerce';

export interface PosterSwatch {
  name: string;
  nameEn: string;
  hex: string;
}

export interface CommercialPoster {
  id: string;
  index: string;
  discipline: Exclude<PosterDiscipline, 'all'>;
  disciplineLabel: string;
  disciplineLabelEn: string;
  brandName: string;
  campaignName: string;
  campaignNameEn: string;
  headline: string;
  headlineEn: string;
  tagline: string;
  taglineEn: string;
  message: string;
  messageEn: string;
  supportingDetails: string[];
  supportingDetailsEn: string[];
  ctaLabel: string;
  ctaLabelEn: string;
  badgeText: string;
  badgeTextEn: string;
  formatLabel: string;
  formatLabelEn: string;
  layoutNotes: string;
  layoutNotesEn: string;
  typographySpec: string;
  imagePath: string;
  imageAlt: string;
  imageAltEn: string;
  frameAccent: string;
  swatches: PosterSwatch[];
}

export const COMMERCIAL_POSTERS: CommercialPoster[] = [
  {
    id: 'fashion-chromatic-drop',
    index: '01',
    discipline: 'fashion',
    disciplineLabel: 'Thời trang & Phong cách sống',
    disciplineLabelEn: 'Fashion & Lifestyle',
    brandName: 'VERVE STUDIO',
    campaignName: 'CHROMATIC DROP 26',
    campaignNameEn: 'CHROMATIC DROP 26',
    headline: 'BỨT PHÁ SẮC MÀU',
    headlineEn: 'BREAK THE SPECTRUM',
    tagline: 'Bộ sưu tập Xuân – Hè 2026 · Phom dáng kiến trúc đương đại',
    taglineEn: 'Spring – Summer 2026 Collection · Sculptural Contemporary Tailoring',
    message:
      'Tuyên ngôn thời trang thế hệ mới kết hợp đường cắt may phóng khoáng cùng bảng màu bão hòa rực rỡ, tôn vinh cá tính tự do giữa phố thị.',
    messageEn:
      'A bold next-generation fashion statement uniting architectural tailoring with high-saturation chromatic energy for fearless urban expression.',
    supportingDetails: [
      '24 thiết kế giới hạn',
      'Nylon tái chế cao cấp',
      'Flagship 88 Đồng Khởi & Online',
    ],
    supportingDetailsEn: [
      '24 Limited Silhouettes',
      'Recycled Technical Nylon',
      '88 Dong Khoi Flagship & Online',
    ],
    ctaLabel: 'KHÁM PHÁ BST NGAY',
    ctaLabelEn: 'SHOP THE DROP',
    badgeText: 'BST MỚI · SS26',
    badgeTextEn: 'NEW DROP · SS26',
    formatLabel: 'Khổ dọc A2 · 420 × 594 mm',
    formatLabelEn: 'A2 Vertical · 420 × 594 mm',
    layoutNotes:
      'Thanh dọc Acid Lime bên trái kết hợp ảnh mẫu ảnh sải bước trên nền xanh coban, tiêu đề lệch bậc thang thoáng dấu và dải biên trắng–chanh góc đáy.',
    layoutNotesEn:
      'Vertical Acid Lime spine paired with cobalt-blue studio lookbook photography, staggered high-clearance display headlines, and diagonal editorial footer.',
    typographySpec: 'Unbounded Bold · Bricolage Grotesque · Plus Jakarta Sans',
    imagePath: './src/assets/images/poster_v2_fashion_1796757422680.jpg',
    imageAlt:
      'Người mẫu thời trang sải bước trong áo trench coat cam san hô phối xanh chanh trên nền studio xanh coban rực rỡ cho poster VERVE STUDIO',
    imageAltEn:
      'Editorial fashion model striding in coral-orange and lime trench coat against electric cobalt studio backdrop for VERVE STUDIO',
    frameAccent: '#FF1E7A',
    swatches: [
      { name: 'Xanh Coban', nameEn: 'Electric Cobalt', hex: '#0047FF' },
      { name: 'Cam San Hô', nameEn: 'Coral Trench', hex: '#FF5E36' },
      { name: 'Vàng Chanh Acid', nameEn: 'Acid Lime', hex: '#D9FF00' },
      { name: 'Hồng Neon', nameEn: 'Hot Magenta', hex: '#FF1E7A' },
    ],
  },
  {
    id: 'beverage-sunny-crush',
    index: '02',
    discipline: 'food-beverage',
    disciplineLabel: 'Ẩm thực & Đồ uống',
    disciplineLabelEn: 'Food & Beverage',
    brandName: 'SUNNY CRUSH',
    campaignName: 'TRẠM SODA TRÁI CÂY',
    campaignNameEn: 'TROPICAL FIZZ BAR',
    headline: 'BẬT VỊ TƯƠI VUI',
    headlineEn: 'POP THE FRESHNESS',
    tagline: 'Xoài Cát Chanh Dây & Dâu Tây Bạc Hà · Pha Tươi Tại Quầy',
    taglineEn: 'Mango Passion & Strawberry Lime Fizz · Freshly Pressed In-Store',
    message:
      'Soda trái cây tươi mát lạnh bùng nổ hương vị nhiệt đới, lựa chọn sảng khoái tức thì tại hệ thống cửa hàng và sảnh trung tâm thương mại.',
    messageEn:
      'Sparkling freshly pressed tropical fruit coolers crafted for an instant, joyful burst of refreshment at storefront kiosks and mall lobbies.',
    supportingDetails: [
      'Combo 2 Ly chỉ 79K',
      'Trái cây tươi mỗi ngày',
      '10:00 – 22:00 · Hệ thống TTTM',
    ],
    supportingDetailsEn: [
      '2-Cup Duo Combo 79K',
      'Fresh Fruit Daily',
      '10:00 – 22:00 · Mall Kiosks',
    ],
    ctaLabel: 'GHÉ QUẦY THỬ NGAY',
    ctaLabelEn: 'GRAB YOUR FIZZ',
    badgeText: 'MUA 1 TẶNG 1 · 14H–17H',
    badgeTextEn: 'BUY 1 GET 1 · 2–5 PM',
    formatLabel: 'Khổ dọc A2 · 420 × 594 mm',
    formatLabelEn: 'A2 Vertical · 420 × 594 mm',
    layoutNotes:
      'Poster quảng cáo sảnh TTTM & mặt tiền cửa hàng hiện đại: tiêu đề Unbounded trên nền vàng chanh, khung ảnh splash đồ uống nổi khối giữa dải màu aqua–hồng dâu cùng tem ưu đãi combo.',
    layoutNotesEn:
      'Modern storefront and mall-lobby lightbox layout: punchy Unbounded typography over sunny yellow, framed splash photography over aqua-berry color blocks, and crisp retail combo sticker.',
    typographySpec: 'Unbounded ExtraBold · Bricolage Grotesque · Plus Jakarta Sans',
    imagePath: './src/assets/images/poster_v4_sunny_crush_1796758104568.jpg',
    imageAlt:
      'Hai ly soda xoài chanh dây và dâu tây chanh tươi sủi bọt mát lạnh với lát trái cây và đá viên bay trong tia nước trên nền vàng cam rực rỡ cho poster SUNNY CRUSH',
    imageAltEn:
      'Two frosty sparkling mango passionfruit and strawberry lime drinks splashing with fresh fruit cubes, mint leaves, and droplets against bright yellow-coral studio backdrop for SUNNY CRUSH',
    frameAccent: '#FF5400',
    swatches: [
      { name: 'Vàng Nắng', nameEn: 'Sunny Citrus', hex: '#FFE100' },
      { name: 'Cam Nhiệt Đới', nameEn: 'Tangerine Pop', hex: '#FF5400' },
      { name: 'Hồng Dâu Rực', nameEn: 'Berry Pink', hex: '#FF2A7A' },
      { name: 'Xanh Ngọc Mát', nameEn: 'Tropical Aqua', hex: '#00D4B6' },
    ],
  },
  {
    id: 'event-sonic-pulse',
    index: '03',
    discipline: 'entertainment',
    disciplineLabel: 'Giải trí & Sự kiện',
    disciplineLabelEn: 'Entertainment & Events',
    brandName: 'SONIC PULSE FEST',
    campaignName: 'LỄ HỘI ÂM NHẠC & ÁNH SÁNG 2026',
    campaignNameEn: 'MUSIC & LASER FESTIVAL 2026',
    headline: 'NHỊP ĐẬP ÁNH SÁNG',
    headlineEn: 'ELECTRIC PULSE 2026',
    tagline: 'Đêm đại nhạc hội Electronic · Visual 3D · 3 Sân khấu ngoài trời',
    taglineEn: 'Open-Air Electronic Music · 3D Laser Mapping · 3 Live Stages',
    message:
      'Hòa mình vào không gian âm thanh đa chiều cùng dàn nghệ sĩ quốc tế và hệ thống laser mapping hoành tráng xuyên suốt đêm hè bên bờ sông.',
    messageEn:
      'Surrender to a multi-sensory night of global headliners, kinetic 3D laser architecture, and high-voltage riverside stages.',
    supportingDetails: [
      '18 – 19.07.2026 · 17:00 – 23:30',
      'Công viên Bờ Sông Sài Gòn',
      'DJ NOVA · MẶT TRỜI ĐỎ · KINETIC CREW',
    ],
    supportingDetailsEn: [
      '18 – 19 July 2026 · 17:00 – 23:30',
      'Saigon Riverside Park',
      'DJ NOVA · MAT TROI DO · KINETIC CREW',
    ],
    ctaLabel: 'SĂN VÉ EARLY BIRD · -25%',
    ctaLabelEn: 'GET EARLY BIRD · 25% OFF',
    badgeText: 'LIVE · 2 ĐÊM',
    badgeTextEn: '2 NIGHTS LIVE',
    formatLabel: 'Khổ dọc A2 · 420 × 594 mm',
    formatLabelEn: 'A2 Vertical · 420 × 594 mm',
    layoutNotes:
      'Lưới Swiss 3 tầng tương phản mạnh: khối chữ Big Shoulders Display trên nền tím, khung ảnh sân khấu cắt vát đa giác cùng dải equalizer và cuống vé đục lỗ Cyan.',
    layoutNotesEn:
      'Three-band Swiss brutalist grid: towering Big Shoulders Display header, polygon-clipped DJ laser stage window, diagonal lineup ticker, and perforated Cyan ticket stub.',
    typographySpec: 'Big Shoulders Display ExtraBold · Unbounded · Plus Jakarta Sans',
    imagePath: './src/assets/images/poster_v2_festival_1796757423195.jpg',
    imageAlt:
      'Sân khấu DJ lễ hội âm nhạc điện tử với cột đèn LED đa sắc, tia laser xanh cyan và tím rực cùng khán giả cổ vũ cho poster SONIC PULSE FEST',
    imageAltEn:
      'Electronic music festival stage with glowing LED monoliths, cyan and ultraviolet lasers over DJ silhouette and cheering crowd for SONIC PULSE FEST',
    frameAccent: '#00E5FF',
    swatches: [
      { name: 'Cyan Điện Tử', nameEn: 'Electric Cyan', hex: '#00F0FF' },
      { name: 'Cam Sân Khấu', nameEn: 'Neon Stage Orange', hex: '#FF4D00' },
      { name: 'Tím Cực Quang', nameEn: 'Ultraviolet Haze', hex: '#7B00FF' },
      { name: 'Đen Sân Khấu', nameEn: 'Pitch Stage', hex: '#090514' },
    ],
  },
  {
    id: 'travel-horizon-voyage',
    index: '04',
    discipline: 'travel',
    disciplineLabel: 'Du lịch & Trải nghiệm',
    disciplineLabelEn: 'Travel & Experience',
    brandName: 'HORIZON VOYAGE',
    campaignName: 'CHẠM VỊNH XANH & HOÀNG HÔN',
    campaignNameEn: 'EMERALD BAY EXPEDITION',
    headline: 'ĐÁNH THỨC CHÂN TRỜI MỚI',
    headlineEn: 'AWAKEN NEW HORIZONS',
    tagline: 'Hành trình 3 Ngày 2 Đêm · Đảo Cát Bà — Vịnh Lan Hạ',
    taglineEn: '3 Days 2 Nights Curated Journey · Cat Ba — Lan Ha Bay',
    message:
      'Lướt thuyền gỗ qua những dãy núi đá vôi phủ xanh nguyên sơ, chèo kayak giữa làn nước ngọc lam trong vắt và đón bình minh rực rỡ trên boong tàu.',
    messageEn:
      'Sail beneath towering emerald limestone karsts, kayak crystal turquoise lagoons, and wake to golden coral sunrises on deck.',
    supportingDetails: [
      'Khởi hành Thứ 6 hàng tuần',
      'Chèo Kayak · Du thuyền 5★ · Ngắm hoàng hôn',
      'Trọn gói chỉ từ 3.890.000đ',
    ],
    supportingDetailsEn: [
      'Departs Every Friday',
      'Lagoon Kayaking · 5★ Boat · Sunset Deck',
      'All-Inclusive from 3,890,000 VND',
    ],
    ctaLabel: 'ĐẶT TOUR NGAY · TỪ 3.890K',
    ctaLabelEn: 'BOOK TOUR · FROM 3.89M',
    badgeText: '3N2Đ · LAN HẠ',
    badgeTextEn: '3D2N · LAN HA',
    formatLabel: 'Khổ dọc A2 · 420 × 594 mm',
    formatLabelEn: 'A2 Vertical · 420 × 594 mm',
    layoutNotes:
      'Bố cục đa sắc hoàng hôn san hô chuyển xanh đại dương rực rỡ, kiểu chữ nghệ thuật nét béo mềm mại Lobster và khung toàn cảnh vịnh Lan Hạ viền vàng rực.',
    layoutNotesEn:
      'High-saturation coral-sunset to turquoise-navy chromatic canvas with flowing plump Lobster script display type and golden-framed Lan Ha Bay panorama.',
    typographySpec: 'Lobster · Bricolage Grotesque · Plus Jakarta Sans',
    imagePath: './src/assets/images/poster_v2_travel_1796757425097.jpg',
    imageAlt:
      'Phong cảnh vịnh Lan Hạ nhìn từ trên cao với vách đá xanh thẫm, mặt nước ngọc lam cùng hai thuyền kayak đỏ vàng dưới hoàng hôn cam hồng cho poster HORIZON VOYAGE',
    imageAltEn:
      'Aerial sunset view over Lan Ha Bay emerald cliffs and turquoise lagoon with red and yellow kayaks paddling below for HORIZON VOYAGE',
    frameAccent: '#FF5E36',
    swatches: [
      { name: 'Hồng Hoàng Hôn', nameEn: 'Sunset Magenta', hex: '#FF1B6B' },
      { name: 'Vàng Ánh Dương', nameEn: 'Solar Gold', hex: '#FFE600' },
      { name: 'Ngọc Lam Vịnh', nameEn: 'Tropical Turquoise', hex: '#00F0FF' },
      { name: 'Xanh Đại Dương', nameEn: 'Deep Ocean Navy', hex: '#03045E' },
    ],
  },
  {
    id: 'esports-spark-arena',
    index: '05',
    discipline: 'esports',
    disciplineLabel: 'Esports & Gaming',
    disciplineLabelEn: 'Esports & Gaming',
    brandName: 'SPARK ARENA 26',
    campaignName: 'ĐẠI HỘI GAMING ĐA SẮC',
    campaignNameEn: 'ALL-STAR GAMING CARNIVAL',
    headline: 'BÙNG NỔ ĐẤU TRƯỜNG SẮC MÀU',
    headlineEn: 'LEVEL UP THE COLOR ARENA',
    tagline: '4 Tựa Game Đỉnh Cao · Sân Khấu Sắc Màu · Tổng Giải 200 Triệu',
    taglineEn: '4 Flagship Titles · Pop Color Stage · 200M VND Prize Pool',
    message:
      'Đắm mình trong bầu không khí thi đấu tươi vui bùng nổ, giao lưu cùng streamer hàng đầu và trải nghiệm dàn gear đa sắc tại lễ hội Esports rực rỡ nhất năm.',
    messageEn:
      'Dive into an upbeat, high-energy esports festival uniting colorful pro-gear showcases, top community streamers, and joyful live arena finals.',
    supportingDetails: [
      '22 – 23.08.2026',
      'Nhà Thi Đấu Phú Thọ · TP.HCM',
      'Tổng giải thưởng 200 Triệu',
    ],
    supportingDetailsEn: [
      '22 – 23 Aug 2026',
      'Phu Tho Indoor Arena · HCMC',
      '200M VND Prize Pool',
    ],
    ctaLabel: 'ĐĂNG KÝ THI ĐẤU',
    ctaLabelEn: 'JOIN TOURNAMENT',
    badgeText: 'SEASON 26 · LIVE',
    badgeTextEn: 'SEASON 26 · LIVE',
    formatLabel: 'Khổ dọc A2 · 420 × 594 mm',
    formatLabelEn: 'A2 Vertical · 420 × 594 mm',
    layoutNotes:
      'Bố cục toàn tràn viền (full-bleed) hiện đại rực rỡ: ảnh dàn thiết bị gaming lơ lửng chiếm trọn mặt poster kết hợp tiêu đề Unbounded tách khối rõ dấu, tem giải thưởng 200 triệu nổi bật và các thẻ HUD thông tin giải đấu đặt mở trực tiếp ở góc dưới.',
    layoutNotesEn:
      'Vibrant full-bleed edge-to-edge Esports composition: levitating multi-color gaming hardware spans the entire poster beneath stacked Unbounded headlines, a floating 200M prize tag, and open lower HUD event chips without a boxed footer strip.',
    typographySpec: 'Unbounded ExtraBold · Bricolage Grotesque · Plus Jakarta Sans',
    imagePath: './src/assets/images/poster_v5_esports_arena_1796786509222.jpg',
    imageAlt:
      'Bộ thiết bị gaming gồm bàn phím cơ trong suốt hồng xanh, tay cầm ánh kim và tai nghe phát sáng lơ lửng trên bục đa sắc cùng pháo giấy tại đấu trường Esports cho poster SPARK ARENA 26',
    imageAltEn:
      'Floating iridescent pro controller, pastel-mint and hot-pink translucent mechanical keyboard, and glowing cyan headset over a multi-color esports confetti podium for SPARK ARENA 26',
    frameAccent: '#00FFA3',
    swatches: [
      { name: 'Tím Điện Tử', nameEn: 'Electric Violet', hex: '#7A1FFF' },
      { name: 'Xanh Bạc Hà Neon', nameEn: 'Cyber Mint', hex: '#00FFA3' },
      { name: 'Hồng Arcade', nameEn: 'Arcade Berry', hex: '#FF2A85' },
      { name: 'Vàng Chiến Thắng', nameEn: 'Trophy Gold', hex: '#FFE600' },
    ],
  },
  {
    id: 'ecommerce-novamall',
    index: '06',
    discipline: 'ecommerce',
    disciplineLabel: 'Thương mại điện tử',
    disciplineLabelEn: 'E-Commerce',
    brandName: 'NOVAMALL',
    campaignName: '12.12 MEGA DROP',
    campaignNameEn: '12.12 MEGA DROP',
    headline: 'SĂN SALE SIÊU ĐẬM',
    headlineEn: '12.12 MEGA DROP',
    tagline: 'Hàng Chính Hãng 100% · Deal Chớp Nhoáng Mỗi Giờ',
    taglineEn: '100% Official Mall · Hourly Flash Drops',
    message:
      'Quy tụ hàng ngàn sản phẩm công nghệ, thời trang và phong cách sống giảm đến 50% cùng bộ sưu tập voucher hoàn tiền mỗi ngày.',
    messageEn:
      'Featuring thousands of flagship tech, fashion, and lifestyle essentials at up to 50% off with hourly flash vouchers and zero-fee shipping.',
    supportingDetails: [
      'MÃ: NOVA1212',
      'Freeship 0Đ Toàn Quốc',
      'Trả Góp 0% · Đổi Trả 15 Ngày',
    ],
    supportingDetailsEn: [
      'CODE: NOVA1212',
      'Free Nationwide Shipping',
      '0% Installment · 15-Day Return',
    ],
    ctaLabel: 'SĂN DEAL NGAY',
    ctaLabelEn: 'SHOP THE DROP',
    badgeText: 'FLASH 00:12:45',
    badgeTextEn: 'FLASH 00:12:45',
    formatLabel: 'Khổ dọc A2 · 420 × 594 mm',
    formatLabelEn: 'A2 Vertical · 420 × 594 mm',
    layoutNotes:
      'Bố cục Bento UI & Voucher chuyển động đa sắc bùng nổ: nền chuyển sắc Xanh Coban – Hồng San Hô – Cam Rực cùng dải tia tốc độ, hộp quà bung phụ kiện thời trang – công nghệ bay nổi, dải băng chạy chữ Flash Sale liên tục và thẻ vé xé NOVA1212.',
    layoutNotesEn:
      'Hyper-vibrant kinetic Bento UI & perforated voucher layout: electric cobalt-magenta-orange speed gradient backdrop, bursting 3D fashion-tech parcel photography, continuous diagonal Flash Sale ticker ribbon, and notched NOVA1212 discount ticket.',
    typographySpec: 'Unbounded ExtraBold · Bricolage Grotesque · Plus Jakarta Sans',
    imagePath: './src/assets/images/poster_v9_ecommerce_kinetic_1796787549425.jpg',
    imageAlt:
      'Hộp quà đỏ san hô ánh kim nổ tung trên nền vệt sáng tốc độ đa sắc xanh dương, hồng magenta và cam, bắn ra điện thoại phát sáng, tai nghe, giày sneaker cam trắng, kính râm và túi xách xanh cho poster NOVAMALL',
    imageAltEn:
      'Exploding glossy coral-gold parcel box over electric blue, hot magenta, and orange speed streaks launching an iridescent smartphone, wireless headphones, orange-white sneakers, sunglasses, and cobalt mini bag for NOVAMALL',
    frameAccent: '#FF1E56',
    swatches: [
      { name: 'Đỏ San Hô Neon', nameEn: 'Neon Coral', hex: '#FF1E56' },
      { name: 'Xanh Coban Điện', nameEn: 'Electric Cobalt', hex: '#0055FF' },
      { name: 'Xanh Cyan Tốc Độ', nameEn: 'Velocity Cyan', hex: '#00E5FF' },
      { name: 'Vàng Rực Flash', nameEn: 'Solar Flash Gold', hex: '#FFE600' },
    ],
  },
];

export const POSTER_FILTERS_I18N: Record<
  Language,
  Array<{ id: PosterDiscipline; label: string }>
> = {
  vi: [
    { id: 'all', label: 'Tất cả (06)' },
    { id: 'fashion', label: 'Thời trang' },
    { id: 'food-beverage', label: 'Ẩm thực' },
    { id: 'entertainment', label: 'Giải trí & Sự kiện' },
    { id: 'travel', label: 'Du lịch' },
    { id: 'esports', label: 'Esports & Gaming' },
    { id: 'ecommerce', label: 'Thương mại điện tử' },
  ],
  en: [
    { id: 'all', label: 'All (06)' },
    { id: 'fashion', label: 'Fashion' },
    { id: 'food-beverage', label: 'Food & Drink' },
    { id: 'entertainment', label: 'Entertainment' },
    { id: 'travel', label: 'Travel' },
    { id: 'esports', label: 'Esports & Gaming' },
    { id: 'ecommerce', label: 'E-Commerce' },
  ],
};
