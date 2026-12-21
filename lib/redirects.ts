import type { NextConfig } from "next";

type Redirect = Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>[number];

// URLs from the previous WordPress site, mapped to the closest page or section on this site.
const legacyPages: Record<string, string> = {
  // Contact & forms
  "/contact-us/appointment-request-form": "/contact#book",
  "/contact-us/contact-form": "/contact",
  "/contact-us/patient-forms": "/contact#forms",
  "/new-patient-form": "/contact#forms",
  "/existing-patient-form": "/contact#forms",
  "/contact-us/authorization-for-release-of-health-information": "/contact#forms",
  "/contact-us/testimonials": "/#reviews",
  "/confirmation-page": "/contact",
  "/covid19-update": "/contact",

  // Eye care
  "/eye-care-services/eye-exams/pediatric-eye-exams": "/eye-care-services#exams",
  "/eye-care-services/management-of-ocular-diseases/dry-eye-disease-and-treatment": "/eye-care-services#dry-eye",
  "/eye-care-services/your-eye-health/presbyopia-diagnosis-and-treatment": "/eyeglasses-contacts#lenses",
  "/eye-care-services/contact-lens-exams": "/eyeglasses-contacts#contacts",
  "/eye-care-services/contact-lens-exams/hard-to-fit": "/eyeglasses-contacts#contacts",
  "/eye-care-services/faq": "/faq",

  // Eyewear
  "/eyeglasses-contacts/eyeglasses": "/eyeglasses-contacts",
  "/eyeglasses-contacts/eyeglasses/kids-optical": "/eyeglasses-contacts#brands",
  "/eyeglasses-contacts/eyeglasses/eyeglass-basics/womens-eyeglass-frames": "/eyeglasses-contacts#brands",
  "/eyeglasses-contacts/contact-lenses/disposable-contacts": "/eyeglasses-contacts#contacts",
  "/eyeglasses-contacts/contact-lenses/fitting-fees-and-policies": "/eyeglasses-contacts#contacts",
  "/eyeglasses-contacts/contact-lenses/contact-lens-prices": "/eyeglasses-contacts#value",
  "/promotions": "/eyeglasses-contacts#value",
  "/8-reasons-to-buy-your-glasses-and-contact-lenses-at-optical-fashions-eye-care-clinic": "/eyeglasses-contacts#value",

  // About, careers & policies
  "/careers": "/about#careers",
  "/employment-application-form": "/about#careers",
  "/awards-and-recognitions": "/about#why",
  "/donations-sponsorhips": "/about#about",
  "/recycling-program": "/about#about",
  "/website-accessibility-policy": "/accessibility",
  "/disclaimer": "/privacy-policy",

  // Blog posts
  "/are-you-struggling-with-chronic-dry-eye": "/eye-care-services#dry-eye",
  "/are-digital-screens-affect-your-eyes": "/eye-care-services#dry-eye",
  "/augusts-featured-product-of-the-month-superha-make-up-remover": "/eye-care-services#dry-eye",
  "/julys-featured-product-of-the-month-lumify": "/eye-care-services#dry-eye",
  "/junes-product-of-the-month-we-love-eyes-tea-tree-water-foaming-cleanser": "/eye-care-services#dry-eye",
  "/mays-product-of-the-month-pataday": "/eye-care-services#dry-eye",
  "/new-product-alert": "/eye-care-services#dry-eye",
  "/january-is-glaucoma-awareness-month": "/eye-care-services#glaucoma",
  "/june-is-cataract-awareness-month-2": "/eye-care-services#cataracts",
  "/diabetes-and-your-eyes": "/eye-care-services#medical-exams",
  "/diabetes-and-your-eyes-2": "/eye-care-services#medical-exams",
  "/tricks-and-treats-how-does-sugar-impact-your-eye-health": "/eye-care-services#medical-exams",
  "/tis-the-season-for-delicious-foods": "/eye-care-services",
  "/national-eye-exam-month": "/eye-care-services#exams",
  "/visual-learning-and-your-child": "/eye-care-services#exams",
  "/does-your-child-have-all-supplies-needed-for-a-successful-school-year": "/eye-care-services#exams",
  "/whats-the-most-important-tool-for-school-great-vision": "/eye-care-services#exams",
  "/protect-your-eyes-this-4th-of-july": "/eye-care-services#sudden-changes",
  "/improve-your-vision-in-the-sun": "/eyeglasses-contacts#lenses",
  "/put-on-your-sunglasses-and-have-fun-in-the-sun": "/eyeglasses-contacts#lenses",
};

// WordPress archive listings have no single equivalent, so they go to the home page.
const legacyArchives = ["/category/:slug*", "/tag/:slug*", "/author/:slug*", "/page/:number(\\d+)", "/:year(\\d{4})/:rest*"];

export const redirects: Redirect[] = [
  { source: "/insurance", destination: "/about#insurance", permanent: true },
  ...Object.entries(legacyPages).map(([source, destination]) => ({ source: `${source}{/}?`, destination, permanent: true })),
  ...legacyArchives.map((source) => ({ source: `${source}{/}?`, destination: "/", permanent: true })),
  // Replaces Next's built-in trailing-slash redirect (disabled in next.config) so legacy URLs above resolve in one hop.
  { source: "/:path+/", destination: "/:path+", permanent: true },
];
