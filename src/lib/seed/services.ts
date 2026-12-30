import type { Service } from "@/types";

/**
 * Dental services shown across the site (35 services across 7 categories).
 * No prices or exaggerated guarantees are shown anywhere on the site.
 */
export const seedServices: Service[] = [
  /* -------------------------------------------------------------------------- */
  /*                    1. Examination, Diagnosis & Prevention                  */
  /* -------------------------------------------------------------------------- */
  {
    id: "exam-and-diagnosis",
    slug: "exam-and-diagnosis",
    category: "prevention",
    title: {
      ar: "فحص الأسنان والاستشارة",
      en: "Dental Exam & Consultation",
    },
    shortDescription: {
      ar: "تقييم صحة الأسنان واللثة والفكين، ومناقشة احتياجات المريض وخيارات العلاج.",
      en: "Evaluating teeth, gums, and jaw health, and discussing your needs and treatment options.",
    },
    fullDescription: {
      ar: "تبدأ العناية السليمة بزيارة تقييم شاملة نستمع فيها إلى ما يشغلك ونتحقق من تاريخك الصحي، ثم نفحص الأسنان واللثة والفكين بدقة. بعد الفحص نشرح لك الحالة بوضوح ونناقش معك الخيارات العلاجية أو الوقائية المناسبة لوضع خطة واضحة تلائم احتياجاتك.",
      en: "Proper dental care begins with a thorough evaluation where we listen to your concerns, review your medical history, and carefully examine your teeth, gums, and jaws. We then explain our findings clearly and discuss suitable treatment or preventive options to build a plan around your needs.",
    },
    benefits: {
      ar: [
        "تقييم شامل لحالة الأسنان واللثة والفكين",
        "اكتشاف المشكلات في مراحلها المبكرة",
        "مناقشة واضحة للخيارات العلاجية المتاحة",
        "بناء خطة علاجية مرتبة حسب الأولوية",
      ],
      en: [
        "Comprehensive evaluation of teeth, gums, and jaws",
        "Early detection of dental issues before they progress",
        "Clear discussion of available treatment options",
        "A prioritized treatment plan tailored to your needs",
      ],
    },
    processSteps: [
      {
        title: { ar: "الاستماع والتاريخ الطبي", en: "Consultation & medical history" },
        description: {
          ar: "مراجعة التاريخ الصحي والاستماع إلى الأعراض أو الأهداف التجميلية والعلاجية.",
          en: "Reviewing your health history and listening to your symptoms or goals.",
        },
      },
      {
        title: { ar: "الفحص السريري", en: "Clinical examination" },
        description: {
          ar: "فحص الأسنان واللثة والإطباق ومفصل الفك للتأكد من سلامتها.",
          en: "Checking your teeth, gums, bite, and jaw joint.",
        },
      },
      {
        title: { ar: "مناقشة الخطة العلاجية", en: "Discussing the treatment plan" },
        description: {
          ar: "شرح النتائج ومناقشة الخيارات المتاحة والخطوات القادمة بوضوح.",
          en: "Explaining findings, options, and next steps clearly.",
        },
      },
    ],
    imageUrl: "/images/services/exam-and-diagnosis.jpeg",
    featured: true,
    active: true,
    order: 1,
  },
  {
    id: "diagnostic-imaging",
    slug: "diagnostic-imaging",
    category: "prevention",
    title: {
      ar: "الأشعة والتصوير التشخيصي",
      en: "X-Rays & Diagnostic Imaging",
    },
    shortDescription: {
      ar: "استخدام وسائل التصوير المناسبة لدعم التشخيص والتخطيط العلاجي عند الحاجة.",
      en: "Using appropriate imaging techniques to support diagnosis and treatment planning when needed.",
    },
    fullDescription: {
      ar: "تساعد الأشعة والتصوير التشخيصي الطبيب على رؤية التفاصيل الدقيقة غير الظاهرة بالعين المجردة، مثل التسوس بين الأسنان، وحالة الجذور والعظم، وموضع ضرس العقل. نختار نوع التصوير المناسب للحالة فقط عند وجود حاجة طبية لدعم دقة التشخيص والتخطيط.",
      en: "Diagnostic X-rays and imaging help the dentist see fine details not visible during a visual exam, such as decay between teeth, root and bone health, and wisdom tooth position. We select the appropriate imaging modality only when clinically needed to support accurate diagnosis and planning.",
    },
    benefits: {
      ar: [
        "رؤية دقيقة لجذور الأسنان وعظام الفك",
        "كشف التسوس الخفي بين الأسنان وتحت الحشوات",
        "دعم التخطيط الدقيق لعلاج العصب والزراعة والتقويم",
        "توجيه التصوير وفق الحاجة الطبية الفعلية",
      ],
      en: [
        "Clear view of tooth roots and jawbone structure",
        "Detecting hidden decay between teeth or under fillings",
        "Supporting precise planning for root canals, implants, and orthodontics",
        "Imaging performed selectively based on clinical need",
      ],
    },
    processSteps: [
      {
        title: { ar: "تحديد الحاجة للتصوير", en: "Assessing imaging needs" },
        description: {
          ar: "يحدد الطبيب نوع الصورة المطلوبة بناءً على الفحص السريري.",
          en: "The dentist determines the required scan based on the clinical exam.",
        },
      },
      {
        title: { ar: "التقاط الصورة التشخيصية", en: "Capturing the image" },
        description: {
          ar: "إجراء التصوير بسرعة وراحة مع مراعاة معايير السلامة.",
          en: "Quick, comfortable imaging while following safety protocols.",
        },
      },
      {
        title: { ar: "قراءة النتائج وشرحها", en: "Reviewing & explaining results" },
        description: {
          ar: "عرض الصور على المريض وشرح دلالاتها ضمن الخطة العلاجية.",
          en: "Reviewing the images with you and explaining how they guide your care.",
        },
      },
    ],
    imageUrl: "/images/services/diagnostic-imaging.jpeg",
    active: true,
    order: 2,
  },
  {
    id: "teeth-cleaning",
    slug: "teeth-cleaning",
    category: "prevention",
    title: {
      ar: "تنظيف الأسنان وإزالة الجير",
      en: "Teeth Cleaning & Scaling",
    },
    shortDescription: {
      ar: "إزالة الجير والترسبات للمساعدة في المحافظة على صحة الأسنان واللثة.",
      en: "Removing tartar and plaque deposits to help maintain healthy teeth and gums.",
    },
    fullDescription: {
      ar: "تتراكم طبقات البلاك والجير مع الوقت في المناطق التي يصعب الوصول إليها بالفرشاة، خاصة عند خط اللثة وبين الأسنان. يساعد التنظيف الدوري وإزالة الجير على تقليل التهاب اللثة ونزيفها والمحافظة على بيئة فموية صحية.",
      en: "Plaque and tartar build up over time in areas that are hard to reach with a toothbrush, especially along the gumline and between teeth. Routine scaling removes these deposits to help reduce gum inflammation and maintain a healthy mouth.",
    },
    benefits: {
      ar: [
        "إزالة الجير والترسبات المتصلبة حول الأسنان",
        "المساعدة في تقليل التهاب اللثة ونزيفها",
        "الوقاية من تطور أمراض اللثة",
        "دعم انتعاش الفم ونظافته",
      ],
      en: [
        "Removing hardened tartar and deposits around teeth",
        "Helping reduce gum inflammation and bleeding",
        "Supporting prevention of gum disease progression",
        "Promoting a cleaner, fresher mouth",
      ],
    },
    processSteps: [
      {
        title: { ar: "فحص اللثة", en: "Gum assessment" },
        description: {
          ar: "تقييم حالة اللثة وتحديد مواضع تراكم الجير.",
          en: "Checking gum health and identifying tartar buildup.",
        },
      },
      {
        title: { ar: "إزالة الجير", en: "Ultrasonic & hand scaling" },
        description: {
          ar: "تنظيف الترسبات بأجهزة الموجات فوق الصوتية والأدوات الدقيقة.",
          en: "Clearing deposits gently with ultrasonic and fine hand instruments.",
        },
      },
      {
        title: { ar: "تنظيف ما بين الأسنان", en: "Interdental cleaning" },
        description: {
          ar: "التأكد من نظافة المسافات بين الأسنان وحول خط اللثة.",
          en: "Ensuring spaces between teeth and along the gumline are clean.",
        },
      },
    ],
    imageUrl: "/images/services/teeth-cleaning.jpeg",
    featured: true,
    active: true,
    order: 3,
  },
  {
    id: "teeth-polishing",
    slug: "teeth-polishing",
    category: "prevention",
    title: {
      ar: "تلميع الأسنان",
      en: "Teeth Polishing",
    },
    shortDescription: {
      ar: "تنعيم أسطح الأسنان بعد التنظيف للمساعدة في إزالة التصبغات السطحية.",
      en: "Smoothing tooth surfaces after cleaning to help remove surface stains.",
    },
    fullDescription: {
      ar: "تُجرى خطوة تلميع الأسنان عادةً بعد إزالة الجير لتنعيم سطح المينا وإزالة التصبغات السطحية الناتجة عن القهوة والشاي وبعض الأطعمة. يساعد السطح الأملس أيضاً على تقليل سرعة التصاق البلاك بالأسنان.",
      en: "Teeth polishing is typically performed after scaling to smooth the enamel surface and lift surface stains caused by coffee, tea, or certain foods. A smoother surface also helps slow down new plaque accumulation.",
    },
    benefits: {
      ar: [
        "إزالة التصبغات السطحية الخفيفة",
        "تنعيم أسطح الأسنان بعد إزالة الجير",
        "تقليل قابلية التصاق البلاك بالسطح",
        "مظهر أنظف للأسنان",
      ],
      en: [
        "Lifting mild surface stains",
        "Smoothing tooth surfaces after scaling",
        "Making it harder for plaque to cling to enamel",
        "A cleaner overall tooth appearance",
      ],
    },
    processSteps: [
      {
        title: { ar: "تقييم التصبغات", en: "Assessing surface stains" },
        description: {
          ar: "فحص أسطح الأسنان بعد التنظيف لتحديد المناطق التي تحتاج لتلميع.",
          en: "Checking tooth surfaces after cleaning to target stained areas.",
        },
      },
      {
        title: { ar: "تطبيق معجون التلميع", en: "Applying polishing paste" },
        description: {
          ar: "استخدام معجون وأداة تلميع لطيفة لتنعيم المينا.",
          en: "Using a gentle polishing paste and cup to smooth the enamel.",
        },
      },
      {
        title: { ar: "الشطف والمراجعة", en: "Rinse & final check" },
        description: {
          ar: "غسل الفم والتأكد من نعومة الأسطح ونظافتها.",
          en: "Rinsing thoroughly and checking surface smoothness.",
        },
      },
    ],
    imageUrl: "/images/services/teeth-polishing.jpeg",
    active: true,
    order: 4,
  },
  {
    id: "fluoride-and-sealants",
    slug: "fluoride-and-sealants",
    category: "prevention",
    title: {
      ar: "الفلورايد ومواد سد الشقوق",
      en: "Fluoride & Dental Sealants",
    },
    shortDescription: {
      ar: "إجراءات وقائية يحدد الطبيب مناسبتها للمساعدة في حماية الأسنان من التسوس.",
      en: "Preventive measures recommended by the dentist when suitable to help protect teeth from decay.",
    },
    fullDescription: {
      ar: "تشمل الإجراءات الوقائية تطبيق الفلورايد لدعم صلابة مينا الأسنان، أو وضع مواد سد الشقوق على الأسطح الطاحنة للأضراس ذات الأخاديد العميقة. يقيّم الطبيب مدى ملاءمة هذه الخطوات لكل حالة بحسب العمر وقابلية التسوس.",
      en: "Preventive care may include topical fluoride to help strengthen tooth enamel, or dental sealants applied to the chewing surfaces of molars with deep grooves. The dentist evaluates whether these measures are appropriate based on age and cavity risk.",
    },
    benefits: {
      ar: [
        "دعم مقاومة مينا الأسنان للتسوس",
        "حماية الأخاديد العميقة في الأضراس الخلفية",
        "إجراء بسيط وغير مؤلم في العيادة",
        "مناسب للحالات التي يوصي بها الطبيب",
      ],
      en: [
        "Helping strengthen enamel against tooth decay",
        "Protecting deep grooves on back molars",
        "Simple, comfortable in-clinic preventive step",
        "Tailored to patients based on dentist evaluation",
      ],
    },
    processSteps: [
      {
        title: { ar: "تقييم الحاجة الوقائية", en: "Evaluating preventive need" },
        description: {
          ar: "فحص الأسنان وتحديد مدى الحاجة للفلورايد أو سد الشقوق.",
          en: "Examining the teeth to decide if fluoride or sealants are suitable.",
        },
      },
      {
        title: { ar: "تنظيف وتجفيف السن", en: "Cleaning & drying" },
        description: {
          ar: "تحضير سطح السن قبل وضع المادة الوقائية.",
          en: "Preparing the tooth surface before applying the protective material.",
        },
      },
      {
        title: { ar: "التطبيق والمتابعة", en: "Application & guidance" },
        description: {
          ar: "وضع الفلورايد أو مادة سد الشقوق وتقديم إرشادات ما بعد الجلسة.",
          en: "Applying the fluoride or sealant and sharing simple aftercare advice.",
        },
      },
    ],
    imageUrl: "/images/services/fluoride-and-sealants.jpeg",
    active: true,
    order: 5,
  },
  {
    id: "oral-hygiene-education",
    slug: "oral-hygiene-education",
    category: "prevention",
    title: {
      ar: "التثقيف والعناية بصحة الفم",
      en: "Oral Hygiene & Care Education",
    },
    shortDescription: {
      ar: "إرشادات للعناية اليومية بالأسنان واللثة واختيار وسائل التنظيف المناسبة.",
      en: "Guidance for daily teeth and gum care and choosing suitable cleaning tools.",
    },
    fullDescription: {
      ar: "العناية اليومية الصحيحة في المنزل هي الأساس للحفاظ على نتائج أي علاج. نقدم لك إرشادات عملية حول طريقة استخدام الفرشاة وخيط الأسنان، واختيار المعجون أو الغسول أو الفرشاة المناسبة لحالتك، سواء مع الأسنان الطبيعية أو التركيبات أو التقويم.",
      en: "Consistent daily care at home is the foundation for maintaining dental health. We provide practical guidance on brushing and flossing techniques and choosing the right toothbrush, toothpaste, or interdental aids for natural teeth, restorations, or braces.",
    },
    benefits: {
      ar: [
        "تصحيح طريقة التفريش واستخدام خيط الأسنان",
        "اختيار أدوات العناية المناسبة لحالة الفم",
        "دعم صحة اللثة والوقاية من التسوس",
        "إرشادات مخصصة لحالات التقويم أو التركيبات أو الزرعات",
      ],
      en: [
        "Improving daily brushing and flossing technique",
        "Selecting tools suited to your oral condition",
        "Supporting gum health and cavity prevention",
        "Tailored advice for braces, prosthetics, or implants",
      ],
    },
    processSteps: [
      {
        title: { ar: "تقييم الروتين الحالي", en: "Reviewing current routine" },
        description: {
          ar: "مناقشة عادات التنظيف اليومية والتحديات التي يواجهها المريض.",
          en: "Discussing your current daily care habits and any challenges.",
        },
      },
      {
        title: { ar: "توضيح الطريقة الصحيحة", en: "Practical demonstration" },
        description: {
          ar: "شرح عملي لاستخدام الفرشاة والخيط أو الفرش البينية.",
          en: "Hands-on guidance for brushing, flossing, or interdental brushes.",
        },
      },
      {
        title: { ar: "توصيات مخصصة", en: "Personalized recommendations" },
        description: {
          ar: "تحديد الأدوات المناسبة وجدول الزيارات الدورية للمتابعة.",
          en: "Recommending suitable products and a regular check-up schedule.",
        },
      },
    ],
    imageUrl: "/images/services/oral-hygiene-education.jpeg",
    active: true,
    order: 6,
  },

  /* -------------------------------------------------------------------------- */
  /*                        2. Dental & Gum Treatment                           */
  /* -------------------------------------------------------------------------- */
  {
    id: "dental-fillings",
    slug: "dental-fillings",
    category: "restorative",
    title: {
      ar: "حشوات الأسنان",
      en: "Dental Fillings",
    },
    shortDescription: {
      ar: "ترميم الأسنان المتضررة من التسوس أو الكسر بمواد مناسبة للحالة.",
      en: "Restoring teeth affected by decay or fracture using materials suited to the case.",
    },
    fullDescription: {
      ar: "عند حدوث تسوس أو كسر محدود في السن، يتم إزالة الجزء المتضرر وتنظيف التجويف ثم ترميمه بحشوة مناسبة تحفظ بنية السن وتعيد له وظيفته في المضغ وتحميه من تفاقم التسوس.",
      en: "When a tooth develops decay or a minor fracture, the damaged portion is carefully removed and the cavity is restored with an appropriate filling material to preserve tooth structure, restore chewing function, and prevent further decay.",
    },
    benefits: {
      ar: [
        "إيقاف امتداد التسوس وحماية عصب السن",
        "استعادة شكل السن ووظيفته في المضغ",
        "خيارات مواد ترميمية مناسبة لموضع السن",
        "الحفاظ على أكبر قدر ممكن من بنية السن الطبيعية",
      ],
      en: [
        "Stopping decay progression and protecting the nerve",
        "Restoring tooth shape and chewing function",
        "Restorative materials matched to the tooth's location",
        "Preserving as much natural tooth structure as possible",
      ],
    },
    processSteps: [
      {
        title: { ar: "الفحص والتخدير", en: "Assessment & numbing" },
        description: {
          ar: "تحديد عمق التسوس وتخدير المنطقة موضعياً عند الحاجة.",
          en: "Assessing the decay depth and numbing the area comfortably if needed.",
        },
      },
      {
        title: { ar: "تنظيف التسوس", en: "Removing decay" },
        description: {
          ar: "إزالة النسيج المتضرر بدقة مع الحفاظ على الجزء السليم.",
          en: "Carefully clearing decayed tissue while keeping healthy structure.",
        },
      },
      {
        title: { ar: "وضع الحشوة وضبط الإطباق", en: "Placing & shaping the filling" },
        description: {
          ar: "ترميم السن بمادة الحشو المناسبة وضبط ارتفاعها مع العضّة.",
          en: "Building the filling and adjusting the bite for comfort.",
        },
      },
    ],
    imageUrl: "/images/services/dental-fillings.jpg",
    featured: true,
    active: true,
    order: 7,
  },
  {
    id: "root-canal",
    slug: "root-canal",
    category: "restorative",
    title: {
      ar: "علاج العصب",
      en: "Root Canal Treatment",
    },
    shortDescription: {
      ar: "معالجة التهاب أو إصابة عصب السن بهدف الحفاظ على السن الطبيعي متى أمكن.",
      en: "Treating inflammation or infection of the tooth nerve to preserve the natural tooth whenever possible.",
    },
    fullDescription: {
      ar: "عندما يصل التسوس العميق أو الكسر أو الالتهاب إلى لب السن (العصب)، يهدف علاج العصب إلى تنظيف القنوات الجذرية وتعقيمها وإغلاقها بمادة طبية خاصة، مما يساعد على تخفيف الألم والحفاظ على السن الطبيعي بدلاً من خلعه متى أمكن ذلك.",
      en: "When deep decay, trauma, or inflammation reaches the tooth pulp, root canal treatment cleans, disinfects, and seals the root canals. This helps relieve pain and preserve the natural tooth instead of extracting it whenever possible.",
    },
    benefits: {
      ar: [
        "المساعدة في الحفاظ على السن الطبيعي في مكانه",
        "معالجة مصدر الالتهاب أو الألم في الجذر",
        "منع انتشار العدوى إلى الأنسجة المحيطة",
        "تهيئة السن للترميم النهائي أو التاج عند الحاجة",
      ],
      en: [
        "Helping preserve your natural tooth",
        "Addressing the source of nerve inflammation or infection",
        "Preventing infection from spreading to surrounding tissues",
        "Preparing the tooth for final restoration or a crown when needed",
      ],
    },
    processSteps: [
      {
        title: { ar: "التشخيص والأشعة", en: "Diagnosis & X-ray" },
        description: {
          ar: "تقييم حالة الجذور والقنوات عبر الفحص السريري والأشعة.",
          en: "Evaluating root and canal anatomy via exam and X-ray.",
        },
      },
      {
        title: { ar: "تنظيف القنوات وتعقيمها", en: "Cleaning & disinfecting canals" },
        description: {
          ar: "إزالة النسيج الملتهب وتنظيف القنوات الجذرية تحت تخدير موضعي.",
          en: "Removing inflamed tissue and disinfecting canals under local anesthesia.",
        },
      },
      {
        title: { ar: "حشو القنوات والترميم", en: "Sealing & restoring" },
        description: {
          ar: "إغلاق القنوات ووضع حشوة أو التخطيط لتاج يحمي السن.",
          en: "Sealing the canals and placing a filling or planning a protective crown.",
        },
      },
    ],
    imageUrl: "/images/services/root-canal.jpeg",
    featured: true,
    active: true,
    order: 8,
  },
  {
    id: "gum-treatment",
    slug: "gum-treatment",
    category: "restorative",
    title: {
      ar: "علاج اللثة",
      en: "Gum Treatment",
    },
    shortDescription: {
      ar: "تقييم أمراض اللثة وتقديم العلاج المناسب للحالة، بما في ذلك تنظيف اللثة العميق عند الحاجة.",
      en: "Evaluating gum conditions and providing appropriate care, including deep gum cleaning when needed.",
    },
    fullDescription: {
      ar: "تبدأ مشكلات اللثة غالباً بالاحمرار أو النزيف عند التفريش، وقد تتطور إذا أُهملت إلى جيوب لثوية تؤثر في ثبات الأسنان. نقيم حالة اللثة والأنسجة الداعمة ونقدم العلاج المناسب، مثل تنظيف اللثة العميق تحت خط اللثة وإرشادات المتابعة.",
      en: "Gum issues often start with redness or bleeding while brushing and, if left untreated, can progress into pockets that affect tooth support. We evaluate gum and bone health and provide appropriate care, including deep scaling below the gumline when indicated.",
    },
    benefits: {
      ar: [
        "تقييم دقيق لصحة اللثة والأنسجة الداعمة للأسنان",
        "إزالة الجير المتراكم تحت خط اللثة عند الحاجة",
        "المساعدة في تهدئة الالتهاب وتقليل النزيف",
        "خطة متابعة للحفاظ على استقرار اللثة",
      ],
      en: [
        "Thorough evaluation of gums and supporting tissues",
        "Removing tartar deposits beneath the gumline when needed",
        "Helping calm inflammation and reduce bleeding",
        "Ongoing follow-up plan to maintain gum stability",
      ],
    },
    processSteps: [
      {
        title: { ar: "فحص اللثة والجيوب", en: "Gum & pocket evaluation" },
        description: {
          ar: "قياس عمق الجيوب اللثوية وتقييم درجة الالتهاب.",
          en: "Measuring gum pockets and assessing inflammation.",
        },
      },
      {
        title: { ar: "العلاج والتنظيف العميق", en: "Targeted & deep cleaning" },
        description: {
          ar: "تنظيف جذور الأسنان وتحت خط اللثة عند الحاجة وتحت تخدير موضعي.",
          en: "Deep cleaning below the gumline under local anesthesia when needed.",
        },
      },
      {
        title: { ar: "المتابعة الدورية", en: "Follow-up care" },
        description: {
          ar: "مراجعة استجابة اللثة للعلاج وتحديد مواعيد الصيانة.",
          en: "Checking gum healing and setting a maintenance schedule.",
        },
      },
    ],
    imageUrl: "/images/services/gum-treatment.jpeg",
    active: true,
    order: 9,
  },
  {
    id: "tooth-extraction",
    slug: "tooth-extraction",
    category: "restorative",
    title: {
      ar: "خلع الأسنان",
      en: "Tooth Extraction",
    },
    shortDescription: {
      ar: "إزالة الأسنان التي يقرر الطبيب تعذر علاجها أو الحاجة إلى خلعها.",
      en: "Removing teeth when the dentist determines they cannot be restored or require extraction.",
    },
    fullDescription: {
      ar: "نحرص دائماً على الحفاظ على الأسنان الطبيعية متى كان ذلك ممكناً، لكن في بعض الحالات مثل التلف الشديد أو الكسر العميق أو الالتهاب المتقدم قد يكون الخلع هو القرار الطبي الأنسب. يتم الإجراء تحت تخدير موضعي مع تعليمات واضحة للراحة والتعافي.",
      en: "We always aim to save natural teeth whenever possible, but in cases of severe decay, deep fracture, or advanced infection, extraction may be the best option. The procedure is performed under local anesthesia with clear aftercare instructions.",
    },
    benefits: {
      ar: [
        "التخلص من السن المتعذر علاجه ومصدر الألم أو الالتهاب",
        "تخدير موضعي لتقليل الانزعاج أثناء الإجراء",
        "تعليمات واضحة للعناية بموضع الخلع بعد الزيارة",
        "مناقشة خيارات التعويض المناسبة بعد الالتئام",
      ],
      en: [
        "Removing non-restorable teeth and the source of pain or infection",
        "Local anesthesia for comfort during the procedure",
        "Clear post-extraction care instructions",
        "Discussing tooth replacement options after healing",
      ],
    },
    processSteps: [
      {
        title: { ar: "التقييم والأشعة", en: "Evaluation & X-ray" },
        description: {
          ar: "التأكد من الحاجة للخلع وفحص شكل الجذور وموضعها.",
          en: "Confirming the need for extraction and checking root anatomy.",
        },
      },
      {
        title: { ar: "التخدير والخلع", en: "Anesthesia & extraction" },
        description: {
          ar: "تخدير المنطقة موضعياً وإزالة السن بهدوء وعناية.",
          en: "Numbing the area and gently removing the tooth.",
        },
      },
      {
        title: { ar: "إرشادات التعافي", en: "Aftercare instructions" },
        description: {
          ar: "توضيح ما يجب اتباعه خلال الأيام الأولى وخيارات التعويض لاحقاً.",
          en: "Explaining recovery steps and future replacement options.",
        },
      },
    ],
    imageUrl: "/images/services/tooth-extraction.jpeg",
    active: true,
    order: 10,
  },
  {
    id: "wisdom-tooth-extraction",
    slug: "wisdom-tooth-extraction",
    category: "restorative",
    title: {
      ar: "خلع ضرس العقل",
      en: "Wisdom Tooth Extraction",
    },
    shortDescription: {
      ar: "تقييم ضرس العقل وعلاجه أو خلعه عند وجود مشكلة أو حاجة طبية.",
      en: "Evaluating wisdom teeth and treating or extracting them when a clinical problem or need exists.",
    },
    fullDescription: {
      ar: "قد يبزغ ضرس العقل بشكل سليم، أو قد يسبب مشكلات بسبب ضيق المساحة أو الميلان أو الطمر الجزئي، مما يؤدي إلى التهاب اللثة المحيطة أو تسوس يصعب تنظيفه. نقيم وضع الضرس بالأشعة ونحدد هل يحتاج إلى متابعة أم علاج أم خلع.",
      en: "Wisdom teeth may erupt normally or cause issues due to limited space, angulation, or partial impaction, leading to gum inflammation or hard-to-clean decay. We assess the tooth clinically and radiographically to decide between monitoring, treatment, or extraction.",
    },
    benefits: {
      ar: [
        "تقييم دقيق لموضع ضرس العقل وعلاقته بالأنسجة المجاورة",
        "معالجة الالتهابات المتكررة أو الضغط على الضرس المجاور",
        "تحديد الحاجة للخلع البسيط أو الجراحي وفق الأشعة",
        "متابعة وإرشادات واضحة للتعافي بعد الإجراء",
      ],
      en: [
        "Careful assessment of wisdom tooth position and nearby structures",
        "Addressing recurrent gum inflammation or pressure on adjacent teeth",
        "Determining simple vs. surgical extraction based on imaging",
        "Clear recovery instructions and follow-up support",
      ],
    },
    processSteps: [
      {
        title: { ar: "الفحص والتصوير الشعاعي", en: "Exam & imaging" },
        description: {
          ar: "تقييم موضع ضرس العقل والجذور عبر الأشعة المناسبة.",
          en: "Evaluating wisdom tooth position and roots with appropriate X-rays.",
        },
      },
      {
        title: { ar: "خطة الإجراء والتخدير", en: "Procedure & local anesthesia" },
        description: {
          ar: "إزالة الضرس تحت تخدير موضعي بالطريقة المناسبة لحالته.",
          en: "Removing the tooth under local anesthesia using the appropriate technique.",
        },
      },
      {
        title: { ar: "المتابعة والتعافي", en: "Recovery & follow-up" },
        description: {
          ar: "تقديم تعليمات العناية وموعد المراجعة إذا لزم الأمر.",
          en: "Sharing recovery care instructions and scheduling follow-up if needed.",
        },
      },
    ],
    imageUrl: "/images/services/wisdom-tooth-extraction.jpeg",
    active: true,
    order: 11,
  },
  {
    id: "broken-tooth-repair",
    slug: "broken-tooth-repair",
    category: "restorative",
    title: {
      ar: "علاج الأسنان المكسورة أو المتضررة",
      en: "Broken & Damaged Tooth Repair",
    },
    shortDescription: {
      ar: "ترميم السن أو تغطيته بحسب درجة الضرر وتقييم الطبيب.",
      en: "Restoring or covering the tooth depending on the extent of damage and dentist evaluation.",
    },
    fullDescription: {
      ar: "تختلف طرق التعامل مع الأسنان المكسورة أو المتضررة باختلاف عمق الكسر وموقعه. فقد يكفي ترميم بسيط بالحشوة التجميلية، أو قد يحتاج السن إلى علاج عصب وتغطية بتاج لحمايته واستعادة وظيفته، وذلك بعد الفحص والتصوير.",
      en: "Treating a broken or damaged tooth depends on the depth and location of the fracture. A minor chip may only require a composite filling, while deeper damage may need root canal therapy and a protective crown after clinical and X-ray assessment.",
    },
    benefits: {
      ar: [
        "حماية السن المتضرر من تفاقم الكسر أو الحساسية",
        "اختيار الحل الأنسب بين الترميم أو التاج بعد الفحص",
        "استعادة وظيفة المضغ والمظهر المتناسق",
        "الاطمئنان على سلامة العصب والجذر",
      ],
      en: [
        "Protecting the damaged tooth from further fracture or sensitivity",
        "Choosing the right option between a filling or crown after exam",
        "Restoring chewing function and natural appearance",
        "Checking nerve and root health",
      ],
    },
    processSteps: [
      {
        title: { ar: "فحص درجة الضرر", en: "Assessing the damage" },
        description: {
          ar: "فحص السن والأشعة لتحديد عمق الكسر وسلامة العصب.",
          en: "Examining the tooth and X-rays to check fracture depth and nerve health.",
        },
      },
      {
        title: { ar: "العلاج والترميم", en: "Treatment & restoration" },
        description: {
          ar: "تنفيذ الإجراء المناسب سواء حشوة ترميمية أو علاج عصب وتاج.",
          en: "Providing the needed care, from a filling to root canal and crown.",
        },
      },
      {
        title: { ar: "ضبط الإطباق والمتابعة", en: "Bite check & follow-up" },
        description: {
          ar: "التأكد من راحة العضّة وسلامة الترميم.",
          en: "Ensuring a comfortable bite and stable restoration.",
        },
      },
    ],
    imageUrl: "/images/services/broken-tooth-repair.jpeg",
    active: true,
    order: 12,
  },

  /* -------------------------------------------------------------------------- */
  /*                     3. Prosthetics & Tooth Replacement                     */
  /* -------------------------------------------------------------------------- */
  {
    id: "crowns",
    slug: "crowns",
    category: "prosthetics",
    title: {
      ar: "التيجان",
      en: "Dental Crowns",
    },
    shortDescription: {
      ar: "تغطية الأسنان المتضررة أو الضعيفة للمساعدة في استعادة شكلها ووظيفتها.",
      en: "Covering damaged or weakened teeth to help restore their shape and function.",
    },
    fullDescription: {
      ar: "التاج السني هو غطاء يُصمم بدقة ليحيط بالسن المتضرر أو الضعيف، مثل الأسنان التي خضعت لعلاج عصب أو تعاني من حشوات كبيرة أو كسور. يساعد التاج على حماية بنية السن المتبقية واستعادة شكله ووظيفته في المضغ.",
      en: "A dental crown is a custom-made cap that covers a damaged or weakened tooth, such as one with a large filling, fracture, or root canal treatment. It helps protect the remaining tooth structure and restore its shape and chewing function.",
    },
    benefits: {
      ar: [
        "حماية الأسنان الضعيفة من الكسر",
        "استعادة الشكل الطبيعي ووظيفة المضغ",
        "تناسق اللون مع الأسنان المجاورة",
        "تغطية محكمة مصممة حسب قياسات الفم",
      ],
      en: [
        "Protecting weakened teeth from fracture",
        "Restoring natural tooth shape and chewing function",
        "Shade matched to neighboring teeth",
        "Custom fit based on accurate oral impressions",
      ],
    },
    processSteps: [
      {
        title: { ar: "تقييم السن وتحضيره", en: "Tooth assessment & preparation" },
        description: {
          ar: "فحص السن وتحضيره لاستقبال التاج مع أخذ القياسات.",
          en: "Evaluating and preparing the tooth and taking impressions.",
        },
      },
      {
        title: { ar: "التصنيع والتجربة", en: "Fabrication & try-in" },
        description: {
          ar: "تجهيز التاج في المختبر ومطابقة اللون والإطباق.",
          en: "Crafting the crown and checking shade and bite fit.",
        },
      },
      {
        title: { ar: "التثبيت النهائي", en: "Final cementation" },
        description: {
          ar: "تثبيت التاج والتأكد من راحة العضّة وسهولة التنظيف.",
          en: "Securing the crown and confirming bite comfort and hygiene access.",
        },
      },
    ],
    imageUrl: "/images/services/crowns-and-bridges.jpeg",
    featured: true,
    active: true,
    order: 13,
  },
  {
    id: "bridges",
    slug: "bridges",
    category: "prosthetics",
    title: {
      ar: "الجسور",
      en: "Dental Bridges",
    },
    shortDescription: {
      ar: "تعويض سن أو أكثر من الأسنان المفقودة بالاستناد إلى الأسنان المجاورة وفق الخطة العلاجية.",
      en: "Replacing one or more missing teeth by anchoring to adjacent teeth according to the treatment plan.",
    },
    fullDescription: {
      ar: "الجسر السني هو تركيبة ثابتة تُستخدم لتعويض سن مفقود أو أكثر بالاستناد إلى الأسنان المجاورة بعد تقييم قوتها وسلامتها. يساعد الجسر على استعادة القدرة على المضغ ومنع ميلان الأسنان المجاورة نحو الفراغ.",
      en: "A dental bridge is a fixed restoration used to replace one or more missing teeth by anchoring onto neighboring teeth after confirming their strength and health. It helps restore chewing function and prevent adjacent teeth from shifting.",
    },
    benefits: {
      ar: [
        "تعويض ثابت للأسنان المفقودة دون الحاجة لإزالته يومياً",
        "استعادة توازن المضغ والنطق",
        "المساعدة في منع تحرك الأسنان المجاورة",
        "مظهر متناسق مع بقية الأسنان",
      ],
      en: [
        "Fixed replacement for missing teeth without daily removal",
        "Restoring balanced chewing and speech",
        "Helping prevent adjacent teeth from drifting",
        "Natural appearance blended with surrounding teeth",
      ],
    },
    processSteps: [
      {
        title: { ar: "فحص الأسنان الداعمة", en: "Assessing supporting teeth" },
        description: {
          ar: "تقييم صحة الأسنان المجاورة ومدى ملاءمتها لحمل الجسر.",
          en: "Checking neighboring teeth to confirm they can support a bridge.",
        },
      },
      {
        title: { ar: "التحضير وأخذ المقاسات", en: "Preparation & impressions" },
        description: {
          ar: "تحضير الأسنان الداعمة وأخذ المقاسات الدقيقة مع وضع جسر مؤقت.",
          en: "Preparing supporting teeth, taking impressions, and placing a temporary bridge.",
        },
      },
      {
        title: { ar: "تجربة الجسر وتثبيته", en: "Try-in & final placement" },
        description: {
          ar: "التحقق من الملاءمة واللون والإطباق ثم تثبيت الجسر وشرح طرق تنظيفه.",
          en: "Checking fit, shade, and bite before securing and explaining cleaning.",
        },
      },
    ],
    imageUrl: "/images/services/crowns-and-bridges.jpeg",
    active: true,
    order: 14,
  },
  {
    id: "dentures",
    slug: "dentures",
    category: "prosthetics",
    title: {
      ar: "الأطقم المتحركة",
      en: "Removable Dentures",
    },
    shortDescription: {
      ar: "تعويض الأسنان المفقودة بتركيبات متحركة كاملة أو جزئية بحسب الحالة.",
      en: "Replacing missing teeth with full or partial removable prosthetics tailored to your case.",
    },
    fullDescription: {
      ar: "تُستخدم الأطقم المتحركة الكاملة أو الجزئية لتعويض عدة أسنان مفقودة أو جميع الأسنان بطريقة عملية وقابلة للإزالة والتنظيف. نأخذ القياسات بدقة ونراجع نقاط الضغط والعضّة خلال جلسات التجربة لضمان أفضل راحة ممكنة.",
      en: "Complete or partial removable dentures replace several or all missing teeth in a practical, cleanable way. We take careful impressions and check bite and pressure points during try-in visits for optimal comfort.",
    },
    benefits: {
      ar: [
        "تعويض عدة أسنان أو الفك كاملاً بتركيبة قابلة للإزالة",
        "سهولة التنظيف والعناية اليومية خارج الفم",
        "دعم النطق ومظهر الوجه والشفاه",
        "ضبط المقاسات والعضّة عبر جلسات تجربة متدرجة",
      ],
      en: [
        "Replacing multiple teeth or a full arch with a removable option",
        "Easy daily cleaning outside the mouth",
        "Supporting speech and facial lip support",
        "Refined fit and bite through step-by-step try-ins",
      ],
    },
    processSteps: [
      {
        title: { ar: "الفحص وأخذ المقاسات", en: "Exam & impressions" },
        description: {
          ar: "تقييم اللثة والفك وأخذ مقاسات دقيقة لقالب الطقم.",
          en: "Evaluating gums and jaw ridges and taking accurate impressions.",
        },
      },
      {
        title: { ar: "تسجيل العضّة والتجربة", en: "Bite registration & try-in" },
        description: {
          ar: "تجربة الطقم قبل الإنهاء للتأكد من تناسق الأسنان وراحة الإطباق.",
          en: "Trying the wax setup to verify tooth alignment and bite comfort.",
        },
      },
      {
        title: { ar: "التسليم والمتابعة", en: "Delivery & adjustments" },
        description: {
          ar: "تسليم الطقم وتعديله عند وجود أي نقاط احتكاك خلال التكيف.",
          en: "Delivering the denture and adjusting any sore spots during adaptation.",
        },
      },
    ],
    imageUrl: "/images/services/dentures.jpeg",
    active: true,
    order: 15,
  },
  {
    id: "implant-prosthetics",
    slug: "implant-prosthetics",
    category: "prosthetics",
    title: {
      ar: "تركيبات الأسنان على الزرعات",
      en: "Implant-Supported Prosthetics",
    },
    shortDescription: {
      ar: "تعويض الأسنان المفقودة بتركيبات مدعومة بالزرعات السنية بعد تقييم الحالة.",
      en: "Replacing missing teeth with prosthetics supported by dental implants after case evaluation.",
    },
    fullDescription: {
      ar: "تتيح التركيبات على الزرعات تعويض سن واحد أو مجموعة أسنان أو فك كامل بثبات أعلى مقارنة بالتركيبات المتحركة التقليدية، دون الحاجة لبرد الأسنان المجاورة السليمة، وذلك بعد التأكد من جاهزية الزرعات واللثة.",
      en: "Implant-supported prosthetics replace a single tooth, multiple teeth, or a full arch with greater stability than traditional removable options and without altering healthy adjacent teeth, once implant and gum readiness are confirmed.",
    },
    benefits: {
      ar: [
        "ثبات مريح أثناء الكلام والمضغ",
        "عدم الحاجة لتحضير الأسنان المجاورة السليمة",
        "خيارات متنوعة بين التاج الفردي والجسر والأطقم المدعومة",
        "تصميم دقيق يراعي الإطباق وسهولة التنظيف",
      ],
      en: [
        "Reliable stability while speaking and chewing",
        "No need to grind down healthy neighboring teeth",
        "Options ranging from single crowns to bridges and overdentures",
        "Precision design for balanced bite and hygiene access",
      ],
    },
    processSteps: [
      {
        title: { ar: "تقييم الزرعات واللثة", en: "Checking implants & gums" },
        description: {
          ar: "التأكد من التئام الزرعات وسلامة الأنسجة المحيطة قبل أخذ المقاس.",
          en: "Confirming implant integration and healthy surrounding gums.",
        },
      },
      {
        title: { ar: "أخذ المقاسات واختيار اللون", en: "Impressions & shade matching" },
        description: {
          ar: "توثيق موضع الزرعات واختيار الدرجة اللونية المتناسقة.",
          en: "Recording implant positions and selecting a matching shade.",
        },
      },
      {
        title: { ar: "التجربة والتثبيت", en: "Try-in & placement" },
        description: {
          ar: "تثبيت التركيبة وضبط الإطباق وشرح خطوات العناية اليومية.",
          en: "Securing the prosthetic, adjusting the bite, and reviewing daily care.",
        },
      },
    ],
    imageUrl: "/images/services/dental-implants.jpeg",
    active: true,
    order: 16,
  },

  /* -------------------------------------------------------------------------- */
  /*                             4. Dental Implants                             */
  /* -------------------------------------------------------------------------- */
  {
    id: "dental-implants",
    slug: "dental-implants",
    category: "implants",
    title: {
      ar: "زراعة الأسنان",
      en: "Dental Implants",
    },
    shortDescription: {
      ar: "تعويض الأسنان المفقودة بزرعات سنية بعد تقييم صحة الفم والعظم ووضع خطة مناسبة.",
      en: "Replacing missing teeth with dental implants after evaluating oral and bone health and building a tailored plan.",
    },
    fullDescription: {
      ar: "تُعد زراعة الأسنان خياراً علاجياً لتعويض جذر السن المفقود بغرسة طبية توضع في عظم الفك بعد فحص كمية العظم وصحة اللثة والحالة الصحية العامة. وبعد فترة الالتئام المناسبة، تُثبّت التركيبة النهائية لاستعادة الوظيفة والمظهر.",
      en: "Dental implants replace the root of a missing tooth with a medical-grade fixture placed in the jawbone after evaluating bone volume, gum health, and overall medical history. Following appropriate healing, the final restoration is attached to restore function and appearance.",
    },
    benefits: {
      ar: [
        "تعويض جذر السن المفقود دون المساس بالأسنان المجاورة",
        "ثبات عملي أثناء المضغ والتحدث",
        "المساعدة في الحفاظ على عظم الفك في موضع السن المفقود",
        "تخطيط فردي يراعي الحالة الصحية والعظمية للمريض",
      ],
      en: [
        "Replacing the missing root without altering adjacent teeth",
        "Practical stability when chewing and speaking",
        "Helping maintain jawbone support in the missing tooth site",
        "Individualized planning based on bone and medical evaluation",
      ],
    },
    processSteps: [
      {
        title: { ar: "التقييم والتخطيط", en: "Evaluation & planning" },
        description: {
          ar: "فحص الفم والتصوير لتقييم العظم ووضع الخطة العلاجية.",
          en: "Oral exam and imaging to assess bone and plan implant placement.",
        },
      },
      {
        title: { ar: "وضع الزرعة السنية", en: "Implant placement" },
        description: {
          ar: "إجراء دقيق تحت تخدير موضعي وفق الخطة المعتمدة.",
          en: "Precise placement under local anesthesia following the plan.",
        },
      },
      {
        title: { ar: "فترة الالتئام والتركيبة النهائية", en: "Healing & final crown" },
        description: {
          ar: "متابعة التئام العظم مع الزرعة ثم تثبيت التاج أو التركيبة.",
          en: "Allowing bone integration before attaching the final restoration.",
        },
      },
    ],
    imageUrl: "/images/services/dental-implants.jpeg",
    featured: true,
    active: true,
    order: 17,
  },
  {
    id: "implant-restorations",
    slug: "implant-restorations",
    category: "implants",
    title: {
      ar: "التعويضات المدعومة بالزراعة",
      en: "Implant-Supported Restorations",
    },
    shortDescription: {
      ar: "تركيب التيجان أو الجسور أو الأطقم على الزرعات وفق احتياج المريض.",
      en: "Attaching crowns, bridges, or dentures onto implants according to patient needs.",
    },
    fullDescription: {
      ar: "تتيح التعويضات المدعومة بالزراعة استكمال مرحلة الزراعة بتركيب تاج لسن واحد، أو جسر لعدة أسنان مفقودة، أو طقم مدعوم بالزرعات عند فقدان معظم أو جميع الأسنان، وذلك بما يتناسب مع توزيع الزرعات واحتياج المريض.",
      en: "Implant-supported restorations complete the implant process with a single crown, a multi-tooth bridge, or an implant-retained denture for extensive tooth loss, tailored to implant placement and functional needs.",
    },
    benefits: {
      ar: [
        "تنوع الخيارات من تاج مفرد إلى تعويض فك كامل",
        "تحسين الثبات والراحة مقارنة بالأطقم التقليدية",
        "توزيع متوازن لقوى المضغ",
        "تصميم يراعي التناسق الجمالي وسهولة التنظيف",
      ],
      en: [
        "Flexible options from a single crown to full-arch restorations",
        "Improved stability and comfort compared to conventional dentures",
        "Balanced distribution of chewing forces",
        "Designed for natural aesthetics and practical cleaning",
      ],
    },
    processSteps: [
      {
        title: { ar: "تحديد نوع التعويض", en: "Selecting the restoration type" },
        description: {
          ar: "اختيار التاج أو الجسر أو الطقم المناسب لعدد الزرعات وموضعها.",
          en: "Choosing a crown, bridge, or overdenture suited to the implants.",
        },
      },
      {
        title: { ar: "أخذ المقاسات الدقيقة", en: "Precision impressions" },
        description: {
          ar: "نقل موقع الزرعات بدقة لتصميم التعويض في المختبر.",
          en: "Capturing accurate implant positions for lab fabrication.",
        },
      },
      {
        title: { ar: "التثبيت وضبط الإطباق", en: "Placement & bite check" },
        description: {
          ar: "تجربة التعويض وتثبيته والتأكد من توازن العضّة.",
          en: "Fitting, securing, and verifying a balanced bite.",
        },
      },
    ],
    imageUrl: "/images/services/implant-restorations.jpeg",
    active: true,
    order: 18,
  },
  {
    id: "implant-evaluation",
    slug: "implant-evaluation",
    category: "implants",
    title: {
      ar: "تقييم حالات الزراعة",
      en: "Implant Case Evaluation",
    },
    shortDescription: {
      ar: "فحص الحالة ومناقشة الخيارات العلاجية والمدة المتوقعة قبل البدء.",
      en: "Examining your case and discussing treatment options and expected timelines before starting.",
    },
    fullDescription: {
      ar: "تبدأ كل حالة زراعة ناجحة بتقييم شامل يشمل فحص اللثة والأسنان المجاورة، ومراجعة التاريخ الصحي، ودراسة كثافة العظم وارتفاعه بالتصوير المناسب، ثم مناقشة جميع الخيارات المتاحة والمدة الزمنية المتوقعة قبل اتخاذ القرار.",
      en: "Every implant plan begins with a thorough evaluation of gums, adjacent teeth, medical history, and bone volume using appropriate imaging. We then discuss all suitable options and expected timelines clearly before any procedure starts.",
    },
    benefits: {
      ar: [
        "معرفة مدى ملاءمة الزراعة لحالتك قبل أي إجراء",
        "تقييم الحاجة لأي خطوات تمهيدية قبل الزراعة",
        "فهم واضح للمراحل العلاجية والمدة المتوقعة",
        "مناقشة البدائل المتاحة بشفافية وهدوء",
      ],
      en: [
        "Knowing whether implants suit your case before starting",
        "Identifying any preparatory steps needed beforehand",
        "Clear understanding of treatment stages and timelines",
        "Transparent discussion of alternative options",
      ],
    },
    processSteps: [
      {
        title: { ar: "مراجعة التاريخ الصحي والفحص", en: "Health review & exam" },
        description: {
          ar: "التحقق من صحة الفم والحالة الطبية العامة.",
          en: "Reviewing oral health and relevant medical factors.",
        },
      },
      {
        title: { ar: "التصوير ودراسة العظم", en: "Imaging & bone assessment" },
        description: {
          ar: "تقييم أبعاد العظم والأنسجة المحيطة بموضع الزراعة.",
          en: "Assessing bone dimensions and surrounding anatomy.",
        },
      },
      {
        title: { ar: "شرح الخيارات والمدة", en: "Options & timeline discussion" },
        description: {
          ar: "توضيح الخطة المقترحة وعدد الزيارات والجدول الزمني المتوقع.",
          en: "Outlining the proposed plan, visits, and expected timeline.",
        },
      },
    ],
    imageUrl: "/images/services/implant-evaluation.jpeg",
    active: true,
    order: 19,
  },

  /* -------------------------------------------------------------------------- */
  /*                               5. Orthodontics                              */
  /* -------------------------------------------------------------------------- */
  {
    id: "orthodontics",
    slug: "orthodontics",
    category: "orthodontics",
    title: {
      ar: "تقويم الأسنان",
      en: "Orthodontics",
    },
    shortDescription: {
      ar: "تحسين اصطفاف الأسنان والإطباق وفق خطة يضعها أخصائي التقويم.",
      en: "Improving tooth alignment and bite according to a plan created by an orthodontist.",
    },
    fullDescription: {
      ar: "يعالج تقويم الأسنان مشكلات التزاحم أو الفراغات أو عدم تطابق الفكين، مما يسهم في تحسين كفاءة المضغ وتسهيل تنظيف الأسنان وتناسق الابتسامة. يضع أخصائي التقويم خطة مخصصة بعد دراسة الأشعة والمقاسات.",
      en: "Orthodontic treatment addresses crowding, spacing, and bite misalignment, helping improve chewing efficiency, daily cleaning access, and smile harmony. The orthodontist designs a customized plan after studying X-rays and dental records.",
    },
    benefits: {
      ar: [
        "تحسين اصطفاف الأسنان وتوازن الإطباق",
        "تسهيل تنظيف الأسنان والوقاية من تراكم الجير",
        "خيارات متعددة تناسب العمر والحالة",
        "متابعة منتظمة مع أخصائي التقويم",
      ],
      en: [
        "Improving tooth alignment and bite balance",
        "Making daily brushing and flossing easier",
        "Multiple appliance options tailored to age and case",
        "Regular follow-up with the orthodontist",
      ],
    },
    processSteps: [
      {
        title: { ar: "التقييم والأشعة التقويمية", en: "Orthodontic assessment" },
        description: {
          ar: "أخذ الصور والأشعة والمقاسات لدراسة الأسنان والفكين.",
          en: "Taking photos, X-rays, and impressions to study teeth and jaws.",
        },
      },
      {
        title: { ar: "وضع خطة التقويم", en: "Treatment planning" },
        description: {
          ar: "اختيار نوع الجهاز المناسب وشرح المدة المتوقعة.",
          en: "Selecting the suitable appliance and explaining the expected timeline.",
        },
      },
      {
        title: { ar: "المتابعة الدورية", en: "Periodic adjustments" },
        description: {
          ar: "زيارات منتظمة لضبط حركة الأسنان والتأكد من تقدم الخطة.",
          en: "Regular visits to guide tooth movement and monitor progress.",
        },
      },
    ],
    imageUrl: "/images/services/orthodontics.jpeg",
    featured: true,
    active: true,
    order: 20,
  },
  {
    id: "clear-aligners",
    slug: "clear-aligners",
    category: "orthodontics",
    title: {
      ar: "التقويم الشفاف",
      en: "Clear Aligners",
    },
    shortDescription: {
      ar: "قوالب شفافة متتابعة لتحريك الأسنان تدريجياً، بعد تقييم ملاءمتها للحالة.",
      en: "Sequential clear trays that gradually move teeth, following an assessment of suitability for your case.",
    },
    fullDescription: {
      ar: "يعتمد التقويم الشفاف على سلسلة من القوالب الشفافة القابلة للإزالة عند الأكل والتفريش، وتُبدّل وفق جدول محدد لتحريك الأسنان تدريجياً. يحدد أخصائي التقويم مدى ملاءمتها للحالة بعد الفحص السريري والأشعة.",
      en: "Clear aligners use a series of removable transparent trays taken out for eating and brushing, changed on a set schedule to move teeth gradually. The orthodontist determines whether aligners are suitable after clinical and X-ray evaluation.",
    },
    benefits: {
      ar: [
        "مظهر قليل الوضوح أثناء الحديث والابتسام",
        "إمكانية إزالة القوالب عند تناول الطعام وتنظيف الأسنان",
        "تخطيط رقمي متدرج لحركة الأسنان",
        "تقييم مسبق لملاءمة الحالة قبل البدء",
      ],
      en: [
        "Discreet appearance when speaking and smiling",
        "Removable for meals, brushing, and flossing",
        "Step-by-step planned tooth movement",
        "Suitability evaluated beforehand by the orthodontist",
      ],
    },
    processSteps: [
      {
        title: { ar: "فحص ملاءمة الحالة", en: "Suitability check" },
        description: {
          ar: "تقييم الإطباق وتحديد إمكانية العلاج بالتقويم الشفاف.",
          en: "Evaluating your bite to confirm clear aligners are appropriate.",
        },
      },
      {
        title: { ar: "المسح وتصميم القوالب", en: "Scanning & aligner design" },
        description: {
          ar: "أخذ المقاسات وتجهيز سلسلة القوالب المتتابعة.",
          en: "Taking digital scans and preparing the sequence of aligner trays.",
        },
      },
      {
        title: { ar: "الالتزام والمتابعة", en: "Wear & progress checks" },
        description: {
          ar: "ارتداء القوالب وفق الإرشادات وزيارات متابعة دورية.",
          en: "Wearing trays as directed with periodic progress check-ups.",
        },
      },
    ],
    imageUrl: "/images/services/clear-aligners.jpg",
    featured: true,
    active: true,
    order: 21,
  },
  {
    id: "traditional-braces",
    slug: "traditional-braces",
    category: "orthodontics",
    title: {
      ar: "تقويم الأسنان التقليدي",
      en: "Traditional Braces",
    },
    shortDescription: {
      ar: "أجهزة تقويم ثابتة لمعالجة مشكلات اصطفاف الأسنان والإطباق.",
      en: "Fixed orthodontic appliances to address tooth alignment and bite issues.",
    },
    fullDescription: {
      ar: "تُستخدم أجهزة التقويم الثابتة (المعدنية أو الخزفية) لتوجيه حركة الأسنان بدقة في مختلف حالات التزاحم أو البروز أو اضطراب الإطباق. يتم ضبط الأسلاك في زيارات المتابعة الدورية مع تقديم إرشادات العناية والتنظيف حول الحاصرات.",
      en: "Fixed braces (metal or ceramic) guide tooth movement precisely across a wide range of crowding, spacing, and bite cases. Wires are adjusted during regular visits alongside guidance on brushing around brackets.",
    },
    benefits: {
      ar: [
        "فعالية عالية في معالجة الحالات البسيطة والمعقدة",
        "تحكم دقيق في حركة الأسنان واتجاهها",
        "يعمل بشكل مستمر دون الاعتماد على إزالة الجهاز",
        "خيارات حاصرات تناسب احتياج الحالة",
      ],
      en: [
        "Effective for both simple and complex alignment cases",
        "Precise control over tooth movement and rotation",
        "Works continuously without relying on patient removal",
        "Bracket options tailored to clinical needs",
      ],
    },
    processSteps: [
      {
        title: { ar: "دراسة الحالة", en: "Case records & planning" },
        description: {
          ar: "تقييم الأشعة والمقاسات ووضع خطة التقويم الثابت.",
          en: "Reviewing X-rays and records to plan fixed appliance treatment.",
        },
      },
      {
        title: { ar: "تركيب الحاصرات", en: "Placing the braces" },
        description: {
          ar: "تثبيت الحاصرات والأسلاك وشرح طرق تنظيف الأسنان مع التقويم.",
          en: "Bonding brackets and wires and demonstrating hygiene care.",
        },
      },
      {
        title: { ar: "زيارات الشد والمتابعة", en: "Regular adjustment visits" },
        description: {
          ar: "متابعة دورية لضبط الأسلاك وتوجيه حركة الأسنان.",
          en: "Periodic visits to adjust wires and guide alignment.",
        },
      },
    ],
    imageUrl: "/images/services/orthodontics.jpeg",
    active: true,
    order: 22,
  },
  {
    id: "orthodontic-retention",
    slug: "orthodontic-retention",
    category: "orthodontics",
    title: {
      ar: "المتابعة بعد التقويم",
      en: "Post-Orthodontic Follow-up & Retainers",
    },
    shortDescription: {
      ar: "استخدام المثبتات ومتابعة ثبات النتيجة وفق إرشادات الطبيب.",
      en: "Using retainers and monitoring result stability according to the dentist's instructions.",
    },
    fullDescription: {
      ar: "مرحلة التثبيت بعد إزالة التقويم أساسية للحفاظ على اصطفاف الأسنان ومنع عودتها إلى مواضعها السابقة. نجهز المثبت المناسب (ثابتاً أو متحركاً) ونتابع ثبات النتيجة وسلامة المثبت في مواعيد دورية.",
      en: "The retention phase after removing braces or aligners is essential to keep teeth in their new positions and prevent relapse. We provide fixed or removable retainers and monitor both tooth stability and retainer fit during follow-up visits.",
    },
    benefits: {
      ar: [
        "المساعدة في الحفاظ على ثبات الأسنان بعد انتهاء التقويم",
        "اختيار المثبت الثابت أو المتحرك حسب الحالة",
        "فحص سلامة المثبت وتعديله عند الحاجة",
        "إرشادات واضحة لمدة الارتداء وطريقة التنظيف",
      ],
      en: [
        "Helping maintain tooth alignment after orthodontic treatment",
        "Fixed or removable retainer options suited to your case",
        "Checking retainer condition and fit over time",
        "Clear guidance on wear schedule and cleaning",
      ],
    },
    processSteps: [
      {
        title: { ar: "أخذ مقاسات المثبت", en: "Retainer impressions" },
        description: {
          ar: "أخذ المقاس مباشرة بعد إنهاء مرحلة التقويم النشطة.",
          en: "Taking impressions right after completing active tooth movement.",
        },
      },
      {
        title: { ar: "تسليم المثبت والإرشادات", en: "Fitting & wear guidance" },
        description: {
          ar: "تجربة المثبت وتوضيح ساعات الاستخدام وطريقة حفظه وتنظيفه.",
          en: "Fitting the retainer and explaining wear hours and cleaning.",
        },
      },
      {
        title: { ar: "المراجعة الدورية", en: "Periodic check-ups" },
        description: {
          ar: "متابعة ثبات الأسنان والتأكد من سلامة المثبت.",
          en: "Monitoring alignment stability and retainer integrity.",
        },
      },
    ],
    imageUrl: "/images/services/orthodontic-retention.jpeg",
    active: true,
    order: 23,
  },

  /* -------------------------------------------------------------------------- */
  /*                       6. Cosmetic & Smile Dentistry                        */
  /* -------------------------------------------------------------------------- */
  {
    id: "teeth-whitening",
    slug: "teeth-whitening",
    category: "cosmetic",
    title: {
      ar: "تبييض الأسنان",
      en: "Teeth Whitening",
    },
    shortDescription: {
      ar: "إجراءات لتفتيح لون الأسنان وتحسين مظهرها بعد تقييم ملاءمة التبييض للمريض.",
      en: "Procedures to brighten tooth shade and improve appearance after assessing suitability for the patient.",
    },
    fullDescription: {
      ar: "يساعد تبييض الأسنان على تفتيح لون الأسنان الطبيعية وتقليل أثر التصبغات العميقة، وذلك بعد فحص الأسنان واللثة والتأكد من خلوها من التسوس النشط أو الالتهابات. نوضح للمريض الخيار الأنسب سواء في العيادة أو بالمنزل تحت إشراف طبي.",
      en: "Teeth whitening helps lighten the shade of natural teeth and reduce deeper staining after checking that teeth and gums are free from active decay or inflammation. We advise on the most suitable in-office or dentist-supervised at-home option.",
    },
    benefits: {
      ar: [
        "تفتيح لون الأسنان الطبيعية بصورة متدرجة وآمنة",
        "حماية اللثة والأنسجة أثناء الجلسة في العيادة",
        "تقييم مسبق للحساسية وحالة الحشوات الأمامية",
        "إرشادات للحفاظ على النتيجة وتقليل التصبغات",
      ],
      en: [
        "Gradual, safe brightening of natural tooth shade",
        "Gum and soft-tissue protection during in-clinic sessions",
        "Pre-assessment for sensitivity and existing front fillings",
        "Guidance on maintaining shade and minimizing stains",
      ],
    },
    processSteps: [
      {
        title: { ar: "تقييم ملاءمة التبييض", en: "Suitability check" },
        description: {
          ar: "فحص الأسنان واللثة والتأكد من مناسبة التبييض وتنظيف الجير إن لزم.",
          en: "Checking teeth and gums and cleaning tartar beforehand if needed.",
        },
      },
      {
        title: { ar: "تطبيق مادة التبييض", en: "Whitening application" },
        description: {
          ar: "عزل اللثة وتطبيق جل التبييض الطبي وفق البروتوكول المعتمد.",
          en: "Protecting the gums and applying medical whitening gel.",
        },
      },
      {
        title: { ar: "تقييم اللون والإرشادات", en: "Shade review & aftercare" },
        description: {
          ar: "تقديم نصائح التعامل مع أي حساسية مؤقتة والأطعمة الملونة.",
          en: "Sharing tips for temporary sensitivity and stain-causing foods.",
        },
      },
    ],
    imageUrl: "/images/services/teeth-whitening.jpeg",
    featured: true,
    active: true,
    order: 24,
  },
  {
    id: "veneers",
    slug: "veneers",
    category: "cosmetic",
    title: {
      ar: "الفينير وقشور الأسنان التجميلية",
      en: "Veneers & Cosmetic Shells",
    },
    shortDescription: {
      ar: "قشور تستخدم لتحسين مظهر بعض الأسنان، مثل اللون أو الشكل، بعد تقييم الأسنان واللثة.",
      en: "Thin shells used to improve the appearance of select teeth, such as color or shape, after evaluating teeth and gums.",
    },
    fullDescription: {
      ar: "الفينير هو قشور رقيقة تُصمم لتحسين شكل أو لون أو تناسق بعض الأسنان الأمامية عند وجود تصبغات لا تستجيب للتبييض أو تآكل أو تفاوت في الشكل. يقيّم الطبيب صحة المينا واللثة والإطباق قبل تحديد ملاءمة القشور للحالة.",
      en: "Veneers are thin custom shells designed to enhance the shape, shade, or symmetry of select front teeth with stubborn discoloration, wear, or shape irregularities. The dentist evaluates enamel thickness, gums, and bite before recommending veneers.",
    },
    benefits: {
      ar: [
        "تحسين لون وشكل الأسنان الأمامية بتناسق طبيعي",
        "تخطيط يراعي ملامح الوجه ولون الأسنان المناسب",
        "تقييم دقيق للثة والإطباق قبل البدء",
        "إمكانية معاينة الشكل المبدئي ومناقشته",
      ],
      en: [
        "Enhancing front tooth shade and shape with natural harmony",
        "Planned around facial features and natural tooth tones",
        "Careful gum and bite evaluation before starting",
        "Opportunity to preview and discuss the design",
      ],
    },
    processSteps: [
      {
        title: { ar: "التقييم وتحديد الخطة", en: "Evaluation & planning" },
        description: {
          ar: "فحص الأسنان واللثة ومناقشة التوقعات والخيارات المناسبة.",
          en: "Evaluating teeth and gums and discussing expectations and options.",
        },
      },
      {
        title: { ar: "التحضير وأخذ المقاسات", en: "Preparation & impressions" },
        description: {
          ar: "تحضير محافظ للأسنان بحسب الحاجة وأخذ المقاسات الدقيقة.",
          en: "Conservative tooth preparation when needed and precise impressions.",
        },
      },
      {
        title: { ar: "التجربة والتثبيت", en: "Try-in & bonding" },
        description: {
          ar: "فحص اللون والشكل والإطباق ثم تثبيت القشور بعناية.",
          en: "Checking shade, shape, and bite before carefully bonding.",
        },
      },
    ],
    imageUrl: "/images/services/veneers.jpeg",
    featured: true,
    active: true,
    order: 25,
  },
  {
    id: "hollywood-smile",
    slug: "hollywood-smile",
    category: "cosmetic",
    title: {
      ar: "ابتسامة هوليوود",
      en: "Hollywood Smile",
    },
    shortDescription: {
      ar: "تصميم تجميلي للابتسامة قد يشمل الفينير أو قشور الأسنان أو خيارات تجميلية أخرى؛ يحدد الطبيب الخطة المناسبة بعد فحص الأسنان ومناقشة توقعات المريض.",
      en: "A cosmetic smile plan that may include veneers, cosmetic shells, or other aesthetic options; the dentist determines the right plan after examining your teeth and discussing your expectations.",
    },
    fullDescription: {
      ar: "ابتسامة هوليوود ليست إجراءً واحداً ثابتاً للجميع، بل خطة تجميلية متكاملة تُصمم بحسب صحة الأسنان واللثة وتوقعات المريض. قد تتضمن الفينير أو قشور الأسنان أو التبييض أو تعديل اللثة أو التقويم المسبق، ويحدد الطبيب الأنسب بعد الفحص الشامل.",
      en: "A Hollywood Smile is not a single one-size-fits-all procedure, but a tailored cosmetic plan shaped by your teeth, gums, and goals. Depending on the evaluation, it may involve veneers, whitening, minor contouring, or preliminary alignment.",
    },
    benefits: {
      ar: [
        "خطة تجميلية مخصصة حسب حالة الفم وتوقعات المريض",
        "معالجة صحة الأسنان واللثة أولاً قبل أي إجراء تجميلي",
        "دمج الخيارات التجميلية الأنسب دون مبالغة أو تحضير غير مبرر",
        "مناقشة واضحة للون والشكل والنتيجة المتوقعة",
      ],
      en: [
        "Tailored cosmetic plan based on oral health and goals",
        "Addressing gum and tooth health first before aesthetics",
        "Combining only the needed cosmetic options without overtreatment",
        "Clear discussion of shade, shape, and realistic outcomes",
      ],
    },
    processSteps: [
      {
        title: { ar: "الفحص الشامل ومناقشة التوقعات", en: "Exam & goal discussion" },
        description: {
          ar: "تقييم الأسنان واللثة والإطباق وفهم الشكل الذي يفضله المريض.",
          en: "Evaluating teeth, gums, and bite while discussing your aesthetic goals.",
        },
      },
      {
        title: { ar: "وضع الخطة التجميلية", en: "Building the cosmetic plan" },
        description: {
          ar: "تحديد الإجراءات المناسبة سواء قشور أو تبييض أو حشوات تجميلية.",
          en: "Selecting the right procedures, whether veneers, whitening, or bonding.",
        },
      },
      {
        title: { ar: "التنفيذ والمتابعة", en: "Execution & follow-up" },
        description: {
          ar: "تطبيق الخطة خطوة بخطوة مع مراجعة التناسق وراحة الإطباق.",
          en: "Completing each step while checking harmony and bite comfort.",
        },
      },
    ],
    imageUrl: "/images/services/hollywood-smile.jpeg",
    featured: true,
    active: true,
    order: 26,
  },
  {
    id: "cosmetic-fillings",
    slug: "cosmetic-fillings",
    category: "cosmetic",
    title: {
      ar: "الحشوات التجميلية",
      en: "Cosmetic Fillings",
    },
    shortDescription: {
      ar: "ترميم الأسنان بمواد بلون قريب من لون الأسنان الطبيعية لتحسين الشكل والوظيفة.",
      en: "Restoring teeth using tooth-colored materials closely matched to natural teeth to improve shape and function.",
    },
    fullDescription: {
      ar: "تُستخدم الحشوات التجميلية (الكمبوزت) لترميم التسوس أو الكسور البسيطة أو استبدال حشوات قديمة بلون داكن، مع اختيار درجة لونية قريبة من لون السن الطبيعي لتندمج بشكل متناسق وتعيد للسن وظيفته.",
      en: "Tooth-colored composite fillings restore decay, small chips, or worn older fillings using a shade closely matched to your natural enamel, blending seamlessly while restoring function.",
    },
    benefits: {
      ar: [
        "لون متقارب مع لون الأسنان الطبيعية",
        "إجراء محافظ يحافظ على بنية السن السليمة",
        "مناسب للأسنان الأمامية والخلفية",
        "تعديل الشكل أو إغلاق التآكلات الطفيفة",
      ],
      en: [
        "Shade matched closely to natural teeth",
        "Conservative approach preserving healthy tooth structure",
        "Suitable for both front and back teeth",
        "Useful for restoring minor wear or chips",
      ],
    },
    processSteps: [
      {
        title: { ar: "اختيار اللون وتحضير السن", en: "Shade selection & prep" },
        description: {
          ar: "مطابقة درجة اللون وتنظيف السن أو إزالة الحشوة القديمة.",
          en: "Matching the natural shade and cleaning the area.",
        },
      },
      {
        title: { ar: "تطبيق الحشوة وتشكيلها", en: "Layering & shaping" },
        description: {
          ar: "بناء الحشوة التجميلية وتشكيلها بما يتوافق مع تشريح السن.",
          en: "Applying and sculpting the composite to match natural anatomy.",
        },
      },
      {
        title: { ar: "التلميع وضبط الإطباق", en: "Polishing & bite check" },
        description: {
          ar: "تلميع الحشوة لتعطي نعومة ولمعاناً قريباً من المينا الطبيعية.",
          en: "Polishing for a smooth finish and checking bite comfort.",
        },
      },
    ],
    imageUrl: "/images/services/dental-fillings.jpg",
    active: true,
    order: 27,
  },
  {
    id: "tooth-reshaping",
    slug: "tooth-reshaping",
    category: "cosmetic",
    title: {
      ar: "إعادة تشكيل وتجميل الأسنان",
      en: "Tooth Reshaping & Contouring",
    },
    shortDescription: {
      ar: "تحسين بعض تفاصيل شكل الأسنان أو حوافها بإجراءات يحددها الطبيب بحسب الحالة.",
      en: "Refining minor tooth shape or edge details using procedures chosen by the dentist based on your case.",
    },
    fullDescription: {
      ar: "تُجرى إعادة تشكيل الأسنان لتعديل حواف غير منتظمة أو تفاوت بسيط في الطول أو تشققات سطحية خفيفة، إما بتنعيم بسيط للمينا أو بإضافة مادة تجميلية، وذلك بعد التأكد من كفاية سماكة المينا وسلامة الإطباق.",
      en: "Tooth reshaping refines uneven edges, minor length differences, or small surface chips through gentle enamel smoothing or composite addition, after verifying adequate enamel thickness and bite balance.",
    },
    benefits: {
      ar: [
        "تحسين تناسق حواف الأسنان الأمامية",
        "إجراء بسيط ومحافظ للحالات المناسبة",
        "تنعيم الحواف الخشنة أو المتآكلة",
        "تقييم مسبق لسماكة المينا وحساسية الأسنان",
      ],
      en: [
        "Improving symmetry of front tooth edges",
        "Simple, conservative option for suitable cases",
        "Smoothing rough or chipped edges",
        "Pre-evaluation of enamel thickness and sensitivity",
      ],
    },
    processSteps: [
      {
        title: { ar: "فحص المينا والإطباق", en: "Enamel & bite check" },
        description: {
          ar: "تقييم الحواف وسماكة المينا لتحديد الإجراء الأنسب.",
          en: "Assessing edges and enamel thickness to choose the best method.",
        },
      },
      {
        title: { ar: "التعديل أو الإضافة التجميلية", en: "Contouring or bonding" },
        description: {
          ar: "تعديل الشكل بدقة متناهية للحفاظ على بنية السن.",
          en: "Carefully refining the contour while preserving tooth structure.",
        },
      },
      {
        title: { ar: "التلميع النهائي", en: "Final polishing" },
        description: {
          ar: "تنعيم السطح والتأكد من راحة الإطباق.",
          en: "Polishing the surface and checking bite comfort.",
        },
      },
    ],
    imageUrl: "/images/services/smile-design.jpg",
    active: true,
    order: 28,
  },
  {
    id: "gap-closure",
    slug: "gap-closure",
    category: "cosmetic",
    title: {
      ar: "إغلاق الفراغات بين الأسنان",
      en: "Gap Closure",
    },
    shortDescription: {
      ar: "معالجة الفراغات بخيارات تجميلية أو تقويمية يحددها الطبيب.",
      en: "Addressing gaps between teeth using cosmetic or orthodontic options determined by the dentist.",
    },
    fullDescription: {
      ar: "يمكن التعامل مع الفراغات بين الأسنان بعدة طرق حسب حجم الفراغ وسببه، فقد يكون التقويم هو الأنسب لتحريك الأسنان إلى مواضعها، أو قد تكفي الحشوات التجميلية أو القشور التجميلية لإغلاق الفراغ بتناسق مدروس.",
      en: "Spaces between teeth can be managed in several ways depending on gap size and cause—ranging from orthodontic alignment to conservative composite bonding or veneers—selected after a careful exam.",
    },
    benefits: {
      ar: [
        "اختيار الحل الأنسب بين التقويم أو الترميم التجميلي",
        "تحسين تناسق عرض الأسنان وتوزيعها",
        "نتيجة طبيعية تراعي شكل اللثة والإطباق",
        "الحفاظ على بنية الأسنان قدر الإمكان",
      ],
      en: [
        "Choosing the right approach between orthodontics or cosmetic bonding",
        "Improving tooth proportion and spacing harmony",
        "Natural-looking results respecting gum contours and bite",
        "Preserving natural tooth structure whenever possible",
      ],
    },
    processSteps: [
      {
        title: { ar: "تقييم سبب الفراغ وحجمه", en: "Assessing gap size & cause" },
        description: {
          ar: "فحص الأسنان واللثة والإطباق لتحديد الخيار الأنسب.",
          en: "Examining teeth, gums, and bite to select the best approach.",
        },
      },
      {
        title: { ar: "تنفيذ الخطة المختارة", en: "Performing the chosen option" },
        description: {
          ar: "إغلاق الفراغ بالتقويم أو الحشوة التجميلية أو القشور.",
          en: "Closing the space via orthodontics, bonding, or veneers.",
        },
      },
      {
        title: { ar: "المراجعة والمتابعة", en: "Review & follow-up" },
        description: {
          ar: "التأكد من تناسق الشكل وسهولة التنظيف بالخيط.",
          en: "Checking symmetry and confirming comfortable flossing access.",
        },
      },
    ],
    imageUrl: "/images/services/gap-closure.jpeg",
    active: true,
    order: 29,
  },
  {
    id: "smile-design",
    slug: "smile-design",
    category: "cosmetic",
    title: {
      ar: "تصميم الابتسامة",
      en: "Smile Design",
    },
    shortDescription: {
      ar: "دراسة شكل الأسنان وتناسقها مع الابتسامة ومناقشة الخيارات العلاجية قبل البدء.",
      en: "Studying tooth shape and harmony with your smile and discussing treatment options before starting.",
    },
    fullDescription: {
      ar: "يركز تصميم الابتسامة على دراسة تناسب طول الأسنان وعرضها ولونها مع الشفاه وخط الابتسامة قبل البدء بأي علاج، مما يمنح المريض تصوراً واضحاً للخيارات المتاحة ويتيح مناقشة التعديلات المطلوبة بهدوء.",
      en: "Smile design focuses on studying tooth proportions, alignment, and shade in harmony with your lips and smile line before treatment begins, giving you a clear picture of options and space to refine preferences.",
    },
    benefits: {
      ar: [
        "رؤية أوضح للخطة التجميلية قبل بدء الإجراءات",
        "مراعاة تناسق الأسنان مع الشفاه وملامح الوجه",
        "مناقشة التفضيلات الشخصية للون والشكل",
        "تحديد الخطوات العلاجية اللازمة بدقة",
      ],
      en: [
        "A clearer preview of your cosmetic plan before starting",
        "Balancing tooth proportions with lips and facial features",
        "Discussing personal preferences for shade and shape",
        "Mapping out only the necessary treatment steps",
      ],
    },
    processSteps: [
      {
        title: { ar: "التصوير ودراسة الابتسامة", en: "Photos & smile analysis" },
        description: {
          ar: "توثيق الابتسامة ودراسة نسب الأسنان واللثة.",
          en: "Capturing photos and analyzing tooth and gum proportions.",
        },
      },
      {
        title: { ar: "تحديد التصميم المبدئي", en: "Drafting the smile plan" },
        description: {
          ar: "مناقشة الشكل واللون المقترحين مع المريض.",
          en: "Reviewing proposed tooth shapes and shades together.",
        },
      },
      {
        title: { ar: "البدء بالخطة العلاجية", en: "Starting the treatment" },
        description: {
          ar: "تنفيذ الإجراءات المتفق عليها وفق تسلسل واضح.",
          en: "Carrying out the agreed steps in a clear sequence.",
        },
      },
    ],
    imageUrl: "/images/services/smile-design.jpeg",
    featured: true,
    active: true,
    order: 30,
  },
  {
    id: "cosmetic-crowns",
    slug: "cosmetic-crowns",
    category: "cosmetic",
    title: {
      ar: "التيجان التجميلية",
      en: "Cosmetic Crowns",
    },
    shortDescription: {
      ar: "ترميم الأسنان بتيجان تراعي الوظيفة والمظهر وفق تقييم الطبيب.",
      en: "Restoring teeth with crowns that balance function and aesthetics based on the dentist's evaluation.",
    },
    fullDescription: {
      ar: "تجمع التيجان التجميلية (مثل الزيركون أو الإيماكس بحسب موضع السن) بين حماية السن المتضرر والمظهر الطبيعي المتناسق مع بقية الأسنان، ويحدد الطبيب نوع المادة الأنسب بناءً على موقع السن وقوة الإطباق.",
      en: "Cosmetic crowns (such as zirconia or lithium disilicate depending on tooth location) combine protection for a damaged tooth with natural aesthetics. The dentist selects the most suitable material based on tooth position and bite forces.",
    },
    benefits: {
      ar: [
        "حماية الأسنان المتضررة بمظهر قريب من الطبيعي",
        "اختيار نوع الخزف الأنسب لموضع السن والإطباق",
        "تناسق لوني مع الأسنان المجاورة",
        "استعادة وظيفة المضغ بثبات مريح",
      ],
      en: [
        "Protecting damaged teeth with a natural-looking finish",
        "Ceramic material chosen for tooth location and bite forces",
        "Shade matched to adjacent teeth",
        "Restoring comfortable chewing function",
      ],
    },
    processSteps: [
      {
        title: { ar: "التقييم واختيار المادة", en: "Evaluation & material choice" },
        description: {
          ar: "فحص السن واختيار نوع التاج التجميلي المناسب للحالة.",
          en: "Examining the tooth and selecting the right ceramic type.",
        },
      },
      {
        title: { ar: "التحضير وأخذ المقاسات", en: "Prep & impressions" },
        description: {
          ar: "تحضير السن وأخذ المقاس وتحديد الدرجة اللونية.",
          en: "Preparing the tooth, taking impressions, and matching shade.",
        },
      },
      {
        title: { ar: "التجربة والتثبيت", en: "Try-in & cementation" },
        description: {
          ar: "التأكد من الشكل واللون والإطباق قبل التثبيت النهائي.",
          en: "Verifying shape, shade, and bite before final placement.",
        },
      },
    ],
    imageUrl: "/images/services/crowns-and-bridges.jpeg",
    active: true,
    order: 31,
  },

  /* -------------------------------------------------------------------------- */
  /*                           7. Pediatric Dentistry                           */
  /* -------------------------------------------------------------------------- */
  {
    id: "pediatric-dentistry",
    slug: "pediatric-dentistry",
    category: "pediatric",
    title: {
      ar: "فحص أسنان الأطفال",
      en: "Pediatric Dental Exam",
    },
    shortDescription: {
      ar: "متابعة صحة الأسنان ونموها وتقديم الإرشادات الوقائية المناسبة.",
      en: "Monitoring dental health and growth while providing age-appropriate preventive guidance.",
    },
    fullDescription: {
      ar: "تهدف زيارات فحص أسنان الأطفال إلى بناء علاقة مريحة بين الطفل وعيادة الأسنان، ومتابعة صحة الأسنان اللبنية والدائمة ونموها، وتقديم إرشادات التغذية والتفريش المناسبة لعمر الطفل.",
      en: "Pediatric dental check-ups help build a calm, positive relationship with the dental clinic while monitoring the health and development of primary and permanent teeth and sharing age-appropriate brushing and nutrition guidance.",
    },
    benefits: {
      ar: [
        "تهيئة الطفل لتجربة عيادة هادئة ومطمئنة",
        "اكتشاف التسوس المبكر في الأسنان اللبنية والدائمة",
        "متابعة انتظام بزوغ الأسنان ونمو الفكين",
        "إرشادات عملية للوالدين حول العناية اليومية",
      ],
      en: [
        "Helping children feel calm and comfortable at the clinic",
        "Early detection of decay in primary and permanent teeth",
        "Monitoring tooth eruption and jaw development",
        "Practical daily care guidance for parents",
      ],
    },
    processSteps: [
      {
        title: { ar: "ترحيب وتهيئة الطفل", en: "Gentle welcome" },
        description: {
          ar: "التحدث مع الطفل بأسلوب لطيف وبسيط قبل الفحص.",
          en: "Introducing the clinic in a calm, child-friendly way.",
        },
      },
      {
        title: { ar: "فحص الأسنان واللثة", en: "Teeth & gum check" },
        description: {
          ar: "فحص الأسنان اللبنية والدائمة واللثة وتقييم النظافة.",
          en: "Checking primary and permanent teeth, gums, and hygiene.",
        },
      },
      {
        title: { ar: "إرشادات للوالدين", en: "Parent guidance" },
        description: {
          ar: "مشاركة توصيات التفريش والعناية وموعد المراجعة القادم.",
          en: "Sharing brushing tips, preventive advice, and next visit timing.",
        },
      },
    ],
    imageUrl: "/images/services/pediatric-dentistry.jpeg",
    featured: true,
    active: true,
    order: 32,
  },
  {
    id: "pediatric-decay-treatment",
    slug: "pediatric-decay-treatment",
    category: "pediatric",
    title: {
      ar: "علاج تسوس الأسنان اللبنية والدائمة",
      en: "Primary & Permanent Tooth Decay Treatment",
    },
    shortDescription: {
      ar: "اختيار العلاج المناسب لعمر الطفل وحالة السن.",
      en: "Choosing the appropriate treatment based on the child's age and tooth condition.",
    },
    fullDescription: {
      ar: "تؤدي الأسنان اللبنية دوراً مهماً في المضغ والنطق وحفظ المسافة للأسنان الدائمة، لذلك فإن علاج تسوسها مهم بقدر أهمية علاج الأسنان الدائمة. نختار العلاج المناسب لعمر الطفل ومرحلة السن وحالته.",
      en: "Primary teeth play an essential role in chewing, speech, and holding space for permanent teeth, making it important to treat decay early. We tailor treatment to your child's age, cooperation, and the condition of the tooth.",
    },
    benefits: {
      ar: [
        "حماية السن اللبني حتى موعد تبديله الطبيعي",
        "تخفيف الألم ومنع وصول الالتهاب للسن الدائم",
        "أسلوب لطيف يراعي عمر الطفل وراحته",
        "خيارات علاجية مناسبة لحالة كل سن",
      ],
      en: [
        "Preserving primary teeth until natural exfoliation",
        "Relieving discomfort and protecting developing permanent teeth",
        "Gentle approach tailored to the child's age",
        "Treatment choices suited to each tooth's condition",
      ],
    },
    processSteps: [
      {
        title: { ar: "تقييم السن وعمر الطفل", en: "Assessing tooth & age" },
        description: {
          ar: "فحص مدى عمق التسوس وتحديد الخطة الأنسب للطفل.",
          en: "Evaluating decay depth and choosing a child-friendly plan.",
        },
      },
      {
        title: { ar: "العلاج اللطيف للسن", en: "Gentle treatment" },
        description: {
          ar: "تنظيف التسوس وترميم السن بما يناسب حالته.",
          en: "Removing decay and restoring the tooth appropriately.",
        },
      },
      {
        title: { ar: "الوقاية والمتابعة", en: "Prevention & follow-up" },
        description: {
          ar: "تقديم نصائح لمنع تكرار التسوس ومتابعة السن.",
          en: "Sharing tips to prevent future decay and scheduling follow-ups.",
        },
      },
    ],
    imageUrl: "/images/services/pediatric-decay-treatment.jpeg",
    active: true,
    order: 33,
  },
  {
    id: "pediatric-prevention",
    slug: "pediatric-prevention",
    category: "pediatric",
    title: {
      ar: "إجراءات الوقاية للأطفال",
      en: "Pediatric Preventive Care",
    },
    shortDescription: {
      ar: "مثل الفلورايد وسد الشقوق عند توصية الطبيب بذلك.",
      en: "Such as fluoride application and dental sealants when recommended by the dentist.",
    },
    fullDescription: {
      ar: "تساعد الإجراءات الوقائية للأطفال على تقليل فرص حدوث التسوس في المراحل العمرية المبكرة، وتشمل جلسات التنظيف اللطيفة، وتطبيق الفلورايد الموضعي، ومواد سد الشقوق للأضراس الدائمة عند توصية الطبيب.",
      en: "Preventive care for children helps lower cavity risk during early years through gentle cleanings, topical fluoride applications, and dental sealants on emerging permanent molars when recommended by the dentist.",
    },
    benefits: {
      ar: [
        "تقوية مينا أسنان الأطفال ضد التسوس",
        "حماية الأخاديد العميقة في الأضراس الدائمة الجديدة",
        "إجراءات بسيطة وسريعة دون ألم",
        "تعويد الطفل على الزيارات الوقائية الدورية",
      ],
      en: [
        "Strengthening children's enamel against cavities",
        "Protecting deep grooves on newly erupted permanent molars",
        "Quick, painless in-clinic preventive steps",
        "Building positive habits around routine dental visits",
      ],
    },
    processSteps: [
      {
        title: { ar: "تقييم قابلية التسوس", en: "Cavity risk check" },
        description: {
          ar: "تحديد الإجراءات الوقائية المناسبة لعمر الطفل وأسنانه.",
          en: "Identifying preventive steps suited to the child's age and teeth.",
        },
      },
      {
        title: { ar: "تطبيق الإجراء الوقائي", en: "Preventive application" },
        description: {
          ar: "تنظيف لطيف ووضع الفلورايد أو مادة سد الشقوق حسب الحاجة.",
          en: "Gentle cleaning followed by fluoride or sealants as indicated.",
        },
      },
      {
        title: { ar: "توصيات العناية المنزلية", en: "Home care tips" },
        description: {
          ar: "توجيه الأهل حول كمية المعجون المناسبة وروتين التفريش.",
          en: "Guiding parents on toothpaste amount and brushing routine.",
        },
      },
    ],
    imageUrl: "/images/services/pediatric-prevention.jpeg",
    active: true,
    order: 34,
  },
  {
    id: "dental-growth-monitoring",
    slug: "dental-growth-monitoring",
    category: "pediatric",
    title: {
      ar: "متابعة نمو الأسنان",
      en: "Dental Growth & Eruption Monitoring",
    },
    shortDescription: {
      ar: "تقييم بزوغ الأسنان وتطورها وإحالة الحالة للتخصص المناسب عند الحاجة.",
      en: "Evaluating tooth eruption and development, and referring to the appropriate specialist when needed.",
    },
    fullDescription: {
      ar: "تتيح المتابعة الدورية لنمو أسنان الطفل مراقبة تساقط الأسنان اللبنية وبزوغ الأسنان الدائمة وتناسق الفكين. وعند ملاحظة تأخر في البزوغ أو ضيق في المساحة أو خلل في الإطباق، يتم توجيه الحالة للتخصص المناسب في الوقت الملائم.",
      en: "Regular monitoring tracks how primary teeth shed, permanent teeth erupt, and jaws develop. If delayed eruption, crowding, or bite issues appear, we refer the child to the appropriate specialist at the right time.",
    },
    benefits: {
      ar: [
        "متابعة ترتيب وتوقيت بزوغ الأسنان الدائمة",
        "رصد علامات التزاحم أو خلل الإطباق مبكراً",
        "حفظ المسافة عند الفقد المبكر للأسنان اللبنية عند الحاجة",
        "التنسيق مع أخصائي التقويم في الوقت المناسب",
      ],
      en: [
        "Tracking eruption timing and alignment of permanent teeth",
        "Spotting early signs of crowding or bite concerns",
        "Space maintenance if a primary tooth is lost early when needed",
        "Timely coordination with an orthodontist when indicated",
      ],
    },
    processSteps: [
      {
        title: { ar: "فحص البزوغ والإطباق", en: "Eruption & bite check" },
        description: {
          ar: "تقييم الأسنان البازغة والمساحات المتاحة في الفكين.",
          en: "Checking erupting teeth and available jaw space.",
        },
      },
      {
        title: { ar: "تصوير عند الحاجة", en: "Imaging if needed" },
        description: {
          ar: "التأكد من وجود الأسنان الدائمة ومسار بزوغها إذا استدعت الحالة.",
          en: "Confirming permanent tooth position and path when clinically needed.",
        },
      },
      {
        title: { ar: "المتابعة أو التحويل", en: "Monitoring or referral" },
        description: {
          ar: "تحديد موعد المراجعة القادمة أو التنسيق مع أخصائي التقويم.",
          en: "Scheduling the next check-up or coordinating specialist care.",
        },
      },
    ],
    imageUrl: "/images/services/dental-growth-monitoring.jpeg",
    active: true,
    order: 35,
  },
];
