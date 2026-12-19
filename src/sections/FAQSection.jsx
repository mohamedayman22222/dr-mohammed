import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqItems } from "../data/faq.js";

export default function FAQSection({ isArabic }) {
  const [openItem, setOpenItem] = useState(null);
  const copy = isArabic
    ? {
        eyebrow: "الأسئلة الشائعة",
        title: "إجابات على أسئلتك",
      }
    : {
        eyebrow: "Frequently Asked Questions",
        title: "Answers to common questions",
      };

  return (
    <section className="faq-section section-space" id="faq">
      <div className="page-container faq-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">
            <span className="eyebrow-dot" />
            {copy.eyebrow}
          </span>
          <h2 className="section-title">{copy.title}</h2>
        </motion.div>

        <div className="faq-list">
          {faqItems.map((item, index) => {
            const expanded = openItem === item.id;
            const panelId = `faq-answer-${item.id}`;
            return (
              <motion.div
                className={`faq-item${expanded ? " is-open" : ""}`}
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpenItem(expanded ? null : item.id)}
                  >
                    {item.question[isArabic ? "ar" : "en"]}
                    <ChevronDown size={18} aria-hidden="true" />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      className="faq-answer"
                      id={panelId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p>{item.answer[isArabic ? "ar" : "en"]}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
