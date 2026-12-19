import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpLeft, Menu, Smile, X } from "lucide-react";

const links = {
  ar: [
    { label: "الرئيسية", href: "#home" },
    { label: "عن الطبيب", href: "#about" },
    { label: "الخدمات", href: "#services" },
    { label: "معرض الابتسامات", href: "#gallery" },
    { label: "آراء المرضى", href: "#reviews" },
    { label: "تواصل معنا", href: "#contact" },
  ],
  en: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Smile Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ],
};

export default function Navbar({ isArabic, onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const locale = isArabic ? "ar" : "en";
  const copy = isArabic
    ? {
        doctorName: "د. محمد أيمن",
        clinic: "عيادة طب الأسنان",
        booking: "احجز موعدك",
      }
    : {
        doctorName: "Dr. Mohamed Ayman",
        clinic: "Dental Clinic",
        booking: "Book an appointment",
      };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar page-container" aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}>
        <a className="brand" href="#home" onClick={closeMenu} aria-label={copy.doctorName}>
          <span className="brand-mark" aria-hidden="true">
            <Smile size={23} strokeWidth={1.8} />
          </span>
          <span className="brand-copy">
            <strong>{copy.doctorName}</strong>
            <small>{copy.clinic}</small>
          </span>
        </a>

        <div className="desktop-nav">
          {links[locale].map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            className="language-toggle"
            type="button"
            onClick={onLanguageChange}
            aria-label={isArabic ? "Switch to English" : "Switch to Arabic"}
          >
            {isArabic ? "EN" : "AR"}
          </button>
          <a className="button button-primary nav-booking" href="#appointment">
            {copy.booking}
            <ArrowUpLeft size={16} aria-hidden="true" />
          </a>
          <button
            className="mobile-menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? (isArabic ? "إغلاق القائمة" : "Close menu") : (isArabic ? "فتح القائمة" : "Open menu")}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            {links[locale].map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <a className="button button-primary mobile-booking" href="#appointment" onClick={closeMenu}>
              {copy.booking}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
