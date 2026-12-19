import { motion } from "framer-motion";
import { ArrowDown, ArrowUpLeft, UserRound } from "lucide-react";

const heroImage =
  "https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?auto=format&fit=crop&w=1500&q=85";

export default function Hero({ isArabic }) {
  const copy = isArabic
    ? {
        eyebrow: "عيادة طب الأسنان",
        title: <>ابتسامتك تستحق<br /><span>أفضل رعاية</span></>,
        description:
          "تعرّف على خدمات الأسنان المدرجة، وتواصل مع العيادة لتأكيد التفاصيل وتوافر الخدمة.",
        primary: "تواصل مع العيادة",
        secondary: "استعرض الخدمات",
        name: "د. محمد أيمن",
        role: "طبيب أسنان",
        alt: "لقطة قريبة لابتسامة بأسنان بيضاء لامعة",
        scroll: "اكتشف العيادة",
      }
    : {
        eyebrow: "Dental Clinic",
        title: <>Your smile deserves<br /><span>the best care</span></>,
        description:
          "Explore the dental services listed here and contact the clinic to confirm availability and details.",
        primary: "Contact the clinic",
        secondary: "Explore services",
        name: "Dr. Mohamed Ayman",
        role: "Dentist",
        alt: "Close-up of a smile with bright white teeth",
        scroll: "Explore the clinic",
      };

  return (
    <section className="hero-section" id="home">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="page-container hero-layout">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            {copy.eyebrow}
          </div>
          <h1>{copy.title}</h1>
          <p className="hero-description">{copy.description}</p>

          <div className="hero-buttons">
            <a className="button button-primary button-large" href="#appointment">
              {copy.primary}
              <ArrowUpLeft size={18} aria-hidden="true" />
            </a>
            <a className="button button-quiet button-large" href="#services">
              {copy.secondary}
              <span className="button-icon"><ArrowDown size={16} aria-hidden="true" /></span>
            </a>
          </div>

        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
        >
          <div className="hero-image-frame">
            <img src={heroImage} alt={copy.alt} fetchPriority="high" />
            <div className="image-shade" />
            <div className="doctor-caption">
              <span className="doctor-caption-icon"><UserRound size={20} aria-hidden="true" /></span>
              <span>
                <strong>{copy.name}</strong>
                <small>{copy.role}</small>
              </span>
            </div>
          </div>
          <div className="visual-orbit orbit-one" aria-hidden="true" />
          <div className="visual-orbit orbit-two" aria-hidden="true" />
        </motion.div>
      </div>

      <a className="hero-scroll" href="#about">
        <span>{copy.scroll}</span>
        <span className="scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
