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
    allServices: "View all services",
    solutionItems: [
      { label: "Web Development", href: "/services#web", description: "Fast, modern websites & web apps" },
      { label: "Mobile Apps", href: "/services#mobile", description: "iOS & Android apps people love" },
      { label: "Cloud Solutions", href: "/services#cloud", description: "Scalable, secure infrastructure" },
      { label: "IT Consulting", href: "/services#consulting", description: "Strategy & support for your tech" },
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
  // TODO: confirm each project's category and description with the product owners.
  projects: {
    title: "Our projects",
    subtitle: "Products we have designed and built to solve real problems for businesses and institutions.",
    items: [
      {
        name: "Cresentia",
        category: "Digital platform",
        description: "A digital platform that helps businesses organise their work and grow with confidence.",
        alt: "Cresentia project cover",
      },
      {
        name: "SIGREST",
        category: "Restaurant management",
        description: "An integrated system for restaurants: orders, tables, stock and billing in one place.",
        alt: "SIGREST project cover",
      },
      {
        name: "Schollar",
        category: "Education",
        description: "School management that connects students, teachers and administration in one platform.",
        alt: "Schollar project cover",
      },
      {
        name: "WeManage",
        category: "Business management",
        description: "A management tool for teams to plan tasks, track progress and run day-to-day operations.",
        alt: "WeManage project cover",
      },
    ],
  },
  servicesPage: {
    metaTitle: "Services | Vhonani Tech, Lda",
    metaDescription:
      "Web development, mobile apps, cloud solutions and IT consulting — technology built around your business by Vhonani Tech.",
    eyebrow: "Our services",
    title: "Technology that works as hard as your business",
    subtitle:
      "From the first idea to ongoing support, we design, build and run digital solutions that make your operation faster, simpler and ready to grow.",
    primaryCta: "Start a project",
    secondaryCta: "Explore services",
    itemCta: "Talk about this service",
    items: [
      {
        id: "web",
        title: "Web Development",
        description:
          "Fast, modern websites and web applications that turn visitors into customers and grow with your business.",
        features: ["Corporate websites & landing pages", "Web apps and client portals", "E-commerce and online payments", "SEO, performance and analytics"],
        alt: "Laptop showing code on a bright, tidy desk",
      },
      {
        id: "mobile",
        title: "Mobile Apps",
        description:
          "Intuitive iOS and Android apps that put your services in your customers' pockets, around the clock.",
        features: ["iOS and Android from one codebase", "UX/UI design and prototyping", "Integration with your systems", "Publishing and maintenance"],
        alt: "Hand holding a smartphone with a mobile app on screen",
      },
      {
        id: "cloud",
        title: "Cloud Solutions",
        description:
          "Secure, scalable infrastructure and automated workflows that keep your systems running smoothly.",
        features: ["Cloud migration and hosting", "Process automation", "Backups and disaster recovery", "Monitoring and security"],
        alt: "Server racks with network cabling in a data centre",
      },
      {
        id: "consulting",
        title: "IT Consulting",
        description:
          "Practical technology strategy and support, so every tech investment moves your business forward.",
        features: ["Digital transformation roadmap", "Systems audit and architecture", "Team training", "Ongoing technical support"],
        alt: "Team planning a technology strategy with sticky notes on a whiteboard",
      },
    ],
    processEyebrow: "How we work",
    processTitle: "A clear process, from idea to impact",
    steps: [
      { title: "Discover", text: "We listen, study your operation and define the problem worth solving." },
      { title: "Design", text: "We plan the solution, the architecture and the experience — together with you." },
      { title: "Build", text: "We develop in short cycles, with regular demos so you always see progress." },
      { title: "Support", text: "We launch, monitor and keep improving the solution as your business grows." },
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
      { label: "Web Development", href: "/services#web" },
      { label: "Mobile Apps", href: "/services#mobile" },
      { label: "Cloud Solutions", href: "/services#cloud" },
      { label: "IT Consulting", href: "/services#consulting" },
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
