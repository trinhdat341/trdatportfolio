import { CaseStudy } from '../data/projects';

export interface MockupBrandColors {
  /** High-contrast primary brand ink for light cotton paper, canvas, stone & brushed metal */
  printInk: string;
  /** Contrast-tuned brand accent ink for light paper/fabric mockups */
  printAccent: string;
  /** Light paper base tone used inside negative-space cutouts of ProjectLogo on light materials */
  lightMaterialBase: string;
  /** Crisp light ink for printing on the dark obsidian cotton card */
  darkCardInk: string;
  /** Luminous brand accent for printing on the dark obsidian cotton card */
  darkCardAccent: string;
  /** Dark obsidian card base tone for negative-space cutouts of ProjectLogo */
  darkCardBase: string;
}

export const REAL_MOCKUP_PHOTOS = {
  packagingSuite: './src/assets/images/mockup_blank_packaging_suite_1796155505580.jpg',
  stationeryCards: './src/assets/images/mockup_blank_stationery_cards_1796155505439.jpg',
  letterheadA4: './src/assets/images/mockup_blank_letterhead_a4_1796155507801.jpg',
  digitalDevices: './src/assets/images/mockup_blank_digital_devices_1796155508517.jpg',
  apparelTote: './src/assets/images/mockup_blank_apparel_tote_1796155508112.jpg',
  signagePoster: './src/assets/images/mockup_blank_signage_poster_1796155509193.jpg',
} as const;

export const PROJECT_CUSTOM_SCENES: Record<string, string> = {
  khora: './src/assets/images/khora_flatlay_scene_1796213591009.jpg',
  'vuon-suong': './src/assets/images/mockup_scene_vuon_suong_botanical_1796182327930.jpg',
  'tram-may': './src/assets/images/mockup_scene_tram_may_teabar_1796182329457.jpg',
  'khoi-09': './src/assets/images/mockup_scene_khoi_09_architect_1796182329584.jpg',
  'dat-do': './src/assets/images/mockup_scene_dat_do_cacao_1796182330331.jpg',
  'vong-am': './src/assets/images/mockup_scene_vong_am_vinyl_1796182331660.jpg',
};

export const PROJECT_CUSTOM_PACKAGING: Record<string, string> = {
  'vuon-suong': './src/assets/images/vuon_suong_packaging_moss_v2_1796224266106.jpg',
};

export const PROJECT_CUSTOM_APPAREL: Record<string, string> = {
  khora: './src/assets/images/khora_apparel_editorial_v2_1796222040253.jpg',
  'vuon-suong': './src/assets/images/vuon_suong_apparel_apron_v2_1796224268174.jpg',
  'tram-may': './src/assets/images/tram_may_shirt_coolerbag_1796218217679.jpg',
  'khoi-09': './src/assets/images/khoi09_workwear_a3bag_1796217071355.jpg',
  'dat-do': './src/assets/images/dat_do_apron_kraft_1796215830677.jpg',
  'vong-am': './src/assets/images/vong_am_apparel_cobalt_tote_1796222697248.jpg',
};

export const PROJECT_CUSTOM_DIGITAL: Record<string, string> = {
  khora: './src/assets/images/khora_ui_monitor_mockup_1796325289615.jpg',
  'vuon-suong': './src/assets/images/vuon_suong_ui_flatlay_mockup_1796325289877.jpg',
  'tram-may': './src/assets/images/tram_may_ui_dualphones_mockup_1796325291009.jpg',
  'khoi-09': './src/assets/images/khoi09_ui_workstation_mockup_1796325291535.jpg',
  'dat-do': './src/assets/images/dat_do_ui_tablet_mockup_1796325293256.jpg',
  'vong-am': './src/assets/images/vong_am_ui_console_mockup_1796325293322.jpg',
};

export const PROJECT_CUSTOM_STATIONERY: Record<string, string> = {
  khora: './src/assets/images/khora_stationery_basalt_v2_1796224783858.jpg',
  'tram-may': './src/assets/images/tram_may_tea_stationery_1796217745002.jpg',
  'khoi-09': './src/assets/images/khoi09_stationery_tag_1796217071534.jpg',
  'dat-do': './src/assets/images/dat_do_stationery_cacao_v2_1796293919714.jpg',
  'vong-am': './src/assets/images/vong_am_stationery_vinyl_v2_1796293917289.jpg',
};

export const PROJECT_CUSTOM_SIGNAGE: Record<string, string> = {
  khora: './src/assets/images/khora_signage_gallery_v2_1796222039274.jpg',
  'vuon-suong': './src/assets/images/vuon_suong_signage_brass_v2_1796224267053.jpg',
  'tram-may': './src/assets/images/tram_may_signage_clean_1796218548609.jpg',
  'khoi-09': './src/assets/images/khoi09_concrete_signage_1796217070099.jpg',
  'dat-do': './src/assets/images/dat_do_signage_walnut_brass_1796223072168.jpg',
  'vong-am': './src/assets/images/vong_am_signage_neon_facade_1796293919344.jpg',
};

export const PROJECT_CUSTOM_LETTERHEAD: Record<string, string> = {
  khora: './src/assets/images/khora_letterhead_acoustic_a4_v2_1796224784599.jpg',
  'tram-may': './src/assets/images/tram_may_letterhead_tea_1796218217898.jpg',
  'khoi-09': './src/assets/images/khoi09_letterhead_a4_v2_1796292577252.jpg',
  'vong-am': './src/assets/images/vong_am_letterhead_vinyl_a4_1796222420949.jpg',
};

export const PROJECT_CUSTOM_BANNER: Record<string, string> = {
  khora: './src/assets/images/khora_banner_billboard_mockup_1796330692727.jpg',
  'vuon-suong': './src/assets/images/vuon_suong_banner_linen_mockup_1796330693994.jpg',
  'tram-may': './src/assets/images/tram_may_banner_teabar_mockup_1796330694151.jpg',
  'khoi-09': './src/assets/images/khoi09_banner_mesh_mockup_1796330694889.jpg',
  'dat-do': './src/assets/images/dat_do_banner_expo_mockup_1796330694866.jpg',
  'vong-am': './src/assets/images/vong_am_banner_stage_mockup_1796330696289.jpg',
};

export type ProjectMockupKind =
  | 'hero-scene'
  | 'packaging'
  | 'stationery'
  | 'letterhead'
  | 'digital'
  | 'apparel'
  | 'signage'
  | 'banner';

export type ProjectMockupGroup = 'packaging-stationery' | 'space-digital';

export interface ProjectMockupSlot {
  number: string;
  kind: ProjectMockupKind;
  group: ProjectMockupGroup;
  title: string;
  summaryLabel: string;
  spec: string;
}

export interface ProjectMockupPlan {
  heroScenePath: string;
  photoFilterClass: string;
  slots: ProjectMockupSlot[];
}

export function buildProjectMockupPlans(projects: CaseStudy[]): Record<string, ProjectMockupPlan> {
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));

  return {
    khora: {
      heroScenePath: PROJECT_CUSTOM_SCENES.khora,
      photoFilterClass: 'brightness-[0.88] contrast-[1.12] saturate-[0.82]',
      slots: [
        {
          number: '02',
          kind: 'stationery',
          group: 'packaging-stationery',
          title: `${byId.khora?.collateralSpecs.stationeryTitle} & ${byId.khora?.collateralSpecs.packagingTitle}`,
          summaryLabel: 'Danh thiếp cotton 600gsm & Tem nhôm anod',
          spec: '85 × 55 mm · Khắc laser mã seri loa',
        },
        {
          number: '03',
          kind: 'hero-scene',
          group: 'packaging-stationery',
          title: 'Hộp phụ kiện đá bazan, Tấm chuẩn nhôm anod & Thẻ bảo hành',
          summaryLabel: 'Hộp phụ kiện đá bazan & Tấm chuẩn nhôm',
          spec: 'Nhôm anod hóa xước mờ · Carton đen nhuộm xơ 1200gsm',
        },
        {
          number: '04',
          kind: 'letterhead',
          group: 'packaging-stationery',
          title: 'Chứng nhận đo đáp tuyến âm học chuẩn A4 (210 × 297 mm)',
          summaryLabel: 'Chứng nhận đo âm học chuẩn A4',
          spec: 'Lưới bất đối xứng 5:7 · Kèm số seri xưởng gốm',
        },
        {
          number: '05',
          kind: 'signage',
          group: 'space-digital',
          title: `${byId.khora?.collateralSpecs.signageTitle} & Áp phích phòng nghe`,
          summaryLabel: 'Biển thép CNC & Áp phích phòng nghe',
          spec: byId.khora?.collateralSpecs.signageSpec ?? 'Thép 3mm CNC',
        },
        {
          number: '06',
          kind: 'apparel',
          group: 'space-digital',
          title: byId.khora?.collateralSpecs.uniformItemTitle ?? 'Áo xưởng gốm & Túi vải',
          summaryLabel: 'Áo xưởng gốm & Túi vải phụ kiện',
          spec: byId.khora?.collateralSpecs.uniformMaterialSpec ?? 'Cotton 280gsm',
        },
        {
          number: '07',
          kind: 'digital',
          group: 'space-digital',
          title: byId.khora?.collateralSpecs.digitalOrPrintTitle ?? 'Giao diện ứng dụng âm học',
          summaryLabel: 'Ứng dụng đo âm học OLED',
          spec: 'EQ phòng nghe 38 Hz – 22 kHz · Dark Mode OLED',
        },
        {
          number: '08',
          kind: 'banner',
          group: 'space-digital',
          title: 'Banner mặt tiền showroom ngoài trời (Billboard 21:9)',
          summaryLabel: 'Banner mặt tiền showroom',
          spec: 'Bạt vinyl đen mờ căng khung nhôm anod hóa · Đèn rọi kiến trúc',
        },
      ],
    },
    'vuon-suong': {
      heroScenePath: PROJECT_CUSTOM_SCENES['vuon-suong'],
      photoFilterClass: 'sepia-[0.14] contrast-[1.04] brightness-[0.95]',
      slots: [
        {
          number: '02',
          kind: 'packaging',
          group: 'packaging-stationery',
          title: byId['vuon-suong']?.collateralSpecs.bagAndBoxTitle ?? 'Hộp nước hoa & Túi giấy',
          summaryLabel: 'Hộp nước hoa & Túi giấy quai lụa',
          spec: byId['vuon-suong']?.collateralSpecs.bagAndBoxSpec ?? 'Ép nhũ vàng đồng thau',
        },
        {
          number: '03',
          kind: 'hero-scene',
          group: 'packaging-stationery',
          title: 'Túi vải lanh rêu thông & Cặp thẻ thử hương giấy dó Đà Lạt',
          summaryLabel: 'Túi vải lanh rêu thông & Cặp thẻ thử hương',
          spec: 'Vải lanh thô nhuộm rêu · Giấy cotton mép xé tay 380gsm',
        },
        {
          number: '04',
          kind: 'letterhead',
          group: 'packaging-stationery',
          title: 'Ghi chép chưng cất tinh dầu cao nguyên chuẩn A4',
          summaryLabel: 'Ghi chép chưng cất chuẩn A4',
          spec: 'Bố cục trục tâm bào chế · Mẻ số 14 Đà Lạt',
        },
        {
          number: '05',
          kind: 'signage',
          group: 'space-digital',
          title: `${byId['vuon-suong']?.collateralSpecs.signageTitle} & Tranh thảo mộc A2`,
          summaryLabel: 'Biển đồng thau & Tranh thảo mộc A2',
          spec: byId['vuon-suong']?.collateralSpecs.signageSpec ?? 'Đồng thau xước mờ 4mm',
        },
        {
          number: '06',
          kind: 'apparel',
          group: 'space-digital',
          title: byId['vuon-suong']?.collateralSpecs.uniformItemTitle ?? 'Tạp dề bào chế & Túi lanh',
          summaryLabel: 'Tạp dề pha chế & Túi vải lanh',
          spec: byId['vuon-suong']?.collateralSpecs.uniformMaterialSpec ?? 'Vải lanh 320gsm',
        },
        {
          number: '07',
          kind: 'digital',
          group: 'space-digital',
          title: 'Trải nghiệm đặt lịch thử hương & Bản đồ tầng mùi cao nguyên',
          summaryLabel: 'Đặt lịch thử hương & Bản đồ tầng mùi',
          spec: byId['vuon-suong']?.collateralSpecs.appWidgetValue ?? 'Thông ba lá · Rêu đá',
        },
        {
          number: '08',
          kind: 'banner',
          group: 'space-digital',
          title: 'Banner vải lanh treo trần showroom thảo mộc',
          summaryLabel: 'Banner vải lanh treo trần boutique',
          spec: 'Vải lanh dệt thô 320gsm · Thanh treo đồng thau xước mờ',
        },
      ],
    },
    'tram-may': {
      heroScenePath: PROJECT_CUSTOM_SCENES['tram-may'],
      photoFilterClass: 'brightness-[1.04] saturate-[1.06]',
      slots: [
        {
          number: '02',
          kind: 'stationery',
          group: 'packaging-stationery',
          title: `${byId['tram-may']?.collateralSpecs.stationeryTitle} & ${byId['tram-may']?.collateralSpecs.packagingTitle}`,
          summaryLabel: 'Bưu thiếp quầy trà & Thẻ ghi chú hương trà',
          spec: 'Bưu thiếp quầy trà · Mực Ngọc Lục Bảo & Đỏ Chu Sa',
        },
        {
          number: '03',
          kind: 'hero-scene',
          group: 'packaging-stationery',
          title: 'Hộp xách 2 chai trà Ô Long, Đế lót ly gốm & Khăn vải quầy bar',
          summaryLabel: 'Hộp xách 2 chai Ô Long & Lót ly gốm',
          spec: 'Kraft ngà không tẩy trắng · Gốm mộc men lì · Vải lanh tự nhiên',
        },
        {
          number: '04',
          kind: 'letterhead',
          group: 'packaging-stationery',
          title: 'Bảng phân tích hương vị Ô Long Bảo Lộc chuẩn A4',
          summaryLabel: 'Bảng phân tích hương vị chuẩn A4',
          spec: 'Đồi cao 1.100m · Nước suối 4°C trong 18 giờ',
        },
        {
          number: '05',
          kind: 'signage',
          group: 'space-digital',
          title: `${byId['tram-may']?.collateralSpecs.signageTitle} & Áp phích vụ Xuân A2`,
          summaryLabel: 'Đèn hộp treo hiên & Áp phích vụ Xuân A2',
          spec: byId['tram-may']?.collateralSpecs.signageSpec ?? 'Mica sữa · Viền Ngọc Lục Bảo',
        },
        {
          number: '06',
          kind: 'apparel',
          group: 'space-digital',
          title: byId['tram-may']?.collateralSpecs.uniformItemTitle ?? 'Áo sơ mi pha chế cổ tàu & Túi giữ nhiệt quầy trà',
          summaryLabel: 'Áo sơ mi pha chế & Túi giữ nhiệt',
          spec: byId['tram-may']?.collateralSpecs.uniformMaterialSpec ?? 'Cotton linen mộc 240gsm · Túi giữ nhiệt 4°C',
        },
        {
          number: '07',
          kind: 'digital',
          group: 'space-digital',
          title: 'Ứng dụng đặt trà ủ lạnh 18 giờ & Thực đơn trực tuyến',
          summaryLabel: 'Ứng dụng đặt trà ủ lạnh 18 giờ',
          spec: 'Hai dòng hương Lục trà / Hồng trà · Giao định kỳ',
        },
        {
          number: '08',
          kind: 'banner',
          group: 'space-digital',
          title: 'Banner mặt tiền mái hiên gỗ quầy trà ủ lạnh',
          summaryLabel: 'Banner mái hiên quầy trà',
          spec: 'Vải canvas mộc căng khoen thép · Song lập Ngọc Lục Bảo / Chu Sa',
        },
      ],
    },
    'khoi-09': {
      heroScenePath: PROJECT_CUSTOM_SCENES['khoi-09'],
      photoFilterClass: 'contrast-[1.15] saturate-[0.72] brightness-[0.94]',
      slots: [
        {
          number: '02',
          kind: 'stationery',
          group: 'packaging-stationery',
          title: `${byId['khoi-09']?.collateralSpecs.stationeryTitle} & ${byId['khoi-09']?.collateralSpecs.packagingTitle}`,
          summaryLabel: 'Danh thiếp dập chìm & Thẻ treo dệt vàng',
          spec: 'Giấy cotton 600gsm dập chìm · Thẻ vải dệt đinh tán',
        },
        {
          number: '03',
          kind: 'hero-scene',
          group: 'packaging-stationery',
          title: 'Bìa hồ sơ dự án than chì, Thẻ mẫu vàng & Ống bản vẽ kỹ thuật',
          summaryLabel: 'Bìa hồ sơ dự án & Ống bản vẽ kỹ thuật',
          spec: 'Vải bọc sách đen than · Bìa màu vàng công trường 400gsm',
        },
        {
          number: '04',
          kind: 'letterhead',
          group: 'packaging-stationery',
          title: 'Tài liệu thông số chiếu sáng công trình chuẩn A4',
          summaryLabel: 'Tài liệu thông số chiếu sáng chuẩn A4',
          spec: 'Mô-đun LED 2700K CRI > 95 · Lưới bản vẽ 12 × 6',
        },
        {
          number: '05',
          kind: 'signage',
          group: 'space-digital',
          title: `${byId['khoi-09']?.collateralSpecs.signageTitle} & Bản vẽ treo tường A2`,
          summaryLabel: 'Biển bê tông showroom & Bản vẽ A2',
          spec: byId['khoi-09']?.collateralSpecs.signageSpec ?? 'Bê tông sợi thủy tinh 25mm',
        },
        {
          number: '06',
          kind: 'apparel',
          group: 'space-digital',
          title: byId['khoi-09']?.collateralSpecs.uniformItemTitle ?? 'Áo khoác công trình & Túi A3',
          summaryLabel: 'Áo khoác công trình & Túi đựng bản vẽ A3',
          spec: byId['khoi-09']?.collateralSpecs.uniformMaterialSpec ?? 'Canvas 420gsm',
        },
        {
          number: '07',
          kind: 'digital',
          group: 'space-digital',
          title: 'Cổng thư viện CAD/BIM & Thông số trắc quang cho kiến trúc sư',
          summaryLabel: 'Cổng thư viện CAD/BIM & Trắc quang',
          spec: 'Định dạng .DWG / .RVT · Mã cấu kiện K09-A',
        },
        {
          number: '08',
          kind: 'banner',
          group: 'space-digital',
          title: 'Banner bạt lưới công trình căng khung giàn thép',
          summaryLabel: 'Banner lưới công trình K09-A',
          spec: 'Bạt lưới PVC khoen đồng · Giàn thép đen trên tường bê tông thô',
        },
      ],
    },
    'dat-do': {
      heroScenePath: PROJECT_CUSTOM_SCENES['dat-do'],
      photoFilterClass: 'sepia-[0.18] saturate-[1.12] contrast-[1.06]',
      slots: [
        {
          number: '02',
          kind: 'stationery',
          group: 'packaging-stationery',
          title: `${byId['dat-do']?.collateralSpecs.stationeryTitle} & ${byId['dat-do']?.collateralSpecs.packagingTitle}`,
          summaryLabel: 'Danh thiếp ép kim & Thẻ vùng trồng Đắk Lắk',
          spec: 'Thẻ truy xuất 12 vườn cacao xen canh mắc ca',
        },
        {
          number: '03',
          kind: 'hero-scene',
          group: 'packaging-stationery',
          title: 'Hộp quà cacao đất nung, Vải tạp dề rang xay & Thẻ vùng trồng Đắk Lắk',
          summaryLabel: 'Hộp quà cacao đất nung & Vải tạp dề',
          spec: 'Giấy gân đất nung · Vải bố nâu cacao · Cotton 350gsm',
        },
        {
          number: '04',
          kind: 'packaging',
          group: 'packaging-stationery',
          title: byId['dat-do']?.collateralSpecs.bagAndBoxTitle ?? 'Hộp quà tuyển chọn & Túi kraft',
          summaryLabel: 'Hộp quà tuyển chọn & Túi kraft ép nhũ',
          spec: byId['dat-do']?.collateralSpecs.bagAndBoxSpec ?? 'Ép nhũ san hô & kem',
        },
        {
          number: '05',
          kind: 'signage',
          group: 'space-digital',
          title: `${byId['dat-do']?.collateralSpecs.signageTitle} & Áp phích triển lãm A2`,
          summaryLabel: 'Biển gỗ óc chó bảng đồng & Áp phích A2',
          spec: byId['dat-do']?.collateralSpecs.signageSpec ?? 'Gỗ óc chó tự nhiên',
        },
        {
          number: '06',
          kind: 'apparel',
          group: 'space-digital',
          title: byId['dat-do']?.collateralSpecs.uniformItemTitle ?? 'Tạp dề xưởng rang & Túi kraft',
          summaryLabel: 'Tạp dề xưởng rang & Túi kraft',
          spec: byId['dat-do']?.collateralSpecs.uniformMaterialSpec ?? 'Vải bố nhuộm nâu cacao',
        },
        {
          number: '07',
          kind: 'digital',
          group: 'space-digital',
          title: 'Bản đồ vùng trồng Tây Nguyên & Nhật ký lên men trên web',
          summaryLabel: 'Bản đồ vùng trồng & Nhật ký lên men',
          spec: 'Độ cao 600m · Lên men 6 ngày thùng gỗ sao',
        },
        {
          number: '08',
          kind: 'banner',
          group: 'space-digital',
          title: 'Banner phông nền gian hàng triển lãm đặc sản Tây Nguyên',
          summaryLabel: 'Banner gian hàng triển lãm Đắk Lắk',
          spec: 'Vải căng tension fabric · Phía sau quầy thử vị gỗ óc chó',
        },
      ],
    },
    'vong-am': {
      heroScenePath: PROJECT_CUSTOM_SCENES['vong-am'],
      photoFilterClass: 'contrast-[1.08] saturate-[0.9] hue-rotate-[-6deg]',
      slots: [
        {
          number: '02',
          kind: 'stationery',
          group: 'packaging-stationery',
          title: `${byId['vong-am']?.collateralSpecs.stationeryTitle} & ${byId['vong-am']?.collateralSpecs.packagingTitle}`,
          summaryLabel: 'Thẻ đêm diễn đánh số & Nhãn tâm đĩa vinyl',
          spec: 'Bưu thiếp đánh số 001–500 · Nhãn tâm đĩa vinyl',
        },
        {
          number: '03',
          kind: 'hero-scene',
          group: 'packaging-stationery',
          title: 'Vỏ đĩa LP 12 inch lưới 6×4, Túi đựng đĩa canvas & Thẻ đêm diễn',
          summaryLabel: 'Vỏ đĩa LP 12 inch & Túi canvas',
          spec: 'Bìa cứng 350gsm · Túi canvas 380gsm · Thẻ kẹp kim loại',
        },
        {
          number: '04',
          kind: 'letterhead',
          group: 'packaging-stationery',
          title: 'Thông cáo phát hành lưu trữ âm thanh độc lập chuẩn A4',
          summaryLabel: 'Thông cáo phát hành lưu trữ chuẩn A4',
          spec: 'Lưới ô nhịp 6×4 · Đêm thu trực tiếp Hà Nội',
        },
        {
          number: '05',
          kind: 'signage',
          group: 'space-digital',
          title: `${byId['vong-am']?.collateralSpecs.signageTitle} & Áp phích lụa A2`,
          summaryLabel: 'Biển nhôm gắn tường & Áp phích lụa A2',
          spec: byId['vong-am']?.collateralSpecs.signageSpec ?? 'Nhôm coban & đỏ giao hưởng',
        },
        {
          number: '06',
          kind: 'apparel',
          group: 'space-digital',
          title: byId['vong-am']?.collateralSpecs.uniformItemTitle ?? 'Áo thun lưu diễn & Túi đĩa 12"',
          summaryLabel: 'Áo thun lưu diễn & Túi đựng đĩa 12"',
          spec: byId['vong-am']?.collateralSpecs.uniformMaterialSpec ?? 'Cotton nặng 300gsm',
        },
        {
          number: '07',
          kind: 'digital',
          group: 'space-digital',
          title: 'Trình phát lưu trữ 33 RPM trực tuyến & Lịch sử phát hành',
          summaryLabel: 'Trình phát lưu trữ 33 RPM trực tuyến',
          spec: 'Mã lưu trữ VA-014 · Phát trực tuyến bản thu 180g Vinyl',
        },
        {
          number: '08',
          kind: 'banner',
          group: 'space-digital',
          title: 'Banner sân khấu đêm diễn thu âm trực tiếp',
          summaryLabel: 'Banner sân khấu đêm diễn VA-014',
          spec: 'Bạt vinyl coban căng khung giàn đèn sân khấu · Nhà máy cũ Hà Nội',
        },
      ],
    },
  };
}

export function getProjectMockupPlan(project: CaseStudy, allProjects: CaseStudy[]): ProjectMockupPlan {
  const plans = buildProjectMockupPlans(allProjects);
  return plans[project.id] ?? plans.khora;
}

const PRINT_COLOR_MAP: Record<string, Omit<MockupBrandColors, 'lightMaterialBase' | 'darkCardBase'>> = {
  khora: {
    printInk: '#111214',
    printAccent: '#DF3B0E',
    darkCardInk: '#F7F7F5',
    darkCardAccent: '#FF4D1C',
  },
  'vuon-suong': {
    printInk: '#13261B',
    printAccent: '#8C671F',
    darkCardInk: '#F5F1E8',
    darkCardAccent: '#D9B36C',
  },
  'tram-may': {
    printInk: '#064E3B',
    printAccent: '#B91C1C',
    darkCardInk: '#F6F4EC',
    darkCardAccent: '#F87171',
  },
  'khoi-09': {
    printInk: '#1C1E22',
    printAccent: '#A67900',
    darkCardInk: '#F4F4F6',
    darkCardAccent: '#FACC15',
  },
  'dat-do': {
    printInk: '#2A150F',
    printAccent: '#C24123',
    darkCardInk: '#FDF6EE',
    darkCardAccent: '#F47C5B',
  },
  'vong-am': {
    printInk: '#0E2459',
    printAccent: '#C62840',
    darkCardInk: '#F8FAFC',
    darkCardAccent: '#FF6B7D',
  },
};

export function getMockupBrandColors(project: CaseStudy): MockupBrandColors {
  const mapped = PRINT_COLOR_MAP[project.id];
  if (mapped) {
    return {
      ...mapped,
      lightMaterialBase: '#EFECE3',
      darkCardBase: '#222429',
    };
  }

  return {
    printInk: project.id === 'tram-may' ? project.palette.ink : project.palette.surface,
    printAccent: project.palette.accent,
    lightMaterialBase: '#EFECE3',
    darkCardInk: project.id === 'tram-may' ? project.palette.surface : project.palette.ink,
    darkCardAccent: project.palette.accent,
    darkCardBase: '#222429',
  };
}
