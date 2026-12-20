const en = {
  meta: {
    title: "Vhonani Tech, Lda",
    description:
      "Vhonani Tech, Lda builds custom websites, mobile apps, cloud solutions and IT consulting for growing businesses.",
  },
  logo: { homeLabel: "Vhonani Tech home" },
  nav: {
    mainLabel: "Main",
    solutions: "Solutions",
    contacts: "Contacts",
    talk: "Talk to Vhonani",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    solutionItems: [
      { label: "Web Development", href: "/services/web", description: "Fast, modern websites & web apps" },
      { label: "Mobile Apps", href: "/services/mobile", description: "iOS & Android apps people love" },
      { label: "Cloud Solutions", href: "/services/cloud", description: "Scalable, secure infrastructure" },
      { label: "IT Consulting", href: "/services/consulting", description: "Strategy & support for your tech" },
    ],
  },
  hero: {
    carouselLabel: "Vhonani Tech highlights",
    title: "We power businesses with technology and automation",
    subtitle:
      "Vhonani Tech combines local market knowledge with technical expertise to help businesses in every sector keep moving forward.",
    slides: [
      { label: "Smart cities", alt: "Aerial view of a coastal city at sunset" },
      { label: "Business growth", alt: "City skyline at golden hour seen from above" },
      { label: "Connected networks", alt: "City lights across the planet seen from space" },
      { label: "Enterprise systems", alt: "Glass office towers rising into the sky" },
    ],
  },
  about: {
    // Words wrapped in *asterisks* are highlighted in the brand orange.
    text: "Vhonani Tech is a technology company that helps businesses grow through *smart* *software,* *reliable* *cloud* *infrastructure* and *practical* *automation.* We combine local market knowledge with technical expertise to turn complex challenges into simple, scalable solutions — so our clients can focus on what they do best.",
    more: "More about Vhonani Tech",
  },
  services: {
    title: "Solutions for your business",
    subtitle:
      "We design, build and run the technology that keeps your business moving — from the first line of code to ongoing support.",
    items: [
      {
        title: "Web Development",
        description:
          "Fast, modern websites and web apps built to turn visitors into customers and grow with your business.",
        alt: "Laptop showing code on a bright, tidy desk",
      },
      {
        title: "Mobile Apps",
        description:
          "Intuitive iOS and Android apps that put your services in your customers' pockets, around the clock.",
        alt: "Hand holding a smartphone with a mobile app on screen",
      },
      {
        title: "Cloud Solutions",
        description: "Secure, scalable infrastructure and automated workflows that keep your systems running smoothly.",
        alt: "Server racks with network cabling in a data centre",
      },
      {
        title: "IT Consulting",
        description: "Practical technology strategy and support, so every tech investment moves your business forward.",
        alt: "Team planning a technology strategy with sticky notes on a whiteboard",
      },
    ],
  },
  why: {
    title: ["The right technology. A team that's close by.", "Results that move your business forward."],
    prev: "Previous",
    next: "Next",
    cards: [
      {
        title: "Technology",
        text: "AI and automation applied to the real challenges of your business.",
        labels: ["Data", "Models", "Decisions", "Actions"],
      },
      {
        title: "Support",
        text: "A team that stays close, from the first conversation to the evolution of your solution.",
        labels: ["Team", "Business", "Proximity"],
      },
      {
        title: "Results",
        text: "Focus on what makes the difference: fewer repetitive tasks and more value for the business.",
        labels: ["Value created", "Time"],
      },
      {
        title: "Continuous integration",
        text: "We connect your systems and keep evolving the solution alongside your operation.",
        labels: ["Connect", "Learn", "Evolve"],
      },
      {
        title: "Security",
        text: "Data protection and access control considered from the very first design of the solution.",
        labels: [],
      },
      {
        title: "Local knowledge",
        text: "Technology with context, built by people who understand the challenges of the African market.",
        labels: [],
      },
    ] as { title: string; text: string; labels: string[] }[],
  },
  footer: {
    ctaTitle: "Let's build the technology your business deserves",
    ctaText:
      "From custom websites and mobile apps to cloud infrastructure and IT support, Vhonani Tech turns your ideas into reliable digital solutions.",
    ctaButton: "Start Your Project",
    tagline:
      "A technology partner helping startups and growing businesses design, build and scale modern digital products — fast and reliably.",
    company: "Company",
    services: "Services",
    newsletter: "Newsletter",
    newsletterText: "Get tech tips, product updates and insights on growing your business with smarter technology.",
    companyLinks: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about" },
      { label: "Our Work", href: "/projects" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
    ],
    serviceLinks: [
      { label: "Web Development", href: "/services/web" },
      { label: "Mobile Apps", href: "/services/mobile" },
      { label: "Cloud Solutions", href: "/services/cloud" },
      { label: "IT Consulting", href: "/services/consulting" },
      { label: "Contact", href: "/contact" },
    ],
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Security", href: "/security" },
      { label: "Cookies", href: "/cookies" },
    ],
    rights: "All rights reserved.",
  },
  newsletter: {
    emailLabel: "Email address",
    placeholder: "Email address",
    subscribe: "Subscribe",
    thanks: "Thanks for subscribing! Check your inbox soon.",
  },
};

export type Dictionary = typeof en;
export default en;
