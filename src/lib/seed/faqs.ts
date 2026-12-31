import type { Faq } from "@/types";

/**
 * Frequently asked questions, grouped by category.
 * Answers reflect the clinic's current policies (hours, payment methods, no insurance).
 * TODO: replace content — confirm treatment timelines and policies with the medical team.
 */
export const seedFaqs: Faq[] = [
  {
    id: "faq-1",
    question: {
      ar: "كيف أحجز موعداً في مركز رسمة الابتسامة؟",
      en: "How do I book an appointment at Smile Drawing?",
    },
    answer: {
      ar: "يمكنك الحجز عبر نموذج «احجز موعدك» في الموقع أو التواصل معنا مباشرة عبر واتساب. سيتواصل معك فريق التنسيق لتأكيد الموعد والوقت المناسب لك.",
      en: "You can book through the “Book Appointment” form on our website or message us directly on WhatsApp. Our coordination team will get back to you to confirm your appointment and preferred time.",
    },
    category: "appointments",
    serviceSlugs: [],
    active: true,
    order: 1,
  },
  {
    id: "faq-2",
    question: { ar: "ما هي ساعات العمل؟", en: "What are your working hours?" },
    answer: {
      ar: "نستقبلكم من السبت إلى الخميس بين 1:00 ظهراً و10:00 مساءً، والجمعة إجازة. تُعلن مواعيد رمضان والأعياد لاحقاً.",
      en: "We welcome patients Saturday to Thursday, 1:00 PM to 10:00 PM. Friday is closed. Ramadan and holiday hours will be announced later.",
    },
    category: "appointments",
    serviceSlugs: [],
    active: true,
    order: 2,
  },
  {
    id: "faq-3",
    question: { ar: "هل زراعة الأسنان مؤلمة؟", en: "Are dental implants painful?" },
    answer: {
      ar: "تُجرى الزراعة تحت تخدير موضعي، لذا تكون الجلسة نفسها غير مؤلمة في الغالب. قد تشعر بانزعاج بسيط بعد الجلسة، ويصف لك الطبيب مسكناً مناسباً ويشرح لك تعليمات العناية.",
      en: "Implants are placed under local anesthesia, so the procedure itself is usually painless. You may feel mild discomfort afterwards; your dentist will recommend appropriate relief and explain aftercare.",
    },
    category: "treatments",
    serviceSlugs: ["dental-implants"],
    active: true,
    order: 3,
  },
  {
    id: "faq-4",
    question: { ar: "هل التقويم الشفاف مناسب لي؟", en: "Are clear aligners right for me?" },
    answer: {
      ar: "التقويم الشفاف خيار ممتاز لكثير من حالات ازدحام الأسنان والفراغات البسيطة والمتوسطة، لكنه لا يناسب كل الحالات. يعتمد القرار على فحص وتصوير لتقييم إطباقك وحركة الأسنان المطلوبة.",
      en: "Clear aligners are a great option for many cases of crowding and mild to moderate spacing, but not every case is suitable. The decision rests on a clinical exam and imaging to assess your bite and the tooth movement needed.",
    },
    category: "treatments",
    serviceSlugs: ["clear-aligners", "orthodontics"],
    active: true,
    order: 4,
  },
  {
    id: "faq-5",
    question: { ar: "ما طرق الدفع المتاحة؟", en: "What payment methods do you accept?" },
    answer: {
      ar: "نوفر خيارات دفع مرنة تشمل النقد والبطاقات ومدى، إلى جانب خيارات التقسيط عبر تابي وتمارا.",
      en: "We offer flexible payment options including cash, cards and Mada, along with installment plans through Tabby and Tamara.",
    },
    category: "payment",
    serviceSlugs: [],
    active: true,
    order: 5,
  },
  {
    id: "faq-6",
    question: { ar: "هل أستطيع إلغاء أو تأجيل موعدي؟", en: "Can I cancel or reschedule my appointment?" },
    answer: {
      ar: "نعم، يكفي إبلاغنا عبر واتساب قبل الموعد بوقت كافٍ (يُفضّل 24 ساعة على الأقل) لنتمكن من إتاحة الوقت لمريض آخر.",
      en: "Yes — just let us know on WhatsApp ahead of time (at least 24 hours is preferred) so we can offer the slot to another patient.",
    },
    category: "appointments",
    serviceSlugs: [],
    active: true,
    order: 6,
  },
  {
    id: "faq-7",
    question: { ar: "هل تستقبلون الأطفال؟", en: "Do you treat children?" },
    answer: {
      ar: "نعم، لدينا في المركز خدمات مخصصة لطب أسنان الأطفال تشمل الفحص والوقاية وعلاج تسوس الأسنان اللبنية ومتابعة نمو الأسنان.",
      en: "Yes. Our center offers dedicated pediatric dentistry, including check-ups, preventive care, treatment of decay in baby teeth and monitoring tooth development.",
    },
    category: "appointments",
    serviceSlugs: ["pediatric-dentistry"],
    active: true,
    order: 7,
  },
  {
    id: "faq-8",
    question: { ar: "كم تستغرق رحلة علاج الزراعة؟", en: "How long does implant treatment take?" },
    answer: {
      ar: "تختلف المدة حسب الحالة؛ فبعض المرضى يحتاجون إلى تعويض العظم أولاً، وبعد وضع الزرعة تحتاج اللثة والعظم عادةً إلى عدة أشهر من الالتئام قبل تركيب التاج النهائي. يحدد الطبيب المدة المتوقعة بعد الفحص والأشعة.",
      en: "It depends on your case. Some patients need bone grafting first, and after implant placement the gums and bone usually need a few months to heal before the final crown. Your dentist will give you a clear timeline after the exam and imaging.",
    },
    category: "treatments",
    serviceSlugs: ["dental-implants"],
    active: true,
    order: 8,
  },
  {
    id: "faq-9",
    question: { ar: "ما الفرق بين الفينير والتيجان؟", en: "What is the difference between veneers and crowns?" },
    answer: {
      ar: "الفينير طبقة رقيقة تلتصق على الوجه الأمامي للسن وتُستخدم غالباً للأغراض التجميلية، بينما يغطي التاج السن بالكامل ويُستخدم عند وجود تلف كبير في بنية السن. يوضح لك الطبيب الأنسب بعد الفحص.",
      en: "Veneers are thin shells bonded to the front surface of a tooth, mainly for cosmetic refinement, while crowns cover the entire tooth and are used when a tooth is significantly damaged. Your dentist will recommend the right option after examining your teeth.",
    },
    category: "treatments",
    serviceSlugs: ["veneers", "crowns", "bridges", "cosmetic-crowns"],
    active: true,
    order: 9,
  },
  {
    id: "faq-10",
    question: { ar: "هل تبييض الأسنان آمن؟ وهل يسبب الحساسية؟", en: "Is teeth whitening safe, and can it cause sensitivity?" },
    answer: {
      ar: "التبييض الذي يُجرى تحت إشراف الطبيب آمن، وقد تشعر بحساسية مؤقتة لبعض الوقت بعد الجلسة تزول تدريجياً. ننصحك بجلسة تبييض في العيادة بعد فحص الأسنان واللثة للتأكد من ملاءمته لحالتك.",
      en: "Professional whitening under a dentist's supervision is safe. Some people notice temporary sensitivity that fades over time. We recommend an in-clinic session after a check-up of your teeth and gums to confirm whitening is right for you.",
    },
    category: "treatments",
    serviceSlugs: ["teeth-whitening"],
    active: true,
    order: 10,
  },
  {
    id: "faq-11",
    question: { ar: "هل يمكن حشو الأسنان اللبنية؟", en: "Can decayed baby teeth be filled?" },
    answer: {
      ar: "نعم، علاج تسوس الأسنان اللبنية مهم للحفاظ على مساحة السن الدائم ومنع الألم والالتهاب. يختار طبيب الأطفال العلاج المناسب مثل الحشوة أو التاج حسب حالة السن.",
      en: "Yes. Treating decay in baby teeth matters to protect space for the adult tooth and prevent pain or infection. The pediatric dentist will choose the right treatment, such as a filling or a crown, depending on the tooth.",
    },
    category: "treatments",
    serviceSlugs: ["pediatric-dentistry"],
    active: true,
    order: 11,
  },
  {
    id: "faq-12",
    question: { ar: "هل تتعاملون مع شركات التأمين؟", en: "Do you accept medical insurance?" },
    answer: {
      ar: "لا يتعامل المركز حالياً مع شركات التأمين الطبي، ويكون الدفع مباشرة حسب طرق الدفع المتاحة.",
      en: "The center does not currently accept medical insurance; payment is made directly using the available payment methods.",
    },
    category: "payment",
    serviceSlugs: [],
    active: true,
    order: 12,
  },
  {
    id: "faq-13",
    question: { ar: "ماذا آكل بعد زراعة الأسنان؟", en: "What can I eat after dental implant surgery?" },
    answer: {
      ar: "في الأيام الأولى ننصح بالأطعمة اللينة والفاترة أو الباردة، وتجنب الأطعمة القاسية والحارة والساخنة جداً، مع الالتزام بتعليمات الطبيب في النظافة وتناول الأدوية.",
      en: "For the first few days, choose soft, cool or lukewarm foods and avoid hard, spicy or very hot items. Follow your dentist's instructions on hygiene and medication.",
    },
    category: "aftercare",
    serviceSlugs: ["dental-implants"],
    active: true,
    order: 13,
  },
  {
    id: "faq-14",
    question: { ar: "كيف أعتني بأسناني أثناء التقويم؟", en: "How should I care for my teeth during orthodontic treatment?" },
    answer: {
      ar: "نظّف أسنانك بعد كل وجبة باستخدام فرشاة مناسبة للتقويم ونظّف بين الأسنان بالخيط أو بالخيط المائي، وواظب على مواعيد المتابعة، وتجنب الأطعمة اللاصقة والصلبة التي قد تضر بالأجهزة.",
      en: "Brush after every meal with a suitable brush and clean between the teeth with floss or a water flosser. Keep your follow-up visits, and avoid sticky or hard foods that can damage the appliance.",
    },
    category: "aftercare",
    serviceSlugs: ["orthodontics", "clear-aligners"],
    active: true,
    order: 14,
  },
  {
    id: "faq-15",
    question: { ar: "كم مرة يجب أن أزور طبيب الأسنان؟", en: "How often should I visit the dentist?" },
    answer: {
      ar: "ننصح بزيارتين سنوياً للفحص والتنظيف، أو أكثر إذا كنت تعاني من مشاكل في اللثة أو التسوس أو كنت من مرضى التقويم والزراعة.",
      en: "We recommend a check-up and cleaning every six months, or more often if you have gum problems, recurring decay or are undergoing orthodontic or implant treatment.",
    },
    category: "aftercare",
    serviceSlugs: ["exam-and-diagnosis", "teeth-cleaning"],
    active: true,
    order: 15,
  },
  {
    id: "faq-16",
    question: { ar: "هل علاج العصب مؤلم؟", en: "Is root canal treatment painful?" },
    answer: {
      ar: "يتم عادةً تحت التخدير الموضعي، وهدفه تخفيف الألم والحفاظ على السن. وقد تشعر بانزعاج بسيط بعد الجلسة يزول غالباً خلال أيام.",
      en: "It is usually performed under local anesthesia, with the goal of relieving pain and preserving the tooth. You may feel mild discomfort after the session, which typically subsides within a few days.",
    },
    category: "treatments",
    serviceSlugs: ["root-canal"],
    active: true,
    order: 16,
  },
  {
    id: "faq-17",
    question: {
      ar: "كل كم أحتاج تنظيف الأسنان وإزالة الجير؟",
      en: "How often do I need teeth cleaning and tartar removal?",
    },
    answer: {
      ar: "غالباً كل 6 أشهر، وقد يحدد لك الطبيب مدة أقصر أو أطول حسب حالة أسنانك ولثتك.",
      en: "Usually every 6 months, though your dentist may recommend a shorter or longer interval depending on the condition of your teeth and gums.",
    },
    category: "treatments",
    serviceSlugs: ["teeth-cleaning", "teeth-polishing"],
    active: true,
    order: 17,
  },
  {
    id: "faq-18",
    question: {
      ar: "متى يزور طفلي طبيب الأسنان أول مرة؟",
      en: "When should my child visit the dentist for the first time?",
    },
    answer: {
      ar: "يُنصح بالزيارة الأولى عند ظهور أول سن، أو قبل أن يكمل عامه الأول.",
      en: "The first visit is recommended when the first tooth appears, or before your child turns one year old.",
    },
    category: "treatments",
    serviceSlugs: ["pediatric-dentistry", "dental-growth-monitoring"],
    active: true,
    order: 18,
  },
  {
    id: "faq-19",
    question: { ar: "ليش تنزف اللثة عند التفريش؟", en: "Why do my gums bleed when brushing?" },
    answer: {
      ar: "من أشهر الأسباب التهاب اللثة نتيجة تراكم الجير. إذا استمر النزيف راجع الطبيب لتقييم الحالة.",
      en: "One of the most common causes is gum inflammation due to tartar buildup. If bleeding persists, visit the dentist for an evaluation.",
    },
    category: "treatments",
    serviceSlugs: ["gum-treatment", "teeth-cleaning"],
    active: true,
    order: 19,
  },
];
