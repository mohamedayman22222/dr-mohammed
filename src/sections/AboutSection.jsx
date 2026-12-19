import { motion } from "framer-motion";
import { UserRound } from "lucide-react";

export default function AboutSection({ isArabic }) {
  const copy = isArabic
    ? {
        eyebrow: "تعرف على الطبيب",
        title: "تعرف على د. محمد أيمن",
        intro:
          "ستُضاف السيرة المهنية والتخصصات والمؤهلات بعد تأكيدها من الطبيب.",
        detailsNotice: "لا تتوفر حاليًا معلومات مهنية موثّقة للنشر.",
        portraitNotice: "تُضاف الصورة الرسمية للطبيب بعد استلامها.",
      }
    : {
        eyebrow: "Meet the doctor",
        title: "Meet Dr. Mohamed Ayman",
        intro:
          "Professional biography, specialties, and qualifications will be added after confirmation by the doctor.",
        detailsNotice: "No verified professional details are available for publication yet.",
        portraitNotice: "The doctor's official portrait will be added when provided.",
      };

  return (
    <section className="about-section section-space" id="about">
      <div className="page-container">
        <motion.div
          className="about-layout"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="about-copy">
            <span className="section-eyebrow">
              <span className="eyebrow-dot" />
              {copy.eyebrow}
            </span>
            <h2 className="section-title">{copy.title}</h2>
            <p className="about-intro">{copy.intro}</p>
            <div className="profile-placeholder">
              <span className="profile-placeholder-icon">
                <UserRound size={19} aria-hidden="true" />
              </span>
              <span>{copy.detailsNotice}</span>
            </div>
          </div>

          <div className="about-visual">
            <div className="about-image-frame about-profile-pending">
              <span className="about-profile-icon">
                <UserRound size={36} aria-hidden="true" />
              </span>
              <strong>{copy.portraitNotice}</strong>
            </div>
            <span className="about-image-orbit" aria-hidden="true" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
