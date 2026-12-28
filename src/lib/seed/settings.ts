import type { SiteSettings } from "@/types";

/**
 * Default clinic settings. Used by the seed script (settings/site) and as a
 * fallback whenever Firestore is not configured or cannot be reached.
 * TODO: replace content — verify clinic details (email, exact map embed, social links).
 */
export const seedSettings: SiteSettings = {
  clinicName: {
    ar: "مركز رسمة الابتسامة لطب وتجميل الأسنان",
    en: "Smile Drawing Dental & Cosmetic Center",
  },
  tagline: {
    ar: "رعاية متكاملة لابتسامة صحية وواثقة",
    en: "Complete care for a healthy, confident smile",
  },
  logoUrl: "/images/brand/logo-transparent.png",
  logoWhiteUrl: "/images/brand/logo-white.png",
  phones: ["0568032681", "0541789378"],
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "966568032681",
  email: "smiledrawing9@gmail.com",
  address: {
    ar: "شارع فلسطين، مقابل الراية الحمراء، جدة، المملكة العربية السعودية",
    en: "Palestine Street, opposite Al Raya Al Hamra, Jeddah, Saudi Arabia",
  },
  workingHours: {
    ar: "السبت – الخميس: 1:00 ظهراً – 10:00 مساءً",
    en: "Saturday – Thursday: 1:00 PM – 10:00 PM",
  },
  workingHoursNote: {
    ar: "الجمعة إجازة، وتُعلن مواعيد رمضان والأعياد لاحقاً.",
    en: "Closed on Friday. Ramadan and holiday hours will be announced later.",
  },
  mapLink: "https://maps.app.goo.gl/DW76tj5mxiLuwkut7",
  // TODO: replace content — use the clinic's exact Google Maps embed URL.
  mapEmbedUrl:
    "https://www.google.com/maps?q=Palestine+Street,+Jeddah,+Saudi+Arabia&output=embed",
  // TODO: replace content — placeholder links until official accounts are provided.
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61593733833031",
    instagram: "https://www.instagram.com/smiledrawing.sa?knvt=cTB6OHhnZjRrZTBj",
    // snapchat: "https://www.snapchat.com/",
    tiktok: "https://www.tiktok.com/@smiledrawing?_r=1&_t=ZN-9CE3ZHlZ88E",
    // x: "https://x.com/",
  },
  stats: [
    { value: 6, label: { ar: "عيادات مهيأة لراحتكم", en: "Clinics prepared for your comfort" } },
    { value: 6, label: { ar: "أطباء وأخصائيون", en: "Dentists & specialists" } },
    {
      value: 20,
      suffix: "+",
      label: { ar: "عاماً من الخبرة الطبية", en: "Years of clinical experience" },
    },
    { value: 7, label: { ar: "تخصصات  لعناية تليق بابتسامتك", en: "Specialized care worthy of your smile" } },
  ],
  hero: {
    eyebrow: { ar: "رعاية أسنان تمنحك الثقة", en: "Dentistry built around you" },
    titleLine1: { ar: "كل ابتسامة", en: "Every smile" },
    titleLine2: { ar: "ولها رسمة", en: "has a drawing" },
    subtitle: {
      ar: "خدمات علاجية وتجميلية للأسنان .. تحت سقف واحد",
      en: "Dental therapeutic and cosmetic services... all under one roof.",
    },
  },
  about: {
    story: {
      ar: "بدأت رحلة مركز رسمة الابتسامة لطب وتجميل الأسنان في جدة عام 1447هـ، بهدف أن يجد كل مريض رعاية متكاملة تجمع طب الأسنان العلاجي والوقاية وتجميل الابتسامة تحت سقف واحد. اليوم يضم المركز ست عيادات أسنان مجهزة، إضافة إلى قسم للأشعة وقسم للتعقيم، وفريق من الأطباء والأخصائيين في زراعة الأسنان والتقويم وعلاج اللثة وتصميم الابتسامة. نؤمن أن أفضل علاج يبدأ بالإنصات للمريض وشرح الخيارات بوضوح، ثم وضع خطة علاجية تناسب احتياجه ونمط حياته.",
      en: "Smile Drawing Dental & Cosmetic Center began in Jeddah in 1447 AH with one goal: bringing restorative, preventive and cosmetic dentistry together under one roof. Today the center hosts six equipped dental clinics, a radiology department and a sterilization department, supported by a team of dentists and specialists in dental implants, orthodontics, gum treatment and smile design. We believe good treatment starts by listening, explaining every option clearly, and building a plan that fits your needs and daily life.",
    },
    vision: {
      ar: "أن نكون الخيار الأول في جدة لرعاية الأسنان التخصصية وتصميم الابتسامة، بثقة مرضانا وجودة نتائجنا.",
      en: "To be Jeddah's first choice for specialized dental care and smile design, trusted by our patients and known for the quality of our results.",
    },
    mission: {
      ar: "تقديم رعاية أسنان آمنة ودقيقة قائمة على الدليل العلمي، ضمن تجربة إنسانية مريحة تجعل زيارة طبيب الأسنان قراراً مطمئناً.",
      en: "To deliver safe, precise, evidence-based dental care within a calm, human experience that makes visiting the dentist an easy decision.",
    },
    values: [
      {
        title: { ar: "الثقة والشفافية", en: "Trust & transparency" },
        description: {
          ar: "نشرح لك الخيارات والتكاليف بوضوح قبل بدء أي علاج.",
          en: "We explain your options and costs clearly before any treatment begins.",
        },
      },
      {
        title: { ar: "الدقة والجودة", en: "Precision & quality" },
        description: {
          ar: "نلتزم بأدق المعايير في التشخيص والتنفيذ والمتابعة.",
          en: "We hold to the highest standards in diagnosis, treatment and follow-up.",
        },
      },
      {
        title: { ar: "الراحة والتعاطف", en: "Comfort & empathy" },
        description: {
          ar: "نستمع لمخاوفك ونصمم التجربة حول راحتك.",
          en: "We listen to your concerns and shape the visit around your comfort.",
        },
      },
      {
        title: { ar: "النظافة والتعقيم", en: "Hygiene & sterilization" },
        description: {
          ar: "قسم تعقيم مستقل وبروتوكولات صارمة لكل أداة.",
          en: "A dedicated sterilization department and strict protocols for every instrument.",
        },
      },
      {
        title: { ar: "التعلّم المستمر", en: "Continuous learning" },
        description: {
          ar: "فريقنا يواكب أحدث ما توصل إليه طب الأسنان.",
          en: "Our team keeps pace with the latest developments in dentistry.",
        },
      },
    ],
  },
  seoDefaults: {
    title: {
      ar: "مركز رسمة الابتسامة | طب وتجميل الأسنان في جدة",
      en: "Smile Drawing | Dental & Cosmetic Center in Jeddah",
    },
    description: {
      ar: "مركز رسمة الابتسامة لطب وتجميل الأسنان في جدة: زراعة الأسنان، التقويم، التبييض، تصميم الابتسامة وطب أسنان الأطفال مع نخبة من الأطباء والأخصائيين.",
      en: "Smile Drawing Dental & Cosmetic Center in Jeddah: dental implants, orthodontics, whitening, smile design and pediatric dentistry with a specialist team.",
    },
  },
};
