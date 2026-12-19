import { motion } from "framer-motion";
import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import { clinicContact } from "../config/clinic.js";

export default function ContactSection({ isArabic }) {
  const copy = isArabic
    ? {
        eyebrow: "تواصل معنا",
        title: "يسعدنا استقبال استفسارك",
        description: "تواصل هاتفيًا مع العيادة، وستُضاف بقية بيانات التواصل بعد تأكيدها.",
        address: "عنوان العيادة",
        phone: "الهاتف",
        whatsapp: "واتساب",
        hours: "ساعات العمل",
        addressPlaceholder: "يُضاف العنوان بعد تأكيده",
        phonePlaceholder: "يُضاف الرقم بعد تأكيده",
        whatsappPlaceholder: "رقم واتساب الدولي غير مؤكد بعد",
        hoursPlaceholder: "تُضاف المواعيد بعد تأكيدها",
        mapTitle: "موقع العيادة على الخريطة",
        mapPlaceholder: "يظهر الموقع هنا بعد إضافة عنوان العيادة ورابط خرائط جوجل المعتمد.",
        openMap: "فتح الموقع على الخريطة",
      }
    : {
        eyebrow: "Contact us",
        title: "We'd be glad to hear from you",
        description: "Call the clinic using the number below. Other contact details will be added when confirmed.",
        address: "Clinic address",
        phone: "Phone",
        whatsapp: "WhatsApp",
        hours: "Working hours",
        addressPlaceholder: "Address to be added when confirmed",
        phonePlaceholder: "Number to be added when confirmed",
        whatsappPlaceholder: "International WhatsApp number not confirmed yet",
        hoursPlaceholder: "Hours to be added when confirmed",
        mapTitle: "Clinic location",
        mapPlaceholder: "The map will appear here after the verified address and Google Maps link are added.",
        openMap: "Open location in maps",
      };

  const whatsappNumber = clinicContact.whatsappNumber.replace(/\D/g, "");
  const phoneNumber = clinicContact.phone.replace(/[^\d+]/g, "");

  return (
    <section className="contact-section section-space" id="contact">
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

        <div className="contact-layout">
          <div className="contact-details">
            <div className="contact-item">
              <span className="contact-icon"><MapPin size={20} aria-hidden="true" /></span>
              <span>
                <strong>{copy.address}</strong>
                <small>{clinicContact.address || copy.addressPlaceholder}</small>
              </span>
            </div>
            <div className="contact-item">
              <span className="contact-icon"><Phone size={19} aria-hidden="true" /></span>
              <span>
                <strong>{copy.phone}</strong>
                {phoneNumber ? (
                  <a href={`tel:${phoneNumber}`}>{clinicContact.phone}</a>
                ) : (
                  <small>{copy.phonePlaceholder}</small>
                )}
              </span>
            </div>
            <div className="contact-item">
              <span className="contact-icon"><MessageCircle size={19} aria-hidden="true" /></span>
              <span>
                <strong>{copy.whatsapp}</strong>
                {whatsappNumber ? (
                  <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                    {clinicContact.whatsappNumber}
                  </a>
                ) : (
                  <small>{copy.whatsappPlaceholder}</small>
                )}
              </span>
            </div>
            <div className="contact-item">
              <span className="contact-icon"><Clock3 size={19} aria-hidden="true" /></span>
              <span>
                <strong>{copy.hours}</strong>
                <small>{clinicContact.workingHours || copy.hoursPlaceholder}</small>
              </span>
            </div>
          </div>

          <div className="map-placeholder">
            <span className="map-pin" aria-hidden="true"><MapPin size={23} /></span>
            <strong>{copy.mapTitle}</strong>
            <p>{copy.mapPlaceholder}</p>
            {clinicContact.mapUrl && (
              <a href={clinicContact.mapUrl} target="_blank" rel="noopener noreferrer">
                {copy.openMap}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
