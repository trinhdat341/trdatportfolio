import { CaseStudy, CASE_STUDIES, CollateralSpecs } from '../data/projects';
import { Language } from '../utils/region';

type ExternalCollateralSpecKeys =
  | 'stationeryTitle'
  | 'packagingTitle'
  | 'bagAndBoxTitle'
  | 'bagAndBoxSpec'
  | 'digitalOrPrintTitle'
  | 'uniformItemTitle'
  | 'uniformMaterialSpec'
  | 'signageTitle'
  | 'signageSpec';

type LocalizedProjectPatch = Pick<
  CaseStudy,
  | 'tagline'
  | 'categoryLabel'
  | 'clientLocation'
  | 'imageAlt'
  | 'collateralCaption'
  | 'artisticFontStyle'
  | 'specimenSample'
  | 'logoAnalysis'
  | 'layoutAnalysis'
  | 'summary'
  | 'challenge'
  | 'direction'
  | 'deliverables'
> & {
  collateralSpecsOutsideImage: Pick<CollateralSpecs, ExternalCollateralSpecKeys>;
  swatches: Array<{ name: string; role: string }>;
  metrics: Array<{ label: string }>;
};

const EN_PROJECT_PATCHES: Record<string, LocalizedProjectPatch> = {
  khora: {
    tagline: 'Handcrafted Ceramic Sculptural Speaker & Minimalist Identity',
    categoryLabel: 'Product & Packaging',
    clientLocation: 'Ho Chi Minh City',
    imageAlt:
      'KHORA matte black ceramic wireless speaker and rigid black presentation box on basalt stone',
    collateralCaption:
      'The KHORA identity unifies a single geometric mark across rigid packaging, carry bags, 600gsm black cotton cards, serialized aluminum plates, and technical A4 documents.',
    collateralSpecsOutsideImage: {
      stationeryTitle: 'Warranty Card & 600gsm Black Cotton Business Cards',
      packagingTitle: 'Laser-Engraved Aluminum Plate & Box Seal',
      bagAndBoxTitle: 'Rigid Acoustic Box & Matte Black Boutique Bag',
      bagAndBoxSpec: '1200gsm dyed-core black board · Kiln-orange silkscreen',
      digitalOrPrintTitle: 'KHORA Acoustic Companion App UI',
      uniformItemTitle: 'Ceramic Workshop Tee & Technician Tote',
      uniformMaterialSpec: '280gsm basalt cotton · Left-chest embroidery',
      signageTitle: 'Powder-Coated Steel Facade Lightbox',
      signageSpec: '3mm CNC-cut steel · Indirect halo illumination',
    },
    artisticFontStyle: 'Wide futuristic geometry with crisp architectural angles',
    specimenSample: 'Resonance born from monolithic fired earth.',
    swatches: [
      { name: 'Basalt Stone', role: 'Primary Surface & Ceramic Body' },
      { name: 'Kiln Orange', role: 'Identity Signature Accent' },
      { name: 'Raw Porcelain', role: 'Typography & Technical Specs' },
    ],
    logoAnalysis: {
      conceptTitle: 'Open Octagonal Chamber & Acoustic Core',
      symbolism:
        'An open octagonal frame with two symmetrical horizontal acoustic ports encloses concentric sound rings and a kiln-orange core, uniting loudspeaker projection with ceramic firing heat.',
      geometryRule:
        'Built on an 8×8 square grid with vertical alignment ticks to ensure dead-center stamping on ceramic grilles and box lids.',
      clearspaceRule: 'Minimum clearspace equal to one-quarter of the central core diameter.',
      usageVariants: [
        'Precision blind-debossed centered on the matte black ceramic speaker grille',
        'Two-color Raw Porcelain and Kiln Orange screen print across rigid boxes and bags',
        'Simplified into companion app icon and laser-etched serial badges',
      ],
    },
    layoutAnalysis: {
      title: '5:7 Asymmetric Split Composition',
      gridSpec: '12-column grid · 5:7 type-to-image ratio · Hard left-edge anchor',
      hierarchy:
        'The eye moves from fine technical specs at top-left, pauses on the wide KHORA wordmark, and glides into the hero product frame occupying 58% of the canvas.',
      whitespaceShare: '38%',
      columnsCount: '12 columns',
      focalAnchor: 'Ceramic speaker silhouette & Kiln-orange center',
      pattern: 'asymmetric-split',
    },
    summary:
      'End-to-end brand language, ceramic surface detailing, and protective rigid packaging for handcrafted wireless Hi-Fi speakers fired in Binh Duong.',
    challenge:
      'Audio hardware is often dominated by cold brushed metal and flashy RGB LEDs. KHORA needed an identity that honors the quiet warmth of raw terracotta while projecting mechanical precision.',
    direction:
      'Paired wide, resonant Unbounded typography with stark basalt black and glowing kiln-orange contrasts—balancing primal craft with forward-looking acoustic engineering.',
    deliverables: [
      'Brand Strategy & Positioning',
      'Debossed Ceramic Body Emblem',
      'Rigid Box & Molded Pulp Protection',
      'Acoustic Manual & Serial Warranty Card',
    ],
    metrics: [
      { label: 'Pre-orders within first 3 weeks' },
      { label: 'Brand recall lift at Audio Expo' },
      { label: 'Plastic-free packaging components' },
    ],
  },
  'vuon-suong': {
    tagline: 'Highland Botanical Perfumery & Embossed Gift Boxes',
    categoryLabel: 'Product & Packaging',
    clientLocation: 'Da Lat',
    imageAlt:
      'VUON SUONG moss-green glass perfume bottle with brushed brass cap and embossed pine box on stone',
    collateralCaption:
      'The VUON SUONG identity unifies the dew-and-pine emblem across bottle labels, brass-foiled coffrets, boutique bags, scent blotters, and botanical dossiers.',
    collateralSpecsOutsideImage: {
      stationeryTitle: 'Do-Paper Business Cards & Scent Blotters',
      packagingTitle: 'Blind-Embossed Scent Card & Brass Wax Seal',
      bagAndBoxTitle: 'Pine-Moss Fragrance Box & Silk-Handle Bag',
      bagAndBoxSpec: '350gsm moss-dyed art paper · Matte gold foil',
      digitalOrPrintTitle: 'Fragrance Trial Envelope & Botanical Guide',
      uniformItemTitle: 'Botanical Compounding Linen Apron & Tote',
      uniformMaterialSpec: '320gsm raw linen · Matte brass thread embroidery',
      signageTitle: 'Brushed Brass Facade Plaque on Stone Wall',
      signageSpec: '4mm chemically etched brass · 18mm standoffs',
    },
    artisticFontStyle: 'Delicate classical serif with poetic rhythm',
    specimenSample: 'Breath of highland pines in the morning mist.',
    swatches: [
      { name: 'Night Pine Moss', role: 'Glass Bottle & Rigid Box' },
      { name: 'Aged Brass', role: 'Machined Cap & Foil Stamping' },
      { name: 'Ivory Do Paper', role: 'Labels & Typography' },
    ],
    logoAnalysis: {
      conceptTitle: 'Botanical Double Arch & Pine Dewdrop',
      symbolism:
        'A double-lined rounded arch recalls heritage apothecary labels, framing an early-morning dewdrop suspended over symmetrical V-shaped pine needles.',
      geometryRule:
        'Vertical 3:4 arch ratio with consistent 90° pine needle angles scaled cleanly from 50ml flacons to gift coffrets.',
      clearspaceRule: 'Clearspace equal to half the radius of the upper arch.',
      usageVariants: [
        'Printed in deep pine ink on uncoated ivory paper along the front glass face',
        'Hot-stamped in satin brass foil on rigid coffret lids and boutique carrier bags',
        'Cast into brass wax seals for private fragrance correspondence',
      ],
    },
    layoutAnalysis: {
      title: 'Classical Apothecary Central-Axis Layout',
      gridSpec: 'Single central-axis grid · 3:4 label ratio · Generous outer margins',
      hierarchy:
        'All typography and botanical emblems align along a serene center spine, evoking 19th-century herbarium plates for quiet credibility.',
      whitespaceShare: '46%',
      columnsCount: '1 central axis',
      focalAnchor: 'Ivory Do-paper label & Dewdrop crest',
      pattern: 'apothecary-seal',
    },
    summary:
      'Visual identity and tactile packaging for an artisanal highland perfumery distilling native pine resin, stone moss, and cedarwood.',
    challenge:
      'Convey the damp poetry of misty Da Lat pine forests through physical packaging without drifting into generic herbal-cosmetic clichés.',
    direction:
      'Used sculpted Cormorant Garamond italics alongside blind-debossed pine needles on deep moss paper, accented by brushed raw brass.',
    deliverables: [
      'Brand Identity & Flacon Label System',
      'Blind-Embossed Botanical Box Artwork',
      'CNC-Turned Brushed Brass Cap Design',
      'Scent Blotter Kit & Unlaminated Bags',
    ],
    metrics: [
      { label: 'Curated concept boutiques stocking line' },
      { label: 'Year-end holiday gift order growth' },
      { label: 'Recycled stock & soy-based inks' },
    ],
  },
  'tram-may': {
    tagline: 'Cold-Brewed Oolong Tea & Contemporary Gift Packaging',
    categoryLabel: 'Product & Packaging',
    clientLocation: 'Bao Loc — Hanoi',
    imageAlt:
      'Two TRAM MAY frosted glass cold-brew tea bottles in jade green and amber beside ivory carry box and ceramic cup',
    collateralCaption:
      'TRAM MAY deploys one rounded-square seal consistently across emerald and vermilion bottle labels, glue-free twin packs, coasters, and tea-bar stationery.',
    collateralSpecsOutsideImage: {
      stationeryTitle: 'Tasting Note Cards & Tea-Bar Postcards',
      packagingTitle: 'Bottle Neck Seals & Dual Flavor Hangtags',
      bagAndBoxTitle: 'Twin-Bottle Carrier & Twisted-Handle Gift Bag',
      bagAndBoxSpec: 'Unbleached ivory board · Vermilion seal stamp',
      digitalOrPrintTitle: 'Tea-Bar Menu & Glazed Ceramic Coasters',
      uniformItemTitle: 'Mandarin-Collar Barista Shirt & Chiller Bag',
      uniformMaterialSpec: '240gsm raw cotton-linen · 4°C insulated liner',
      signageTitle: 'Round Milk-Acrylic Hanging Porch Lightbox',
      signageSpec: 'Diffused opal acrylic · Emerald steel rim',
    },
    artisticFontStyle: 'Sculptural display serif with expressive flared terminals',
    specimenSample: 'Eighteen hours cold-steeped for cloud-hill purity.',
    swatches: [
      { name: 'Porcelain Ivory', role: 'Carrier Box & Editorial Surface' },
      { name: 'Imperial Emerald', role: 'Green Oolong & Primary Ink' },
      { name: 'Vermilion Red', role: 'Black Tea Label & Seal Stamp' },
    ],
    logoAnalysis: {
      conceptTitle: 'Cloud Waves & Three Young Tea Buds',
      symbolism:
        'A double-line rounded-square seal frames three rising tea shoots nestled between symmetrical upper and lower bands of Bao Loc highland mist.',
      geometryRule:
        '1:1 seal frame with 20% corner radius and centrally converged buds that stay crisp down to 20mm on bottle neck hangtags.',
      clearspaceRule: 'Minimum perimeter padding equal to the height of one tea shoot.',
      usageVariants: [
        'Dual-tone Emerald & Vermilion seal stamped prominently on ivory carriers',
        'Flavor-matched monochrome seals across frosted green and black tea bottles',
        'Kiln-transferred onto ceramic bar coasters and tasting cards',
      ],
    },
    layoutAnalysis: {
      title: 'Paired Dual-Flavor Symmetrical Split',
      gridSpec: '2-panel 6:6 diptych grid · Corner-cut hairline frames',
      hierarchy:
        'Places Emerald and Vermilion side-by-side over Porcelain Ivory, guiding instant visual comparison from tea varietal name down to the 18-hour steep spec.',
      whitespaceShare: '42%',
      columnsCount: '2 balanced panels',
      focalAnchor: 'Opposing Emerald / Vermilion bottle labels',
      pattern: 'botanical-centered',
    },
    summary:
      'Reimagining traditional Bao Loc Oolong ritual as a bottled cold-brew beverage crafted for modern urban palettes.',
    challenge:
      'Stand out decisively across crowded refrigerated retail shelves while honoring Eastern tea heritage with a fresh, uncluttered voice.',
    direction:
      'High-contrast Chonburi letterforms anchor chamfered apothecary frames, driven by an unmistakable Emerald and Vermilion pairing on warm ivory stock.',
    deliverables: [
      'Custom Wordmark & Frosted Bottle Labels',
      'Glue-Free Die-Cut Twin Bottle Carrier',
      'Botanical Iconography & Flavor Seal System',
      'Commercial Photography & Bar POSM',
    ],
    metrics: [
      { label: 'Bottles sold during launch quarter' },
      { label: 'Regional beverage packaging awards' },
      { label: 'Shelf recognition uplift in retail' },
    ],
  },
  'khoi-09': {
    tagline: 'Cast-Concrete Architectural Lamps & Technical Documentation',
    categoryLabel: 'Architecture & Material',
    clientLocation: 'Da Nang',
    imageAlt:
      'KHOI 09 cast-concrete architectural desk lamp beside charcoal spec folder and industrial yellow swatch card',
    collateralCaption:
      'KHOI 09 unifies its cantilevered L-block and 45° light-beam mark across architectural binders, material swatch cards, debossed stationery, woven tags, and CAD specs.',
    collateralSpecsOutsideImage: {
      stationeryTitle: 'Blind-Debossed Cards & Photometric Spec Sheets',
      packagingTitle: 'Woven Yellow Spec Tag & Serial Plate',
      bagAndBoxTitle: 'Transit Crates & B2B Architectural Binders',
      bagAndBoxSpec: 'Charcoal bookcloth · Safety-yellow screen print',
      digitalOrPrintTitle: 'A4 Architectural Drawing Cover Sheet',
      uniformItemTitle: 'Site Work Jacket & A3 Drawing Portfolio Bag',
      uniformMaterialSpec: '420gsm waxed canvas · Reflective yellow woven patch',
      signageTitle: 'Cast-Concrete Column Plaque in Showroom Lobby',
      signageSpec: '25mm GFRC concrete · Brass & matte yellow inlays',
    },
    artisticFontStyle: 'Tall condensed industrial poster grotesk',
    specimenSample: 'Light carved directly from architectural formwork.',
    swatches: [
      { name: 'Charcoal Cement', role: 'Spec Binders & Raw Cast Body' },
      { name: 'Site Safety Yellow', role: 'Technical Index & Highlights' },
      { name: 'Chalk White', role: 'Blueprint Lines & Copy' },
    ],
    logoAnalysis: {
      conceptTitle: 'Cantilevered L-Block & 45° Light Beam',
      symbolism:
        'Distilled directly from the lamp’s cantilevered concrete arm: a chamfered architectural L-profile sheltering a 45° safety-yellow wedge of directional light.',
      geometryRule:
        'Constructed on a strict square grid with a 45° diagonal cut so CNC milling and micro woven labels share identical proportions.',
      clearspaceRule: 'Protected zone equal to the width of the vertical L-column.',
      usageVariants: [
        'Screen-printed in Chalk White and Safety Yellow on architectural binders',
        'Monochrome black stamp across yellow material sample swatch cards',
        'Embossed with serial codes beneath cast-concrete lamp bases',
      ],
    },
    layoutAnalysis: {
      title: 'Technical Blueprint Modular Grid',
      gridSpec: '12-column × 6-row Bento grid · Hairline-ruled spec tables',
      hierarchy:
        'A safety-yellow left index column anchors category codes while modular specification cells organize photometric data under towering Big Shoulders Display headers.',
      whitespaceShare: '28%',
      columnsCount: '12 cols × 6 rows',
      focalAnchor: 'Safety-yellow index column & Concrete lamp form',
      pattern: 'brutalist-modular',
    },
    summary:
      'Brand identity, architect specification binders, and technical marketing suite for cast-concrete architectural lighting.',
    challenge:
      'Elevate raw, heavy poured concrete into a refined architectural specification brand trusted by interior studios and hospitality developers.',
    direction:
      'Soaring Big Shoulders Display type mirrors structural columns, locked into technical blueprint grids with sharp industrial yellow contrast against charcoal cement.',
    deliverables: [
      'Comprehensive Brand Guidelines',
      'Architect B2B Specification Dossiers',
      '600gsm Blind-Debossed Business Cards',
      'Electrical Rating Plates & Timber Crating',
    ],
    metrics: [
      { label: 'Architecture practices ordering regularly' },
      { label: 'Boutique hotels fitted with KHOI 09' },
      { label: 'B2B project RFQs within 6 months' },
    ],
  },
  'dat-do': {
    tagline: 'Single-Origin Central Highlands Chocolate',
    categoryLabel: 'Product & Packaging',
    clientLocation: 'Dak Lak',
    imageAlt:
      'Three DAT DO artisan chocolate bars wrapped in terracotta, cacao brown, and cream paper on walnut tray with cacao pods',
    collateralCaption:
      'DAT DO aligns its brocade-diamond cacao crest across 70%–75%–65% bar wrappers, basalt gift coffrets, kraft bags, and single-origin farmer traceability cards.',
    collateralSpecsOutsideImage: {
      stationeryTitle: 'Farmer Story Cards & Textured Paper Stationery',
      packagingTitle: 'Belly Bands for 70% & 75% Single-Origin Bars',
      bagAndBoxTitle: 'Curated Gift Box & Dak Lak Kraft Carry Bag',
      bagAndBoxSpec: '320gsm basalt-textured board · Coral & cream foil',
      digitalOrPrintTitle: 'Central Highlands Estate Provenance Card',
      uniformItemTitle: 'Roastery Canvas Apron & Kraft Retail Bag',
      uniformMaterialSpec: 'Cacao-dyed canvas · Coral metallic foil transfer',
      signageTitle: 'Carved Walnut & Brass Frame Showroom Sign',
      signageSpec: 'Oiled solid walnut · CNC-cut brass emblem',
    },
    artisticFontStyle: 'Warm, full-bodied serif with organic hand-crafted curves',
    specimenSample: 'Pure origin character from fertile red basalt soil.',
    swatches: [
      { name: 'Roasted Cacao', role: 'Primary Ground & 75% Wrapper' },
      { name: 'Laterite Coral', role: '70% Bar & Highlight Foil' },
      { name: 'Vanilla Cream', role: 'Typography & Origin Seal' },
    ],
    logoAnalysis: {
      conceptTitle: 'Highland Brocade Diamond & Split Cacao Nib',
      symbolism:
        'Three concentric nested diamonds echo Central Highlands brocade weaving, converging onto a split cacao bean at the center.',
      geometryRule:
        'Rotated strictly at 45° angles with uniform spacing across all three diamond bands.',
      clearspaceRule: 'Four-sided margin equal to half the center diamond edge.',
      usageVariants: [
        'Centered identically inside framed labels for 70%, 75%, and 65% cacao bars',
        'Copper foil stamped across basalt gift coffrets, kraft bags, and seals',
        'Unified mark on farmer provenance cards and roastery stationery',
      ],
    },
    layoutAnalysis: {
      title: 'Artisanal Double-Framed Stamp Composition',
      gridSpec: 'Double-rule border · Vertical axis dividing origin & cacao %',
      hierarchy:
        'Nested rules draw the eye inward to the estate name and foil-stamped crest, anchored below by bold Fraunces cacao percentage numerals.',
      whitespaceShare: '34%',
      columnsCount: '2-tier nested frame',
      focalAnchor: 'Foil-stamped central crest & Corner geometry',
      pattern: 'foil-framed',
    },
    summary:
      'Brand storytelling and embossed tactile wrappers inspired by Dak Lak basalt red earth and geometric brocade textiles.',
    challenge:
      'Position small-batch fermented Dak Lak cacao competitively on international specialty shelves while keeping its indigenous roots authentic.',
    direction:
      'Plump Fraunces letterforms evoke melting cocoa butter, framed by debossed geometric borders and copper foil over terracotta-toned textured stock.',
    deliverables: [
      'Product Line Naming & Cacao % Tiering',
      'Embossing Dies & Foil-Stamped Bar Wrappers',
      'Terroir Map & Farmer Traceability Cards',
      'Retail Tasting & Gift Display Box',
    ],
    metrics: [
      { label: 'Export markets across Asia & Europe' },
      { label: 'Customer recall of wrapper motif' },
      { label: 'Specialty gift box sales growth' },
    ],
  },
  'vong-am': {
    tagline: 'Independent Vinyl Label & Sound Archive Publications',
    categoryLabel: 'Culture & Publishing',
    clientLocation: 'Hanoi',
    imageAlt:
      'VONG AM cobalt-blue 6x4 grid LP sleeve with translucent blue vinyl record and crimson center label',
    collateralCaption:
      'VONG AM carries its grooved-disc and symphony-bar emblem seamlessly from 12-inch LP sleeves and vinyl center labels to canvas record totes and A4 press releases.',
    collateralSpecsOutsideImage: {
      stationeryTitle: 'Live Session Passes & Release Postcards',
      packagingTitle: 'Vinyl Center Labels & Archival Outer Sleeves',
      bagAndBoxTitle: '12" LP Slipcase & Hanoi Exhibition Tote',
      bagAndBoxSpec: '380gsm raw canvas & 6×4 cobalt grid board',
      digitalOrPrintTitle: 'Live Session Posters & VIP Tour Laminates',
      uniformItemTitle: 'Oversized Tour Tee & 12" Record Tote',
      uniformMaterialSpec: '300gsm cobalt heavy cotton · 6×4 grid screen print',
      signageTitle: 'Soft-Neon Lightbox & Cobalt Facade Schedule Board',
      signageSpec: 'Cobalt powder-coated aluminum · Symphony-red accents',
    },
    artisticFontStyle: 'Theatrical high-contrast display serif with rhythmic energy',
    specimenSample: 'Preserving independent sound across every vinyl groove.',
    swatches: [
      { name: 'Cobalt Blue', role: 'LP Sleeves & Translucent Vinyl' },
      { name: 'Symphony Red', role: 'Grid Highlights & Headlines' },
      { name: 'Ivory White', role: 'Grid Rules & Editorial Pages' },
    ],
    logoAnalysis: {
      conceptTitle: 'Concentric Vinyl Grooves & Symphony Bar',
      symbolism:
        'Two broken concentric circles echo LP record grooves sliced horizontally by a symphony-red bar and spindle dot—staying unmistakable at any scale.',
      geometryRule:
        'Fixed 1 : 2 : 3 ring diameter ratio around the spindle, with a horizontal bar one-tenth of total height calibrated to the 6×4 sleeve grid.',
      clearspaceRule: 'Minimum clearspace equal to the diameter of the crimson center label.',
      usageVariants: [
        'Anchored inside the top-left grid cell of 12-inch LP record jackets',
        'Centered cleanly on symphony-red vinyl labels and heavyweight canvas totes',
        'Scaled down onto numbered live-session passes and release postcards',
      ],
    },
    layoutAnalysis: {
      title: 'Swiss 6×4 Musical Measure Grid',
      gridSpec: '6-col × 4-row square matrix · 1.5pt ivory dividing hairlines',
      hierarchy:
        'A disciplined square matrix serves as fixed musical bars; crimson cells light up per release rhythm while Yeseva One commands the central 4×2 stage.',
      whitespaceShare: '30%',
      columnsCount: '6 cols × 4 rows',
      focalAnchor: '4×2 Title Block & Symphony Red Measure Cells',
      pattern: 'swiss-grid',
    },
    summary:
      'Visual identity system, limited-edition LP sleeves, and exhibition zines for an independent label archiving experimental music.',
    challenge:
      'Build a systematic visual framework across dozens of physical vinyl pressings while giving each experimental release its own pulse.',
    direction:
      'Inspired by musical staff measures, pairing a strict Swiss square grid with expressive Yeseva One serif type and electric Cobalt-Crimson contrast.',
    deliverables: [
      'Label Identity & 6×4 LP Sleeve Matrix',
      'Center Labels & Translucent Colored Vinyl',
      '48-Page Sound Exhibition Zine',
      'Large-Format Silkscreen Gig Posters',
    ],
    metrics: [
      { label: 'Limited copies sold out in 48 hours' },
      { label: 'National archival exhibition editions' },
      { label: 'Visual continuity from sleeve to stage' },
    ],
  },
  skycamping: {
    tagline: 'Highland Camping Tourism',
    categoryLabel: 'Travel & Experience',
    clientLocation: 'Moc Chau — Son La',
    imageAlt: 'Insulated flask and welcome kit box',
    collateralCaption: '',
    collateralSpecsOutsideImage: {
      stationeryTitle: 'Member Pass & Highland Luggage Hangtag',
      packagingTitle: 'Metallic Expedition Plate & Elevation Marker',
      bagAndBoxTitle: 'Welcome Kit Box & Insulated Trail Flask',
      bagAndBoxSpec: '1200gsm matte board · Deep pine powder coat',
      digitalOrPrintTitle: 'Trail Elevation & Glamping Booking App UI',
      uniformItemTitle: 'Pine Crew Pullover & Ripstop Gear Tote',
      uniformMaterialSpec: '340gsm heavy cotton · Water-resistant canvas-ripstop',
      signageTitle: 'Pine Monolith Trailhead Sign & Lodge Poster Frame',
      signageSpec: '3mm powder-coated steel · Photo-printed aluminum frame',
    },
    artisticFontStyle: 'Soft rounded terminals, open and airy',
    specimenSample: 'Chasing cloud seas above emerald Moc Chau tea ridges.',
    swatches: [
      { name: 'Cloud', role: 'Primary Surface & Field Guide Stock' },
      { name: 'Open Sky', role: 'Sky Zenith & Signature Accent' },
      { name: 'Pine Forest', role: 'Typography, Trail Monoliths & Flask' },
    ],
    logoAnalysis: {
      conceptTitle: 'Artistic SCP Monogram',
      symbolism:
        'Three letters S-C-P represent the brand name, curving gently like plateau trails with a cloud arch rising from letter P.',
      geometryRule:
        'Built strictly from four balanced round-capped curves with clean negative space beneath the baseline, staying crisp across print formats.',
      clearspaceRule: 'Minimum clearspace equal to one stroke width of the S-C-P letterform.',
      usageVariants: [
        'Stamped prominently across welcome kit boxes and insulated trail flasks',
        'Embroidered on the left chest of expedition crew pullovers and gear totes',
        'Integrated as navigation markers on trailhead monoliths and interactive trail maps',
      ],
    },
    layoutAnalysis: {
      title: 'Layered Alpine Horizon Composition',
      gridSpec: 'Technical elevation coordinates & horizontal ridge line',
      hierarchy:
        'Top-row 1,450m Moc Chau coordinates frame generous negative space around soft rounded Quicksand headlines paired with real plateau photography.',
      whitespaceShare: '44%',
      columnsCount: 'Multi-section',
      focalAnchor: 'Artistic SCP sky-arch monogram',
      pattern: 'alpine-horizon',
    },
    summary:
      'Complete visual identity, bespoke SCP monogram, field collateral, and digital trail companion for highland travel & glamping brand SKYCAMPING ADVENTURE.',
    challenge:
      'Outdoor tourism identities frequently rely on generic triangle-tent clichés or rigid typography lacking warmth. SKYCAMPING ADVENTURE demanded a minimal, soft, contemporary experiential-travel aesthetic.',
    direction:
      'Transformed the three letters SCP into fluid curves paired with airy Quicksand display type, dressed in Cloud, Open Sky, and Pine Forest.',
    deliverables: [
      'Artistic SCP Monogram & Identity System',
      'Outdoor Welcome Kit Box & Vacuum Trail Flask',
      'Member Passes, Luggage Hangtags & A4 Field Guides',
      'Trailhead Signage, Crew Uniforms & Expedition Booking App',
    ],
    metrics: [
      { label: 'Guests hosted in the opening cloud-hunting season' },
      { label: 'Organic recognition of the SCP crest across social channels' },
      { label: 'Highland glamping outposts unified under one system' },
    ],
  },
};

export function getLocalizedProjects(lang: Language): CaseStudy[] {
  if (lang === 'vi') {
    return CASE_STUDIES;
  }

  return CASE_STUDIES.map((project) => {
    const patch = EN_PROJECT_PATCHES[project.id];
    if (!patch) return project;

    return {
      ...project,
      tagline: patch.tagline,
      categoryLabel: patch.categoryLabel,
      clientLocation: patch.clientLocation,
      imageAlt: patch.imageAlt,
      collateralCaption: patch.collateralCaption,
      collateralSpecs: {
        ...project.collateralSpecs,
        ...patch.collateralSpecsOutsideImage,
      },
      artisticFontStyle: patch.artisticFontStyle,
      specimenSample: patch.specimenSample,
      logoAnalysis: patch.logoAnalysis,
      layoutAnalysis: patch.layoutAnalysis,
      summary: patch.summary,
      challenge: patch.challenge,
      direction: patch.direction,
      deliverables: patch.deliverables,
      swatches: project.swatches.map((s, idx) => ({
        ...s,
        name: patch.swatches[idx]?.name ?? s.name,
        role: patch.swatches[idx]?.role ?? s.role,
      })),
      metrics: project.metrics.map((m, idx) => ({
        ...m,
        label: patch.metrics[idx]?.label ?? m.label,
      })),
    };
  });
}
