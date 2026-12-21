import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Fruity Bloom Toronto",
  shortName: "Fruity Bloom",
  tagline: "Beautifully styled fruit platters, grazing displays and fruit cakes for everyday treats, corporate events and special moments.",
  category: "Fruit platters and grazing",
  schemaType: "FoodEstablishment",
  area: "Toronto and GTA, ON",
  siteUrl: "https://fruity-bloom-toronto-ca.vercel.app",

  theme: {
    tone: "blush",
    preset: "catering-events",
    colors: { accent: "#c2185b" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Styled fruit platters and grazing in Toronto and the GTA",
    headline: "Fresh fruit, beautifully elevated",
    subhead: "Fruity Bloom Toronto creates beautifully styled fruit platters, grazing displays, fruit cups and fruit cakes for everyday moments, corporate events and special celebrations. DM to order.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/fruitybloomtoronto" },
    images: [
      { src: "/images/post-8.jpg", alt: "Luxury fruit spread arranged on a table for an event", width: 1183, height: 1297 },
      { src: "/images/post-2.jpg", alt: "Signature watermelon fruit cake decorated with fresh berries", width: 896, height: 1136 },
      { src: "/images/post-5.jpg", alt: "Vibrant fruit platter with strawberries, citrus and kiwi", width: 1080, height: 1080 },
    ],
    secondaryCta: { label: "See the platters", href: "#gallery" },
  },

  highlights: [
    "Styled fruit platters",
    "Grazing displays",
    "Watermelon fruit cakes",
    "Fruit cups for events",
    "DM to order",
  ],

  about: {
    title: "Make your event bloom",
    body: [
      "Fruity Bloom Toronto makes beautifully styled fruit platters and grazing displays for everyday treats, corporate events and special moments.",
      "From round and rectangle fruit platters to fruit pizza, wood tray platters and signature watermelon fruit cakes, every display is arranged to bring colour, freshness and a touch of luxury to your table.",
    ],
    image: { src: "/images/post-9.jpg", alt: "Styled fruit display with watermelon, berries and citrus", width: 1041, height: 1041 },
  },

  menu: {
    label: "Menu",
    title: "Platters, displays and fruit cakes",
    variant: "list",
    showPrices: false,
    priceNote: "Send us a DM to order and ask about sizes and prices.",
    groups: [
      {
        title: "Fruit platters",
        items: [
          { name: "Round fruit platter", description: "A round platter of 32 pieces of fresh fruit." },
          { name: "Rectangle fruit platter", description: "A rectangle platter, with an optional name." },
          { name: "Fruit pizza", description: "Fresh fruit arranged pizza style." },
          { name: "Wood tray platters", description: "Fruit platters served on a wood tray." },
        ],
      },
      {
        title: "Fruit cakes and events",
        items: [
          { name: "Watermelon fruit cake", description: "Layered with fresh berries and finished with citrus and mint." },
          { name: "3 tier fresh fruit cake", description: "Handcrafted with watermelon, strawberries, grapes, grapefruit and lime." },
          { name: "Fruit cup setups", description: "Fresh fruit cups for brunches and events." },
          { name: "Event displays and grazing", description: "Luxury fruit spreads for birthdays, weddings, bridal showers and corporate events." },
        ],
      },
    ],
    footnote: "Toronto and GTA. DM FRUIT or DM GRAZE to place your order.",
  },

  gallery: {
    title: "Fresh from our table",
    items: [
      { src: "/images/post-8.jpg", width: 1183, height: 1297, alt: "Luxury fruit spread for an event", caption: "Luxury fruit spread", href: "https://www.instagram.com/p/DdPssKFSHiX/" },
      { src: "/images/post-9.jpg", width: 1041, height: 1041, alt: "Styled event fruit display", caption: "Event display", href: "https://www.instagram.com/p/DdMQmFvRXml/" },
      { src: "/images/post-5.jpg", width: 1080, height: 1080, alt: "Vibrant fruit platter", caption: "Fruit platter", href: "https://www.instagram.com/p/DeNggWISalT/" },
      { src: "/images/post-2.jpg", width: 896, height: 1136, alt: "Watermelon fruit cake with berries", caption: "Watermelon fruit cake", href: "https://www.instagram.com/p/Dexn5GExfnH/" },
      { src: "/images/post-3.jpg", width: 1024, height: 1360, alt: "Watermelon fruit cake finished with berries, citrus and mint", caption: "Fruit cake centrepiece", href: "https://www.instagram.com/p/DemS__uxWxJ/" },
      { src: "/images/post-1.jpg", width: 1170, height: 2080, alt: "Layered fruit cake topped with berries", caption: "Fruit cake", href: "https://www.instagram.com/p/DdeSCq0xQSy/" },
      { src: "/images/post-7.jpg", width: 1383, height: 1844, alt: "Tiered fresh fruit cake", caption: "Tiered fruit cake", href: "https://www.instagram.com/p/DdZNjdfRrEF/" },
      { src: "/images/post-4.jpg", width: 753, height: 753, alt: "Fresh fruit cups set up for an event", caption: "Fruit cups", href: "https://www.instagram.com/p/DeRx_a9R76a/" },
      { src: "/images/post-6.jpg", width: 1170, height: 2080, alt: "Large fruit display with strawberries, grapes and watermelon", caption: "Fruit display", href: "https://www.instagram.com/p/Ddm2cUZyKmQ/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "fruitybloomtoronto",
    embeds: ["https://www.instagram.com/p/DdPssKFSHiX/", "https://www.instagram.com/p/Dexn5GExfnH/", "https://www.instagram.com/p/DeRx_a9R76a/"],
  },

  order: {
    label: "Order",
    title: "Plan your fruit display",
    intro: "Send a DM to order. DM FRUIT or DM GRAZE to place your order for platters, fruit cakes or an event display.",
    headerCtaLabel: "Order",
    dmMessage: "Hi Fruity Bloom! I would like to place an order.\nPlatter, fruit cake or event display:\nDate:\nNumber of guests:",
    links: [
      { label: "DM to order", href: "https://ig.me/m/fruitybloomtoronto" },
    ],
    note: "Toronto and GTA, ON.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Send us a DM to order. You can DM FRUIT or DM GRAZE to place your order." },
    { q: "What can I order?", a: "Round and rectangle fruit platters, fruit pizza, wood tray platters, watermelon fruit cakes, fruit cup setups and event displays." },
    { q: "Do you set up for events?", a: "Yes. Fruit displays are made for birthdays, weddings, bridal showers, corporate events and more." },
    { q: "Where do you serve?", a: "Toronto and the GTA." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto and GTA, ON",
    socials: [
      { label: "Facebook", href: "https://web.facebook.com/fruitybloomy" },
    ],
  },

  seo: {
    title: "Fruity Bloom Toronto | Styled fruit platters and grazing in Toronto",
    description: "Beautifully styled fruit platters, grazing displays, fruit cups and watermelon fruit cakes in Toronto and the GTA for birthdays, showers and corporate events. DM to order.",
    keywords: ["fruit platters Toronto", "grazing table Toronto", "fruit cake Toronto", "Fruity Bloom Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
