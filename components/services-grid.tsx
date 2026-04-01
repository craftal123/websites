import { siteContent } from "@/lib/site-content";
import { SectionTitle } from "./section-title";

export function ServicesGrid() {
  return (
    <section className="content-section" id="services">
      <SectionTitle
        eyebrow={"\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD"}
        title={"\u05DE\u05D4 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E2\u05E9\u05D5\u05EA \u05D9\u05D7\u05D3"}
        description={"\u05E9\u05DC\u05D5\u05E9 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DB\u05E0\u05D9\u05E1\u05D4 \u05D1\u05E8\u05D5\u05E8\u05D5\u05EA \u05DB\u05D3\u05D9 \u05DC\u05D4\u05D1\u05D9\u05DF \u05DE\u05D4\u05E8 \u05D0\u05DD \u05D6\u05D4 \u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05DB\u05DD."}
      />
      <div className="card-grid three">
        {siteContent.services.map((service, index) => (
          <article className="soft-card rise-card" key={service.title}>
            <span className="service-index">0{index + 1}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
