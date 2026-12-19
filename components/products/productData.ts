export type ProductInfo = {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  eyebrow: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  overview: string;
  features: string[];
  customization: string[];
  considerations: string[];

  // Optional SEO content. Each block on the page renders only if present.
  metaDescription?: string;
  seoH1?: string;
  moq?: string;
  specs?: { label: string; value: string }[];
  process?: { title: string; text: string }[];
  faqs?: { q: string; a: string }[];
};

export const products: ProductInfo[] = [
  {
    slug: "hoodies",
    number: "01",
    name: "Hoodies & Sweatshirts",
    shortName: "Hoodies",
    eyebrow: "Everyday Essentials",
    tagline: "Built around your brand's identity.",
    description:
      "Hoodie manufacturer in Pakistan coordinating custom hoodies and sweatshirts for streetwear labels, fashion brands and private-label businesses.",
    image: "/products/Premium_Fleece.png",
    imageAlt: "Black heavyweight fleece hoodie apparel design concept",
    overview:
      "From clean everyday silhouettes to heavyweight streetwear-inspired designs, hoodies and sweatshirts offer a versatile foundation for a clothing collection. We work with manufacturing partners to discuss suitable fabric, fit, construction, and branding options based on your requirements.",
    features: [
      "Pullover and zip-up hoodie styles",
      "Crewneck and sweatshirt designs",
      "Regular, relaxed, and oversized fit directions",
      "Different fabric weights and fleece options",
      "Ribbed cuffs, hems, and neckline details",
    ],
    customization: [
      "Custom colors and fabric selection",
      "Embroidery and printed artwork",
      "Woven labels and neck labels",
      "Custom drawstrings and trims",
      "Private-label branding and packaging",
    ],
    considerations: [
      "Target fabric composition and weight",
      "Size chart and fit measurements",
      "Artwork placement and branding details",
      "Required quantity and color breakdown",
    ],

    // ---- SEO content (only facts already stated on your site / by you) ----
    metaDescription:
      "Custom hoodie manufacturer in Pakistan. Low MOQ from 25 pieces, 300-550 GSM fleece, private label and embroidery. Request a quote.",
    seoH1: "Custom Hoodie Manufacturer & Exporter in Pakistan",
    moq: "Low MOQ from 25 pieces",
    specs: [
      {
        label: "Minimum order quantity",
        value: "From 25 pieces. Final quantities are confirmed per project.",
      },
      {
        label: "Fabric weight (GSM)",
        value:
          "300 to 550 GSM fleece options, from midweight to heavyweight. Final fabric composition and weight are confirmed per project.",
      },
      {
        label: "Styles",
        value:
          "Pullover hoodies, zip-up hoodies, crewneck sweatshirts, cropped and oversized fits.",
      },
      {
        label: "Customization",
        value:
          "Custom colors, fabric selection, embroidery, printed artwork, woven and neck labels, drawstrings and trims.",
      },
      {
        label: "Private label",
        value: "Private-label branding and packaging available.",
      },
      {
        label: "Sizing",
        value:
          "Made to your size chart, target market or approved technical pack.",
      },
      {
        label: "Quote response",
        value: "We aim to reply to quote requests within 1 working day.",
      },
      // ADD when you have confirmed figures:
      // { label: "Sampling time", value: "…" },
      // { label: "Bulk lead time", value: "…" },
      // { label: "Payment terms", value: "…" },
      // { label: "Shipping terms", value: "…" },
      // { label: "Export markets", value: "…" },
    ],
    process: [
      {
        title: "Share your brief",
        text: "Send your design, tech pack or reference images with target quantities and colors.",
      },
      {
        title: "Get a quote",
        text: "We review your requirements and reply with options and pricing.",
      },
      {
        title: "Sampling",
        text: "Fabric, fit and branding are confirmed through a sample before bulk production.",
      },
      {
        title: "Production",
        text: "Bulk production with our manufacturing partners to the approved sample.",
      },
      {
        title: "Delivery",
        text: "Packing, labelling and shipment arranged for your market.",
      },
    ],
    faqs: [
      {
        q: "What is your minimum order quantity for custom hoodies?",
        a: "Our minimum order quantity starts from 25 pieces. Final quantities and color breakdowns are confirmed for each project.",
      },
      {
        q: "What GSM (fabric weight) options do you offer for hoodies?",
        a: "We can work with fabric weights from 300 to 550 GSM, covering midweight to heavyweight fleece. Final fabric composition and weight are confirmed for your project.",
      },
      {
        q: "Do you make private label hoodies?",
        a: "Yes. We can add your woven labels, neck labels, custom drawstrings and trims, and private-label packaging.",
      },
      {
        q: "Can I customize the fabric, colors and branding?",
        a: "Yes. You can choose custom colors and fabric options, and add embroidery or printed artwork to your design.",
      },
      {
        q: "How do I get a quote for custom hoodies?",
        a: "Use the Request A Quote button, add the styles you want, and share your artwork, quantities and size requirements. We aim to reply within 1 working day.",
      },
      {
        q: "Which hoodie styles can you manufacture?",
        a: "Pullover and zip-up hoodies, crewneck and fleece sweatshirts, and cropped or oversized fits, built to your design and specifications.",
      },
    ],
  },
  {
    slug: "tracksuits",
    number: "02",
    name: "Tracksuits & Sportswear",
    shortName: "Sportswear",
    eyebrow: "Movement & Performance",
    tagline: "Designed for your activewear direction.",
    description:
      "Tracksuit manufacturer coordinating custom tracksuits and sportswear concepts for training collections and private-label brands.",
    image: "/products/Performance_Wear.webp",
    imageAlt: "Custom tracksuit apparel product design concept",
    overview:
      "Sportswear collections require thoughtful choices in fabric, fit, comfort, and construction. We discuss tracksuit and sportswear requirements with manufacturing partners to explore options that suit your intended use, design direction, and target market.",
    features: [
      "Two-piece tracksuit concepts",
      "Training tops and sports bottoms",
      "Zip-up and pullover styles",
      "Different fit and silhouette options",
      "Functional panel and pocket details",
    ],
    customization: [
      "Fabric and color combinations",
      "Team logos and brand embroidery",
      "Screen and other print options",
      "Custom panels, trims, and details",
      "Private labels and packaging",
    ],
    considerations: [
      "Intended activity and product use",
      "Fabric stretch and performance requirements",
      "Fit, sizing, and construction details",
      "Logo placement and color specifications",
    ],
  },
  {
    slug: "jackets",
    number: "03",
    name: "Jackets & Outerwear",
    shortName: "Jackets",
    eyebrow: "Outerwear Collection",
    tagline: "Distinctive layers for your collection.",
    description:
      "Custom jacket manufacturer coordinating casual jackets, bomber-inspired styles and outerwear concepts for fashion and streetwear brands.",
    image: "/products/Everyday_Layers.png",
    imageAlt: "Custom jacket outerwear product design concept",
    overview:
      "Jackets can define the look and identity of an entire collection. From minimal everyday layers to more distinctive outerwear designs, we discuss materials, construction, closures, lining, and finishing requirements according to your product brief.",
    features: [
      "Casual and streetwear jacket styles",
      "Bomber-inspired silhouettes",
      "Zip-up and button-front designs",
      "Lined and unlined construction options",
      "Different collar, cuff, and pocket details",
    ],
    customization: [
      "Material and color selection",
      "Custom lining and trims",
      "Embroidery, patches, and print details",
      "Zippers, buttons, and hardware options",
      "Private labels and packaging",
    ],
    considerations: [
      "Shell material and lining requirements",
      "Season and intended use",
      "Construction and hardware specifications",
      "Fit, measurements, and finishing details",
    ],
  },
  {
    slug: "coats",
    number: "04",
    name: "Coats & Winter Outerwear",
    shortName: "Coats",
    eyebrow: "Cold Weather Collection",
    tagline: "A considered approach to winter layers.",
    description:
      "Winter clothing manufacturer coordinating coat and outerwear development for brands planning seasonal cold-weather apparel.",
    image: "/products/Winter_Protection.webp",
    imageAlt: "Winter coat outerwear product design concept",
    overview:
      "Winter outerwear involves careful consideration of materials, insulation, lining, construction, and intended climate. We can discuss your design brief and explore manufacturing possibilities with our partners based on the specifications required.",
    features: [
      "Winter coat design concepts",
      "Casual cold-weather outerwear",
      "Different length and silhouette options",
      "Lined construction possibilities",
      "Custom closure and pocket details",
    ],
    customization: [
      "Outer fabric and lining choices",
      "Color and material combinations",
      "Brand labels and embroidery",
      "Custom buttons, zippers, and trims",
      "Private-label packaging options",
    ],
    considerations: [
      "Target climate and intended use",
      "Shell, lining, and insulation requirements",
      "Construction and finishing details",
      "Sizing and seasonal collection needs",
    ],
  },
  {
    slug: "joggers",
    number: "05",
    name: "Joggers & Sweatpants",
    shortName: "Joggers",
    eyebrow: "Comfort & Everyday Wear",
    tagline: "Essential pieces with room for individuality.",
    description:
      "Custom joggers manufacturer coordinating jogger and sweatpant concepts for coordinated sets, streetwear and everyday apparel brands.",
    image: "/products/Jogger_Sweatpants.webp",
    imageAlt: "Custom joggers and sweatpants product design concept",
    overview:
      "Joggers and sweatpants are versatile pieces for casualwear, streetwear, and coordinated apparel collections. Fabric, fit, waistband construction, cuffs, and pocket details all contribute to the final product direction.",
    features: [
      "Jogger and straight-leg silhouettes",
      "Elasticated and adjustable waist options",
      "Cuffed and open-hem designs",
      "Different pocket configurations",
      "Coordinated hoodie and tracksuit sets",
    ],
    customization: [
      "Fabric weight and color selection",
      "Embroidery and printed branding",
      "Custom drawstrings and waistband details",
      "Woven labels and trims",
      "Private-label packaging",
    ],
    considerations: [
      "Fit and leg shape",
      "Fabric feel and weight",
      "Waistband and cuff construction",
      "Pocket placement and branding",
    ],
  },
  {
    slug: "leather-jackets",
    number: "06",
    name: "Leather Jackets",
    shortName: "Leather Jackets",
    eyebrow: "Premium Outerwear",
    tagline: "Timeless style with a modern edge.",

    description:
      "Explore custom leather jacket concepts for premium outerwear collections, streetwear brands, and fashion-forward apparel lines.",
    image: "/products/Black_Leather_Jacket_Product.webp",
    imageAlt: "Leather jacket outerwear product design concept",
    overview:
      "Leather jackets are iconic pieces that require careful consideration of material quality, construction techniques, and design details. We work with manufacturing partners to discuss leather types, lining options, hardware choices, and finishing touches to create a distinctive outerwear collection.",
    features: [
      "Classic and contemporary leather jacket styles",
      "Biker, bomber, and moto-inspired silhouettes",
      "Zipper and button-front designs",
      "Lined and unlined construction options",
      "Custom collar, cuff, and pocket details",
    ],
    customization: [
      "Leather type and color selection",
      "Custom lining and trim options",
      "Embroidery, patches, and branding details",
      "Zippers, buttons, and hardware choices",
      "Private-label packaging and presentation",
    ],
    considerations: [
      "Leather quality and sourcing",
      "Intended use and target market",
      "Construction techniques and finishing details",
      "Fit, sizing, and collection planning",
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}