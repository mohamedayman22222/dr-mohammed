import { motion } from "framer-motion";

export default function WhyChooseUsSection({ isArabic }) {
  const copy = isArabic
    ? {
        eyebrow: "معلومات العيادة",
        title: "معلومات موثّقة عن العيادة",
        notice:
          "ستُضاف تفاصيل التجهيزات والخدمات ومزايا العيادة بعد تأكيدها من إدارة العيادة.",
      }
    : {
        eyebrow: "Clinic information",
        title: "Verified clinic details",
        notice:
          "Details about the clinic, equipment, and available services will be added after confirmation by the clinic.",
      };

  return (
    <section className="advantages-section section-space">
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
        </motion.div>

        <p className="verified-content-notice">{copy.notice}</p>
      </div>
    </section>
  );
}
