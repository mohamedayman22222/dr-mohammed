import {
  Activity,
  Baby,
  Braces,
  CircleDot,
  Crown,
  ShieldCheck,
  SmilePlus,
  Sparkles,
} from "lucide-react";

export const services = [
  {
    id: "whitening",
    icon: Sparkles,
    title: { ar: "تبييض الأسنان", en: "Teeth Whitening" },
    description: {
      ar: "التعرّف على خيارات تفتيح لون الأسنان والتعامل مع التصبغات الظاهرة.",
      en: "Explore options for brightening teeth and addressing visible stains.",
    },
    details: {
      ar: "تختلف الطريقة المناسبة من حالة لأخرى، ويُحدّد الخيار بعد فحص الأسنان ومناقشة التوقعات.",
      en: "The suitable approach varies by patient and is discussed after an examination and a review of expectations.",
    },
  },
  {
    id: "implants",
    icon: CircleDot,
    title: { ar: "زراعة الأسنان", en: "Dental Implants" },
    description: {
      ar: "خيارات لتعويض الأسنان المفقودة بعد تقييم الحالة.",
      en: "Options for replacing missing teeth following an individual assessment.",
    },
    details: {
      ar: "يقيّم الطبيب صحة الفم والعوامل المرتبطة بالحالة قبل مناقشة الخطة المناسبة.",
      en: "Oral health and individual factors are assessed before discussing a suitable plan.",
    },
  },
  {
    id: "orthodontics",
    icon: Braces,
    title: { ar: "تقويم الأسنان", en: "Orthodontics" },
    description: {
      ar: "تنظيم اصطفاف الأسنان والإطباق بخيارات تُحدّد بعد الفحص.",
      en: "Options for tooth alignment and bite concerns, based on an examination.",
    },
    details: {
      ar: "تُختار خطة التقويم وفق تقييم الأسنان والفكين، مع متابعة تناسب احتياجات الحالة.",
      en: "An orthodontic plan is based on an assessment of the teeth and jaws, with follow-up suited to the case.",
    },
  },
  {
    id: "root-canal",
    icon: Activity,
    title: { ar: "علاج جذور الأسنان", en: "Root Canal Treatment" },
    description: {
      ar: "تقييم وعلاج مشكلات لبّ السن عند الحاجة.",
      en: "Assessment and treatment of issues affecting the dental pulp when needed.",
    },
    details: {
      ar: "يحدّد الفحص والصور التشخيصية المناسبة ما إذا كان علاج الجذور خيارًا ملائمًا.",
      en: "An examination and appropriate imaging help determine whether root canal treatment is suitable.",
    },
  },
  {
    id: "cosmetic",
    icon: SmilePlus,
    title: { ar: "تجميل الأسنان", en: "Cosmetic Dentistry" },
    description: {
      ar: "خيارات لتحسين مظهر الابتسامة بما يناسب احتياجات كل حالة.",
      en: "Options to enhance the appearance of a smile based on individual needs.",
    },
    details: {
      ar: "تُناقش الخيارات التجميلية بعد تقييم الأسنان واللثة وتحديد النتيجة المطلوبة.",
      en: "Cosmetic options are discussed after assessing the teeth and gums and understanding the desired outcome.",
    },
  },
  {
    id: "crowns-bridges",
    icon: Crown,
    title: { ar: "التيجان والجسور", en: "Crowns & Bridges" },
    description: {
      ar: "حلول تعويضية للأسنان تُختار حسب الحالة واحتياجاتها.",
      en: "Restorative options selected to suit the condition and its needs.",
    },
    details: {
      ar: "يشرح الطبيب أنواع التركيبات المناسبة بعد فحص الأسنان والأنسجة المحيطة بها.",
      en: "Suitable restoration options are explained after examining the teeth and surrounding tissues.",
    },
  },
  {
    id: "pediatric",
    icon: Baby,
    title: { ar: "طب أسنان الأطفال", en: "Pediatric Dentistry" },
    description: {
      ar: "رعاية أسنان الأطفال مع مراعاة أعمارهم واحتياجاتهم.",
      en: "Dental care for children with attention to their age and individual needs.",
    },
    details: {
      ar: "تُحدّد الزيارة وخيارات الرعاية بناءً على عمر الطفل وحالة أسنانه.",
      en: "Visits and care options are tailored to the child's age and dental health.",
    },
  },
  {
    id: "cleaning-prevention",
    icon: ShieldCheck,
    title: { ar: "تنظيف الأسنان والوقاية", en: "Cleaning & Prevention" },
    description: {
      ar: "تنظيف دوري وإرشادات تساعد على العناية بصحة الأسنان واللثة.",
      en: "Regular cleaning and guidance to support healthy teeth and gums.",
    },
    details: {
      ar: "يُحدّد الطبيب موعد المتابعة المناسب وفق احتياجات الفم بعد الفحص.",
      en: "A suitable follow-up schedule is recommended based on oral health needs after an examination.",
    },
  },
];
