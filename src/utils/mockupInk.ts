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
  skycamping: './src/assets/images/skycamping_flatlay_clean_1796499094748.jpg',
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
  skycamping: './src/assets/images/skycamping_apparel_gear_1796495610996.jpg',
};

export const PROJECT_CUSTOM_DIGITAL: Record<string, string> = {
  khora: './src/assets/images/khora_ui_monitor_mockup_1796325289615.jpg',
  'vuon-suong': './src/assets/images/vuon_suong_ui_flatlay_mockup_1796325289877.jpg',
  'tram-may': './src/assets/images/tram_may_ui_dualphones_mockup_1796325291009.jpg',
  'khoi-09': './src/assets/images/khoi09_ui_workstation_mockup_1796325291535.jpg',
  'dat-do': './src/assets/images/dat_do_ui_tablet_mockup_1796325293256.jpg',
  'vong-am': './src/assets/images/vong_am_ui_console_mockup_1796325293322.jpg',
  skycamping: './src/assets/images/skycamping_ui_tablet_1796495612689.jpg',
};

export const PROJECT_CUSTOM_STATIONERY: Record<string, string> = {
  khora: './src/assets/images/khora_stationery_basalt_v2_1796224783858.jpg',
  'tram-may': './src/assets/images/tram_may_tea_stationery_1796217745002.jpg',
  'khoi-09': './src/assets/images/khoi09_stationery_tag_1796217071534.jpg',
  'dat-do': './src/assets/images/dat_do_stationery_cacao_v2_1796293919714.jpg',
  'vong-am': './src/assets/images/vong_am_stationery_vinyl_v2_1796293917289.jpg',
  skycamping: './src/assets/images/skycamping_stationery_v2_1796498747362.jpg',
};

export const PROJECT_CUSTOM_SIGNAGE: Record<string, string> = {
  khora: './src/assets/images/khora_signage_gallery_v2_1796222039274.jpg',
  'vuon-suong': './src/assets/images/vuon_suong_signage_brass_v2_1796224267053.jpg',
  'tram-may': './src/assets/images/tram_may_signage_clean_1796218548609.jpg',
  'khoi-09': './src/assets/images/khoi09_concrete_signage_1796217070099.jpg',
  'dat-do': './src/assets/images/dat_do_signage_walnut_brass_1796223072168.jpg',
  'vong-am': './src/assets/images/vong_am_signage_neon_facade_1796293919344.jpg',
  skycamping: './src/assets/images/skycamping_signage_trail_1796495610887.jpg',
};

export const PROJECT_CUSTOM_LETTERHEAD: Record<string, string> = {
  khora: './src/assets/images/khora_letterhead_acoustic_a4_v2_1796224784599.jpg',
  'tram-may': './src/assets/images/tram_may_letterhead_tea_1796218217898.jpg',
  'khoi-09': './src/assets/images/khoi09_letterhead_a4_v2_1796292577252.jpg',
  'vong-am': './src/assets/images/vong_am_letterhead_vinyl_a4_1796222420949.jpg',
  skycamping: './src/assets/images/skycamping_a4_mocchau_1796498478758.jpg',
};

export const PROJECT_CUSTOM_BANNER: Record<string, string> = {
  khora: './src/assets/images/khora_banner_billboard_mockup_1796330692727.jpg',
  'vuon-suong': './src/assets/images/vuon_suong_banner_linen_mockup_1796330693994.jpg',
  'tram-may': './src/assets/images/tram_may_banner_teabar_mockup_1796330694151.jpg',
  'khoi-09': './src/assets/images/khoi_standee_showroom_1796456243441.jpg',
  'dat-do': './src/assets/images/dat_do_banner_expo_mockup_1796330694866.jpg',
  'vong-am': './src/assets/images/vong_am_banner_stage_mockup_1796330696289.jpg',
  skycamping: './src/assets/images/skycamping_banner_camp_1796495613427.jpg',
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

import { Language } from './region';

export function buildProjectMockupPlans(
  projects: CaseStudy[],
  lang: Language = 'vi'
): Record<string, ProjectMockupPlan> {
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  const isEn = lang === 'en';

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
          summaryLabel: isEn
            ? '600gsm cotton cards & Anodized aluminum badge'
            : 'Danh thiếp cotton 600gsm & Tem nhôm anod',
          spec: isEn
            ? '85 × 55 mm · Laser-etched speaker serial code'
            : '85 × 55 mm · Khắc laser mã seri loa',
        },
        {
          number: '03',
          kind: 'hero-scene',
          group: 'packaging-stationery',
          title: isEn
            ? 'Basalt Accessory Box, Anodized Aluminum Calibration Plate & Warranty Card'
            : 'Hộp phụ kiện đá bazan, Tấm chuẩn nhôm anod & Thẻ bảo hành',
          summaryLabel: isEn
            ? 'Basalt accessory box & Anodized plate'
            : 'Hộp phụ kiện đá bazan & Tấm chuẩn nhôm',
          spec: isEn
            ? 'Brushed anodized aluminum · 1200gsm dyed-core black board'
            : 'Nhôm anod hóa xước mờ · Carton đen nhuộm xơ 1200gsm',
        },
        {
          number: '04',
          kind: 'letterhead',
          group: 'packaging-stationery',
          title: isEn
            ? 'A4 Acoustic Frequency Calibration Certificate (210 × 297 mm)'
            : 'Chứng nhận đo đáp tuyến âm học chuẩn A4 (210 × 297 mm)',
          summaryLabel: isEn
            ? 'A4 acoustic calibration certificate'
            : 'Chứng nhận đo âm học chuẩn A4',
          spec: isEn
            ? '5:7 asymmetric grid · Ceramic workshop serial'
            : 'Lưới bất đối xứng 5:7 · Kèm số seri xưởng gốm',
        },
        {
          number: '05',
          kind: 'signage',
          group: 'space-digital',
          title: `${byId.khora?.collateralSpecs.signageTitle} & ${isEn ? 'Listening Room Poster' : 'Áp phích phòng nghe'}`,
          summaryLabel: isEn
            ? 'CNC steel signage & Listening room poster'
            : 'Biển thép CNC & Áp phích phòng nghe',
          spec: byId.khora?.collateralSpecs.signageSpec ?? (isEn ? '3mm CNC steel' : 'Thép 3mm CNC'),
        },
        {
          number: '06',
          kind: 'apparel',
          group: 'space-digital',
          title: byId.khora?.collateralSpecs.uniformItemTitle ?? (isEn ? 'Workshop Tee & Canvas Tote' : 'Áo xưởng gốm & Túi vải'),
          summaryLabel: isEn
            ? 'Workshop tee & Technician accessory tote'
            : 'Áo xưởng gốm & Túi vải phụ kiện',
          spec: byId.khora?.collateralSpecs.uniformMaterialSpec ?? '280gsm Cotton',
        },
        {
          number: '07',
          kind: 'digital',
          group: 'space-digital',
          title: byId.khora?.collateralSpecs.digitalOrPrintTitle ?? (isEn ? 'Acoustic Companion App UI' : 'Giao diện ứng dụng âm học'),
          summaryLabel: isEn
            ? 'OLED acoustic tuning app'
            : 'Ứng dụng đo âm học OLED',
          spec: isEn
            ? 'Room EQ 38 Hz – 22 kHz · OLED Dark Mode'
            : 'EQ phòng nghe 38 Hz – 22 kHz · Dark Mode OLED',
        },
        {
          number: '08',
          kind: 'banner',
          group: 'space-digital',
          title: isEn
            ? 'Outdoor Showroom Facade Billboard Banner (21:9)'
            : 'Banner mặt tiền showroom ngoài trời (Billboard 21:9)',
          summaryLabel: isEn
            ? 'Showroom facade banner'
            : 'Banner mặt tiền showroom',
          spec: isEn
            ? 'Matte black vinyl in anodized frame · Architectural spotlights'
            : 'Bạt vinyl đen mờ căng khung nhôm anod hóa · Đèn rọi kiến trúc',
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
          title: byId['vuon-suong']?.collateralSpecs.bagAndBoxTitle ?? (isEn ? 'Perfume Box & Boutique Bag' : 'Hộp nước hoa & Túi giấy'),
          summaryLabel: isEn
            ? 'Perfume coffret & Silk-handle paper bag'
            : 'Hộp nước hoa & Túi giấy quai lụa',
          spec: byId['vuon-suong']?.collateralSpecs.bagAndBoxSpec ?? (isEn ? 'Brushed brass foil' : 'Ép nhũ vàng đồng thau'),
        },
        {
          number: '03',
          kind: 'hero-scene',
          group: 'packaging-stationery',
          title: isEn
            ? 'Pine-Moss Linen Pouch & Da Lat Do-Paper Scent Blotter Pair'
            : 'Túi vải lanh rêu thông & Cặp thẻ thử hương giấy dó Đà Lạt',
          summaryLabel: isEn
            ? 'Pine-moss linen pouch & Scent blotters'
            : 'Túi vải lanh rêu thông & Cặp thẻ thử hương',
          spec: isEn
            ? 'Moss-dyed raw linen · 380gsm deckle-edge cotton paper'
            : 'Vải lanh thô nhuộm rêu · Giấy cotton mép xé tay 380gsm',
        },
        {
          number: '04',
          kind: 'letterhead',
          group: 'packaging-stationery',
          title: isEn
            ? 'Highland Essential Oil Distillation Record (A4)'
            : 'Ghi chép chưng cất tinh dầu cao nguyên chuẩn A4',
          summaryLabel: isEn
            ? 'A4 distillation log sheet'
            : 'Ghi chép chưng cất chuẩn A4',
          spec: isEn
            ? 'Apothecary central-axis layout · Batch 14 Da Lat'
            : 'Bố cục trục tâm bào chế · Mẻ số 14 Đà Lạt',
        },
        {
          number: '05',
          kind: 'signage',
          group: 'space-digital',
          title: `${byId['vuon-suong']?.collateralSpecs.signageTitle} & ${isEn ? 'A2 Botanical Print' : 'Tranh thảo mộc A2'}`,
          summaryLabel: isEn
            ? 'Brushed brass plaque & A2 botanical print'
            : 'Biển đồng thau & Tranh thảo mộc A2',
          spec: byId['vuon-suong']?.collateralSpecs.signageSpec ?? (isEn ? '4mm brushed brass' : 'Đồng thau xước mờ 4mm'),
        },
        {
          number: '06',
          kind: 'apparel',
          group: 'space-digital',
          title: byId['vuon-suong']?.collateralSpecs.uniformItemTitle ?? (isEn ? 'Compounding Apron & Linen Tote' : 'Tạp dề bào chế & Túi lanh'),
          summaryLabel: isEn
            ? 'Compounding apron & Linen tote'
            : 'Tạp dề pha chế & Túi vải lanh',
          spec: byId['vuon-suong']?.collateralSpecs.uniformMaterialSpec ?? '320gsm Linen',
        },
        {
          number: '07',
          kind: 'digital',
          group: 'space-digital',
          title: isEn
            ? 'Scent Consultation Booking & Highland Fragrance Pyramid Map'
            : 'Trải nghiệm đặt lịch thử hương & Bản đồ tầng mùi cao nguyên',
          summaryLabel: isEn
            ? 'Scent booking & Fragrance map UI'
            : 'Đặt lịch thử hương & Bản đồ tầng mùi',
          spec: isEn
            ? 'Three-Needle Pine · Stone Moss · Cedar'
            : byId['vuon-suong']?.collateralSpecs.appWidgetValue ?? 'Thông ba lá · Rêu đá',
        },
        {
          number: '08',
          kind: 'banner',
          group: 'space-digital',
          title: isEn
            ? 'Ceiling-Suspended Raw Linen Boutique Banner'
            : 'Banner vải lanh treo trần showroom thảo mộc',
          summaryLabel: isEn
            ? 'Suspended linen boutique banner'
            : 'Banner vải lanh treo trần boutique',
          spec: isEn
            ? '320gsm raw woven linen · Brushed brass suspension rod'
            : 'Vải lanh dệt thô 320gsm · Thanh treo đồng thau xước mờ',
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
          summaryLabel: isEn
            ? 'Tea-bar postcards & Tasting note tags'
            : 'Bưu thiếp quầy trà & Thẻ ghi chú hương trà',
          spec: isEn
            ? 'Tea-bar postcards · Emerald & Vermilion inks'
            : 'Bưu thiếp quầy trà · Mực Ngọc Lục Bảo & Đỏ Chu Sa',
        },
        {
          number: '03',
          kind: 'hero-scene',
          group: 'packaging-stationery',
          title: isEn
            ? 'Twin-Bottle Oolong Carrier, Ceramic Coaster & Tea-Bar Linen Cloth'
            : 'Hộp xách 2 chai trà Ô Long, Đế lót ly gốm & Khăn vải quầy bar',
          summaryLabel: isEn
            ? 'Twin Oolong carrier & Ceramic coaster'
            : 'Hộp xách 2 chai Ô Long & Lót ly gốm',
          spec: isEn
            ? 'Unbleached ivory kraft · Matte ceramic · Natural linen'
            : 'Kraft ngà không tẩy trắng · Gốm mộc men lì · Vải lanh tự nhiên',
        },
        {
          number: '04',
          kind: 'letterhead',
          group: 'packaging-stationery',
          title: isEn
            ? 'Bao Loc Oolong Tasting Profile Sheet (A4)'
            : 'Bảng phân tích hương vị Ô Long Bảo Lộc chuẩn A4',
          summaryLabel: isEn
            ? 'A4 flavor profile sheet'
            : 'Bảng phân tích hương vị chuẩn A4',
          spec: isEn
            ? '1,100m highland · 4°C spring water for 18 hours'
            : 'Đồi cao 1.100m · Nước suối 4°C trong 18 giờ',
        },
        {
          number: '05',
          kind: 'signage',
          group: 'space-digital',
          title: `${byId['tram-may']?.collateralSpecs.signageTitle} & ${isEn ? 'Spring Harvest A2 Poster' : 'Áp phích vụ Xuân A2'}`,
          summaryLabel: isEn
            ? 'Porch lightbox & Spring Harvest A2 poster'
            : 'Đèn hộp treo hiên & Áp phích vụ Xuân A2',
          spec: byId['tram-may']?.collateralSpecs.signageSpec ?? (isEn ? 'Opal acrylic · Emerald rim' : 'Mica sữa · Viền Ngọc Lục Bảo'),
        },
        {
          number: '06',
          kind: 'apparel',
          group: 'space-digital',
          title: byId['tram-may']?.collateralSpecs.uniformItemTitle ?? (isEn ? 'Mandarin-Collar Shirt & Chiller Bag' : 'Áo sơ mi pha chế cổ tàu & Túi giữ nhiệt quầy trà'),
          summaryLabel: isEn
            ? 'Barista shirt & Insulated chiller bag'
            : 'Áo sơ mi pha chế & Túi giữ nhiệt',
          spec: byId['tram-may']?.collateralSpecs.uniformMaterialSpec ?? '240gsm Cotton linen · 4°C insulated',
        },
        {
          number: '07',
          kind: 'digital',
          group: 'space-digital',
          title: isEn
            ? '18-Hour Cold-Brew Ordering App & Digital Menu'
            : 'Ứng dụng đặt trà ủ lạnh 18 giờ & Thực đơn trực tuyến',
          summaryLabel: isEn
            ? '18-hour cold-brew ordering app'
            : 'Ứng dụng đặt trà ủ lạnh 18 giờ',
          spec: isEn
            ? 'Dual Green / Black Oolong lines · Scheduled delivery'
            : 'Hai dòng hương Lục trà / Hồng trà · Giao định kỳ',
        },
        {
          number: '08',
          kind: 'banner',
          group: 'space-digital',
          title: isEn
            ? 'Timber Awning Facade Banner for Cold-Brew Tea Bar'
            : 'Banner mặt tiền mái hiên gỗ quầy trà ủ lạnh',
          summaryLabel: isEn
            ? 'Tea-bar awning banner'
            : 'Banner mái hiên quầy trà',
          spec: isEn
            ? 'Raw canvas grommeted banner · Emerald / Vermilion diptych'
            : 'Vải canvas mộc căng khoen thép · Song lập Ngọc Lục Bảo / Chu Sa',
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
          summaryLabel: isEn
            ? 'Blind-debossed cards & Woven yellow tags'
            : 'Danh thiếp dập chìm & Thẻ treo dệt vàng',
          spec: isEn
            ? '600gsm debossed cotton stock · Riveted woven fabric tags'
            : 'Giấy cotton 600gsm dập chìm · Thẻ vải dệt đinh tán',
        },
        {
          number: '03',
          kind: 'hero-scene',
          group: 'packaging-stationery',
          title: isEn
            ? 'Charcoal Project Binder, Safety-Yellow Material Swatch & Blueprint Tube'
            : 'Bìa hồ sơ dự án than chì, Thẻ mẫu vàng & Ống bản vẽ kỹ thuật',
          summaryLabel: isEn
            ? 'Project spec binder & Blueprint tube'
            : 'Bìa hồ sơ dự án & Ống bản vẽ kỹ thuật',
          spec: isEn
            ? 'Charcoal bookcloth · 400gsm safety-yellow specification cover'
            : 'Vải bọc sách đen than · Bìa màu vàng công trường 400gsm',
        },
        {
          number: '04',
          kind: 'letterhead',
          group: 'packaging-stationery',
          title: isEn
            ? 'Architectural Lighting Specification Sheet (A4)'
            : 'Tài liệu thông số chiếu sáng công trình chuẩn A4',
          summaryLabel: isEn
            ? 'A4 lighting specification sheet'
            : 'Tài liệu thông số chiếu sáng chuẩn A4',
          spec: isEn
            ? '2700K CRI > 95 LED engine · 12 × 6 blueprint grid'
            : 'Mô-đun LED 2700K CRI > 95 · Lưới bản vẽ 12 × 6',
        },
        {
          number: '05',
          kind: 'signage',
          group: 'space-digital',
          title: `${byId['khoi-09']?.collateralSpecs.signageTitle} & ${isEn ? 'A2 Wall Blueprint Poster' : 'Bản vẽ treo tường A2'}`,
          summaryLabel: isEn
            ? 'Concrete showroom plaque & A2 blueprint'
            : 'Biển bê tông showroom & Bản vẽ A2',
          spec: byId['khoi-09']?.collateralSpecs.signageSpec ?? (isEn ? '25mm GFRC concrete' : 'Bê tông sợi thủy tinh 25mm'),
        },
        {
          number: '06',
          kind: 'apparel',
          group: 'space-digital',
          title: byId['khoi-09']?.collateralSpecs.uniformItemTitle ?? (isEn ? 'Site Jacket & A3 Portfolio Bag' : 'Áo khoác công trình & Túi A3'),
          summaryLabel: isEn
            ? 'Site work jacket & A3 drawing bag'
            : 'Áo khoác công trình & Túi đựng bản vẽ A3',
          spec: byId['khoi-09']?.collateralSpecs.uniformMaterialSpec ?? '420gsm Canvas',
        },
        {
          number: '07',
          kind: 'digital',
          group: 'space-digital',
          title: isEn
            ? 'CAD/BIM Asset Portal & Photometric Spec Explorer for Architects'
            : 'Cổng thư viện CAD/BIM & Thông số trắc quang cho kiến trúc sư',
          summaryLabel: isEn
            ? 'CAD/BIM library & Photometric portal'
            : 'Cổng thư viện CAD/BIM & Trắc quang',
          spec: isEn
            ? '.DWG / .RVT formats · Module code K09-A'
            : 'Định dạng .DWG / .RVT · Mã cấu kiện K09-A',
        },
        {
          number: '08',
          kind: 'banner',
          group: 'space-digital',
          title: isEn
            ? 'Vertical Architectural Monolith Standee in Concrete Lobby'
            : 'Standee đứng kiến trúc tại sảnh showroom bê tông',
          summaryLabel: isEn
            ? 'Vertical monolith standee K09-A'
            : 'Standee đứng kiến trúc K09-A',
          spec: isEn
            ? '80×180cm black anodized aluminum frame · Silk-matte print'
            : 'Khung nhôm đen anodized 80×180cm · In PP mờ cán lụa',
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
          summaryLabel: isEn
            ? 'Foil-stamped cards & Dak Lak estate origin tags'
            : 'Danh thiếp ép kim & Thẻ vùng trồng Đắk Lắk',
          spec: isEn
            ? 'Traceability across 12 intercropped cacao-macadamia plots'
            : 'Thẻ truy xuất 12 vườn cacao xen canh mắc ca',
        },
        {
          number: '03',
          kind: 'hero-scene',
          group: 'packaging-stationery',
          title: isEn
            ? 'Terracotta Cacao Box, Roastery Canvas Apron & Dak Lak Provenance Card'
            : 'Hộp quà cacao đất nung, Vải tạp dề rang xay & Thẻ vùng trồng Đắk Lắk',
          summaryLabel: isEn
            ? 'Terracotta gift box & Roastery apron'
            : 'Hộp quà cacao đất nung & Vải tạp dề',
          spec: isEn
            ? 'Terracotta textured paper · Cacao-brown canvas · 350gsm cotton'
            : 'Giấy gân đất nung · Vải bố nâu cacao · Cotton 350gsm',
        },
        {
          number: '04',
          kind: 'packaging',
          group: 'packaging-stationery',
          title: byId['dat-do']?.collateralSpecs.bagAndBoxTitle ?? (isEn ? 'Curated Gift Box & Kraft Bag' : 'Hộp quà tuyển chọn & Túi kraft'),
          summaryLabel: isEn
            ? 'Curated gift box & Foil-stamped kraft bag'
            : 'Hộp quà tuyển chọn & Túi kraft ép nhũ',
          spec: byId['dat-do']?.collateralSpecs.bagAndBoxSpec ?? (isEn ? 'Coral & cream foil' : 'Ép nhũ san hô & kem'),
        },
        {
          number: '05',
          kind: 'signage',
          group: 'space-digital',
          title: `${byId['dat-do']?.collateralSpecs.signageTitle} & ${isEn ? 'A2 Exhibition Poster' : 'Áp phích triển lãm A2'}`,
          summaryLabel: isEn
            ? 'Walnut & brass sign & A2 expo poster'
            : 'Biển gỗ óc chó bảng đồng & Áp phích A2',
          spec: byId['dat-do']?.collateralSpecs.signageSpec ?? (isEn ? 'Solid oiled walnut' : 'Gỗ óc chó tự nhiên'),
        },
        {
          number: '06',
          kind: 'apparel',
          group: 'space-digital',
          title: byId['dat-do']?.collateralSpecs.uniformItemTitle ?? (isEn ? 'Roastery Apron & Kraft Bag' : 'Tạp dề xưởng rang & Túi kraft'),
          summaryLabel: isEn
            ? 'Roastery apron & Kraft retail bag'
            : 'Tạp dề xưởng rang & Túi kraft',
          spec: byId['dat-do']?.collateralSpecs.uniformMaterialSpec ?? (isEn ? 'Cacao-dyed woven canvas' : 'Vải bố nhuộm nâu cacao'),
        },
        {
          number: '07',
          kind: 'digital',
          group: 'space-digital',
          title: isEn
            ? 'Central Highlands Terroir Map & Web Fermentation Log'
            : 'Bản đồ vùng trồng Tây Nguyên & Nhật ký lên men trên web',
          summaryLabel: isEn
            ? 'Terroir map & Fermentation log'
            : 'Bản đồ vùng trồng & Nhật ký lên men',
          spec: isEn
            ? '600m elevation · 6-day wooden box fermentation'
            : 'Độ cao 600m · Lên men 6 ngày thùng gỗ sao',
        },
        {
          number: '08',
          kind: 'banner',
          group: 'space-digital',
          title: isEn
            ? 'Central Highlands Specialty Expo Booth Backdrop Banner'
            : 'Banner phông nền gian hàng triển lãm đặc sản Tây Nguyên',
          summaryLabel: isEn
            ? 'Dak Lak expo booth banner'
            : 'Banner gian hàng triển lãm Đắk Lắk',
          spec: isEn
            ? 'Tension fabric backdrop behind solid walnut tasting bar'
            : 'Vải căng tension fabric · Phía sau quầy thử vị gỗ óc chó',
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
          summaryLabel: isEn
            ? 'Numbered live passes & Vinyl center labels'
            : 'Thẻ đêm diễn đánh số & Nhãn tâm đĩa vinyl',
          spec: isEn
            ? 'Numbered postcards 001–500 · Vinyl center label'
            : 'Bưu thiếp đánh số 001–500 · Nhãn tâm đĩa vinyl',
        },
        {
          number: '03',
          kind: 'hero-scene',
          group: 'packaging-stationery',
          title: isEn
            ? '6×4 Grid 12" LP Jacket, Canvas Record Tote & Concert Pass'
            : 'Vỏ đĩa LP 12 inch lưới 6×4, Túi đựng đĩa canvas & Thẻ đêm diễn',
          summaryLabel: isEn
            ? '12" LP jacket & Canvas record tote'
            : 'Vỏ đĩa LP 12 inch & Túi canvas',
          spec: isEn
            ? '350gsm sleeve board · 380gsm canvas tote · Metal-clipped pass'
            : 'Bìa cứng 350gsm · Túi canvas 380gsm · Thẻ kẹp kim loại',
        },
        {
          number: '04',
          kind: 'letterhead',
          group: 'packaging-stationery',
          title: isEn
            ? 'Independent Sound Archive Press Release (A4)'
            : 'Thông cáo phát hành lưu trữ âm thanh độc lập chuẩn A4',
          summaryLabel: isEn
            ? 'A4 archive release press sheet'
            : 'Thông cáo phát hành lưu trữ chuẩn A4',
          spec: isEn
            ? '6×4 measure grid · Hanoi live recording session'
            : 'Lưới ô nhịp 6×4 · Đêm thu trực tiếp Hà Nội',
        },
        {
          number: '05',
          kind: 'signage',
          group: 'space-digital',
          title: `${byId['vong-am']?.collateralSpecs.signageTitle} & ${isEn ? 'A2 Silkscreen Poster' : 'Áp phích lụa A2'}`,
          summaryLabel: isEn
            ? 'Wall-mounted aluminum board & A2 silkscreen'
            : 'Biển nhôm gắn tường & Áp phích lụa A2',
          spec: byId['vong-am']?.collateralSpecs.signageSpec ?? (isEn ? 'Cobalt aluminum & crimson' : 'Nhôm coban & đỏ giao hưởng'),
        },
        {
          number: '06',
          kind: 'apparel',
          group: 'space-digital',
          title: byId['vong-am']?.collateralSpecs.uniformItemTitle ?? (isEn ? 'Tour Tee & 12" Vinyl Tote' : 'Áo thun lưu diễn & Túi đĩa 12"'),
          summaryLabel: isEn
            ? 'Tour tee & 12" vinyl record tote'
            : 'Áo thun lưu diễn & Túi đựng đĩa 12"',
          spec: byId['vong-am']?.collateralSpecs.uniformMaterialSpec ?? '300gsm Heavy cotton',
        },
        {
          number: '07',
          kind: 'digital',
          group: 'space-digital',
          title: isEn
            ? 'Online 33 RPM Archive Player & Release Index'
            : 'Trình phát lưu trữ 33 RPM trực tuyến & Lịch sử phát hành',
          summaryLabel: isEn
            ? 'Online 33 RPM archive player'
            : 'Trình phát lưu trữ 33 RPM trực tuyến',
          spec: isEn
            ? 'Archive Cat. VA-014 · 180g Vinyl direct stream'
            : 'Mã lưu trữ VA-014 · Phát trực tuyến bản thu 180g Vinyl',
        },
        {
          number: '08',
          kind: 'banner',
          group: 'space-digital',
          title: isEn
            ? 'Live Recording Concert Stage Backdrop Banner'
            : 'Banner sân khấu đêm diễn thu âm trực tiếp',
          summaryLabel: isEn
            ? 'Stage concert banner VA-014'
            : 'Banner sân khấu đêm diễn VA-014',
          spec: isEn
            ? 'Cobalt vinyl truss banner · Historic Hanoi factory hall'
            : 'Bạt vinyl coban căng khung giàn đèn sân khấu · Nhà máy cũ Hà Nội',
        },
      ],
    },
    skycamping: {
      heroScenePath: PROJECT_CUSTOM_SCENES.skycamping,
      photoFilterClass: 'contrast-[1.04] saturate-[1.04]',
      slots: [
        {
          number: '02',
          kind: 'stationery',
          group: 'packaging-stationery',
          title: `${byId.skycamping?.collateralSpecs.stationeryTitle} & ${byId.skycamping?.collateralSpecs.packagingTitle}`,
          summaryLabel: isEn
            ? 'Member cards & Highland luggage hangtag'
            : 'Thẻ thành viên & Thẻ treo hành lý cao nguyên',
          spec: isEn
            ? 'Heavy cotton card · Luggage hangtag'
            : 'Giấy cotton · Thẻ treo hành lý',
        },
        {
          number: '03',
          kind: 'hero-scene',
          group: 'packaging-stationery',
          title: isEn
            ? 'Expedition Case & Coordinate Plate'
            : 'Hộp dã ngoại & Bảng tọa độ',
          summaryLabel: isEn
            ? 'Expedition case & Coordinate plate'
            : 'Hộp dã ngoại & Bảng tọa độ',
          spec: isEn
            ? 'Rugged outdoor case · Powder-coated aluminum plate'
            : 'Vỏ hộp dã ngoại · Bảng nhôm sơn định vị',
        },
        {
          number: '04',
          kind: 'letterhead',
          group: 'packaging-stationery',
          title: isEn
            ? 'Highland Cloud-Hunting Trail Brief & Safety Sheet (A4)'
            : 'Cẩm nang an toàn cung đường & Lịch trình săn mây chuẩn A4',
          summaryLabel: isEn
            ? 'A4 trail safety & itinerary sheet'
            : 'Cẩm nang cung đường & Lịch trình A4',
          spec: isEn
            ? '1,450m Moc Chau plateau'
            : 'Độ cao 1.450m Mộc Châu',
        },
        {
          number: '05',
          kind: 'signage',
          group: 'space-digital',
          title: `${byId.skycamping?.collateralSpecs.signageTitle}`,
          summaryLabel: isEn
            ? 'Trailhead monolith & Photo-editorial poster'
            : 'Cột chỉ dẫn cung đường & Áp phích ảnh thực tế',
          spec: byId.skycamping?.collateralSpecs.signageSpec ?? (isEn ? '3mm pine-coated steel' : 'Thép sơn xanh thông 3mm'),
        },
        {
          number: '06',
          kind: 'apparel',
          group: 'space-digital',
          title: byId.skycamping?.collateralSpecs.uniformItemTitle ?? (isEn ? 'Pine Crew Pullover & Sky Ripstop Tote' : 'Áo nỉ dã ngoại & Túi canvas trời mây'),
          summaryLabel: isEn
            ? 'Crew pullover & Sky ripstop tote'
            : 'Áo nỉ hướng dẫn viên & Túi ripstop',
          spec: byId.skycamping?.collateralSpecs.uniformMaterialSpec ?? '340gsm Heavy cotton',
        },
        {
          number: '07',
          kind: 'digital',
          group: 'space-digital',
          title: byId.skycamping?.collateralSpecs.digitalOrPrintTitle ?? (isEn ? 'Trail Elevation & Glamping Booking App UI' : 'Ứng dụng bản đồ cung đường & Đặt lều trực tuyến'),
          summaryLabel: isEn
            ? 'Trail elevation & Booking app UI'
            : 'Bản đồ cung đường & Đặt lều trực tuyến',
          spec: isEn
            ? '1,450m Moc Chau · Sunrise Cloud Sea Forecast'
            : 'Độ cao 1.450m Mộc Châu · Dự báo biển mây bình minh',
        },
        {
          number: '08',
          kind: 'banner',
          group: 'space-digital',
          title: isEn
            ? 'Moc Chau Cloud Overlook Deck Outdoor Welcome Banner'
            : 'Banner gỗ chào đón tại đài ngắm mây cao nguyên Mộc Châu',
          summaryLabel: isEn
            ? 'Moc Chau cloud deck banner'
            : 'Banner đài ngắm mây Mộc Châu',
          spec: isEn
            ? 'Timber deck frame · Photo-editorial weatherproof canvas'
            : 'Khung gỗ ngoài trời · Bạt canvas in ảnh thực tế chống ẩm',
        },
      ],
    },
  };
}

export function getProjectMockupPlan(
  project: CaseStudy,
  allProjects: CaseStudy[],
  lang: Language = 'vi'
): ProjectMockupPlan {
  const plans = buildProjectMockupPlans(allProjects, lang);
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
  skycamping: {
    printInk: '#0F3931',
    printAccent: '#0369A1',
    darkCardInk: '#ECF4F6',
    darkCardAccent: '#7DD3FC',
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
