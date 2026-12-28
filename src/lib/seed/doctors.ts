import type { Doctor } from "@/types";

/**
 * Medical team. Photos are the clinic's official doctor portraits.
 * TODO: replace content — confirm the English spellings of the doctors' names,
 * Dr. Raneem's years of experience (placeholder below) and any additional credentials.
 */
export const seedDoctors: Doctor[] = [
  {
    id: "dr-rahma-qarabsi",
    slug: "dr-rahma-qarabsi",
    name: { ar: "د. رحمة قرابسي", en: "Dr. Rahma Qarabsi" },
    specialty: {
      ar: "استشاري جراحة اللثة التجميلية وزراعة الأسنان",
      en: "Consultant in Oral Surgery & Dental Implants",
    },
    bio: {
      ar: "استشارية في جراحة اللثة التجميلية وزراعة الأسنان بخبرة تتجاوز عشر سنوات. تقيّم حالات الزراعة بدقة وتضع خطة علاجية متكاملة تبدأ بتشخيص العظم واللثة وتنتهي بتركيبة ثابتة ومريحة.",
      en: "A consultant in cosmetic gum surgery and dental implants with more than ten years of experience. She carefully evaluates every implant case and builds a complete plan — from bone and gum assessment to a stable, comfortable final restoration.",
    },
    education: {
      ar: "بكالوريوس طب وجراحة الفم والأسنان – جامعة الجزائر",
      en: "DDS – University of Algiers",
    },
    photoUrl: "/images/doctors/dr-rahma.webp",
    yearsExperience: 10,
    active: true,
    order: 1,
  },
  {
    id: "dr-elham-abdelaziz",
    slug: "dr-elham-abdelaziz",
    name: { ar: "د. إلهام عبدالعزيز", en: "Dr. Elham Abdelaziz" },
    specialty: {
      ar: "أخصائية تقويم الأسنان وتقويم الفكين",
      en: "Orthodontics & Dentofacial Orthopedics Specialist",
    },
    bio: {
      ar: "أخصائية تقويم أسنان بخبرة 18 عاماً، تجمع بين التقويم التقليدي والتقويم الشفاف. تدرس حالة الإطباق وملامح الوجه بعناية لتضع خطة تقويم تحقق ابتسامة متناسقة ووظيفة مضغ صحية.",
      en: "An orthodontist with 18 years of experience across traditional braces and clear aligners. She studies your bite and facial balance carefully to plan treatment that delivers a harmonious smile and healthy function.",
    },
    education: {
      ar: "ماجستير تقويم الأسنان – جامعة العلوم والتكنولوجيا الأردنية",
      en: "MSc in Orthodontics – Jordan University of Science and Technology",
    },
    photoUrl: "/images/doctors/dr-elham.webp",
    yearsExperience: 18,
    active: true,
    order: 2,
  },
  {
    id: "dr-ali-alemad",
    slug: "dr-ali-alemad",
    name: { ar: "د. علي العماد", en: "Dr. Ali Al-Emad" },
    specialty: { ar: "طبيب أسنان عام", en: "General Dentist" },
    bio: {
      ar: "طبيب أسنان عام بخبرة عشرين عاماً في علاج الأسنان الترميمي والحالات اليومية. معروف بدقته في التشخيص وشرح الخطة العلاجية خطوة بخطوة بأسلوب واضح ومطمئن.",
      en: "A general dentist with twenty years of experience in restorative and everyday dental care, known for thorough diagnosis and explaining each step of the treatment plan clearly.",
    },
    education: {
      ar: "بكالوريوس طب وجراحة الفم والأسنان",
      en: "Bachelor of Dental Surgery (BDS)",
    },
    photoUrl: "/images/doctors/dr-ali.webp",
    yearsExperience: 20,
    active: true,
    order: 3,
  },
  {
    id: "dr-saber-ankid",
    slug: "dr-saber-ankid",
    // TODO: replace content — verify the official English spelling of the name.
    name: { ar: "د. صابر عنقيد", en: "Dr. Saber Anqid" },
    specialty: { ar: "طبيب أسنان عام", en: "General Dentist" },
    bio: {
      ar: "طبيب أسنان عام بخبرة 17 عاماً في الحشوات وعلاج العصب وخلع الأسنان، يهتم بتقديم علاج مريح وخالٍ من الألم بأسلوب يبعث الطمأنينة لدى المريض.",
      en: "A general dentist with 17 years of experience in fillings, root canal treatment and extractions, focused on calm, comfortable and pain-conscious care.",
    },
    education: {
      ar: "بكالوريوس طب وجراحة الفم والأسنان",
      en: "Bachelor of Dental Surgery (BDS)",
    },
    photoUrl: "/images/doctors/dr-saber.webp",
    yearsExperience: 17,
    active: true,
    order: 4,
  },
  {
    id: "dr-amani-alomari",
    slug: "dr-amani-alomari",
    name: { ar: "د. أماني العمري", en: "Dr. Amani Al-Omari" },
    specialty: { ar: "طبيبة أسنان عام", en: "General Dentist" },
    bio: {
      ar: "طبيبة أسنان عامة تجمع بين المهارة الدقيقة والتعامل اللطيف مع المرضى، وتهتم بعلاج التسوس والحالات الوقائية وتعليم العناية اليومية بالفم.",
      en: "A general dentist who combines precise technique with a gentle chairside manner, focusing on decay treatment, preventive care and everyday oral-health education.",
    },
    education: {
      ar: "بكالوريوس طب وجراحة الفم والأسنان – كلية الرواد",
      en: "BDS – Al-Rowad College",
    },
    photoUrl: "/images/doctors/dr-amani.webp",
    yearsExperience: 4,
    active: true,
    order: 5,
  },
  {
    id: "dr-raneem-alsulaiman",
    slug: "dr-raneem-alsulaiman",
    name: { ar: "د. رنيم السليمان", en: "Dr. Raneem Al-Sulaiman" },
    specialty: {
      ar: "طبيبة أسنان عام – تصميم الابتسامة والحشوات التجميلية",
      en: "General Dentist – Smile Design & Composite Veneers",
    },
    bio: {
      ar: "طبيبة أسنان عامة تهتم بتصميم الابتسامة والحشوات التجميلية المباشرة (الكومبوزيت) وتجميل الأسنان بالليزر. تركز على التفاصيل الدقيقة التي تُبقي الابتسامة طبيعية ومتناسقة.",
      en: "A general dentist focused on smile design, direct composite veneers and laser dental aesthetics. She pays close attention to the fine details that keep a smile natural and balanced.",
    },
    education: {
      ar: "بكالوريوس طب وجراحة الفم والأسنان",
      en: "Bachelor of Dental Surgery (BDS)",
    },
    photoUrl: "/images/doctors/dr-raneem.webp",
    // TODO: replace content — years of experience were not provided; placeholder value.
    yearsExperience: 3,
    active: true,
    order: 6,
  },
];
