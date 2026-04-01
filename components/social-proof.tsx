import { siteContent } from "@/lib/site-content";
import { SectionTitle } from "./section-title";

export function SocialProof() {
  return (
    <section className="content-section alt-surface" id="social-proof">
      <SectionTitle
        eyebrow={"\u05D4\u05D5\u05DB\u05D7\u05D4 \u05D7\u05D1\u05E8\u05EA\u05D9\u05EA"}
        title={"\u05D0\u05D6\u05D5\u05E8 \u05D2\u05DE\u05D9\u05E9 \u05DC\u05E2\u05D3\u05D5\u05D9\u05D5\u05EA, \u05E9\u05D9\u05EA\u05D5\u05E4\u05D9 \u05E4\u05E2\u05D5\u05DC\u05D4 \u05D5\u05D4\u05DE\u05DC\u05E6\u05D5\u05EA"}
        description={"\u05DB\u05E8\u05D2\u05E2 \u05D4\u05E9\u05D0\u05E8\u05EA\u05D9 \u05DB\u05D0\u05DF \u05E0\u05D9\u05E1\u05D5\u05D7\u05D9\u05DD \u05E9\u05E7\u05D5\u05E4\u05D9\u05DD \u05D5\u05DC\u05D0 \u05DE\u05EA\u05D7\u05D6\u05D9\u05DD."}
      />
      <div className="card-grid two">
        {siteContent.socialProof.map((item) => (
          <article className="quote-card rise-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
