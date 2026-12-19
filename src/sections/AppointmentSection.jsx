import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, MessageCircle, Phone, Send } from "lucide-react";
import { clinicContact } from "../config/clinic.js";
import { services } from "../data/services.js";

function getLocalDate() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export default function AppointmentSection({ isArabic }) {
  const [status, setStatus] = useState(null);
  const [fallbackUrl, setFallbackUrl] = useState("");
  const whatsappNumber = clinicContact.whatsappNumber.replace(/\D/g, "");
  const phoneNumber = clinicContact.phone.replace(/[^\d+]/g, "");
  const whatsappConfigured = whatsappNumber.length >= 7 && whatsappNumber.length <= 15;
  const copy = isArabic
    ? {
        eyebrow: "احجز موعدك",
        title: "لنرتب زيارتك القادمة",
        whatsappDescription:
          "أدخل بياناتك وسنجهز رسالة بالموعد والخدمة المطلوبة لإرسالها إلى واتساب العيادة.",
        callDescription:
          "اتصل بالعيادة على الرقم المعروض لتأكيد الخدمة المتاحة وتفاصيل الموعد.",
        whatsappTitle: "الحجز عبر واتساب",
        phoneTitle: "الحجز عبر الهاتف",
        whatsappNotice:
          "لن تُحفظ البيانات على الموقع؛ ستُضاف إلى رسالة واتساب فقط.",
        phoneNotice:
          "الحجز عبر واتساب غير مفعّل حتى يتأكد الرقم الدولي. يمكنك الاتصال بالعيادة مباشرة.",
        callClinic: "اتصل بالعيادة",
        name: "اسم المريض",
        phone: "رقم الهاتف",
        service: "الخدمة المطلوبة",
        servicePlaceholder: "اختر الخدمة",
        date: "التاريخ المفضل",
        notes: "ملاحظات إضافية",
        notesPlaceholder: "أي معلومات تحب إضافتها (اختياري)",
        submit: "إرسال طلب الحجز عبر واتساب",
        required: "مطلوب",
        invalidPhone: "أدخل رقم هاتف صحيحًا يتضمن من 7 إلى 15 رقمًا.",
        missingNumber:
          "رقم واتساب الدولي لم يُؤكَّد بعد، لذلك لا يمكن إرسال طلب الحجز عبر واتساب حاليًا.",
        invalidClinicNumber:
          "رقم واتساب الموجود في الإعدادات غير صالح. يرجى تصحيحه قبل إرسال الطلب.",
        ready:
          "إذا لم يفتح واتساب تلقائيًا، اضغط على الرابط التالي لإرسال الطلب.",
        openWhatsApp: "فتح واتساب وإرسال الطلب",
        messageTitle: "طلب حجز موعد",
        labels: {
          name: "اسم المريض",
          phone: "رقم الهاتف",
          service: "الخدمة المطلوبة",
          date: "التاريخ المفضل",
          notes: "ملاحظات",
        },
        serviceNames: Object.fromEntries(
          services.map((service) => [service.id, service.title.ar]),
        ),
      }
    : {
        eyebrow: "Book an appointment",
        title: "Let's plan your visit",
        whatsappDescription:
          "Enter your details and we'll prepare an appointment request to send to the clinic on WhatsApp.",
        callDescription:
          "Call the clinic using the number shown to confirm service availability and appointment details.",
        whatsappTitle: "WhatsApp booking",
        phoneTitle: "Book by phone",
        whatsappNotice:
          "Your details are not stored on this site; they are only included in the WhatsApp message.",
        phoneNotice:
          "WhatsApp booking is unavailable until the international number is confirmed. You can call the clinic directly.",
        callClinic: "Call the clinic",
        name: "Patient name",
        phone: "Phone number",
        service: "Desired service",
        servicePlaceholder: "Select a service",
        date: "Preferred date",
        notes: "Additional notes",
        notesPlaceholder: "Anything else you'd like us to know (optional)",
        submit: "Send booking request via WhatsApp",
        required: "Required",
        invalidPhone: "Enter a valid phone number with 7 to 15 digits.",
        missingNumber:
          "The international WhatsApp number has not been confirmed, so WhatsApp booking is unavailable for now.",
        invalidClinicNumber:
          "The WhatsApp number in clinic settings is invalid. Please correct it before sending requests.",
        ready:
          "If WhatsApp did not open automatically, use the link below to send your request.",
        openWhatsApp: "Open WhatsApp to send request",
        messageTitle: "Appointment request",
        labels: {
          name: "Patient name",
          phone: "Phone number",
          service: "Desired service",
          date: "Preferred date",
          notes: "Notes",
        },
        serviceNames: Object.fromEntries(
          services.map((service) => [service.id, service.title.en]),
        ),
      };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const patientName = String(formData.get("patientName") || "").trim();
    const patientPhone = String(formData.get("patientPhone") || "").trim();
    const phoneDigits = patientPhone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setFallbackUrl("");
      setStatus({ type: "error", message: copy.invalidPhone });
      form.elements.patientPhone.focus();
      return;
    }

    if (!whatsappNumber) {
      setFallbackUrl("");
      setStatus({ type: "error", message: copy.missingNumber });
      return;
    }
    if (whatsappNumber.length < 7 || whatsappNumber.length > 15) {
      setFallbackUrl("");
      setStatus({ type: "error", message: copy.invalidClinicNumber });
      return;
    }

    const serviceId = String(formData.get("service") || "");
    const date = String(formData.get("preferredDate") || "");
    const notes = String(formData.get("notes") || "").trim();
    const message = [
      copy.messageTitle,
      `${copy.labels.name}: ${patientName}`,
      `${copy.labels.phone}: ${patientPhone}`,
      `${copy.labels.service}: ${copy.serviceNames[serviceId] || serviceId}`,
      `${copy.labels.date}: ${date}`,
      notes ? `${copy.labels.notes}: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    setFallbackUrl(whatsappUrl);
    setStatus({ type: "ready", message: copy.ready });

    const link = document.createElement("a");
    link.href = whatsappUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();
  };

  return (
    <section className="appointment-section section-space" id="appointment">
      <div className="page-container">
        <motion.div
          className="appointment-layout"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <div className="appointment-intro">
            <span className="section-eyebrow">
              <span className="eyebrow-dot" />
              {copy.eyebrow}
            </span>
            <h2 className="section-title">{copy.title}</h2>
            <p>{whatsappConfigured ? copy.whatsappDescription : copy.callDescription}</p>
            <div className="appointment-note">
              <span className="appointment-note-icon">
                {whatsappConfigured ? (
                  <MessageCircle size={20} aria-hidden="true" />
                ) : (
                  <Phone size={19} aria-hidden="true" />
                )}
              </span>
              <span>
                <strong>{whatsappConfigured ? copy.whatsappTitle : copy.phoneTitle}</strong>
                <small>
                  {whatsappConfigured ? copy.whatsappNotice : copy.phoneNotice}
                </small>
              </span>
            </div>
          </div>

          {whatsappConfigured ? (
          <form className="appointment-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <label className="form-field">
                <span>{copy.name} <i aria-hidden="true">*</i></span>
                <input
                  autoComplete="name"
                  name="patientName"
                  type="text"
                  required
                  maxLength={100}
                  placeholder={isArabic ? "الاسم بالكامل" : "Full name"}
                />
              </label>
              <label className="form-field">
                <span>{copy.phone} <i aria-hidden="true">*</i></span>
                <input
                  autoComplete="tel"
                  name="patientPhone"
                  type="tel"
                  inputMode="tel"
                  required
                  maxLength={25}
                  placeholder={isArabic ? "مثال: + رمز الدولة ..." : "Example: + country code ..."}
                />
              </label>
              <label className="form-field">
                <span>{copy.service} <i aria-hidden="true">*</i></span>
                <select name="service" required defaultValue="">
                  <option value="" disabled>{copy.servicePlaceholder}</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title[isArabic ? "ar" : "en"]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="form-field">
                <span>{copy.date} <i aria-hidden="true">*</i></span>
                <span className="date-input-wrap">
                  <input
                    name="preferredDate"
                    type="date"
                    min={getLocalDate()}
                    required
                  />
                  <CalendarDays size={17} aria-hidden="true" />
                </span>
              </label>
              <label className="form-field form-field-wide">
                <span>{copy.notes}</span>
                <textarea
                  name="notes"
                  rows="3"
                  maxLength={1000}
                  placeholder={copy.notesPlaceholder}
                />
              </label>
            </div>
            <button className="button button-primary appointment-submit" type="submit">
              {copy.submit}
              <Send size={16} aria-hidden="true" />
            </button>
            {status && (
              <div className={`booking-status ${status.type}`} role={status.type === "error" ? "alert" : "status"}>
                <p>{status.message}</p>
                {fallbackUrl && (
                  <a href={fallbackUrl} target="_blank" rel="noopener noreferrer">
                    {copy.openWhatsApp}
                  </a>
                )}
              </div>
            )}
          </form>
          ) : (
            <div className="appointment-form appointment-contact-card">
              <p className="verified-content-notice">{copy.missingNumber}</p>
              {phoneNumber && (
                <a className="button button-primary appointment-call" href={`tel:${phoneNumber}`}>
                  {copy.callClinic}: {clinicContact.phone}
                  <Phone size={17} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
