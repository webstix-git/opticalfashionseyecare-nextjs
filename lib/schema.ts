import { careServices, contact, doctors, leadership, locations, socialLinks } from "@/lib/content";
import { shareImage, siteUrl } from "@/lib/seo";

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

export const ids = {
  organization: `${siteUrl}/#organization`,
  website: `${siteUrl}/#website`,
  clinic: (name: string) => `${siteUrl}/contact#${name.toLowerCase().replace(/\s+/g, "-")}-clinic`,
  person: (name: string) => `${siteUrl}/about#${name.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`,
};

const geo: Record<string, { latitude: number; longitude: number }> = {
  "La Crosse": { latitude: 43.8525738, longitude: -91.210876 },
  Holmen: { latitude: 43.9577907, longitude: -91.2573925 },
};

const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function expandDays(label: string) {
  const [from, to] = label.split("–").map((d) => dayNames.findIndex((n) => n.startsWith(d.trim().slice(0, 3))));
  return to === undefined ? [dayNames[from]] : dayNames.slice(from, to + 1);
}

function to24h(time: string) {
  const [, h, m, period] = time.trim().match(/(\d+):(\d+)\s*(AM|PM)/)!;
  const hour = (Number(h) % 12) + (period === "PM" ? 12 : 0);
  return `${String(hour).padStart(2, "0")}:${m}`;
}

const openingHours = (hours: { days: string; time: string }[]) =>
  hours
    .filter((h) => h.time !== "Closed")
    .map((h) => {
      const [opens, closes] = h.time.split("–");
      return { "@type": "OpeningHoursSpecification", dayOfWeek: expandDays(h.days), opens: to24h(opens), closes: to24h(closes) };
    });

const postalAddress = (l: (typeof locations)[number]) => {
  const [, locality, region, postalCode] = l.city.match(/^(.+), (\w{2}) (\d{5})$/)!;
  return { "@type": "PostalAddress", streetAddress: l.street, addressLocality: locality, addressRegion: region, postalCode, addressCountry: "US" };
};

const clinics = locations.map((l) => ({
  "@type": "Optometric",
  "@id": ids.clinic(l.name),
  name: `${contact.businessName} – ${l.name}`,
  url: absoluteUrl("/contact#locations"),
  image: absoluteUrl(l.photo),
  telephone: contact.phoneIntl,
  faxNumber: contact.faxIntl,
  email: contact.email,
  address: postalAddress(l),
  geo: { "@type": "GeoCoordinates", ...geo[l.name] },
  hasMap: l.dir,
  openingHoursSpecification: openingHours(l.hours),
  parentOrganization: { "@id": ids.organization },
}));

const organization = {
  "@type": "Optometric",
  "@id": ids.organization,
  name: contact.businessName,
  url: siteUrl,
  logo: { "@type": "ImageObject", url: absoluteUrl("/images/logo.png"), width: 640, height: 368 },
  image: absoluteUrl(shareImage.url),
  description: "Locally owned optometry clinic providing eye exams, medical eye care, contact lenses and designer eyewear in La Crosse and Holmen, Wisconsin since 1962.",
  foundingDate: "1962",
  telephone: contact.phoneIntl,
  faxNumber: contact.faxIntl,
  email: contact.email,
  address: postalAddress(locations[0]),
  areaServed: locations.map((l) => ({ "@type": "City", name: `${l.name}, WI` })),
  medicalSpecialty: "Optometric",
  sameAs: socialLinks.map((s) => s.href),
  department: clinics.map((c) => ({ "@id": c["@id"] })),
  knowsAbout: careServices.map((s) => s.label),
};

const website = {
  "@type": "WebSite",
  "@id": ids.website,
  url: siteUrl,
  name: contact.businessName,
  publisher: { "@id": ids.organization },
  inLanguage: "en-US",
};

export const siteGraph = [organization, ...clinics, website];

type Crumb = { name: string; path: string };

type WebPageInput = { path: string; title: string; description: string; crumbs?: Crumb[]; type?: string; extra?: Record<string, unknown> };

export function webPageGraph({ path, title, description, crumbs = [], type = "WebPage", extra }: WebPageInput) {
  const url = absoluteUrl(path);
  const breadcrumb = crumbs.length
    ? {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
      }
    : null;
  return [
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { "@id": ids.website },
      about: { "@id": ids.organization },
      inLanguage: "en-US",
      primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(shareImage.url) },
      ...(breadcrumb && { breadcrumb: { "@id": breadcrumb["@id"] } }),
      ...extra,
    },
    ...(breadcrumb ? [breadcrumb] : []),
  ];
}

export const peopleGraph = [
  ...doctors.map((d) => ({
    "@type": "Person",
    "@id": ids.person(d.name),
    name: d.name,
    jobTitle: "Optometrist",
    honorificSuffix: "OD",
    image: d.src ? absoluteUrl(d.src) : undefined,
    description: d.bio[0],
    worksFor: { "@id": ids.organization },
    url: absoluteUrl("/about#doctors"),
  })),
  ...leadership.map((p) => ({
    "@type": "Person",
    "@id": ids.person(p.name),
    name: p.name,
    jobTitle: p.role,
    image: p.src ? absoluteUrl(p.src) : undefined,
    worksFor: { "@id": ids.organization },
    url: absoluteUrl("/about#team"),
  })),
];

type ServiceInput = { name: string; description: string; path: string };

export const serviceGraph = (services: ServiceInput[]) =>
  services.map((s) => ({
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: absoluteUrl(s.path),
    provider: { "@id": ids.organization },
    areaServed: organization.areaServed,
  }));

export const plainText = (markdown: string) => markdown.replace(/\*\*(.+?)\*\*/g, "$1");

export function jsonLd(graph: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
