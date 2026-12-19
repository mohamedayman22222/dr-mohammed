import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { services } from "../data/services.js";

export default function ServicesSection({ isArabic }) {
  const [expandedService, setExpandedService] = useState(null);
  const copy = isArabic
    ? {
      eyebrow: "خدمات طب الأسنان",
      title: "معلومات عن خدمات الأسنان",
        description:
        "الخدمات المدرجة معلومات عامة؛ تواصل مع العيادة لتأكيد توافر كل خدمة.",
        learnMore: "اعرف المزيد",
        showLess: "عرض أقل",
        serviceList: "خدمات طب الأسنان",
      }
    : {
      eyebrow: "Dental services",
      title: "Dental service information",
        description:
        "The services listed are general information; contact the clinic to confirm availability.",
        learnMore: "Learn more",
        showLess: "Show less",
        serviceList: "Dental services",
      };

  return (
    <section className="services-section section-space" id="services">
      <div className="page-container">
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
          <p>{copy.description}</p>
        </motion.div>

        <div className="services-grid" aria-label={copy.serviceList}>
          {services.map((service, index) => {
            const Icon = service.icon;
            const expanded = expandedService === service.id;

            return (
              <motion.article
                className={`service-card${expanded ? " is-expanded" : ""}`}
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.42, delay: (index % 4) * 0.06 }}
              >
                <span className="service-icon" aria-hidden="true">
                  <Icon size={23} strokeWidth={1.8} />
                </span>
                <h3>{service.title[isArabic ? "ar" : "en"]}</h3>
                <p className="service-description">
                  {service.description[isArabic ? "ar" : "en"]}
                </p>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.p
                      className="service-details"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {service.details[isArabic ? "ar" : "en"]}
                    </motion.p>
                  )}
                </AnimatePresence>
                <button
                  className="service-more"
                  type="button"
                  aria-expanded={expanded}
                  onClick={() =>
                    setExpandedService(expanded ? null : service.id)
                  }
                >
                  {expanded ? copy.showLess : copy.learnMore}
                  {isArabic ? (
                    <ArrowLeft size={15} aria-hidden="true" />
                  ) : (
                    <ArrowRight size={15} aria-hidden="true" />
                  )}
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
