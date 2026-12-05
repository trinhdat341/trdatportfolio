import { ProjectCategory } from '../data/projects';
import { Language } from '../utils/region';

export const CATEGORY_FILTERS_I18N: Record<
  Language,
  Array<{ id: ProjectCategory; label: string }>
> = {
  vi: [
    { id: 'all', label: 'Tất cả (06)' },
    { id: 'product-packaging', label: 'Sản phẩm & Bao bì' },
    { id: 'architecture-space', label: 'Kiến trúc & Vật liệu' },
    { id: 'culture-publishing', label: 'Văn hóa & Ấn phẩm' },
  ],
  en: [
    { id: 'all', label: 'All (06)' },
    { id: 'product-packaging', label: 'Product & Packaging' },
    { id: 'architecture-space', label: 'Architecture & Material' },
    { id: 'culture-publishing', label: 'Culture & Publishing' },
  ],
};

export const PROCESS_STEPS_I18N: Record<
  Language,
  Array<{ step: string; title: string; description: string }>
> = {
  vi: [
    {
      step: '01',
      title: 'Khám phá',
      description:
        'Tìm hiểu thương hiệu, nghiên cứu thị trường, đối tượng và thu thập những chất liệu hình ảnh để hình thành định hướng sáng tạo.',
    },
    {
      step: '02',
      title: 'Định hình',
      description:
        'Phát triển ý tưởng chủ đạo, xây dựng ngôn ngữ thị giác, lựa chọn phong cách, màu sắc và kiểu chữ.',
    },
    {
      step: '03',
      title: 'Triển khai',
      description:
        'Hiện thực hóa concept thành các thiết kế cụ thể: logo, ấn phẩm, bao bì, hệ thống nhận diện và các ứng dụng.',
    },
    {
      step: '04',
      title: 'Hoàn thiện',
      description:
        'Kiểm tra tính nhất quán, tinh chỉnh chi tiết, hoàn thiện file thiết kế và trình bày sản phẩm cuối cùng.',
    },
  ],
  en: [
    {
      step: '01',
      title: 'Discover',
      description:
        'Research brand roots, market context, audience insights, and tactile visual references to anchor the creative direction.',
    },
    {
      step: '02',
      title: 'Define',
      description:
        'Shape the core concept, establish the visual language, and curate bespoke typography, contrast pairs, and material tone.',
    },
    {
      step: '03',
      title: 'Execute',
      description:
        'Translate the concept into tangible deliverables: brand marks, stationery, structural packaging, collateral, and spatial touchpoints.',
    },
    {
      step: '04',
      title: 'Refine',
      description:
        'Audit system consistency across every scale, polish craft details, prepare print-ready masters, and present the complete identity.',
    },
  ],
};

export const UI_TEXT = {
  vi: {
    header: {
      navAria: 'Điều hướng chính',
      mobileNavAria: 'Điều hướng di động',
      works: 'Tác phẩm',
      about: 'Giới thiệu',
      process: 'Quy trình',
      contact: 'Liên hệ',
      aboutAndProcess: 'Giới thiệu & Quy trình',
      startProject: 'Bắt đầu dự án',
      openMenu: 'Mở menu điều hướng',
      closeMenu: 'Đóng menu điều hướng',
      langSwitchAria: 'Chọn ngôn ngữ hiển thị',
    },
    curtain: {
      portfolioEyebrow: 'Trịnh Tiến Đạt · Portfolio',
      sixProjectsTitle: '06 Hồ Sơ Dự Án',
      homeTitle: 'Trang Chủ',
      aboutEyebrow: 'Trịnh Tiến Đạt · Graphic Design',
      processTitle: 'Quy Trình 4 Giai Đoạn',
      aboutTitle: 'Giới Thiệu Studio',
      caseStudyPrefix: 'Hồ sơ',
    },
    hero: {
      headline: 'Kiến tạo bản sắc thương hiệu từ vật liệu, kiểu chữ và cá tính riêng.',
      subtitle: 'Tôi là Trịnh Tiến Đạt, chuyên viên thiết kế đồ họa',
      exploreCta: 'Khám phá 6 dự án',
      quickViewPrefix: 'Xem nhanh',
      spotlightPrefix: 'Dự án tiêu điểm',
      openSpotlightAria: 'Mở nhanh dự án tiêu điểm',
      quickSwitch: 'Chuyển nhanh:',
      previewProjectAria: 'Xem trước dự án',
      artifactsAlt: [
        'Vật thể 3D tạo hình chữ điêu khắc, vòng đồng và compa thiết kế',
        'Bảng quạt mẫu màu giấy mỹ thuật 3D và viên sắc tố thủy tinh mờ',
        'Dụng cụ phác thảo 3D với bút kỹ thuật, thước đồng và cuộn giấy cotton',
        'Mẫu bao bì 3D gồm hộp giấy thô, chai gốm men lì và ấn đồng',
        'Hệ lưới tỷ lệ vàng trên kính mờ, thước nhôm và kính lúp 3D',
      ],
    },
    gallery: {
      eyebrow: 'Tuyển tập tác phẩm chọn lọc · 2024 – 2026',
      heading: 'Sáu hồ sơ nhận diện thương hiệu',
      description:
        'Mỗi dự án được định hình bằng một kiểu chữ nghệ thuật riêng và cặp màu sắc tương phản đặc trưng, phản ánh đúng về câu chuyện thương hiệu.',
      filterAria: 'Lọc dự án theo lĩnh vực',
    },
    card: {
      openAriaPrefix: 'Mở hồ sơ dự án',
      paletteAria: 'Bảng màu thương hiệu',
      fontPrefix: 'Kiểu chữ:',
      cta: 'Xem hồ sơ dự án',
    },
    detail: {
      backToWorks: 'Quay lại 6 dự án',
      caseStudyCounter: 'Hồ sơ',
      artisticTypePrefix: 'Kiểu chữ nghệ thuật:',
      primaryPlateLabel: '01 · Sản phẩm & Bao bì chính',
      typeSectionPrefix: '01. Nghệ thuật kiểu chữ —',
      glyphStrip: 'A Ă Â B C D Đ E Ê G H I K L M N O Ô Ơ P Q R S T U Ư V X Y · 0123456789',
      paletteHeading: '02. Bảng màu',
      paletteHint: 'Nhấn vào từng ô màu để sao chép mã HEX.',
      copied: 'Đã chép',
      logoHeading: '03. Phân tích Logo & Hình khối',
      logoGridAria: 'Chế độ hiển thị lưới logo',
      gridOn: 'Lưới dựng hình',
      gridOff: 'Hoàn thiện',
      geometryLabel: 'Tỷ lệ dựng hình:',
      clearspaceLabel: 'Vùng an toàn:',
      usageHeading: 'Ứng dụng thực tế của biểu trưng',
      challengeHeading: 'Bối cảnh & Thách thức',
      directionHeading: 'Định hướng sáng tạo',
      prevPrefix: 'Dự án trước',
      nextPrefix: 'Dự án tiếp theo',
    },
    collateral: {
      eyebrow: '04. Hệ thống ấn phẩm & Ứng dụng thực tế (02 – 08)',
      heading: 'Ứng dụng thực tế',
      filterAria: 'Chọn nhóm ấn phẩm bộ nhận diện',
      filterAll: 'Toàn bộ (07)',
      filterPackaging: 'Bao bì & Văn phòng',
      filterSpaceDigital: 'Số hóa & Không gian',
    },
    about: {
      eyebrow: 'Về tôi - Trịnh Tiến Đạt',
      bio1: 'Là một người yêu thích sáng tạo và có niềm đam mê với thiết kế đồ họa. Tôi luôn hứng thú với việc khám phá những ý tưởng mới, kết hợp màu sắc, hình ảnh và typography để tạo nên những sản phẩm thiết kế mang tính thẩm mỹ và truyền tải thông điệp hiệu quả.',
      bio2: 'Đối với tôi, thiết kế không chỉ đơn thuần là tạo ra những hình ảnh đẹp, mà còn là cách kể một câu chuyện, thể hiện cảm xúc và tạo nên sự kết nối thông qua ngôn ngữ thị giác.',
      bio3: 'Không ngừng học hỏi, trải nghiệm và phát triển tư duy sáng tạo để hoàn thiện bản thân qua từng dự án.',
      exploreCta: 'Xem 6 hồ sơ dự án',
      connectCta: 'Kết nối với tôi',
      avatarAlt: 'Ảnh đại diện Trịnh Tiến Đạt',
      processEyebrow: 'Phương pháp thực hành',
      processHeading: 'Quy trình 4 giai đoạn',
      journeyHeading: 'HÀNH TRÌNH SÁNG TẠO',
      educationHeading: 'Học Vấn',
      educationDegree: 'Master Media - chuyên viên thiết kế đồ họa',
      skillsHeading: 'Kĩ năng chuyên môn',
      proficientHeading: 'Thành thạo',
      basicHeading: 'Cơ bản',
    },
    contact: {
      eyebrow: 'Kết nối với tôi',
      headline: 'Cùng tạo nên bản sắc không thể nhầm lẫn cho thương hiệu của bạn.',
      emailLabel: 'Email làm việc',
      phoneLabel: 'Liên lạc',
      locationLabel: 'Vị trí',
      locationValue: 'Thành phố Sầm Sơn tỉnh Thanh Hóa',
    },
    footer: {
      copyright: '© 2026 Trịnh Tiến Đạt · Graphic Designer.',
      navAria: 'Liên kết chân trang',
      featuredLink: '6 Dự án tiêu biểu',
    },
  },
  en: {
    header: {
      navAria: 'Primary navigation',
      mobileNavAria: 'Mobile navigation',
      works: 'Works',
      about: 'About',
      process: 'Process',
      contact: 'Contact',
      aboutAndProcess: 'About & Process',
      startProject: 'Start a Project',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      langSwitchAria: 'Select display language',
    },
    curtain: {
      portfolioEyebrow: 'Trinh Tien Dat · Portfolio',
      sixProjectsTitle: '06 Case Studies',
      homeTitle: 'Home',
      aboutEyebrow: 'Trinh Tien Dat · Graphic Design',
      processTitle: '4-Stage Process',
      aboutTitle: 'About Studio',
      caseStudyPrefix: 'Case Study',
    },
    hero: {
      headline: 'Crafting distinctive brand identities through material, typography, and character.',
      subtitle: 'I am Trinh Tien Dat, Graphic Designer',
      exploreCta: 'Explore 6 Projects',
      quickViewPrefix: 'Quick view',
      spotlightPrefix: 'Spotlight',
      openSpotlightAria: 'Quick open spotlight project',
      quickSwitch: 'Quick switch:',
      previewProjectAria: 'Preview project',
      artifactsAlt: [
        '3D sculpted typography forms with brass rings and drafting compass',
        '3D art-paper color swatch fan and frosted glass pigment tokens',
        '3D sketching kit with technical pens, brass ruler, and cotton paper roll',
        '3D packaging study featuring kraft boxes, matte ceramic vessel, and brass seal',
        '3D golden-ratio layout grid on frosted glass with aluminum ruler and loupe',
      ],
    },
    gallery: {
      eyebrow: 'Selected Works · 2024 – 2026',
      heading: 'Six Brand Identity Case Studies',
      description:
        'Each project is shaped by an expressive display typeface and a signature high-contrast palette, reflecting the true character of the brand.',
      filterAria: 'Filter projects by discipline',
    },
    card: {
      openAriaPrefix: 'Open case study',
      paletteAria: 'Brand color palette',
      fontPrefix: 'Typeface:',
      cta: 'View Case Study',
    },
    detail: {
      backToWorks: 'Back to 6 projects',
      caseStudyCounter: 'Case Study',
      artisticTypePrefix: 'Display Typeface:',
      primaryPlateLabel: '01 · Flagship Product & Packaging',
      typeSectionPrefix: '01. Typography Specimen —',
      glyphStrip: 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z · 0123456789',
      paletteHeading: '02. Color Palette',
      paletteHint: 'Click any swatch to copy its HEX code.',
      copied: 'Copied',
      logoHeading: '03. Logo & Form Analysis',
      logoGridAria: 'Logo grid display mode',
      gridOn: 'Construction Grid',
      gridOff: 'Final Mark',
      geometryLabel: 'Construction Ratio:',
      clearspaceLabel: 'Clearspace Rule:',
      usageHeading: 'Brand Mark Applications',
      challengeHeading: 'Context & Challenge',
      directionHeading: 'Creative Direction',
      prevPrefix: 'Previous Project',
      nextPrefix: 'Next Project',
    },
    collateral: {
      eyebrow: '04. Identity System & Real-World Applications (02 – 08)',
      heading: 'Real-World Applications',
      filterAria: 'Filter identity collateral group',
      filterAll: 'All (07)',
      filterPackaging: 'Packaging & Stationery',
      filterSpaceDigital: 'Space & Digital',
    },
    about: {
      eyebrow: 'About me — Trinh Tien Dat',
      bio1: 'I am a creative practitioner with a deep passion for graphic design. I thrive on exploring fresh concepts—combining color, imagery, and typography to craft visual systems that feel tactile, memorable, and purposeful.',
      bio2: 'To me, design is never merely about making attractive visuals; it is a way to tell a story, evoke emotion, and build lasting resonance through visual language.',
      bio3: 'Continuously learning, experimenting, and sharpening creative thinking across every commission.',
      exploreCta: 'Explore 6 Case Studies',
      connectCta: 'Connect with me',
      avatarAlt: 'Portrait of Trinh Tien Dat',
      processEyebrow: 'Practice Methodology',
      processHeading: '4-Stage Process',
      journeyHeading: 'CREATIVE JOURNEY',
      educationHeading: 'Education',
      educationDegree: 'Master Media — Graphic Design Specialist',
      skillsHeading: 'Professional Skills',
      proficientHeading: 'Proficient',
      basicHeading: 'Basic',
    },
    contact: {
      eyebrow: 'Get in touch',
      headline: "Let's craft an unmistakable identity for your brand.",
      emailLabel: 'Work Email',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      locationValue: 'Sam Son City, Thanh Hoa Province, Vietnam',
    },
    footer: {
      copyright: '© 2026 Trinh Tien Dat · Graphic Designer.',
      navAria: 'Footer links',
      featuredLink: '6 Featured Projects',
    },
  },
} as const;
