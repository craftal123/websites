import { ContactBlock } from "@/components/contact-block";
import { FAQ } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Highlights } from "@/components/highlights";
import { ServicesGrid } from "@/components/services-grid";
import { SocialProof } from "@/components/social-proof";
import { TeamSection } from "@/components/team-section";
import { siteContent } from "@/lib/site-content";

export default function HomePage() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand-mark" href="#top">
          <span>{siteContent.brand.name}</span>
          <small>{siteContent.brand.transliteration}</small>
        </a>
        <nav>
          <a href="#services">{"\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD"}</a>
          <a href="#team">{"\u05E6\u05D5\u05D5\u05EA"}</a>
          <a href="#faq">{"\u05E9\u05D0\u05DC\u05D5\u05EA"}</a>
          <a href="#contact">{"\u05D9\u05E6\u05D9\u05E8\u05EA \u05E7\u05E9\u05E8"}</a>
        </nav>
      </header>

      <section className="hero-section" id="top">
        <div className="hero-copy">
          <span className="section-eyebrow">
            {"\u05DC\u05D9\u05E7\u05D5\u05D8. \u05E6\u05DE\u05D7\u05D9\u05DD. \u05D7\u05D9\u05D1\u05D5\u05E8 \u05D0\u05E0\u05D5\u05E9\u05D9."}
          </span>
          <h1>{siteContent.brand.headline}</h1>
          <p>{siteContent.brand.subheadline}</p>
          <div className="hero-actions">
            <a className="primary-button" href={siteContent.contact.phoneHref}>
              {"\u05E9\u05D9\u05D7\u05EA \u05D8\u05DC\u05E4\u05D5\u05DF"}
            </a>
            <a
              className="ghost-button"
              href={siteContent.contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              {"\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4"}
            </a>
          </div>
          <ul className="hero-pills">
            <li>{siteContent.contact.hours}</li>
            <li>{"\u05EA\u05D5\u05DB\u05DF \u05DE\u05DC\u05D0 \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA \u05D5\u05D1 RTL"}</li>
            <li>{"\u05DE\u05E2\u05E8\u05DB\u05EA \u05E0\u05D9\u05D4\u05D5\u05DC \u05DC\u05E2\u05D3\u05DB\u05D5\u05DF \u05E6\u05D5\u05D5\u05EA"}</li>
          </ul>
        </div>

        <div className="hero-visual">
          <div className="hero-photo-frame">
            <img
              src={siteContent.imagery.heroImage}
              alt={"\u05E2\u05DC\u05D9 \u05E6\u05DE\u05D7\u05D9 \u05DE\u05E8\u05E4\u05D0 \u05D9\u05E8\u05D5\u05E7\u05D9\u05DD \u05E9\u05E0\u05DC\u05E7\u05D8\u05D5 \u05D1\u05D8\u05D1\u05E2"}
            />
          </div>
          <div className="floating-note soft-card">
            <strong>{"\u05D2\u05D9\u05E9\u05D4 \u05DE\u05E7\u05E6\u05D5\u05E2\u05D9\u05EA \u05D5\u05D7\u05DE\u05D4"}</strong>
            <p>{"\u05E9\u05E4\u05D4 \u05E0\u05E7\u05D9\u05D9\u05D4, \u05E7\u05E6\u05D1 \u05E8\u05D2\u05D5\u05E2, \u05D5\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05D1\u05E8\u05D5\u05E8\u05D9\u05DD \u05DC\u05E4\u05E2\u05D5\u05DC\u05D4 \u05DE\u05D4\u05D9\u05E8\u05D4."}</p>
          </div>
        </div>
      </section>

      <ServicesGrid />
      <Highlights />
      <TeamSection />
      <SocialProof />
      <FAQ />
      <ContactBlock />
      <Footer />
    </main>
  );
}
