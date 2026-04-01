"use client";

import { useState } from "react";
import { siteContent } from "@/lib/site-content";
import { SectionTitle } from "./section-title";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="content-section" id="faq">
      <SectionTitle
        eyebrow={"\u05E9\u05D0\u05DC\u05D5\u05EA \u05E0\u05E4\u05D5\u05E6\u05D5\u05EA"}
        title={"\u05DB\u05DE\u05D4 \u05EA\u05E9\u05D5\u05D1\u05D5\u05EA \u05E7\u05E6\u05E8\u05D5\u05EA \u05DC\u05E4\u05E0\u05D9 \u05E9\u05E4\u05D5\u05E0\u05D9\u05DD"}
        description={"\u05DE\u05D1\u05E0\u05D4 \u05D0\u05E7\u05D5\u05E8\u05D3\u05D9\u05D5\u05DF \u05E4\u05E9\u05D5\u05D8 \u05DB\u05D3\u05D9 \u05DC\u05E9\u05DE\u05D5\u05E8 \u05E2\u05DC \u05DE\u05E1\u05DA \u05E0\u05E7\u05D9."}
      />
      <div className="faq-list">
        {siteContent.faqs.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <article className={`faq-item ${isOpen ? "open" : ""}`} key={item.question}>
              <button
                className="faq-trigger"
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                <span>{item.question}</span>
                <span className="faq-icon">{isOpen ? "-" : "+"}</span>
              </button>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
