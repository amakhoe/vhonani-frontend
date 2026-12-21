import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries/all";
import { COMPANY_SOCIALS, EMAIL, LEGAL_NAME, PHONE } from "./company";
import { absoluteUrl, markdownPath, pagePath, PAGES, type Page } from "./site";

/**
 * The site's content as plain data and Markdown, for agents: the Markdown pages, llms.txt,
 * the MCP server and the in-browser (WebMCP) tools all read from here, and everything here
 * comes from the dictionaries, so it stays in step with what the pages show.
 */

const OTHER_LANGUAGE: Record<Locale, { lang: Locale; name: string }> = {
  pt: { lang: "en", name: "English" },
  en: { lang: "pt", name: "Português" },
};

export function companyInfo(lang: Locale) {
  const d = dictionaries[lang];
  return {
    name: LEGAL_NAME,
    description: d.meta.description,
    summary: d.hero.subtitle,
    about: d.about.text,
    location: d.contactPage.location,
    languages: ["Portuguese", "English"],
    website: absoluteUrl(pagePath(lang, "/")),
    founders: d.founders.people,
  };
}

export function contactDetails(lang: Locale) {
  const d = dictionaries[lang];
  return {
    email: EMAIL,
    phone: PHONE,
    location: d.contactPage.location,
    languages: ["Portuguese", "English"],
    bookACall: `mailto:${EMAIL}?subject=${encodeURIComponent(d.cta.button)}`,
    contactPage: absoluteUrl(pagePath(lang, "/contact")),
    profiles: COMPANY_SOCIALS.map((s) => ({ name: s.label, url: s.href })),
  };
}

export function servicesList(lang: Locale) {
  const d = dictionaries[lang];
  const servicesPage = absoluteUrl(pagePath(lang, "/services"));
  return [
    ...d.services.items.map((s) => ({ name: s.title, description: s.description, url: absoluteUrl(`${pagePath(lang, "/")}#services`) })),
    ...d.servicesPage.items.map((s) => ({ name: s.title, description: s.description, features: s.features, url: `${servicesPage}#${s.id}` })),
  ];
}

export function projectsList(lang: Locale) {
  return dictionaries[lang].projects.items.map(({ name, tags, description, solution }) => ({ name, tags, description, solution }));
}

/* ---------- Markdown ---------- */

const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");
const numbered = (steps: { title: string; text: string }[]) =>
  steps.map((s, i) => `${i + 1}. **${s.title}**: ${s.text}`).join("\n");

function contactSection(lang: Locale) {
  const d = dictionaries[lang];
  const c = contactDetails(lang);
  return [
    `## ${d.contactPage.eyebrow}`,
    d.contactPage.subtitle,
    list([
      `${d.contactPage.emailLabel}: [${c.email}](mailto:${c.email})`,
      `${d.contactPage.phoneLabel}: [${c.phone}](tel:${c.phone.replace(/\s/g, "")})`,
      `${d.contactPage.locationLabel}: ${c.location}`,
      ...c.profiles.map((p) => `${p.name}: <${p.url}>`),
      `${d.cta.button}: <${c.bookACall}>`,
    ]),
  ].join("\n\n");
}

function footer(lang: Locale, page: Page) {
  const d = dictionaries[lang];
  const other = OTHER_LANGUAGE[lang];
  const labels: Record<Page, string> = {
    "/": d.footer.links[0].label,
    "/services": d.servicesPage.eyebrow,
    "/contact": d.contactPage.eyebrow,
  };
  return [
    "---",
    list([
      ...PAGES.map((p) => `[${labels[p]}](${absoluteUrl(markdownPath(lang, p))})`),
      `[${other.name}](${absoluteUrl(markdownPath(other.lang, page))})`,
      `HTML: <${absoluteUrl(pagePath(lang, page))}>`,
    ]),
  ].join("\n\n");
}

function homeMarkdown(lang: Locale) {
  const d = dictionaries[lang];
  return [
    `# ${LEGAL_NAME}`,
    `> ${d.meta.description}`,
    `**${d.hero.titleLines.join(" ")}** ${d.hero.subtitle}`,
    `## ${d.about.eyebrow}`,
    d.about.text,
    `## ${d.services.eyebrow}`,
    d.services.items.map((s) => `### ${s.title}\n\n${s.description}`).join("\n\n"),
    `[${d.servicesPage.secondaryCta}](${absoluteUrl(markdownPath(lang, "/services"))})`,
    `## ${d.process.eyebrow}: ${d.process.title.join(" ")}`,
    d.process.text,
    numbered(d.process.steps),
    `## ${d.projects.eyebrow}: ${d.projects.title.join(" ")}`,
    d.projects.subtitle,
    d.projects.items
      .map((p) => `### ${p.name}\n\n_${p.tags.join(" / ")}_\n\n${p.description}\n\n**${d.projects.solutionLabel}:** ${p.solution}`)
      .join("\n\n"),
    contactSection(lang),
  ].join("\n\n");
}

function servicesMarkdown(lang: Locale) {
  const t = dictionaries[lang].servicesPage;
  return [
    `# ${t.title}`,
    `> ${t.metaDescription}`,
    t.subtitle,
    t.items.map((s) => `## ${s.title}\n\n${s.description}\n\n${list(s.features)}`).join("\n\n"),
    `## ${t.processEyebrow}: ${t.processTitle}`,
    numbered(t.steps),
    contactSection(lang),
  ].join("\n\n");
}

function contactMarkdown(lang: Locale) {
  const d = dictionaries[lang];
  return [`# ${d.contactPage.title}`, `> ${d.contactPage.metaDescription}`, contactSection(lang), list(d.cta.notes)].join("\n\n");
}

const PAGE_MARKDOWN: Record<Page, (lang: Locale) => string> = {
  "/": homeMarkdown,
  "/services": servicesMarkdown,
  "/contact": contactMarkdown,
};

/** The page as Markdown, for agents that ask for `text/markdown` or open its `.md` URL. */
export function pageMarkdown(lang: Locale, page: Page) {
  return `${PAGE_MARKDOWN[page](lang)}\n\n${footer(lang, page)}\n`;
}

/** Everything the in-browser (WebMCP) tools answer with, for one language. Serializable, so a server component can hand it to the client. */
export function agentData(lang: Locale) {
  return {
    company: companyInfo(lang),
    services: servicesList(lang),
    projects: projectsList(lang),
    contact: contactDetails(lang),
  };
}

export type AgentData = ReturnType<typeof agentData>;
