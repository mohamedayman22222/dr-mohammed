import { motion } from "framer-motion";
import { reviews } from "../data/reviews.js";

export default function ReviewsSection({ isArabic }) {
  const copy = isArabic
    ? {
        eyebrow: "آراء المرضى",
        title: "آراء المرضى",
        empty:
          "لا توجد آراء منشورة حاليًا. ستُضاف التقييمات بعد التحقق منها والحصول على موافقة أصحابها.",
      }
    : {
        eyebrow: "Patient Reviews",
        title: "Patient Reviews",
        empty:
          "There are no reviews published yet. Reviews will be added only after verification and permission from their authors.",
      };

  return (
    <section className="reviews-section section-space" id="reviews">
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

        {reviews.length ? (
          <div className="reviews-grid">
            {reviews.map((review, index) => (
              <motion.article
                className="review-card"
                key={review.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: index * 0.07 }}
              >
                <p className="review-quote">
                  {review.quote[isArabic ? "ar" : "en"]}
                </p>
                <strong className="review-author">
                  {review.author[isArabic ? "ar" : "en"]}
                </strong>
              </motion.article>
            ))}
          </div>
        ) : (
          <p className="verified-content-notice">{copy.empty}</p>
        )}
      </div>
    </section>
  );
}
