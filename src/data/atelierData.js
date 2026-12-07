export const ANATOMY_STAGES = [
  {
    id: 'outer-shell',
    step: '01 / 03',
    tag: 'EXTERIOR ARCHITECTURE',
    title: 'Super 180s Merino Shell & Pick-Stitched Lapels',
    subtitle: 'Drape, balance, and hand-worked edges',
    description:
      'Cut directly from single-origin Raymond Merino wool bolts. Every lapel edge is finished with 16-SPI hand pick-stitching so the roll stays crisp yet fluid without looking heat-pressed.',
    specs: [
      { label: 'Cloth Weight', value: '250 GSM Worsted' },
      { label: 'Lapel Width', value: '3.75" Peak Roll' },
      { label: 'Edge Stitch', value: '16 SPI Silk Thread' },
    ],
    hotspot: { x: 42, y: 34, label: 'Hand-Padded Peak Lapel' },
  },
  {
    id: 'basted-kachha',
    step: '02 / 03',
    tag: 'THE KACHHA TRIAL STATE',
    title: 'Basted Chalk Lines & Posture Calibration',
    subtitle: 'Sculpted on the client before permanent seams',
    description:
      'Before final machine or hand lock-stitching, the garment is assembled with temporary white cotton basting (Kachha). Masterji adjusts shoulder slope, collar hug, and waist suppression directly on the wearer.',
    specs: [
      { label: 'Allowance', value: '1.5" Seam Reserve' },
      { label: 'Collar Pitch', value: 'Hand-Set Melted' },
      { label: 'Armhole', value: 'High Scye Mobility' },
    ],
    hotspot: { x: 64, y: 26, label: 'Spalla Camicia Shoulder Pitch' },
  },
  {
    id: 'horsehair-canvas',
    step: '03 / 03',
    tag: 'INTERNAL SKELETON',
    title: 'Floating Horsehair & Camel Chest Canvas',
    subtitle: 'Zero glue. Built to breathe in Punjab’s climate',
    description:
      'Unlike fused factory suits that bubble in heat and humidity, our jackets rely on an unglued floating canvas of woven horsehair and camel hair—molding permanently to the wearer’s chest over decades.',
    specs: [
      { label: 'Core Layer', value: '100% Woven Horsehair' },
      { label: 'Lining', value: 'Breathable Bemberg Cupro' },
      { label: 'Cuff Detail', value: '4 Working Surgeon Buttons' },
    ],
    hotspot: { x: 48, y: 52, label: 'Floating Chest Canvas Core' },
  },
];

export const SELECTED_WORKS = [
  {
    id: 'work-01',
    plate: 'PLATE I',
    category: 'CEREMONIAL COUTURE',
    title: 'The Gurdaspur Royal Bandhgala',
    fabric: 'Raymond Ceremonia Mulberry Silk-Wool (310 GSM)',
    hours: '68 Atelier Hours',
    stitches: '14,200+ Hand Stitches',
    clientNote: 'Crafted for an Anand Karaj morning ceremony in Gurdaspur.',
    image:
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Bespoke dark ceremonial coat on tailored silhouette',
    details: [
      'Hand-molded standing collar engineered for zero neck gap',
      'Antique brass-shank buttons with hand-embroidered silk keyhole loops',
      'Half-lined breathable Bemberg interior tailored for daytime comfort',
    ],
  },
  {
    id: 'work-02',
    plate: 'PLATE II',
    category: 'SARTORIAL EXECUTIVE',
    title: 'Double-Breasted Charcoal Pinstripe',
    fabric: 'Raymond Fine Fabrics Super 180s Merino (240 GSM)',
    hours: '62 Atelier Hours',
    stitches: '12,800+ Hand Stitches',
    clientNote:
      '6x2 architectural peak-lapel silhouette with continuous stripe alignment.',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Double-breasted charcoal worsted suit jacket with peak lapels',
    details: [
      'Continuous chalk-stripe alignment across chest pocket, lapel, and sleeve head',
      'Full floating horsehair chest piece with natural roped shoulder',
      'Double-pleated high-rise trousers with side-tab adjusters',
    ],
  },
  {
    id: 'work-03',
    plate: 'PLATE III',
    category: 'SUMMER DRAPE',
    title: 'Unstructured Doaba Summer Linen Jacket',
    fabric: 'Raymond Linen Club Pure Belgian Flax (210 GSM)',
    hours: '44 Atelier Hours',
    stitches: '9,400+ Hand Stitches',
    clientNote:
      'Featherlight construction designed for 40°C North Indian afternoons.',
    image:
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Tailored warm-toned summer linen blazer jacket',
    details: [
      'Spalla Camicia shirt-shoulder construction with zero shoulder padding',
      'Quarter-lined butterfly construction for maximum airflow',
      'Patch pockets with hand-bar-tacked stress corners',
    ],
  },
  {
    id: 'work-04',
    plate: 'PLATE IV',
    category: 'TROUSERS & EVENING TAILORING',
    title: 'High-Rise Tailored Trousers & Shawl Tuxedo',
    fabric: 'Raymond Barathea Wool & Silk Grosgrain (285 GSM)',
    hours: '74 Atelier Hours',
    stitches: '15,600+ Hand Stitches',
    clientNote:
      'Black-tie commission featuring high-rise pleated drape and hand-rolled lapels.',
    image:
      'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Bespoke evening suit and high-rise tailored trousers',
    details: [
      'One-piece seamless silk grosgrain shawl collar with zero middle seam',
      'Extended twin-strap waistband for clean waist suppression',
      'Trousers finished with single-braid silk galon along the outseam',
    ],
  },
];

export const ATELIER_TEAM = [
  {
    code: 'GUILD // 01',
    role: 'Master Cutter & Sartorial Head',
    name: 'Master Harbans Singh',
    experience: '32 Years at the Cutting Table',
    specialty: '32-Point Anatomical Drafting & Posture Balance',
    bio: 'Reads posture asymmetries within seconds. Translates human geometry onto brown kraft paper using pure chalk, brass squares, and Sheffield shears.',
    tool: '14" Brass-Handled Shears',
    image:
      'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Master Cutter working at the tailoring drafting table',
  },
  {
    code: 'GUILD // 02',
    role: 'Senior Coat & Canvas Karigar',
    name: 'Ustad Iqbal Ahmed',
    experience: '24 Years Craftsmanship',
    specialty: 'Floating Horsehair Canvas & Lapel Pad-Stitching',
    bio: 'Shapes the three-dimensional chest swell and lapel roll entirely by hand—ensuring every jacket hugs the collarbone cleanly when moving.',
    tool: 'Curved Chevron Pad Needle',
    image:
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Senior coat artisan hand-stitching bespoke lapel canvas',
  },
  {
    code: 'GUILD // 03',
    role: 'Trouser & Drape Specialist',
    name: 'Karigar Gurpreet Singh',
    experience: '19 Years Craftsmanship',
    specialty: 'High-Rise Balance, Pleat Geometry & Clean Break',
    bio: 'Engineers trousers that suspend effortlessly from the waist without pulling, twisting, or breaking awkwardly over bespoke footwear.',
    tool: '24" Curved Wooden Tailor’s Yardstick',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Trouser and drape craftsman measuring bespoke wool fabric',
  },
  {
    code: 'GUILD // 04',
    role: 'Hand-Finishing & Buttonhole Artisan',
    name: 'Artisan Devinder Kumar',
    experience: '16 Years Craftsmanship',
    specialty: 'Silk Milanese Buttonholes & Final Steam Pressing',
    bio: 'Executes 16-SPI silk keyhole buttonholes and uses heavy cast-iron steam pressing over contoured wooden hams to lock permanent shape.',
    tool: 'Heavy Cast-Iron & Beechwood Clapper',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Hand-finishing artisan inspecting bespoke garment seams',
  },
];

export const TESTIMONIALS = [
  {
    id: 't-01',
    quote:
      'I have a noticeably dropped right shoulder that always caused off-the-rack jackets to crease behind my neck. Masterji corrected it during the Kachha trial—my wedding Bandhgala felt like a second skin for twelve straight hours.',
    patron: 'Dr. Prabhjot Singh Gill',
    location: 'Civil Lines, Gurdaspur',
    commission: 'Ceremonial Silk-Wool Bandhgala',
  },
  {
    id: 't-02',
    quote:
      'We brought three generations of our family to The Raymond Shop Gurdaspur for my brother’s wedding. Seeing the floating horsehair canvas and hand-stitched cuffs up close changed how we look at menswear forever.',
    patron: 'Armaanveer Singh Bajwa',
    location: 'Batala / Gurdaspur',
    commission: 'Three-Piece Super 180s Merino Suit',
  },
  {
    id: 't-03',
    quote:
      'Most tailors simply take measurements and sew. Here, they study how you stand, how you sit, and even the climate you travel in. Six years later, my charcoal pinstripe suit still holds the exact same lapel roll.',
    patron: 'Adv. Rajinderpal Mahajan',
    location: 'Pathankot & Gurdaspur',
    commission: 'Double-Breasted Worsted Pinstripe',
  },
];

export const SHOWROOM_INFO = {
  brandTitle: 'THE BESPOKE ATELIER',
  branchSubtitle: 'The Raymond Shop • Gurdaspur',
  coordinates: '32.0419° N, 75.4053° E',
  venueName: 'The Raymond Shop — Custom Tailoring Wing',
  address: 'Hanuman Chowk / Tibri Road, Gurdaspur, Punjab 143521, India',
  hours: 'Monday – Sunday: 10:30 AM – 8:30 PM',
  phoneHref: 'tel:+919800000000',
  mapsUrl: 'https://maps.google.com/?q=The+Raymond+Shop+Gurdaspur+Punjab',
};