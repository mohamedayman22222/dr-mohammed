import { ArrowUpLeft, Smile } from "lucide-react";
import { clinicContact } from "../config/clinic.js";

const services = [
  { ar: "تبييض الأسنان", en: "Teeth Whitening" },
  { ar: "زراعة الأسنان", en: "Dental Implants" },
  { ar: "تقويم الأسنان", en: "Orthodontics" },
  { ar: "تنظيف الأسنان", en: "Dental Cleaning" },
];

export default function Footer({ isArabic }) {
  const copy = isArabic
    ? {
        doctorName: "د. محمد أيمن",
        fullClinicName: "عيادة د. محمد أيمن لطب الأسنان",
        clinic: "عيادة طب الأسنان",
        description: "تواصل مع العيادة لتأكيد الخدمات المتاحة وتفاصيل الزيارة.",
        quickLinks: "روابط سريعة",
        dentalServices: "خدمات الأسنان",
        contact: "تواصل معنا",
        home: "الرئيسية",
        about: "عن الطبيب",
        reviews: "آراء المرضى",
        gallery: "معرض الابتسامات",
        faq: "الأسئلة الشائعة",
        appointment: "احجز موعدك",
        address: "العنوان",
        addressPlaceholder: "يُضاف بعد التأكيد",
        phone: "الهاتف",
        phonePlaceholder: "يُضاف بعد التأكيد",
        whatsapp: "واتساب",
        whatsappPlaceholder: "رقم واتساب الدولي غير مؤكد",
        social: "حسابات التواصل الاجتماعي",
        socialPlaceholder: "تُضاف الروابط الرسمية بعد تزويدنا بها",
        copyright: "جميع الحقوق محفوظة.",
      }
    : {
        doctorName: "Dr. Mohamed Ayman",
        fullClinicName: "Dr. Mohamed Ayman Dental Clinic",
        clinic: "Dental Clinic",
        description: "Contact the clinic to confirm available services and visit details.",
        quickLinks: "Quick Links",
        dentalServices: "Dental Services",
        contact: "Contact",
        home: "Home",
        about: "About the Doctor",
        reviews: "Patient Reviews",
        gallery: "Smile Gallery",
        faq: "FAQs",
        appointment: "Book an appointment",
        address: "Address",
        addressPlaceholder: "to be added when confirmed",
        phone: "Phone",
        phonePlaceholder: "to be added when confirmed",
        whatsapp: "WhatsApp",
        whatsappPlaceholder: "International WhatsApp number not confirmed",
        social: "Social media",
        socialPlaceholder: "Official links will be added when provided",
        copyright: "All rights reserved.",
      };

  const year = new Date().getFullYear();
  const phoneNumber = clinicContact.phone.replace(/[^\d+]/g, "");
  const whatsappNumber = clinicContact.whatsappNumber.replace(/\D/g, "");

  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="footer-brand" href="#home">
              <span className="footer-brand-mark"><Smile size={21} aria-hidden="true" /></span>
              <span>
                <strong>{copy.doctorName}</strong>
                <small>{copy.clinic}</small>
              </span>
            </a>
            <p>{copy.description}</p>
          </div>

          <div className="footer-column">
            <h2>{copy.quickLinks}</h2>
            <a href="#home">{copy.home}</a>
            <a href="#about">{copy.about}</a>
            <a href="#gallery">{copy.gallery}</a>
            <a href="#reviews">{copy.reviews}</a>
            <a href="#faq">{copy.faq}</a>
          </div>

          <div className="footer-column">
            <h2>{copy.dentalServices}</h2>
            {services.map((service) => (
              <a href="#services" key={service.en}>
                {service[isArabic ? "ar" : "en"]}
              </a>
            ))}
          </div>

          <div className="footer-column footer-contact">
            <h2>{copy.contact}</h2>
            <p>{copy.address}: {clinicContact.address || copy.addressPlaceholder}</p>
            {phoneNumber ? (
              <a href={`tel:${phoneNumber}`}>{copy.phone}: {clinicContact.phone}</a>
            ) : (
              <p>{copy.phone}: {copy.phonePlaceholder}</p>
            )}
            {whatsappNumber ? (
              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                {copy.whatsapp}: {clinicContact.whatsappNumber}
              </a>
            ) : (
              <p>{copy.whatsapp}: {copy.whatsappPlaceholder}</p>
            )}
            <p className="footer-social-label">{copy.social}</p>
            <small>{copy.socialPlaceholder}</small>
            <a className="footer-booking" href="#appointment">
              {copy.appointment}
              <ArrowUpLeft size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} {copy.fullClinicName}. {copy.copyright}</span>
          <a href="#home" aria-label={isArabic ? "العودة إلى الرئيسية" : "Back to home"}>
            {copy.home}
          </a>
        </div>
      </div>
    </footer>
  );
}
