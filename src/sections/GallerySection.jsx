import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryItems } from "../data/gallery.js";

const photos = galleryItems.flatMap((item) => [
  { ...item.before, itemId: item.id, side: "before", title: item.title },
  { ...item.after, itemId: item.id, side: "after", title: item.title },
]);

export default function GallerySection({ isArabic }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const locale = isArabic ? "ar" : "en";
  const copy = isArabic
    ? {
        eyebrow: "معرض الابتسامات",
      title: "حالات الأسنان",
      description:
        "لن تُنشر صور قبل وبعد إلا لحالات حقيقية وبعد الحصول على موافقة أصحابها.",
      empty:
        "لا توجد حالات منشورة حاليًا. ستُضاف الصور بعد مراجعتها والحصول على موافقة المرضى.",
        before: "قبل",
        after: "بعد",
        zoom: "تكبير الصورة",
        close: "إغلاق الصورة",
        previous: "الصورة السابقة",
        next: "الصورة التالية",
        lightboxLabel: "عرض الصورة التوضيحية",
      }
    : {
        eyebrow: "Smile Gallery",
      title: "Dental cases",
      description:
        "Before-and-after photos will only be published for real cases with the patients' permission.",
      empty:
        "No cases are published yet. Photos will be added after review and patient consent.",
        before: "Before",
        after: "After",
        zoom: "Enlarge image",
        close: "Close image",
        previous: "Previous image",
        next: "Next image",
        lightboxLabel: "Dental case photo",
      };

  useEffect(() => {
    if (selectedPhoto === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedPhoto(null);
      if (event.key === "ArrowRight") {
        setSelectedPhoto((index) => (index + 1) % photos.length);
      }
      if (event.key === "ArrowLeft") {
        setSelectedPhoto((index) => (index - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPhoto]);

  const movePhoto = (direction) => {
    setSelectedPhoto((index) => (
      index + direction + photos.length
    ) % photos.length);
  };

  const activePhoto = selectedPhoto === null ? null : photos[selectedPhoto];

  return (
    <section className="gallery-section section-space" id="gallery">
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

        {galleryItems.length ? (
          <div className="gallery-grid">
            {galleryItems.map((item, itemIndex) => (
            <motion.article
              className="gallery-card"
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.45, delay: itemIndex * 0.08 }}
            >
              <div className="gallery-card-heading">
                <h3>{item.title[locale]}</h3>
                <p>{item.note[locale]}</p>
              </div>
              <div className="gallery-pair">
                {["before", "after"].map((side, sideIndex) => {
                  const photo = item[side];
                  const photoIndex = itemIndex * 2 + sideIndex;
                  return (
                    <figure className="gallery-image" key={side}>
                      <button
                        type="button"
                        className="gallery-image-button"
                        onClick={() => setSelectedPhoto(photoIndex)}
                        aria-label={`${copy.zoom}: ${photo.alt[locale]}`}
                      >
                        <img src={photo.src} alt={photo.alt[locale]} loading="lazy" />
                        <span className="gallery-zoom" aria-hidden="true">
                          <Expand size={16} />
                        </span>
                      </button>
                      <figcaption className={`gallery-label ${side}`}>
                        {side === "before" ? copy.before : copy.after}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
              <div className="gallery-disclaimer">
                {item.note[locale]}
              </div>
            </motion.article>
            ))}
          </div>
        ) : (
          <p className="verified-content-notice">{copy.empty}</p>
        )}
      </div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="lightbox-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              className="lightbox-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={copy.lightboxLabel}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="lightbox-close"
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label={copy.close}
              >
                <X size={21} />
              </button>
              <button
                className="lightbox-nav lightbox-previous"
                type="button"
                onClick={() => movePhoto(-1)}
                aria-label={copy.previous}
              >
                {isArabic ? <ChevronRight size={22} /> : <ChevronLeft size={22} />}
              </button>
              <img src={activePhoto.src} alt={activePhoto.alt[locale]} />
              <button
                className="lightbox-nav lightbox-next"
                type="button"
                onClick={() => movePhoto(1)}
                aria-label={copy.next}
              >
                {isArabic ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
              </button>
              <p>{activePhoto.title[locale]} · {activePhoto.side === "before" ? copy.before : copy.after}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
