import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import {
  githubRepoPath,
  PROFILE_QUICK_REFERENCE,
  type CapabilityTier,
} from "@/lib/capability-index";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/locales";
import { localizePath } from "@/lib/i18n/paths";
import { capabilitiesJsonLd } from "@/lib/json-ld";

type CapabilitiesViewProps = {
  locale: Locale;
};

function TierPill({
  tier,
  labels,
}: {
  tier: CapabilityTier;
  labels: Record<CapabilityTier, string>;
}) {
  return <span className="pill">{labels[tier]}</span>;
}

export function CapabilitiesView({ locale }: CapabilitiesViewProps) {
  const dict = getDictionary(locale);
  const {
    capabilitiesPage,
    nonCertificationNotice,
    breadcrumbs,
    faqs,
    faqSection,
  } = dict;

  return (
    <div className="container page-body">
      <JsonLd data={capabilitiesJsonLd(locale)} />

      <Breadcrumbs
        ariaLabel={breadcrumbs.ariaLabel}
        items={[
          {
            label: breadcrumbs.home,
            href: localizePath("/", locale),
          },
          { label: capabilitiesPage.breadcrumbCurrent },
        ]}
      />

      <header className="page-head">
        <p className="kicker">{capabilitiesPage.kicker}</p>
        <h1>{capabilitiesPage.title}</h1>
        <p className="lede">{capabilitiesPage.lede}</p>
        <p className="notice">{nonCertificationNotice}</p>
      </header>

      <section className="page-section">
        <h2>{capabilitiesPage.legendHeading}</h2>
        <p className="section-intro">{capabilitiesPage.legendIntro}</p>
        <ul className="bullet-list">
          {capabilitiesPage.legendItems.map((item) => (
            <li key={item.tier}>
              <TierPill tier={item.tier} labels={capabilitiesPage.tierLabels} />{" "}
              {item.body}
            </li>
          ))}
        </ul>
        <p className="muted-note">{capabilitiesPage.keysNote}</p>
      </section>

      {capabilitiesPage.sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="page-section capability-section"
        >
          <h2>
            <TierPill
              tier={section.tier}
              labels={capabilitiesPage.tierLabels}
            />{" "}
            {section.title}
          </h2>
          <p className="section-intro">{section.intro}</p>
          <ul className="bullet-list">
            {section.bullets.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          {section.profiles ? (
            <p>
              <strong>{capabilitiesPage.profilesLabel}:</strong>{" "}
              <code>{section.profiles}</code>
            </p>
          ) : null}
          {section.examinerLine ? (
            <p className="muted-note">{section.examinerLine}</p>
          ) : null}
          {section.docLinks.length > 0 ? (
            <div className="cta-row">
              {section.docLinks.map((doc) => (
                <a
                  key={doc.path}
                  className="action action-secondary"
                  href={githubRepoPath(doc.path)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {doc.label} ↗
                </a>
              ))}
            </div>
          ) : null}
          {section.ecosystemNote ? (
            <p className="section-intro">
              <Link href={localizePath("/ecosystem", locale)}>
                {section.ecosystemNote}
              </Link>
            </p>
          ) : null}
        </section>
      ))}

      <section id="profiles" className="page-section">
        <h2>{capabilitiesPage.profileTableHeading}</h2>
        <p className="section-intro">{capabilitiesPage.profileTableIntro}</p>
        {locale !== "en" && capabilitiesPage.profilesEnglishOnly ? (
          <p className="notice">{capabilitiesPage.profilesEnglishOnly}</p>
        ) : null}
        <div className="table-wrap">
          <table className="data-table">
            <caption className="sr-only">
              {capabilitiesPage.profileTableCaption}
            </caption>
            <thead>
              <tr>
                <th scope="col">{capabilitiesPage.profileColName}</th>
                <th scope="col">{capabilitiesPage.profileColMint}</th>
                <th scope="col">{capabilitiesPage.profileColConnectors}</th>
                <th scope="col">{capabilitiesPage.profileColNetwork}</th>
              </tr>
            </thead>
            <tbody>
              {PROFILE_QUICK_REFERENCE.map((row) => (
                <tr key={row.profileFile}>
                  <td>
                    <a
                      href={githubRepoPath(
                        `quay/profiles/${row.profileFile}`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <code>{row.profileFile}</code> ↗
                    </a>
                  </td>
                  <td>
                    {row.mintDoors
                      ? capabilitiesPage.mintDoorsYes
                      : capabilitiesPage.mintDoorsNo}
                  </td>
                  <td>{row.notableConnectors}</td>
                  <td>{row.network}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="section-intro">
          <a
            href={githubRepoPath("quay/profiles")}
            target="_blank"
            rel="noopener noreferrer"
          >
            {capabilitiesPage.allProfilesLink} ↗
          </a>
        </p>
      </section>

      <section className="page-section">
        <p className="section-intro">
          <Link href={localizePath("/breakdown", locale)}>
            {capabilitiesPage.linkBreakdown}
          </Link>
          {" · "}
          <Link href={localizePath("/ecosystem", locale)}>
            {capabilitiesPage.linkEcosystem}
          </Link>
          {" · "}
          <Link href={localizePath("/contact", locale)}>
            {capabilitiesPage.linkContact}
          </Link>
        </p>
      </section>

      <FaqSection
        kicker={faqSection.kicker}
        heading={capabilitiesPage.faqHeading}
        intro={capabilitiesPage.faqIntro}
        items={faqs.capabilities}
      />
    </div>
  );
}