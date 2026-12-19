import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import BackToTopButton from "./components/BackToTopButton.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import AboutSection from "./sections/AboutSection.jsx";
import AppointmentSection from "./sections/AppointmentSection.jsx";
import ContactSection from "./sections/ContactSection.jsx";
import FAQSection from "./sections/FAQSection.jsx";
import GallerySection from "./sections/GallerySection.jsx";
import Hero from "./sections/Hero.jsx";
import ReviewsSection from "./sections/ReviewsSection.jsx";
import ServicesSection from "./sections/ServicesSection.jsx";
import WhyChooseUsSection from "./sections/WhyChooseUsSection.jsx";

export default function App() {
  const [language, setLanguage] = useState("ar");
  const isArabic = language === "ar";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.title = isArabic
      ? "د. محمد أيمن | عيادة طب الأسنان"
      : "Dr. Mohamed Ayman | Dental Clinic";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        isArabic
          ? "عيادة د. محمد أيمن لطب الأسنان — رعاية متكاملة لابتسامتك في أجواء مريحة وباستخدام تقنيات حديثة."
          : "Dr. Mohamed Ayman Dental Clinic — thoughtful, comprehensive dental care in a comfortable setting.",
      );
  }, [isArabic, language]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell" dir={isArabic ? "rtl" : "ltr"} lang={language}>
        <Navbar
          isArabic={isArabic}
          onLanguageChange={() => setLanguage(isArabic ? "en" : "ar")}
        />
        <main>
          <Hero isArabic={isArabic} />
          <AboutSection isArabic={isArabic} />
          <ServicesSection isArabic={isArabic} />
          <GallerySection isArabic={isArabic} />
          <WhyChooseUsSection isArabic={isArabic} />
          <ReviewsSection isArabic={isArabic} />
          <AppointmentSection isArabic={isArabic} />
          <FAQSection isArabic={isArabic} />
          <ContactSection isArabic={isArabic} />
        </main>
        <Footer isArabic={isArabic} />
        <BackToTopButton isArabic={isArabic} />
      </div>
    </MotionConfig>
  );
}
