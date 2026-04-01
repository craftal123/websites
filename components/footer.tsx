import { siteContent } from "@/lib/site-content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <strong>
          {siteContent.brand.name} | {siteContent.brand.transliteration}
        </strong>
        <p>{siteContent.legal.businessType}</p>
      </div>
      <p>{siteContent.legal.disclaimer}</p>
      <a href="/admin">{"\u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05D0\u05D6\u05D5\u05E8 \u05E0\u05D9\u05D4\u05D5\u05DC"}</a>
    </footer>
  );
}
