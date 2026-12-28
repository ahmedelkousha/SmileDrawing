import type { Doctor } from "@/types";

/**
 * Medical team. Photos are the clinic's official doctor portraits.
 */
export const seedDoctors: Doctor[] = [
  {
    id: "dr-rahma-qarabsi",
    slug: "dr-rahma-qarabsi",
    name: { ar: "د. رحمة قرابصي", en: "Dr. Rahma Qarabsi" },
    specialty: {
      ar: "استشارية جراحة فم وزراعة الأسنان",
      en: "Consultant in Oral Surgery & Dental Implants",
    },
    bio: {
      ar: "استشارية جراحة الفم وزراعة الأسنان بخبرة 10 سنوات، خريجة جامعة الجزائر وحاصلة على درجة الدكتوراه في طب الأسنان ودبلوم زراعة الأسنان. تقيّم الحالات الجراحية وزراعة الأسنان بدقة وتضع خطة علاجية متكاملة ومريحة.",
      en: "A consultant in oral surgery and dental implants with 10 years of experience, holding a Doctorate in Dentistry and a Diploma in Dental Implantology from the University of Algiers. She carefully evaluates surgical and implant cases to build clear, comfortable treatment plans.",
    },
    education: {
      ar: "دكتوراه في طب الأسنان، ودبلوم في زراعة الأسنان – جامعة الجزائر",
      en: "Doctorate in Dentistry & Diploma in Dental Implantology – University of Algiers",
    },
    cases: {
      ar: [
        "كافة جراحات الفم الصغرى وزراعة الأسنان",
        "الخلع العادي وخلع أضراس العقل المطمورة",
        "قص اللثة وتصحيح الابتسامة اللثوية وإزالة الزوائد العظمية",
        "علاج مفصل الفك الصدغي",
      ],
      en: [
        "All minor oral surgeries and dental implants",
        "Simple extractions and impacted wisdom tooth extractions",
        "Gum contouring, gummy smile correction, and bone spur removal",
        "Temporomandibular joint (TMJ) treatment",
      ],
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
      ar: "نائب تقويم الأسنان والوجه والفكين",
      en: "Orthodontics & Dentofacial Orthopedics Specialist",
    },
    bio: {
      ar: "نائب تقويم الأسنان والوجه والفكين بخبرة 18 سنة، حاصلة على درجة الماجستير في تقويم الأسنان والوجه والفكين من جامعة العلوم والتكنولوجيا الأردنية. تدرس الإطباق وتناسق الفكين بعناية لاختيار التقويم الأنسب لكل حالة.",
      en: "An orthodontics and dentofacial orthopedics specialist with 18 years of experience, holding an MSc from Jordan University of Science and Technology. She carefully evaluates bite and jaw harmony to select the most suitable orthodontic approach for each patient.",
    },
    education: {
      ar: "ماجستير في تقويم الأسنان والوجه والفكين – جامعة العلوم والتكنولوجيا الأردنية",
      en: "MSc in Orthodontics & Dentofacial Orthopedics – Jordan University of Science and Technology",
    },
    cases: {
      ar: [
        "جميع حالات التقويم العلاجي والتداخلي والوقائي",
        "التقويم باستخدام الأجهزة الحديثة باختلاف أنواعها",
        "التقويم بتقنية القوالب الشفافة",
      ],
      en: [
        "All corrective, interceptive, and preventive orthodontic cases",
        "Orthodontic treatment using various modern appliance systems",
        "Clear aligner orthodontics",
      ],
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
      ar: "طبيب أسنان عام بخبرة 20 سنة، خريج جامعة العلوم والتكنولوجيا وحاصل على بكالوريوس طب وجراحة الفم والأسنان. يحرص على وضع خطة علاجية كاملة لكل حالة وتقديم الرعاية اليومية بأسلوب واضح ومطمئن.",
      en: "A general dentist with 20 years of experience and a Bachelor of Dental Surgery from the University of Science and Technology. He focuses on building a complete treatment plan for every case and delivering clear, reassuring care.",
    },
    education: {
      ar: "بكالوريوس طب وجراحة الفم والأسنان – جامعة العلوم والتكنولوجيا",
      en: "Bachelor of Dental Surgery (BDS) – University of Science and Technology",
    },
    cases: {
      ar: [
        "وضع خطة علاجية كاملة لكل حالة",
        "علاج التهابات اللثة وإزالة ترسبات الجير",
        "علاج تسوس الأسنان والحشوات التجميلية",
        "التركيبات الثابتة",
        "علاج أسنان الأطفال",
        "تبييض الأسنان",
      ],
      en: [
        "Comprehensive treatment planning for every case",
        "Gum inflammation treatment and tartar scaling",
        "Dental decay treatment and cosmetic fillings",
        "Fixed prosthetics (crowns & bridges)",
        "Pediatric dental care",
        "Teeth whitening",
      ],
    },
    photoUrl: "/images/doctors/dr-ali.webp",
    yearsExperience: 20,
    active: true,
    order: 3,
  },
  {
    id: "dr-saber-ankid",
    slug: "dr-saber-ankid",
    name: { ar: "د. صابر عنقيد", en: "Dr. Saber Anqid" },
    specialty: { ar: "طبيب أسنان عام", en: "General Dentist" },
    bio: {
      ar: "طبيب أسنان عام بخبرة 17 سنة، خريج جامعة العلوم والتكنولوجيا وحاصل على بكالوريوس طب الأسنان العام. يهتم بالتشخيص الشامل ووضع خطة علاجية متكاملة تجمع بين الراحة والدقة في مختلف العلاجات اليومية.",
      en: "A general dentist with 17 years of experience and a Bachelor's in General Dentistry from the University of Science and Technology. He focuses on comprehensive diagnosis and tailored treatment plans that combine comfort and precision.",
    },
    education: {
      ar: "بكالوريوس طب الأسنان العام – جامعة العلوم والتكنولوجيا",
      en: "Bachelor of General Dentistry – University of Science and Technology",
    },
    cases: {
      ar: [
        "وضع خطة علاجية كاملة لكل حالة",
        "علاج التهابات اللثة وإزالة ترسبات الجير",
        "علاج تسوس الأسنان والحشوات التجميلية",
        "التركيبات الثابتة",
        "علاج أسنان الأطفال",
        "تبييض الأسنان",
      ],
      en: [
        "Comprehensive treatment planning for every case",
        "Gum inflammation treatment and tartar scaling",
        "Dental decay treatment and cosmetic fillings",
        "Fixed prosthetics (crowns & bridges)",
        "Pediatric dental care",
        "Teeth whitening",
      ],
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
      ar: "طبيبة أسنان عامة بخبرة 4 سنوات، خريجة كلية الرؤية وحاصلة على بكالوريوس طب وجراحة الفم والأسنان. تجمع بين الدقة السريرية والتعامل اللطيف مع المرضى في وضع الخطط العلاجية وعلاجات الأسنان اليومية.",
      en: "A general dentist with 4 years of experience, holding a Bachelor of Dental Surgery from Al-Riyadah / Vision College (Al-Roaya). She combines clinical precision with a gentle chairside manner across comprehensive treatment planning and everyday dental care.",
    },
    education: {
      ar: "بكالوريوس طب وجراحة الفم والأسنان – كلية الرؤية",
      en: "Bachelor of Dental Surgery (BDS) – Al-Roaya (Vision) College",
    },
    cases: {
      ar: [
        "وضع خطة علاجية كاملة لكل حالة",
        "علاج التهابات اللثة وإزالة ترسبات الجير",
        "علاج تسوس الأسنان والحشوات التجميلية",
        "التركيبات الثابتة",
        "علاج أسنان الأطفال",
        "تبييض الأسنان",
      ],
      en: [
        "Comprehensive treatment planning for every case",
        "Gum inflammation treatment and tartar scaling",
        "Dental decay treatment and cosmetic fillings",
        "Fixed prosthetics (crowns & bridges)",
        "Pediatric dental care",
        "Teeth whitening",
      ],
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
    specialty: { ar: "طبيبة أسنان عام", en: "General Dentist" },
    bio: {
      ar: "تحرص على تقديم علاجات متكاملة تجمع بين الدقة الطبية والنتائج الجمالية الطبيعية، مع الاهتمام براحة المريض واحتياجاته وتقديم خطط علاجية تناسب كل حالة.",
      en: "Committed to providing comprehensive care that combines clinical precision with natural aesthetic results, prioritizing patient comfort and individualized treatment plans for every case.",
    },
    education: {
      ar: "درجة البكالوريوس في طب وجراحة الفم والأسنان",
      en: "Bachelor of Dental Surgery (BDS)",
    },
    cases: {
      ar: [
        "علاج وتجميل الأسنان بالليزر",
        "علاج العصب بتقنيات حديثة",
        "تجميل وترميم الأسنان",
        "تصميم الابتسامة (Smile Design)",
        "الحشوات التجميلية المباشرة (Direct Composite Veneers) والتركيبات السنية التجميلية",
      ],
      en: [
        "Laser dental treatment and aesthetics",
        "Modern root canal treatment techniques",
        "Cosmetic and restorative dentistry",
        "Smile Design",
        "Direct composite veneers and cosmetic dental prosthetics",
      ],
    },
    photoUrl: "/images/doctors/dr-raneem.webp",
    yearsExperience: 3,
    active: true,
    order: 6,
  },
];
