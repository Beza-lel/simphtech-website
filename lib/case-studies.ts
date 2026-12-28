// Large media (case-study videos) lives in the simph-tech-media R2 bucket,
// served at media.simphtech.com.
// Workers Static Assets caps each file at 25 MiB.
const MEDIA_URL = "https://media.simphtech.com";

export interface CaseStudy {
  approach: string;
  brandVideos?: { src: string; alt: string; zoom?: number }[];
  challenge: string;
  client: string;
  country: string;
  coverImage: string;
  gallery: { src: string; alt: string; fit?: "contain"; bg?: string }[];
  headline: string;
  industry: string;
  metrics: { label: string; value: string; suffix?: string }[];
  nextSlug?: string;
  results: string;
  services: string[];
  slug: string;
  solution: string;
  subheading: string;
  tags: string[];
  testimonial?: {
    quote: string;
    name: string;
    role: string;
    image?: string;
  };
  timeline: string;
  website?: string;
  year: string;
}

export const caseStudies: CaseStudy[] = [
  {
    approach:
      "We ran the brand and web workstreams in parallel. The first two weeks focused on brand strategy, logo design, colour palette, typography, and a full brand guidelines document. Weeks three and four shifted to designing and building the website, applying the new identity throughout.",
    challenge:
      "Aristeia Properties needed a complete brand identity and digital presence from scratch. As a new entrant in the premium real estate market, they had no visual identity, no brand guidelines, and no website - but they had an ambitious launch date to hit.",
    client: "Aristeia Properties",
    country: "Nigeria",
    coverImage: "/images/projects/aristeia-mockup.jpg",
    gallery: [
      {
        alt: "Aristeia Properties monument sign at estate entrance",
        src: "/images/case-studies/aristeia/brand-01.webp",
      },
      {
        alt: "Aristeia branded access card on marble",
        src: "/images/case-studies/aristeia/brand-02.webp",
      },
      {
        alt: "Aristeia team touring a development site",
        src: "/images/case-studies/aristeia/brand-03.webp",
      },
      {
        alt: "Clients signing documents at Aristeia office",
        src: "/images/case-studies/aristeia/brand-04.webp",
      },
      {
        alt: "Aristeia construction banner on building",
        src: "/images/case-studies/aristeia/brand-05.jpg",
      },
      {
        alt: "Aristeia branded cap",
        src: "/images/case-studies/aristeia/brand-06.jpg",
      },
      {
        alt: "Aristeia branded hard hat",
        src: "/images/case-studies/aristeia/brand-07.jpg",
      },
      {
        alt: "Aristeia construction fence signage",
        src: "/images/case-studies/aristeia/brand-08.jpg",
      },
      {
        alt: "Aristeia branded hoodie",
        src: "/images/case-studies/aristeia/brand-09.jpg",
      },
      {
        alt: "Aristeia construction banner on brick building",
        src: "/images/case-studies/aristeia/brand-10.jpg",
      },
      {
        alt: "Family walking through Aristeia estate",
        src: "/images/case-studies/aristeia/brand-12.webp",
      },
      {
        alt: "Aristeia branded t-shirt",
        src: "/images/case-studies/aristeia/brand-13.jpg",
      },
      {
        alt: "Aristeia staff ID badge and lanyard",
        src: "/images/case-studies/aristeia/brand-14.jpg",
      },
      {
        alt: "Worker in Aristeia safety vest at construction site",
        src: "/images/case-studies/aristeia/brand-11.webp",
      },
      {
        alt: "Aristeia branded pickup truck",
        src: "/images/case-studies/aristeia/brand-15.jpg",
      },
    ],
    headline:
      "A full identity and website in a month - and the enquiries followed",
    industry: "Real Estate",
    metrics: [
      { label: "Brand to launch", suffix: " weeks", value: "4" },
      { label: "Launch date", value: "Hit" },
      { label: "Enquiries post-launch", value: "Multiple" },
    ],
    nextSlug: "urabus-renewable-energies",
    results:
      "The brand and website launched on schedule at the four-week mark. Post-launch, Aristeia reported multiple inbound enquiries, with the website serving as the primary lead generation channel.",
    services: [
      "Brand Identity",
      "Brand Guidelines",
      "Web Design",
      "Web Development",
    ],
    slug: "aristeia-properties",
    solution:
      "The result was a cohesive brand system - from logo and stationery to a fully responsive website - that positioned Aristeia as a premium, trustworthy property company. Every touchpoint reinforced the same visual language.",
    subheading:
      "Complete brand identity and website for a premium real estate company, delivered in four weeks.",
    tags: ["Brand Identity", "Website", "Real Estate"],
    testimonial: {
      name: "Awajimimin Esukuile",
      quote:
        "Simph Tech was very instrumental in helping us build our identity and website, and the process of working with them was super seamless and easy.",
      role: "Co-founder, Aristeia Properties",
    },
    timeline: "4 weeks",
    website: undefined,
    year: "2024",
  },
  {
    approach:
      "We started with the brand strategy, drawing inspiration from the geometry of solar cells to build a logo mark that is both technical and human. The visual system was designed to convey sophistication, optimism, and sustainability across every touchpoint.",
    brandVideos: [
      {
        alt: "Urabus billboard animation mockup",
        src: `${MEDIA_URL}/videos/case-studies/urabus/billboard-mockup.mp4`,
        zoom: 1.8,
      },
      {
        alt: "Urabus citylight billboard on autumn street",
        src: `${MEDIA_URL}/videos/case-studies/urabus/citylight-billboard.mp4`,
      },
    ],
    challenge:
      "Urabus Renewable Energies needed a brand that could match their ambition - a bold, future-ready identity that would position them as a leader in Africa's clean energy transition. They needed to feel modern, trusted, and built to scale.",
    client: "Urabus Renewable Energies",
    country: "Nigeria",
    coverImage: "/images/projects/urabus-mockup.jpg",
    gallery: [
      {
        alt: "Urabus 3D app icon mockup",
        src: "/images/case-studies/urabus/brand-01.jpg",
      },
      {
        alt: "Urabus staff ID card and lanyard",
        src: "/images/case-studies/urabus/brand-02.jpg",
      },
      {
        alt: "Urabus Instagram profile mockup on phone",
        src: "/images/case-studies/urabus/brand-03.jpg",
      },
      {
        alt: "Urabus website screens isometric layout",
        src: "/images/case-studies/urabus/brand-04.jpg",
      },
      {
        alt: "Urabus branded sweatshirt flat lay",
        src: "/images/case-studies/urabus/brand-05.jpg",
      },
      {
        alt: "Urabus billboard outdoor signage",
        src: "/images/case-studies/urabus/brand-06.jpg",
      },
      {
        alt: "Urabus business cards stack",
        src: "/images/case-studies/urabus/brand-07.jpg",
      },
      {
        alt: "Urabus branded sweatshirt close-up",
        src: "/images/case-studies/urabus/brand-08.jpg",
      },
      {
        alt: "Urabus branded delivery vans",
        src: "/images/case-studies/urabus/brand-09.jpg",
      },

      {
        alt: "Urabus website screens on dark background",
        src: "/images/case-studies/urabus/brand-11.jpg",
      },
      {
        alt: "Urabus branded t-shirt flat lay",
        src: "/images/case-studies/urabus/brand-12.jpg",
      },
    ],
    headline: "Powering a clean-energy brand built to scale across Africa",
    industry: "Renewable Energy",
    metrics: [
      { label: "Brand to launch", suffix: " weeks", value: "6" },
      { label: "New clients via website", value: "Multiple" },
      { label: "Brand identity impact", value: "Significant" },
    ],
    nextSlug: "arcaza-group",
    results:
      "Urabus launched with a cohesive brand presence across digital and physical touchpoints - from business cards and exhibition stands to a fully responsive website. The brand has been applied across outdoor signage, vehicle livery, apparel, and social media. Multiple new clients have come through the website via registrations and payments, and the brand identity has played a significant role in establishing credibility in the renewable energy sector.",
    services: [
      "Brand Identity",
      "UI/UX Design",
      "Web Design",
      "Web Development",
    ],
    slug: "urabus-renewable-energies",
    solution:
      "We delivered a complete brand identity system - logo, guidelines, colour palette, typography - plus a full website with UI/UX design and development. The logo mark draws from the distinct geometry of solar cells, the building blocks of renewable energy, translated into a symbol that feels both engineered and organic.",
    subheading:
      "A bold, future-ready brand identity and digital experience for a renewable energy company redefining how Africa sees clean power.",
    tags: ["Branding", "UI/UX", "Web Development"],
    testimonial: {
      name: "Adeola Adeyemi",
      quote:
        "My company has engaged Simph Tech on two different occasions for two different projects; web design and branding. Both times, they delivered exceptional results that truly captured what we envisioned.",
      role: "Legal & Commercial Manager, Urabus Renewable Energies",
    },
    timeline: "6 weeks",
    website: "https://urabusenergies.com",
    year: "2024",
  },
  {
    approach:
      "We developed a brand strategy that identified the common values across all Arcaza divisions. The visual system was built to flex across industries while maintaining a consistent, authoritative presence - from industrial signage to corporate communications.",
    challenge:
      "Arcaza Group operates across multiple industries - manufacturing, oil and gas, real estate, and logistics. They needed a single brand identity that could unify this diverse portfolio under one coherent visual language, projecting safety, reliability, sustainability, and partnership.",
    client: "Arcaza Group",
    country: "Nigeria",
    coverImage: "/images/projects/arcaza-mockup.jpg",
    gallery: [
      {
        alt: "Arcaza Group brand identity",
        src: "/images/case-studies/arcaza/brand-01.jpg",
      },
      {
        alt: "Arcaza business card mockup",
        src: "/images/case-studies/arcaza/brand-02.jpg",
      },
      {
        alt: "Arcaza building logo signage",
        src: "/images/case-studies/arcaza/brand-03.jpg",
      },
      {
        alt: "Arcaza 3D app icon mockup",
        src: "/images/case-studies/arcaza/brand-04.jpg",
      },
      {
        alt: "Arcaza cube banner display",
        src: "/images/case-studies/arcaza/brand-05.jpg",
      },

      {
        alt: "Arcaza branded baseball cap",
        src: "/images/case-studies/arcaza/brand-07.jpg",
      },
      {
        alt: "Arcaza branded hoodie mockup",
        src: "/images/case-studies/arcaza/brand-08.jpg",
      },
      {
        alt: "Arcaza shipping container mockup",
        src: "/images/case-studies/arcaza/brand-09.jpg",
      },
      {
        alt: "Arcaza branded t-shirt mockup",
        src: "/images/case-studies/arcaza/brand-10.jpg",
      },
      {
        alt: "Arcaza hanging t-shirt mockup",
        src: "/images/case-studies/arcaza/brand-11.jpg",
      },
      {
        alt: "Arcaza branded shipping bag",
        src: "/images/case-studies/arcaza/brand-12.jpg",
      },
      {
        alt: "Arcaza ID card mockup",
        src: "/images/case-studies/arcaza/brand-13.jpg",
      },
      {
        alt: "Arcaza ID holder and lanyard",
        src: "/images/case-studies/arcaza/brand-14.jpg",
      },
      {
        alt: "Arcaza lanyard mockup",
        src: "/images/case-studies/arcaza/brand-15.jpg",
      },
      {
        alt: "Arcaza favicon light mockup",
        src: "/images/case-studies/arcaza/brand-16.jpg",
      },
    ],
    headline: "One brand system to unify a multi-industry conglomerate",
    industry: "Conglomerate / Multi-industry",
    metrics: [
      { label: "Brand to launch", suffix: " weeks", value: "7" },
      { label: "Industries covered", suffix: "+", value: "4" },
      { label: "Deliverables", value: "Multiple" },
    ],
    nextSlug: "mykrogrid-solutions",
    results:
      "Arcaza Group launched with a unified brand presence across all divisions. The identity system has been applied to signage, corporate materials, and digital touchpoints across manufacturing, oil and gas, real estate, and logistics.",
    services: [
      "Brand Strategy",
      "Brand Identity",
      "Brand Guidelines",
      "Corporate Profile",
    ],
    slug: "arcaza-group",
    solution:
      "The final brand system centres on four pillars - Safety, Reliability, Sustainability, and Partnership - expressed through a clean, industrial-strength visual identity. The brand guidelines ensure consistency whether Arcaza is on a billboard at a refinery or in a boardroom presentation.",
    subheading:
      "A legacy-grade brand identity for a group operating across manufacturing, oil and gas, real estate, and logistics.",
    tags: ["Brand Identity", "Corporate"],
    timeline: "7 weeks",
    year: "2024",
  },
  {
    approach:
      "We focused on making the technical accessible. The brand strategy positioned Mykrogrid not as an infrastructure company, but as an enabler of better lives - translating engineering capability into human benefit.",
    challenge:
      "Mykrogrid Solutions is revolutionising energy access across Nigeria through decentralised microgrid technology. They needed a brand that could communicate complex technology in a way that felt approachable, trustworthy, and future-forward.",
    client: "Mykrogrid Solutions",
    country: "Nigeria",
    coverImage: "/images/projects/mykrogrid-mockup.jpg",
    gallery: [
      {
        alt: "Mykrogrid site tour at solar farm",
        src: "/images/case-studies/mykrogrid/brand-01.png",
      },
      {
        alt: "Mykrogrid team with branded truck at solar array",
        src: "/images/case-studies/mykrogrid/brand-02.png",
      },
      {
        alt: "Mykrogrid engineers with tablet at solar panels",
        src: "/images/case-studies/mykrogrid/brand-03.png",
      },
      {
        alt: "Mykrogrid team inspecting electrical panel",
        src: "/images/case-studies/mykrogrid/brand-04.png",
      },
      {
        alt: "Mykrogrid exhibition booth at trade show",
        src: "/images/case-studies/mykrogrid/brand-05.png",
      },
      {
        alt: "Mykrogrid office wayfinding signage",
        src: "/images/case-studies/mykrogrid/brand-06.png",
      },
      {
        alt: "Mykrogrid CEO desk nameplate",
        src: "/images/case-studies/mykrogrid/brand-07.png",
      },
      {
        alt: "Mykrogrid branded pen and gift box",
        src: "/images/case-studies/mykrogrid/brand-08.png",
      },

      {
        alt: "Mykrogrid solar farm monument sign",
        src: "/images/case-studies/mykrogrid/brand-10.png",
      },
      {
        alt: "Mykrogrid logo on vehicle door close-up",
        src: "/images/case-studies/mykrogrid/brand-11.png",
      },
      {
        alt: "Mykrogrid hi-vis vest and hard hat at site",
        src: "/images/case-studies/mykrogrid/brand-12.png",
      },
      {
        alt: "Mykrogrid headquarters building signage",
        src: "/images/case-studies/mykrogrid/brand-13.png",
      },
      {
        alt: "Mykrogrid solar farm entrance sign",
        src: "/images/case-studies/mykrogrid/brand-14.png",
      },
      {
        alt: "Mykrogrid highway billboard mockup",
        src: "/images/case-studies/mykrogrid/brand-15.png",
      },
      {
        alt: "Mykrogrid branded service van at solar site",
        src: "/images/case-studies/mykrogrid/brand-16.png",
      },
      {
        alt: "Mykrogrid engineer at solar farm",
        src: "/images/case-studies/mykrogrid/brand-17.jpg",
      },
    ],
    headline: "A brand that makes decentralised energy feel simple and trusted",
    industry: "Energy / Technology",
    metrics: [
      { label: "Brand to launch", suffix: " weeks", value: "8" },
      { label: "Homes powered 24/7", suffix: "+", value: "200" },
      { label: "Businesses served", suffix: "+", value: "15" },
    ],
    nextSlug: "enived-air",
    results:
      "Mykrogrid launched with a brand identity that scales from safety helmets and equipment branding to investor presentations. Today, Mykrogrid serves over 200 homes with 24/7 electricity and powers more than 15 businesses and organisations across Nigeria.",
    services: [
      "Brand Strategy",
      "Brand Identity",
      "Brand Guidelines",
      "Web Design",
      "Web Development",
    ],
    slug: "mykrogrid-solutions",
    solution:
      "The resulting brand identity balances technical credibility with warmth. The visual system uses clean geometry to reference grid technology while maintaining approachability through colour and typography choices.",
    subheading:
      "Brand identity for a company revolutionising energy access in Nigeria through smart microgrid technology.",
    tags: ["Brand Identity", "Energy"],
    timeline: "8 weeks",
    website: "https://mykrogrid.com",
    year: "2024",
  },
  {
    approach:
      "We designed from the livery out, ensuring the brand would be unmistakable at scale - on the fuselage, on the tarmac, in the terminal. Every decision was made to signal that this is an airline built to a new standard.",
    challenge:
      "Enived Air set out to redefine expectations for African air travel. They needed a brand identity that could stand alongside established international carriers - projecting modernity, safety, and a distinctly African premium experience.",
    client: "Enived Air",
    country: "Nigeria",
    coverImage: "/images/projects/enived-air-mockup.webp",
    gallery: [
      {
        alt: "Traveller with Enived Air branded backpack at airport tarmac",
        src: "/images/case-studies/enived-air/brand-01.png",
      },
      {
        alt: "Family with Enived Air branded luggage at terminal",
        src: "/images/case-studies/enived-air/brand-02.png",
      },
      {
        alt: "Friends with Enived Air travel accessories at destination",
        src: "/images/case-studies/enived-air/brand-03.png",
      },
      {
        alt: "Enived Air branded boarding pass design",
        src: "/images/case-studies/enived-air/brand-04.png",
      },
      {
        alt: "Enived Air branded luggage tag on suitcase",
        src: "/images/case-studies/enived-air/brand-05.png",
      },
      {
        alt: "Enived Air premium lounge entrance",
        src: "/images/case-studies/enived-air/brand-06.png",
      },
      {
        alt: "Enived Air branded travel pouch with passport and sunglasses",
        src: "/images/case-studies/enived-air/brand-07.png",
      },
      {
        alt: "Enived Air business card mockup",
        src: "/images/case-studies/enived-air/brand-08.jpg",
      },
      {
        alt: "Enived Air chrome favicon in browser tab",
        src: "/images/case-studies/enived-air/brand-09.jpg",
      },
      {
        alt: "Enived Air direction sign mockup",
        src: "/images/case-studies/enived-air/brand-10.jpg",
      },
      {
        alt: "Enived Air signboard on textured wall",
        src: "/images/case-studies/enived-air/brand-11.jpg",
      },
      {
        alt: "Enived Air branded flag",
        src: "/images/case-studies/enived-air/brand-12.jpg",
      },
      {
        alt: "Enived Air branded hanging t-shirt",
        src: "/images/case-studies/enived-air/brand-13.jpg",
      },
      {
        alt: "Enived Air branded ID holder",
        src: "/images/case-studies/enived-air/brand-14.jpg",
      },
      {
        alt: "Enived Air branded lanyard",
        src: "/images/case-studies/enived-air/brand-15.jpg",
      },
      {
        alt: "Enived Air branded sign mockup",
        src: "/images/case-studies/enived-air/brand-16.jpg",
      },
      {
        alt: "Enived Air square signboard mockup",
        src: "/images/case-studies/enived-air/brand-17.jpg",
      },
      {
        alt: "Enived Air branded sweatshirt",
        src: "/images/case-studies/enived-air/brand-18.jpg",
      },
      {
        alt: "Enived Air sweatshirt mockup alternate view",
        src: "/images/case-studies/enived-air/brand-19.jpg",
      },
      {
        alt: "Enived Air branded tote bag with zip pocket",
        src: "/images/case-studies/enived-air/brand-20.jpg",
      },
    ],
    headline: "Designing a new standard for modern African air travel",
    industry: "Aviation",
    metrics: [
      { label: "Brand to launch", suffix: " weeks", value: "8" },
      { label: "Brand system", value: "Complete" },
      { label: "Digital presence", value: "Live" },
    ],
    nextSlug: "bristeg-co",
    results:
      "Enived Air's brand identity positions them as a modern, premium carrier. The visual system has been applied across all customer-facing touchpoints, from aircraft livery and boarding passes to lounge signage and digital platforms.",
    services: [
      "Brand Strategy",
      "Brand Identity",
      "Brand Guidelines",
      "Web Design",
      "Web Development",
    ],
    slug: "enived-air",
    solution:
      "The brand system spans aircraft livery, boarding passes, lounge signage, crew uniforms, and digital touchpoints. The visual language is clean and confident, designed to feel premium without losing cultural authenticity.",
    subheading:
      "A premium airline brand identity from livery to lounges, built to compete with the world's best.",
    tags: ["Brand Identity", "Aviation"],
    timeline: "8 weeks",
    website: "https://flyenived.com",
    year: "2024",
  },
  {
    approach:
      "We designed the brand with activation in mind from the start. The visual system was built to work at event scale - banners, stands, merchandise - while remaining sharp in digital contexts.",
    challenge:
      "Bristeg Co needed a brand that could hit the ground running - one designed not just for identity, but for activation. They were preparing for their first major public appearance and needed every element to signal ambition and momentum.",
    client: "Bristeg Co",
    country: "Nigeria",
    coverImage: "/images/projects/bristeg-mockup.jpg",
    gallery: [
      {
        alt: "Bristeg Co business cards on dark surface",
        src: "/images/case-studies/bristeg/brand-01.png",
      },
      {
        alt: "Bristeg Co office reception wall signage",
        src: "/images/case-studies/bristeg/brand-02.png",
      },
      {
        alt: "Bristeg Co branded tote bag and coffee cup",
        src: "/images/case-studies/bristeg/brand-03.png",
      },
      {
        alt: "Bristeg Co branded mug on desk",
        src: "/images/case-studies/bristeg/brand-04.png",
      },
      {
        alt: "Bristeg Co branded hoodie front and back",
        src: "/images/case-studies/bristeg/brand-05.png",
      },
      {
        alt: "Bristeg Co branded t-shirt mockup collage",
        src: "/images/case-studies/bristeg/brand-06.png",
      },
      {
        alt: "Bristeg Co building directory signage",
        src: "/images/case-studies/bristeg/brand-07.png",
      },
      {
        alt: "Bristeg Co outdoor billboard advertisement",
        src: "/images/case-studies/bristeg/brand-08.png",
      },
      {
        alt: "Bristeg Co branded podcast studio set",
        src: "/images/case-studies/bristeg/brand-09.png",
      },
      {
        alt: "Bristeg Co outdoor billboard with team member",
        src: "/images/case-studies/bristeg/brand-10.png",
      },
      {
        alt: "Bristeg Co branded notebook and stationery",
        src: "/images/case-studies/bristeg/brand-11.png",
      },
      {
        alt: "Bristeg Co letterhead and envelope",
        src: "/images/case-studies/bristeg/brand-12.png",
      },
      {
        alt: "Bristeg Co branded pen and business card",
        src: "/images/case-studies/bristeg/brand-13.png",
      },
      {
        alt: "Bristeg Co branded folder and documents",
        src: "/images/case-studies/bristeg/brand-14.png",
      },
      {
        alt: "Bristeg Co analytics dashboard UI design",
        src: "/images/case-studies/bristeg/brand-15.png",
      },
    ],
    headline: "A brand designed to accelerate growth from day one",
    industry: "Technology / Business Services",
    metrics: [
      { label: "Brand to launch", suffix: " weeks", value: "3" },
      { label: "Brand system", value: "Complete" },
      { label: "Event activation", value: "Delivered" },
    ],
    nextSlug: "illmi-childrens-foundation",
    results:
      "Bristeg Co launched with a fully realised brand presence at their debut event in just three weeks. The activation materials created a strong first impression, with the brand system designed to scale as the company grows.",
    services: [
      "Brand Strategy",
      "Brand Identity",
      "Brand Guidelines",
      "Event Activation",
    ],
    slug: "bristeg-co",
    solution:
      "The brand identity extends seamlessly from corporate materials to event activation - booth design, branded merchandise, digital presence - creating a unified experience that makes Bristeg feel established from their very first appearance.",
    subheading:
      "Brand identity and activation for a company built for speed, designed to make an impact from its first public appearance.",
    tags: ["Brand Identity", "Activation"],
    timeline: "3 weeks",
    year: "2024",
  },
  {
    approach:
      "We treated this as a total brand turnaround, not a touch-up. Starting from the foundation's core mission of empowering children through education and care, we rebuilt the visual identity from scratch - prioritising warmth and optimism while maintaining the professionalism needed to build institutional trust.",
    challenge:
      "Illmi Children's Foundation had an outdated logo and identity that no longer reflected who they were or where they were headed. They needed a complete rebrand - something way better and timeless - that could communicate warmth, trust, and purpose while attracting donors, partners, and community support.",
    client: "Illmi Children's Foundation",
    country: "Nigeria",
    coverImage: "/images/projects/illmi-mockup.webp",
    gallery: [
      {
        alt: "Illmi building signage on facade",
        src: "/images/case-studies/illmi/brand-03.png",
      },
      {
        alt: "Illmi branded bucket hat",
        src: "/images/case-studies/illmi/brand-02.png",
      },
      {
        alt: "Illmi Children's Foundation branded backpack",
        src: "/images/case-studies/illmi/brand-01.png",
      },
      {
        alt: "Illmi business card design",
        src: "/images/case-studies/illmi/brand-04.png",
      },
      {
        alt: "Illmi branded hoodie",
        src: "/images/case-studies/illmi/brand-05.png",
      },
      {
        alt: "Illmi ID card front and back",
        src: "/images/case-studies/illmi/brand-06.png",
      },

      {
        alt: "Illmi branded lunch bag",
        src: "/images/case-studies/illmi/brand-08.png",
      },
      {
        alt: "Illmi branded notebook",
        src: "/images/case-studies/illmi/brand-09.png",
      },
      {
        alt: "Illmi branded pencil case",
        src: "/images/case-studies/illmi/brand-10.png",
      },
      {
        alt: "Illmi branded pen and pencil set",
        src: "/images/case-studies/illmi/brand-11.png",
      },
      {
        alt: "Illmi branded polo shirt",
        bg: "#E8E8E8",
        fit: "contain",
        src: "/images/case-studies/illmi/brand-12.png",
      },
      {
        alt: "Illmi reception wall signage",
        src: "/images/case-studies/illmi/brand-13.png",
      },
      {
        alt: "Illmi school supply care pack",
        src: "/images/case-studies/illmi/brand-14.png",
      },
      {
        alt: "Illmi branded tote bag",
        src: "/images/case-studies/illmi/brand-15.png",
      },
      {
        alt: "Illmi branded vehicle van wrap",
        src: "/images/case-studies/illmi/brand-16.png",
      },
      {
        alt: "Illmi volunteer messenger bag",
        src: "/images/case-studies/illmi/brand-17.png",
      },
      {
        alt: "Illmi branded water bottle",
        bg: "#EDEDEB",
        fit: "contain",
        src: "/images/case-studies/illmi/brand-18.png",
      },
      {
        alt: "Illmi branded wristbands",
        src: "/images/case-studies/illmi/brand-19.png",
      },
    ],
    headline: "A total brand turnaround that gave a foundation its true face",
    industry: "Non-profit / Education",
    metrics: [
      { label: "Brand to launch", suffix: " weeks", value: "6" },
      { label: "Social media", value: "Growth" },
      { label: "Partnerships", value: "New" },
    ],
    brandVideos: [
      {
        alt: "Illmi brand identity montage",
        src: `${MEDIA_URL}/videos/case-studies/illmi/brand-montage.mp4`,
      },
    ],
    nextSlug: "goldenmuv-leadership-academy",
    results:
      "The rebrand caused a total brand turnaround with positive engagements across all channels. Illmi gained new social media followings, secured good collaborations and partnerships, and achieved a significantly better brand outlook. The new identity gave them the credibility and presence they needed to grow their impact.",
    services: ["Brand Strategy", "Brand Identity", "Brand Guidelines"],
    slug: "illmi-childrens-foundation",
    solution:
      "The resulting identity balances compassion with credibility. The visual system uses warm, inviting colours and approachable typography to reflect the foundation's child-centred mission, while clean design ensures the brand works across formal and informal contexts. It was like a face-lift - a complete transformation from the old identity.",
    subheading:
      "A complete rebrand for a children's foundation - replacing an outdated identity with something timeless, modern, and built to grow.",
    tags: ["Rebrand", "Brand Identity", "Non-profit"],
    timeline: "6 weeks",
    year: "2024",
  },
  {
    approach:
      "We built the brand around the concept of movement and growth, reflecting the academy's mission to propel individuals toward leadership excellence. The visual direction balanced boldness with sophistication.",
    brandVideos: [],
    challenge:
      "Goldenmuv Leadership Academy needed a brand that could embody ambition, discipline, and transformation. As a leadership development institution, the brand had to feel authoritative yet aspirational, speaking to both students and corporate partners.",
    client: "Goldenmuv Leadership Academy",
    country: "Nigeria",
    coverImage: "/images/projects/goldenmuv-mockup.webp",
    gallery: [
      {
        alt: "Goldenmuv Leadership Academy branded podium",
        src: "/images/case-studies/goldenmuv/brand-01.png",
      },
      {
        alt: "Goldenmuv branded polo shirt",
        bg: "#D4A017",
        fit: "contain",
        src: "/images/case-studies/goldenmuv/brand-02.png",
      },
      {
        alt: "Goldenmuv event access lanyard and badge",
        src: "/images/case-studies/goldenmuv/brand-03.png",
      },
      {
        alt: "Goldenmuv branded tote bag",
        src: "/images/case-studies/goldenmuv/brand-05.png",
      },
      {
        alt: "Goldenmuv branded tumbler",
        bg: "#D4A017",
        fit: "contain",
        src: "/images/case-studies/goldenmuv/brand-06.png",
      },
      {
        alt: "Goldenmuv branded mug",
        src: "/images/case-studies/goldenmuv/brand-07.png",
      },
      {
        alt: "Goldenmuv branded hoodie",
        src: "/images/case-studies/goldenmuv/brand-08.png",
      },
      {
        alt: "Goldenmuv branded notepad",
        bg: "#D4A017",
        fit: "contain",
        src: "/images/case-studies/goldenmuv/brand-09.png",
      },
      {
        alt: "Goldenmuv branded signage",
        src: "/images/case-studies/goldenmuv/brand-10.png",
      },
      {
        alt: "Goldenmuv branded folder",
        src: "/images/case-studies/goldenmuv/brand-12.png",
      },
      {
        alt: "Goldenmuv branded letterhead",
        bg: "#D4A017",
        fit: "contain",
        src: "/images/case-studies/goldenmuv/brand-13.png",
      },
      {
        alt: "Goldenmuv branded stationery set",
        src: "/images/case-studies/goldenmuv/brand-14.png",
      },
    ],
    headline: "A bold identity for a leadership academy built to inspire",
    industry: "Education / Leadership",
    metrics: [
      { label: "Brand to launch", suffix: " weeks", value: "8" },
      { label: "Brand system", value: "Complete" },
      { label: "Sector", value: "Education" },
    ],
    nextSlug: "aristeia-properties",
    results:
      "Goldenmuv Leadership Academy launched with a brand identity that elevated their presence across academic, corporate, and community-facing touchpoints.",
    services: ["Brand Strategy", "Brand Identity", "Brand Guidelines"],
    slug: "goldenmuv-leadership-academy",
    solution:
      "The brand identity communicates strength and forward momentum. The visual system uses a confident colour palette and strong typography to position Goldenmuv as a serious institution with an inspiring mission.",
    subheading:
      "Brand identity for a leadership development academy empowering the next generation of African leaders.",
    tags: ["Brand Identity", "Education"],
    timeline: "8 weeks",
    year: "2024",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getAllSlugs(): string[] {
  return caseStudies.map((cs) => cs.slug);
}
