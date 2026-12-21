import type { Metadata } from "next";
import InformationPage from "@/components/InformationPage";
import PhoneIcon from "@/components/PhoneIcon";
import { contact, patientLinks, type NavLink } from "@/lib/content";
import { pageMetadata, seo } from "@/lib/seo";
import styles from "./not-found.module.css";

export const metadata: Metadata = pageMetadata(seo.notFound);

const linkGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "Plan Your Visit",
    links: [
      { label: "Schedule an Appointment", href: "/contact#book" },
      { label: "Locations & Hours", href: "/contact#locations" },
      { label: "Patient Forms & Portal", href: "/contact#forms" },
      { label: "Insurance We Accept", href: "/about#insurance" },
    ],
  },
  {
    title: "Eye Care & Eyewear",
    links: [
      { label: "Comprehensive Eye Exams", href: "/eye-care-services#exams" },
      { label: "Medical & Same-Day Eye Care", href: "/eye-care-services#medical" },
      { label: "Eyeglasses & Designer Frames", href: "/eyeglasses-contacts" },
      { label: "Order Contact Lenses", href: patientLinks.contactLenses },
    ],
  },
  {
    title: "About Optical Fashions",
    links: [
      { label: "Meet Our Doctors", href: "/about#doctors" },
      { label: "Frequently Asked Questions", href: "/faq" },
      { label: "Careers", href: "/about#careers" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
];

export default function NotFound() {
  return (
    <InformationPage
      contentClassName={styles.page}
      crumb="Page Not Found"
      title="Page Not Found"
      intro="That page is missing or the link may be out of date. Use the links below to find what you need, or get in touch and we will help."
    >
      <section aria-labelledby="not-found-h" className={styles.section}>
        <p className={styles.code} aria-hidden="true">
          404
        </p>
        <h2 id="not-found-h" className={styles.heading}>
          Looking for something else?
        </h2>
        <p className={styles.body}>
          These are the pages patients visit most. If you still can&apos;t find what you need, call us at{" "}
          <a href={contact.phoneHref}>{contact.phone}</a> and our front desk will help.
        </p>
        <div className={styles.actions}>
          <a href="/" className="btn btn-primary">
            Back to Home
          </a>
          <a href={contact.phoneHref} className="btn btn-outline">
            <PhoneIcon />
            Call {contact.phone}
          </a>
        </div>
      </section>
      <nav aria-label="Helpful links" className={styles.groups}>
        {linkGroups.map((g) => (
          <div key={g.title} className={styles.group}>
            <h3 className={styles.groupTitle}>{g.title}</h3>
            <ul className={styles.linkList}>
              {g.links.map((l) => {
                const external = l.href.startsWith("http");
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      {...(external && { target: "_blank", rel: "noopener noreferrer", "aria-label": `${l.label} (opens in a new tab)` })}
                    >
                      {l.label}
                      <span aria-hidden="true" className={styles.arrow}>
                        →
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </InformationPage>
  );
}
