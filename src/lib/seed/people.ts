import type { GalleryItem, Testimonial } from "@/types";

/**
 * Patient reviews.
 * TODO: replace content — sample reviews for demonstration; replace with real,
 * consented patient feedback before launch.
 */
export const seedTestimonials: Testimonial[] = [
  {
    id: "t-1",
    name: { ar: "نورة السلمي", en: "Noura Al-Sulami" },
    service: { ar: "تصميم الابتسامة", en: "Smile Design" },
    text: {
      ar: "كنت أبحث عن تغيير بسيط يبرز جمال ابتسامتي دون مبالغة. الطبيبة شرحت لي كل خطوة بهدوء، والنتيجة جاءت طبيعية جداً وتشبهني.",
      en: "I wanted a subtle change that would bring out my smile without looking overdone. The doctor explained every step calmly, and the result looks completely natural — still me.",
    },
    rating: 5,
    approved: true,
    order: 1,
  },
  {
    id: "t-2",
    name: { ar: "أبو محمد", en: "Abu Mohammed" },
    service: { ar: "زراعة الأسنان", en: "Dental Implants" },
    text: {
      ar: "بعد سنوات من التردد قررت تعويض أسناني المفقودة بالزراعة. الفريق شرح لي المراحل والمدة المتوقعة منذ البداية، واليوم آكل وأضحك بثقة.",
      en: "After years of hesitation I decided to replace my missing teeth with implants. The team explained every stage and timing from day one, and today I eat and smile with confidence.",
    },
    rating: 5,
    approved: true,
    order: 2,
  },
  {
    id: "t-3",
    name: { ar: "ريم الحربي", en: "Reem Al-Harbi" },
    service: { ar: "التقويم الشفاف", en: "Clear Aligners" },
    text: {
      ar: "التقويم الشفاف كان أسهل بكثير مما توقعت. المتابعة كانت منتظمة والفريق يذكرني بمواعيد التبديل، وبدأت أرى الفرق منذ الأشهر الأولى.",
      en: "Clear aligners were much easier than I expected. Follow-ups were consistent, the team reminded me when to switch trays, and I started seeing changes in the first few months.",
    },
    rating: 5,
    approved: true,
    order: 3,
  },
  {
    id: "t-4",
    name: { ar: "هاني الزهراني", en: "Hani Al-Zahrani" },
    service: { ar: "علاج العصب", en: "Root Canal Treatment" },
    text: {
      ar: "دخلت وأنا خائف من علاج العصب، لكن الجلسة كانت مريحة أكثر مما تخيلت. الطبيب كان يطمئنني في كل خطوة ولم أشعر بالألم بعدها.",
      en: "I walked in nervous about a root canal, but it was far more comfortable than I imagined. The doctor reassured me at every step, and I had no pain afterwards.",
    },
    rating: 5,
    approved: true,
    order: 4,
  },
  {
    id: "t-5",
    name: { ar: "مريم عسيري", en: "Maryam Asiri" },
    service: { ar: "تبييض الأسنان", en: "Teeth Whitening" },
    text: {
      ar: "جلسة التبييض أعطت أسناني درجات أفتح بشكل طبيعي، والفريق نصحني بالطريقة الصحيحة للعناية بها بعد الجلسة. النتيجة تدوم.",
      en: "The whitening session brightened my teeth by natural-looking shades, and the team gave me clear aftercare advice. The results are lasting.",
    },
    rating: 5,
    approved: true,
    order: 5,
  },
  {
    id: "t-6",
    name: { ar: "خالد الغامدي", en: "Khalid Al-Ghamdi" },
    service: { ar: "الفينير", en: "Veneers" },
    text: {
      ar: "أول ما لفتني هو الاستماع الحقيقي لما أريده. تم اختيار لون وشكل مناسب لملامحي، والابتسامة الجديدة تبدو متناسقة جداً.",
      en: "What struck me first was how carefully they listened to what I wanted. The shade and shape were chosen to suit my face, and my new smile looks beautifully balanced.",
    },
    rating: 5,
    approved: true,
    order: 6,
  },
  {
    id: "t-7",
    name: { ar: "سارة الشهري", en: "Sarah Al-Shehri" },
    service: { ar: "طب أسنان الأطفال", en: "Pediatric Dentistry" },
    text: {
      ar: "ابني كان يخاف من طبيب الأسنان، لكن التعامل معه كان رائعاً. أنهوا له العلاج وهو مرتاح، وصار يسأل متى موعد الزيارة القادمة!",
      en: "My son used to be afraid of the dentist, but they were wonderful with him. They finished his treatment while he was completely at ease, and now he asks when we're going back!",
    },
    rating: 5,
    approved: true,
    order: 7,
  },
  {
    id: "t-8",
    name: { ar: "عبدالعزيز القحطاني", en: "Abdulaziz Al-Qahtani" },
    service: { ar: "التيجان والجسور", en: "Crowns & Bridges" },
    text: {
      ar: "التركيبة الجديدة مطابقة تماماً لشكل أسناني الطبيعية ومريحة في المضغ. أشكر الفريق على الدقة والاهتمام بالتفاصيل.",
      en: "The new crown matches my natural teeth perfectly and feels comfortable when chewing. I'm grateful for the precision and attention to detail.",
    },
    rating: 5,
    approved: true,
    order: 8,
  },
];

/**
 * Before & after gallery.
 * TODO: replace content — the "before" images are desaturated placeholder versions of
 * the "after" images. Replace both with real, consented patient photos.
 */
export const seedGallery: GalleryItem[] = [
  {
    id: "case-1",
    beforeImageUrl: "/images/gallery/case-1-before.webp",
    afterImageUrl: "/images/gallery/case-1-after.webp",
    serviceSlug: "implant-restorations",
    caption: {
      ar: "تصميم ابتسامة متناسق مع ملامح الوجه",
      en: "Smile design balanced with facial features",
    },
    placeholder: true,
    active: true,
    order: 1,
  },
  {
    id: "case-2",
    beforeImageUrl: "/images/gallery/case-2-before.webp",
    afterImageUrl: "/images/gallery/case-2-after.webp",
    serviceSlug: "veneers",
    caption: {
      ar: "ابتسامة طبيعية بعد تركيب الفينير",
      en: "A natural-looking smile after veneers",
    },
    placeholder: true,
    active: true,
    order: 2,
  },
  {
    id: "case-3",
    beforeImageUrl: "/images/gallery/case-3-before.webp",
    afterImageUrl: "/images/gallery/case-3-after.webp",
    serviceSlug: "orthodontics",
    caption: {
      ar: "تبييض احترافي لدرجات أفتح",
      en: "Professional whitening for a brighter shade",
    },
    placeholder: true,
    active: true,
    order: 3,
  },
  {
    id: "case-4",
    beforeImageUrl: "/images/gallery/case-4-before.webp",
    afterImageUrl: "/images/gallery/case-4-after.webp",
    serviceSlug: "cosmetic-fillings",
    caption: {
      ar: "تقويم شفاف لتصحيح اصطفاف الأسنان",
      en: "Clear aligner treatment for straighter teeth",
    },
    placeholder: true,
    active: true,
    order: 4,
  },
  {
    id: "case-5",
    beforeImageUrl: "/images/gallery/case-5-before.webp",
    afterImageUrl: "/images/gallery/case-5-after.webp",
    serviceSlug: "broken-tooth-repair",
    caption: {
      ar: "قشور تجميلية متناسقة مع لون الأسنان الطبيعي",
      en: "Veneers matched to your natural tooth shade",
    },
    placeholder: true,
    active: true,
    order: 5,
  },
  {
    id: "case-6",
    beforeImageUrl: "/images/gallery/case-6-before.webp",
    afterImageUrl: "/images/gallery/case-6-after.webp",
    serviceSlug: "dental-fillings",
    caption: {
      ar: "تعويض سن مفقود بزرعة وتاج ثابت",
      en: "Replacing a missing tooth with an implant and fixed crown",
    },
    placeholder: true,
    active: true,
    order: 6,
  },
  {
    id: "case-7",
    beforeImageUrl: "/images/gallery/case-7-before.webp",
    afterImageUrl: "/images/gallery/case-7-after.webp",
    serviceSlug: "smile-design",
    caption: {
      ar: "تعويض سن مفقود بزرعة وتاج ثابت",
      en: "Replacing a missing tooth with an implant and fixed crown",
    },
    placeholder: true,
    active: true,
    order: 7,
  },
  {
    id: "case-8",
    beforeImageUrl: "/images/gallery/case-8-before.webp",
    afterImageUrl: "/images/gallery/case-8-after.webp",
    serviceSlug: "broken-tooth-repair",
    caption: {
      ar: "تعويض سن مفقود بزرعة وتاج ثابت",
      en: "Replacing a missing tooth with an implant and fixed crown",
    },
    placeholder: true,
    active: true,
    order: 8,
  },
  {
    id: "case-9",
    beforeImageUrl: "/images/gallery/case-9-before.webp",
    afterImageUrl: "/images/gallery/case-9-after.webp",
    serviceSlug: "pediatric-decay-treatment",
    caption: {
      ar: "تعويض سن مفقود بزرعة وتاج ثابت",
      en: "Replacing a missing tooth with an implant and fixed crown",
    },
    placeholder: true,
    active: true,
    order: 9,
  },
];