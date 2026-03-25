import type { Product, Testimonial, BlogPost, ServiceItem, Stat, Client, GalleryItem, TeamMember, NavLink } from "./types";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const stats: Stat[] = [
  { label: "Years of Excellence", value: "15", suffix: "+" },
  { label: "Projects Completed", value: "500", suffix: "+" },
  { label: "Major Clients", value: "7", suffix: "" },
  { label: "States Covered", value: "12", suffix: "+" },
];

export const products: Product[] = [
  {
    id: 1,
    name: "Container Lashing & Vacuum Packaging",
    category: "customized",
    description: "Complete cargo securing and moisture protection for export shipments. Belt and wire lashing with VCI protection.",
    image: "/images/export.webp",
  },
  {
    id: 2,
    name: "Export Seaworthy Packaging",
    category: "customized",
    description: "ISPM-15 compliant packaging for safe overseas transportation. Moisture-proof, fumigated, and certified.",
    image: "/images/container.webp",
  },
  {
    id: 3,
    name: "ODC (Over Dimensional Cargo) Packaging",
    category: "customized",
    description: "Specialized packaging for oversized and heavy industrial cargo. Custom steel and wooden support structures.",
    image: "https://placehold.co/400x300/0D1B2E/29ABE2?text=ODC+Packaging",
  },
  {
    id: 4,
    name: "Customized Packaging Solutions (Domestic & Export)",
    category: "customized",
    image: "/images/export.webp",
    description: "Tailor-made packaging solutions for domestic and export requirements, designed to ensure safety.",
  },
  {
    id: 5,
    name: "Onsite Packaging Services",
    category: "customized",
    image: "/images/container.webp",
    description: "End-to-end onsite packaging services designed for maximum protection and efficiency.",
  },
  {
    id: 6,
    name: "Heavy Equipment Packaging",
    category: "customized",
    image: "/images/odc.webp",
    description: "Specialized packaging solutions for heavy machinery and industrial equipment, ensuring maximum protection.",
  },
  {
    id: 7,
    name: "Customized & Special Packaging Solutions",
    category: "customized",
    image: "/images/export.webp",
    description: "Tailor-made packaging solutions designed for unique industrial and export requirements.",
  },
  {
    id: 8,
    name: "ISPM Heat Treatment (HT)",
    category: "ispm",
    image: "/images/container.webp",
    description: "ISPM-15 compliant heat treatment services for wooden packaging to meet international export standards.",
  },
  {
    id: 9,
    name: "EPE Foam Sheets",
    category: "epe",
    description: "Lightweight, shock-absorbing expanded polyethylene foam sheets for product protection.",
    image: "https://placehold.co/400x300/1E3A5F/5AC3EC?text=EPE+Foam+Sheets",
  },
  {
    id: 10,
    name: "EPE Foam Rolls",
    category: "epe",
    description: "Flexible EPE foam rolls for wrapping and cushioning delicate products and machinery.",
    image: "https://placehold.co/400x300/1E3A5F/5AC3EC?text=EPE+Foam+Rolls",
  },
  {
    id: 11,
    name: "HDPE Woven Bags",
    category: "flexible",
    description: "Durable high-density polyethylene woven bags for industrial and bulk packing needs.",
    image: "https://placehold.co/400x300/1E3A5F/5AC3EC?text=HDPE+Woven+Bags",
  },
  {
    id: 12,
    name: "Stretch Wrap Film",
    category: "flexible",
    description: "High-clarity stretch film for secure pallet and cargo wrapping during transit.",
    image: "https://placehold.co/400x300/1E3A5F/5AC3EC?text=Stretch+Wrap+Film",
  },
  {
    id: 13,
    name: "Polyurethane Foam",
    category: "foam",
    description: "Custom-cut PU foam inserts for precise protection of sensitive and delicate equipment.",
    image: "https://placehold.co/400x300/162640/29ABE2?text=PU+Foam",
  },
  {
    id: 14,
    name: "Wooden Crates",
    category: "wooden",
    description: "Heavy-duty ISPM-15 certified wooden crates for industrial and export use worldwide.",
    image: "https://placehold.co/400x300/162640/29ABE2?text=Wooden+Crates",
  },
  {
    id: 15,
    name: "Wooden Skids & Saddles",
    category: "wooden",
    description: "Custom-engineered wooden skids and saddles for machinery and heavy cargo support.",
    image: "https://placehold.co/400x300/162640/29ABE2?text=Wooden+Skids",
  },
];

export const productCategories = [
  { id: "all", label: "All Products" },
  { id: "customized", label: "Customized & Special" },
  { id: "epe", label: "EPE Foam" },
  { id: "flexible", label: "Flexible Packaging" },
  { id: "foam", label: "Packaging Foam" },
  { id: "wooden", label: "Wooden Crates" },
  { id: "ispm", label: "ISPM-15 Compliance" },

];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Dipak Dhas",
    company: "Industrial Client",
    role: "Operations Manager",
    quote: "Best service. Just in time service. The team at OM India ensured our machinery was packed and shipped perfectly. Their attention to detail and commitment to deadlines is unmatched in Pune.",
    rating: 5,
  },
  {
    id: 2,
    name: "Prasanna Shelke",
    company: "Manufacturing Unit",
    role: "Procurement Head",
    quote: "One of the good packaging companies in India. We have been using OM India's export packaging services for three years now and their consistency and quality has always exceeded our expectations.",
    rating: 5,
  },
  {
    id: 3,
    name: "Pravin Vijapure",
    company: "Engineering Exports",
    role: "Logistics Director",
    quote: "Very good company to pack all machineries and equipment of all types and sizes. Their ODC packaging expertise is exceptional and saved us significant cost on a critical export consignment.",
    rating: 5,
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Best Industrial Export Packaging Services in India",
    slug: "best-industrial-export-packaging-services-india",
    excerpt: "Discover why OM India stands as the benchmark for industrial export packaging in Pune and across India — from ISPM-15 compliance to seaworthy wooden crates and ODC cargo solutions.",
    date: "March 16, 2026",
    category: "Industry Insights",
    image: "https://placehold.co/600x400/0D1B2E/29ABE2?text=Export+Packaging",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Packaging Service Provider in Pune – Structured Solutions for Industrial Safety",
    slug: "packaging-service-provider-pune-industrial-safety",
    excerpt: "How structured industrial packaging solutions from a trusted Pune-based provider protect machinery, reduce transit damage, and ensure regulatory compliance for domestic and international shipments.",
    date: "March 12, 2026",
    category: "Packaging Solutions",
    image: "https://placehold.co/600x400/162640/5AC3EC?text=Packaging+Solutions",
    readTime: "4 min read",
  },
  {
    id: 3,
    title: "Wooden Box Manufacturer in Pune – Precision Built Strength for Industrial Transport",
    slug: "wooden-box-manufacturer-pune-industrial-transport",
    excerpt: "A deep dive into how ISPM-15 compliant wooden crates and boxes built by OM India provide superior protection for heavy industrial equipment during road, sea, and air transport.",
    date: "March 10, 2026",
    category: "Products",
    image: "https://placehold.co/600x400/1E3A5F/29ABE2?text=Wooden+Boxes",
    readTime: "6 min read",
  },
];

export const services: ServiceItem[] = [
  {
    id: 1,
    title: "Container Lashing & Vacuum Packaging",
    slug: "container-lashing-vacuum-packaging",
    icon: "Anchor",
    description: "Proper container lashing is critical for the safe transit of heavy industrial equipment. OM India's lashing specialists use certified belt lashing, wire rope lashing, and chain lashing systems to secure cargo inside shipping containers. Combined with our vacuum packaging solutions, we protect your goods from moisture, corrosion, and vibration throughout the supply chain journey.",
    features: [
      "Certified belt and wire rope lashing",
      "Anti-skid mats and blocking & bracing",
      "Vacuum packaging with oxygen absorbers",
      "VCI (Volatile Corrosion Inhibitor) packaging",
      "Desiccant sachets for moisture control",
      "Container survey and load planning",
    ],
    applications: ["CKD/SKD automotive parts", "Precision instruments", "Electronic assemblies", "Compressors and pumps", "Turbine components"],
benefits: [
  "Ensures safe international and domestic transportation of industrial goods",
  "Protects against moisture, corrosion, and physical damage during transit",
  "Cost-effective packaging solutions tailored to your cargo type",
  "High durability materials suitable for heavy and sensitive equipment",
  "Custom-designed packaging for ODC and specialized machinery",
  "Compliance with ISPM-15 and export standards for global shipping",
],

process: [
  {
    title: "Inspection of Cargo",
    description:
      "Detailed inspection of cargo dimensions, weight, fragility, and handling requirements to determine the most suitable packaging approach. This step ensures risk assessment and proper planning before execution.",
    image: "/images/container.webp",
  },
  {
    title: "Packaging Design",
    description:
      "Customized packaging design based on product specifications, shipment mode (air/sea/road), and handling conditions. Our design ensures maximum protection with cost efficiency.",
    image: "/images/export.webp",
  },
  {
    title: "Material Selection",
    description:
      "Careful selection of high-quality materials such as VCI, EPE foam, PP sheets, treated wood, and corrugated solutions to provide durability, cushioning, and environmental resistance.",
    image: "/images/odc.webp",
  },
  {
    title: "Pre-Production Planning",
    description:
      "Planning includes resource allocation, manpower setup, machinery selection, and timeline scheduling to ensure smooth execution with high efficiency and accuracy.",
    image: "/images/export.webp",
  },
  {
    title: "Manufacturing & Fabrication",
    description:
      "Production of customized wooden boxes, pallets, crates, and foam fitments using advanced machinery to maintain precision, strength, and consistency.",
    image: "/images/container.webp",
  },
  {
    title: "Packing & Sealing",
    description:
      "Secure packing using vacuum sealing, moisture barrier protection, bubble wrapping, and stretch wrapping to safeguard cargo during transit.",
    image: "/images/export.webp",
  },
  {
    title: "Lashing & Container Securing",
    description:
      "Professional lashing and fastening inside containers to prevent movement or damage during transportation, especially for heavy and ODC cargo.",
    image: "/images/odc.webp",
  },
  {
    title: "Fumigation & ISPM-15 Treatment",
    description:
      "Wood packaging is treated as per ISPM-15 standards to eliminate pests and ensure compliance with international export regulations.",
    image: "/images/container.webp",
  },
  {
    title: "Quality Inspection",
    description:
      "Final quality checks based on parameters like durability, strength, dimensions, and finishing to ensure packaging meets industry standards.",
    image: "/images/export.webp",
  },
  {
    title: "Final Dispatch",
    description:
      "After approval, goods are dispatched safely with proper documentation and handling support for both domestic and export deliveries.",
    image: "/images/container.webp",
  },
],

  specifications: [
    "Material: Pinewood / Plywood",
    "Standard: ISPM-15",
    "Protection: Moisture + VCI",
    "Usage: Export packaging"
  ],

  faqs: [
  {
    q: "What is ISPM-15?",
    a: "It is an international standard for wood packaging treatment."
  },
  {
    q: "Is this suitable for export?",
    a: "Yes, it is fully export compliant."
  },
  {
    q: "What materials are used in packaging?",
    a: "We use high-quality pinewood, plywood, EPE foam, and VCI materials based on cargo requirements."
  },
  {
    q: "Do you provide customized packaging solutions?",
    a: "Yes, we design and manufacture packaging solutions tailored to your cargo size, weight, and transport conditions."
  },
  {
    q: "How do you ensure protection during transit?",
    a: "We use moisture barriers, vacuum sealing, cushioning, and secure lashing techniques to prevent damage."
  }
]
},
  {
    id: 2,
    title: "Export Seaworthy Packaging",
    slug: "export-seaworthy-packaging",
    icon: "Ship",
    description: "OM India provides fully ISPM-15 compliant export seaworthy packaging solutions designed to protect industrial machinery and cargo during international sea freight. Our packaging engineers assess each consignment individually, selecting appropriate moisture-resistant materials, fumigated wooden structures, and protective barriers to ensure your cargo arrives in perfect condition. We handle everything from heat treatment certification to final strapping and marking.",
    features: [
      "ISPM-15 heat-treated and fumigated timber",
      "Moisture-proof barrier lining and VCI protection",
      "Steel strapping and corner protection",
      "Custom wooden boxes and crates fabrication",
      "Export documentation and marking support",
      "Palletization and skid mounting",
    ],
    applications: ["Heavy machinery export", "Automotive components", "Engineering equipment", "Industrial tools", "Capital goods shipments"],

  },
  
  {
    id: 3,
    title: "ODC (Over Dimensional Cargo) Packaging",
    slug: "odc-packaging",
    icon: "Package",
    description: "Over Dimensional Cargo requires specialized engineering expertise that OM India has developed over 15+ years. We design and fabricate custom steel cradles, wooden support structures, and saddle mounts for turbines, pressure vessels, transformers, and other oversized industrial equipment. Our ODC packaging solutions are engineered to withstand road, rail, and sea transport conditions.",
    features: [
      "Custom steel cradle and saddle fabrication",
      "Heavy-lift rigging and load distribution analysis",
      "Multi-modal transport packaging design",
      "Road transport blocking and bracing",
      "Specialized coating and protective wrapping",
      "Weight distribution engineering",
    ],
    applications: ["Power transformers", "Pressure vessels", "Industrial turbines", "Wind energy components", "Mining equipment"],
  },
  {
    id: 4,
    title: "Industrial Export Packaging",
    slug: "industrial-export-packaging",
    icon: "Factory",
    description: "OM India offers comprehensive end-to-end industrial export packaging solutions for manufacturers, traders, and project cargo operators across Pune, Mumbai, and pan-India. From initial packaging design through material procurement, fabrication, packing, and documentation, our team manages the entire packaging lifecycle to ensure your shipments meet international standards and arrive safely at any global destination.",
    features: [
      "Complete packaging design and engineering",
      "Multi-layer protection systems",
      "Regulatory compliance and certification",
      "Export marking and labelling",
      "Customs documentation support",
      "On-site packing at client facilities",
    ],
    applications: ["Machine tool exports", "Defence equipment", "Pharmaceutical machinery", "Food processing plants", "Textile machinery"],
  },
];

export const clients: Client[] = [
  { name: "Atlas Copco", industry: "Industrial Equipment" },
  { name: "Bajaj", industry: "Automotive" },
  { name: "Ficosa", industry: "Automotive Components" },
  { name: "Kirloskar", industry: "Pumps & Engines" },
  { name: "POSCO", industry: "Steel" },
  { name: "TATA", industry: "Conglomerate" },
  { name: "Thermax", industry: "Energy & Environment" },
];

export const galleryItems: GalleryItem[] = [
  { id: 1, src: "https://placehold.co/600x400/0D1B2E/29ABE2?text=Factory+Floor", alt: "OM India factory floor operations", category: "factory", width: 600, height: 400 },
  { id: 2, src: "https://placehold.co/400x500/162640/5AC3EC?text=Wooden+Crate+Manufacturing", alt: "Wooden crate manufacturing at OM India", category: "products", width: 400, height: 500 },
  { id: 3, src: "https://placehold.co/600x350/1E3A5F/29ABE2?text=Export+Packaging+Process", alt: "Export seaworthy packaging process", category: "process", width: 600, height: 350 },
  { id: 4, src: "https://placehold.co/500x400/0D1B2E/5AC3EC?text=ODC+Cargo+Packing", alt: "ODC cargo packing and lashing", category: "process", width: 500, height: 400 },
  { id: 5, src: "https://placehold.co/400x400/162640/29ABE2?text=EPE+Foam+Products", alt: "EPE foam sheets and rolls products", category: "products", width: 400, height: 400 },
  { id: 6, src: "https://placehold.co/600x450/1E3A5F/5AC3EC?text=Container+Lashing", alt: "Container lashing operations", category: "process", width: 600, height: 450 },
  { id: 7, src: "https://placehold.co/500x350/0D1B2E/29ABE2?text=Warehouse+Operations", alt: "OM India warehouse and storage operations", category: "factory", width: 500, height: 350 },
  { id: 8, src: "https://placehold.co/400x500/162640/5AC3EC?text=Machinery+Packing", alt: "Heavy machinery packing for export", category: "process", width: 400, height: 500 },
  { id: 9, src: "https://placehold.co/600x400/1E3A5F/29ABE2?text=Wooden+Skids", alt: "Custom wooden skids and saddles", category: "products", width: 600, height: 400 },
  { id: 10, src: "https://placehold.co/500x400/0D1B2E/5AC3EC?text=Workshop+Facility", alt: "OM India workshop facility in Chakan", category: "factory", width: 500, height: 400 },
  { id: 11, src: "https://placehold.co/400x350/162640/29ABE2?text=Vacuum+Packaging", alt: "Vacuum packaging for export consignments", category: "products", width: 400, height: 350 },
  { id: 12, src: "https://placehold.co/600x500/1E3A5F/5AC3EC?text=Finished+Packages", alt: "Finished export packages ready for dispatch", category: "process", width: 600, height: 500 },
];

export const galleryCategories = [
  { id: "all", label: "All" },
  { id: "factory", label: "Factory" },
  { id: "products", label: "Products" },
  { id: "process", label: "Packaging Process" },
];

export const teamMembers: TeamMember[] = [
  {
    name: "Management Team",
    role: "Leadership",
    bio: "With over 15 years of combined expertise in industrial packaging, our leadership team drives quality, innovation, and customer satisfaction across all operations.",
  },
  {
    name: "Engineering Team",
    role: "Packaging Engineers",
    bio: "Our skilled engineering team designs custom packaging solutions using advanced material science, ensuring optimal protection for every consignment.",
  },
  {
    name: "Operations Team",
    role: "Field Specialists",
    bio: "The operations team executes on-site packaging with precision, deploying to client facilities across Pune, Mumbai, and Maharashtra.",
  },
];

export const serviceLocations = [
  "Pune", "Pimpri Chinchwad", "Mumbai", "Chakan", "Talegaon",
  "Tathawade", "Moshi", "Talwade", "Bhosari", "Rajgurunagar",
  "Nashik", "Aurangabad"
];

export const whyChooseUs = [
  { icon: "Award", title: "15+ Years Experience", desc: "Over a decade and a half of specialized industrial packaging expertise since 2009." },
  { icon: "Shield", title: "ISPM-15 Compliant", desc: "All timber packaging meets international phytosanitary standards for global acceptance." },
  { icon: "Settings", title: "Custom Solutions", desc: "Every packaging solution is engineered specifically for your cargo's unique requirements." },
  { icon: "Clock", title: "Timely Delivery", desc: "We understand that export deadlines are critical and always deliver on schedule." },
  { icon: "TrendingDown", title: "Competitive Pricing", desc: "Transparent, competitive pricing with no hidden costs for all packaging services." },
  { icon: "MapPin", title: "Pan-India Service", desc: "Operational presence covering Pune, Mumbai, and service delivery across India." },
];
