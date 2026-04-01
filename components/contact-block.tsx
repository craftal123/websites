import { siteContent } from "@/lib/site-content";
import { SectionTitle } from "./section-title";

export function ContactBlock() {
  return (
    <section className="content-section contact-layout" id="contact">
      <div>
        <SectionTitle
          eyebrow={"\u05D9\u05E6\u05D9\u05E8\u05EA \u05E7\u05E9\u05E8"}
          title={"\u05DB\u05E8\u05D2\u05E2 \u05D1\u05DC\u05D9 \u05E4\u05E8\u05D8\u05D9 \u05E7\u05E9\u05E8 \u05DE\u05DC\u05D0\u05D9\u05DD, \u05D0\u05D1\u05DC \u05D4\u05DE\u05D1\u05E0\u05D4 \u05DB\u05D1\u05E8 \u05DE\u05D5\u05DB\u05DF"}
          description={"\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05DC\u05D9\u05E3 \u05D0\u05EA \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD, \u05D4\u05DB\u05EA\u05D5\u05D1\u05EA \u05D5\u05E4\u05E8\u05D8\u05D9 \u05D4\u05D4\u05EA\u05E7\u05E9\u05E8\u05D5\u05EA \u05DB\u05E9\u05D4\u05DE\u05D9\u05D3\u05E2 \u05D9\u05EA\u05E7\u05D1\u05DC."}
        />
        <div className="contact-card">
          <div>
            <span>{"\u05D8\u05DC\u05E4\u05D5\u05DF"}</span>
            <strong>{siteContent.contact.phoneDisplay}</strong>
          </div>
          <div>
            <span>{"\u05D0\u05D9\u05DE\u05D9\u05D9\u05DC"}</span>
            <strong>{siteContent.contact.email}</strong>
          </div>
          <div>
            <span>{"\u05E9\u05E2\u05D5\u05EA \u05E4\u05E2\u05D9\u05DC\u05D5\u05EA"}</span>
            <strong>{siteContent.contact.hours}</strong>
          </div>
          <div>
            <span>{"\u05DB\u05EA\u05D5\u05D1\u05EA"}</span>
            <strong>{siteContent.contact.address}</strong>
          </div>
        </div>
      </div>

      <div className="map-shell">
        <iframe
          title={"\u05DE\u05E4\u05EA \u05DE\u05D9\u05E7\u05D5\u05DD \u05DB\u05DC\u05DC\u05D9"}
          src="https://www.google.com/maps?q=Israel&z=7&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
