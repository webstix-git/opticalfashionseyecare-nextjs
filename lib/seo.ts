import type { Metadata } from "next";
import { contact } from "@/lib/content";

export const siteUrl = "https://www.opticalfashionseyecare.com";

// Search results truncate titles past ~60 characters and descriptions past ~160.
export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 160;

export const shareImage = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Optical Fashions Eye Care Clinic logo beside an optometrist smiling with a patient in the exam room",
};

type PageSeo = { title: string; description: string; path?: string; noindex?: boolean };

export function pageMetadata({ title, description, path, noindex }: PageSeo): Metadata {
  return {
    title: { absolute: title },
    description,
    ...(path && { alternates: { canonical: path } }),
    openGraph: { title, description, url: path, siteName: contact.businessName, locale: "en_US", type: "website", images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

export const seo = {
  home: {
    title: "Eye Doctor in La Crosse & Holmen, WI | Optical Fashions",
    description:
      "Eye exams, medical eye care, contact lenses and designer eyewear for the whole family in La Crosse and Holmen, WI. Locally owned eye care clinic since 1962.",
    path: "/",
  },
  about: {
    title: "About Us: Doctors, Insurance & Careers | Optical Fashions",
    description:
      "Meet the five optometrists at Optical Fashions Eye Care Clinic in La Crosse and Holmen, WI, see the insurance plans we accept, and explore careers with us.",
    path: "/about",
  },
  eyeCare: {
    title: "Eye Care Services in La Crosse & Holmen | Optical Fashions",
    description:
      "Eye exams for all ages, dry eye, glaucoma and cataract care, same-day medical visits, and LASIK pre- and post-op care in La Crosse and Holmen, Wisconsin.",
    path: "/eye-care-services",
  },
  eyewear: {
    title: "Designer Eyeglasses & Contact Lenses | Optical Fashions",
    description:
      "Designer frames from Gucci, YSL, Coach and more, contact lens fittings, and Stellest myopia lenses for kids at our La Crosse and Holmen, WI optical shops.",
    path: "/eyeglasses-contacts",
  },
  faq: {
    title: "Eye Care FAQs: Exams, Insurance & More | Optical Fashions",
    description:
      "Answers to common questions about appointments, insurance, eye exams, medical eye care, myopia control, glasses and contacts at Optical Fashions Eye Care.",
    path: "/faq",
  },
  contact: {
    title: "Contact Us, Hours & Directions | Optical Fashions",
    description:
      "Call (608) 782-7127 or visit our La Crosse and Holmen, WI eye care clinics. Find hours, directions, accepted insurance, patient forms and online scheduling.",
    path: "/contact",
  },
  sitemap: {
    title: "Sitemap | Optical Fashions Eye Care Clinic",
    description:
      "Browse every page on the Optical Fashions Eye Care Clinic website, from eye care services and eyewear to our doctors, insurance, FAQs and contact details.",
    path: "/sitemap",
  },
  serviceIndex: {
    title: "AI Readiness Service Index | Optical Fashions",
    description:
      "A plain-language summary of Optical Fashions Eye Care Clinic's services, locations, hours, insurance and policies in La Crosse and Holmen, Wisconsin.",
    path: "/service-index",
  },
  privacy: {
    title: "Privacy Policy | Optical Fashions Eye Care Clinic",
    description:
      "How Optical Fashions Eye Care Clinic handles information shared through this website, linked patient forms and third-party services, and how to reach us.",
    path: "/privacy-policy",
  },
  aiPolicy: {
    title: "AI Policy | Optical Fashions Eye Care Clinic",
    description:
      "How Optical Fashions Eye Care Clinic uses artificial intelligence, what we never use it for, how a person reviews its work, and how we protect your privacy.",
    path: "/ai-policy",
  },
  accessibility: {
    title: "Accessibility Statement | Optical Fashions Eye Care Clinic",
    description:
      "Our commitment to an accessible website, the accessibility features on this site, and how to get help or request accommodations at our eye care clinics.",
    path: "/accessibility",
  },
  notFound: {
    title: "Page Not Found | Optical Fashions Eye Care Clinic",
    description:
      "We couldn't find that page. Find eye care services, eyewear, insurance, patient forms and clinic hours here, or call Optical Fashions at (608) 782-7127.",
    noindex: true,
  },
} satisfies Record<string, PageSeo>;
