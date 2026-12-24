import type { Service } from "@/types";

/**
 * Dental services shown across the site.
 * TODO: replace content — confirm treatments, step descriptions and benefits with
 * the medical team (no prices are shown anywhere on the site).
 */
export const seedServices: Service[] = [
  {
    id: "exam-and-diagnosis",
    slug: "exam-and-diagnosis",
    category: "prevention",
    title: {
      ar: "الفحص والتشخيص الشامل",
      en: "Comprehensive Exam & Diagnosis",
    },
    shortDescription: {
      ar: "فحص دقيق للفم والأسنان مع خطة علاجية واضحة تبدأ من فهم احتياجك.",
      en: "A thorough exam of your mouth and teeth, leading to a clear plan built around your needs.",
    },
    fullDescription: {
      ar: "في أول زيارة نمنحك وقتاً كافياً للاستماع إلى ما يشغلك، ثم نجري فحصاً شاملاً للأسنان واللثة والمفصل والفم، مع صور أشعة عند الحاجة. بعدها نشرح لك النتائج والخيارات المتاحة بلغة واضحة، ونضع خطة علاجية مرتبة حسب الأولوية تناسب وقتك وميزانيتك.",
      en: "Your first visit starts with time to listen to your concerns, followed by a thorough exam of your teeth, gums, jaw joint and soft tissues, with imaging when needed. We then explain our findings and your options in plain language and lay out a prioritized treatment plan that fits your time and budget.",
    },
    benefits: {
      ar: [
        "تشخيص مبكر للمشكلات قبل أن تتفاقم",
        "فهم واضح لحالة فمك وخيارات العلاج المتاحة",
        "خطة علاجية مرتبة حسب الأولوية والاحتياج",
        "فرصة لمناقشة كل أسئلتك ومخاوفك بهدوء",
      ],
      en: [
        "Early detection of problems before they worsen",
        "A clear understanding of your oral health and treatment options",
        "A treatment plan prioritized around what you need most",
        "Time to discuss every question and concern at ease",
      ],
    },
    processSteps: [
      {
        title: { ar: "الاستماع والتاريخ الطبي", en: "Listening & medical history" },
        description: {
          ar: "نتعرف عليك وعلى تاريخك الصحي وما يزعجك حالياً.",
          en: "We get to know you, your health history and what is bothering you now.",
        },
      },
      {
        title: { ar: "الفحص الشامل", en: "Comprehensive exam" },
        description: {
          ar: "فحص الأسنان واللثة والإطباق ومفصل الفك.",
          en: "Checking your teeth, gums, bite and jaw joint.",
        },
      },
      {
        title: { ar: "أشعة تشخيصية عند الحاجة", en: "Imaging when needed" },
        description: {
          ar: "صور أشعة دقيقة تساعد على كشف ما لا يظهر بالفحص السريري.",
          en: "Precise imaging that reveals what a visual exam cannot.",
        },
      },
      {
        title: { ar: "شرح الخطة والاتفاق على الخطوات", en: "Explaining the plan" },
        description: {
          ar: "نوضح الخيارات والمدة المتوقعة ونبدأ بالخطوة الأولى معاً.",
          en: "We explain options and timelines, then agree on the first step together.",
        },
      },
    ],
    imageUrl: "/images/services/exam-and-diagnosis.jpg",
    featured: true,
    active: true,
    order: 1,
  },
  {
    id: "teeth-cleaning",
    slug: "teeth-cleaning",
    category: "prevention",
    title: {
      ar: "تنظيف الأسنان والتلميع",
      en: "Professional Cleaning & Polishing",
    },
    shortDescription: {
      ar: "إزالة الجير والبلاك وتلميع الأسنان لابتسامة أنظف ولثة أكثر صحة.",
      en: "Removing tartar and plaque and polishing your teeth for a cleaner smile and healthier gums.",
    },
    fullDescription: {
      ar: "التنظيف الدوري يزيل طبقة البلاك والجير المتراكمة التي لا تستطيع الفرشاة الوصول إليها، خصوصاً قرب اللثة وبين الأسنان. تستخدم الجلسة أجهزة موجات فوق صوتية وأدوات دقيقة، ثم تُلمّع الأسنان ونعلّمك الطريقة الصحيحة للعناية اليومية بالفرشاة والخيط.",
      en: "Regular cleaning removes plaque and tartar that a toothbrush simply cannot reach, especially near the gums and between teeth. The session uses gentle ultrasonic scaling and fine hand instruments, followed by polishing and practical coaching on daily brushing and flossing.",
    },
    benefits: {
      ar: [
        "لثة أكثر صحة وانخفاض الالتهاب والنزيف",
        "نفس أنقى وابتسامة أكثر إشراقاً",
        "إزالة البقع السطحية مثل آثار القهوة والشاي",
        "الكشف المبكر عن التسوس ومشاكل اللثة",
      ],
      en: [
        "Healthier gums with less inflammation and bleeding",
        "Fresher breath and a visibly brighter smile",
        "Removal of surface stains from coffee and tea",
        "Early detection of decay and gum problems",
      ],
    },
    processSteps: [
      {
        title: { ar: "فحص اللثة والأسنان", en: "Examining teeth & gums" },
        description: {
          ar: "نقيّم حالة اللثة ومواضع تراكم الجير قبل البدء.",
          en: "We assess your gums and where tartar has built up before starting.",
        },
      },
      {
        title: { ar: "إزالة الجير بالموجات فوق الصوتية", en: "Ultrasonic scaling" },
        description: {
          ar: "إزالة الرواسب الصلبة بلطف ودقة حول الأسنان وتحت خط اللثة.",
          en: "Gently and precisely removing hardened deposits around the teeth and below the gumline.",
        },
      },
      {
        title: { ar: "تنظيف ما بين الأسنان", en: "Cleaning between teeth" },
        description: {
          ar: "تنظيف الفراغات بين الأسنان لإزالة البلاك المتبقي.",
          en: "Cleaning the spaces between teeth to clear the remaining plaque.",
        },
      },
      {
        title: { ar: "التلميع وتعليمات العناية", en: "Polishing & home-care tips" },
        description: {
          ar: "تلميع نهائي لأسطح الأسنان مع نصائح يومية مناسبة لك.",
          en: "A final polish for smooth surfaces, plus daily care tips tailored to you.",
        },
      },
    ],
    imageUrl: "/images/services/teeth-cleaning.jpg",
    active: true,
    order: 2,
  },
  {
    id: "dental-fillings",
    slug: "dental-fillings",
    category: "restorative",
    title: {
      ar: "الحشوات الترميمية",
      en: "Tooth-Colored Fillings",
    },
    shortDescription: {
      ar: "حشوات بلون السن لعلاج التسوس واستعادة شكل السن ووظيفته بشكل طبيعي.",
      en: "Tooth-colored fillings that treat decay and restore your tooth's shape and function naturally.",
    },
    fullDescription: {
      ar: "عند إصابة السن بالتسوس نزيل الجزء المتضرر ونعيد بناءه بحشوة تجميلية بلون السن الطبيعي، بحيث تكون النتيجة غير ملحوظة ومريحة. نختار المادة المناسبة حسب موقع السن وحجم التسوس، مع تلميع نهائي يعيد للسن ملمسه الطبيعي وإطباقه السليم.",
      en: "When decay affects a tooth, we remove the damaged part and rebuild it with a tooth-colored filling that looks and feels completely natural. The material is chosen to suit the tooth's location and the size of the cavity, finished with a polish that restores its natural feel and bite.",
    },
    benefits: {
      ar: [
        "لون قريب جداً من السن الطبيعي",
        "الحفاظ على أكبر قدر من نسيج السن السليم",
        "إيقاف تقدم التسوس وحماية السن",
        "مضغ مريح ونتيجة تدوم لسنوات",
      ],
      en: [
        "A shade that closely matches your natural tooth",
        "Preserving as much healthy tooth structure as possible",
        "Stopping decay from progressing and protecting the tooth",
        "Comfortable chewing and results that last for years",
      ],
    },
    processSteps: [
      {
        title: { ar: "تشخيص التسوس", en: "Diagnosing the decay" },
        description: {
          ar: "فحص وأشعة عند الحاجة لتحديد حجم التسوس وعمقه.",
          en: "An exam and imaging if needed to determine the size and depth of decay.",
        },
      },
      {
        title: { ar: "تخدير موضعي وإزالة التسوس", en: "Numbing & removing decay" },
        description: {
          ar: "إزالة الأنسجة المتضررة بلطف مع راحة تامة لك.",
          en: "Gently removing the damaged tissue while keeping you completely comfortable.",
        },
      },
      {
        title: { ar: "وضع الحشوة وتشكيلها", en: "Placing & shaping the filling" },
        description: {
          ar: "بناء السن طبقات وتشكيله ليطابق شكله الطبيعي.",
          en: "Rebuilding the tooth in layers and shaping it to match its natural form.",
        },
      },
      {
        title: { ar: "ضبط الإطباق والتلميع", en: "Bite check & polishing" },
        description: {
          ar: "التأكد من إطباق مريح ولمسة تلميع نهائية.",
          en: "Confirming a comfortable bite and finishing with a final polish.",
        },
      },
    ],
    imageUrl: "/images/services/dental-fillings.jpg",
    active: true,
    order: 3,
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
      ar: "علاج قناة الجذر لإنقاذ السن المتضرر وإنهاء الألم مع الحفاظ على سنك الطبيعي.",
      en: "Root canal therapy that saves a damaged tooth and ends the pain while keeping your natural tooth.",
    },
    fullDescription: {
      ar: "عندما يصل التسوس أو الالتهاب إلى عصب السن، يكون علاج العصب الخيار الأمثل لإنقاذ السن بدلاً من خلعه. ننظف قنوات الجذر ونعقمها ونحشوها بمواد دقيقة، غالباً في جلسة أو جلستين، ثم ننصح بتركيب تاج يحمي السن من الكسر ويعيد له وظيفته الكاملة.",
      en: "When decay or infection reaches the nerve of a tooth, root canal treatment is the best way to save it rather than remove it. We clean, disinfect and seal the root canals with precise materials — usually over one or two visits — then recommend a crown to protect the tooth from fracture and restore full function.",
    },
    benefits: {
      ar: [
        "إنهاء الألم والالتهاب والحفاظ على سنك الطبيعي",
        "مضغ سليم دون الحاجة إلى خلع السن",
        "حماية اللثة والعظم المحيط بالسن",
        "مظهر ووظيفة طبيعيان بعد الترميم النهائي",
      ],
      en: [
        "Relief from pain and infection while keeping your natural tooth",
        "Healthy chewing without needing an extraction",
        "Protection for the gums and bone around the tooth",
        "Natural look and function after the final restoration",
      ],
    },
    processSteps: [
      {
        title: { ar: "تشخيص العصب بالأشعة", en: "Diagnosing with imaging" },
        description: {
          ar: "تحديد السن المصاب ومدى انتشار الالتهاب بدقة.",
          en: "Pinpointing the affected tooth and the extent of infection precisely.",
        },
      },
      {
        title: { ar: "تخدير موضعي وتنظيف القنوات", en: "Anesthesia & cleaning" },
        description: {
          ar: "تنظيف قنوات الجذر وإزالة العصب المصاب بلطف.",
          en: "Cleaning the root canals and gently removing the infected nerve tissue.",
        },
      },
      {
        title: { ar: "تعقيم وحشو قنوات الجذر", en: "Disinfection & sealing" },
        description: {
          ar: "تعقيم القنوات وحشوها بإحكام لمنع عودة الالتهاب.",
          en: "Disinfecting the canals and sealing them tightly to prevent reinfection.",
        },
      },
      {
        title: { ar: "الترميم النهائي أو التاج", en: "Final restoration or crown" },
        description: {
          ar: "ترميم السن أو تغطيته بتاج لحمايته واستعادة قوته.",
          en: "Restoring the tooth or covering it with a crown for lasting strength.",
        },
      },
    ],
    imageUrl: "/images/services/root-canal.jpg",
    featured: true,
    active: true,
    order: 4,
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
      ar: "رعاية متخصصة للثة الملتهبة أو المتراجعة لحماية أساس ابتسامتك.",
      en: "Specialized care for inflamed or receding gums to protect the foundation of your smile.",
    },
    fullDescription: {
      ar: "اللثة الصحية أساس السن السليم. نبدأ بتقييم عمق الجيوب اللثوية ودرجة الالتهاب، ثم نضع خطة تشمل تنظيفاً عميقاً للجير تحت اللثة، وتعديل العادات اليومية، ومتابعة منتظمة. في الحالات المتقدمة نناقش معك الخيارات العلاجية والتجميلية المناسبة.",
      en: "Healthy gums are the foundation of healthy teeth. We start by assessing pocket depth and the degree of inflammation, then build a plan that may include deep cleaning below the gumline, adjustments to your daily habits and regular follow-up. For advanced cases, we discuss the appropriate therapeutic and cosmetic options with you.",
    },
    benefits: {
      ar: [
        "وقف نزيف اللثة وانتفاخها",
        "تقليل رائحة الفم المرتبطة بالالتهاب",
        "حماية العظم والأسنان من التخلخل",
        "لثة صحية ووردية تُبرز جمال ابتسامتك",
      ],
      en: [
        "Stopping bleeding and swollen gums",
        "Reducing bad breath linked to gum inflammation",
        "Protecting bone and teeth from loosening",
        "Healthy pink gums that frame your smile beautifully",
      ],
    },
    processSteps: [
      {
        title: { ar: "فحص وتقييم اللثة", en: "Gum examination" },
        description: {
          ar: "قياس الجيوب اللثوية وتقييم درجة الالتهاب بدقة.",
          en: "Measuring gum pockets and accurately grading inflammation.",
        },
      },
      {
        title: { ar: "تنظيف عميق تحت اللثة", en: "Deep cleaning" },
        description: {
          ar: "إزالة الجير والرواسب من تحت خط اللثة وجذور الأسنان.",
          en: "Removing tartar and deposits from below the gumline and root surfaces.",
        },
      },
      {
        title: { ar: "تعليمات العناية المنزلية", en: "Home-care guidance" },
        description: {
          ar: "خطوات عملية للتنظيف اليومي تدعم نتيجة العلاج.",
          en: "Practical daily cleaning steps that support your treatment result.",
        },
      },
      {
        title: { ar: "متابعة دورية", en: "Regular follow-up" },
        description: {
          ar: "إعادة تقييم اللثة والتأكد من استقرار التحسن.",
          en: "Re-evaluating your gums to make sure improvement holds.",
        },
      },
    ],
    imageUrl: "/images/services/gum-treatment.jpg",
    active: true,
    order: 5,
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
      ar: "خلع آمن ومريح للأسنان أو ضروس العقل التي لا يمكن إنقاذها.",
      en: "Safe, comfortable removal of teeth or wisdom teeth that cannot be saved.",
    },
    fullDescription: {
      ar: "عندما يكون الخلع هو الحل الأنسب — كضرس عقل مطمور أو سن متضرر بشدة لا يمكن ترميمه — ننفذه بتخدير موضعي فعال وتقنية لطيفة على الأنسجة. نشرح لك تعليمات ما بعد الخلع بعناية ونبقى على تواصل لمتابعة الالتئام، مع مناقشة بدائل تعويض السن المخلوع عند الحاجة.",
      en: "When extraction is the right choice — such as an impacted wisdom tooth or a severely damaged tooth that cannot be restored — we perform it under effective local anesthesia with a technique that is gentle on the tissues. We explain aftercare carefully and stay in touch during healing, discussing replacement options when needed.",
    },
    benefits: {
      ar: [
        "التخلص من الألم والالتهاب المتكرر",
        "إجراء لطيف يحافظ على الأنسجة المحيطة",
        "تعليمات واضحة لالتئام أسرع وراحة أكبر",
        "خطة واضحة لتعويض السن عند الحاجة",
      ],
      en: [
        "Relief from recurring pain and infection",
        "A gentle procedure that protects surrounding tissues",
        "Clear instructions for faster, more comfortable healing",
        "A clear plan to replace the tooth if needed",
      ],
    },
    processSteps: [
      {
        title: { ar: "الفحص والأشعة", en: "Exam & imaging" },
        description: {
          ar: "تقييم السن وموضعه وعلاقته بالجذور المجاورة.",
          en: "Assessing the tooth, its position and its relation to nearby roots.",
        },
      },
      {
        title: { ar: "تخدير موضعي", en: "Local anesthesia" },
        description: {
          ar: "تخدير فعال يضمن راحتك التامة خلال الجلسة.",
          en: "Effective anesthesia that keeps you fully comfortable throughout.",
        },
      },
      {
        title: { ar: "خلع دقيق للسن", en: "Precise extraction" },
        description: {
          ar: "خلع السن بأقل تدخل ممكن على اللثة والعظم.",
          en: "Removing the tooth with minimal impact on gums and bone.",
        },
      },
      {
        title: { ar: "تعليمات ما بعد الجلسة", en: "Aftercare instructions" },
        description: {
          ar: "إرشادات واضحة للعناية بالجرح والمتابعة عند الحاجة.",
          en: "Clear guidance on caring for the site and following up if needed.",
        },
      },
    ],
    imageUrl: "/images/services/tooth-extraction.jpg",
    active: true,
    order: 6,
  },
  {
    id: "crowns-and-bridges",
    slug: "crowns-and-bridges",
    category: "prosthetics",
    title: {
      ar: "التيجان والجسور",
      en: "Crowns & Bridges",
    },
    shortDescription: {
      ar: "تيجان خزفية وجسور ثابتة تعيد شكل الأسنان ووظيفتها ومظهرها الطبيعي.",
      en: "Ceramic crowns and fixed bridges that restore your teeth's shape, function and natural look.",
    },
    fullDescription: {
      ar: "التيجان تغطي السن المتضرر لتحميه وتعيد له شكله، بينما تعوض الجسور الأسنان المفقودة بتركيبة ثابتة مرتبطة بالأسنان المجاورة. نختار نوع التاج المناسب (مثل الإيماكس أو الزركونيا) ونأخذ المقاسات بدقة، مع اهتمام خاص باللون وشكل اللثة والإطباق لنتيجة متناسقة ومريحة.",
      en: "Crowns cover a damaged tooth to protect it and bring back its shape, while bridges replace missing teeth with a fixed restoration anchored to the neighboring teeth. We select the right crown material (such as E-max or zirconia) and take precise impressions, paying close attention to shade, gum contour and bite for a balanced, comfortable result.",
    },
    benefits: {
      ar: [
        "حماية الأسنان المتضررة من الكسر",
        "استعادة المضغ والكلام بشكل طبيعي",
        "مظهر متناسق مع بقية الأسنان",
        "تركيب ثابت ومريح يدوم لسنوات",
      ],
      en: [
        "Protecting damaged teeth from fracture",
        "Restoring comfortable chewing and clear speech",
        "A look that blends naturally with your other teeth",
        "A fixed, comfortable restoration that lasts for years",
      ],
    },
    processSteps: [
      {
        title: { ar: "الفحص واختيار النوع", en: "Exam & material choice" },
        description: {
          ar: "تقييم السن أو الفراغ واختيار التاج أو الجسر المناسب.",
          en: "Assessing the tooth or gap and choosing the right crown or bridge.",
        },
      },
      {
        title: { ar: "التحضير وأخذ المقاسات", en: "Preparation & impressions" },
        description: {
          ar: "تحضير السن بدقة وأخذ مقاسات مفصلة للتركيبة.",
          en: "Precisely preparing the tooth and taking detailed impressions.",
        },
      },
      {
        title: { ar: "تجربة القياس وتحديد اللون", en: "Try-in & shade matching" },
        description: {
          ar: "تجربة التركيبة وضبط اللون والإطباق قبل التثبيت.",
          en: "Trying the restoration and fine-tuning shade and bite before cementing.",
        },
      },
      {
        title: { ar: "التثبيت النهائي والمتابعة", en: "Final cementation" },
        description: {
          ar: "تثبيت التركيبة وتقديم نصائح العناية والمتابعة.",
          en: "Bonding the restoration in place, with care advice and follow-up.",
        },
      },
    ],
    imageUrl: "/images/services/crowns-and-bridges.jpg",
    featured: true,
    active: true,
    order: 7,
  },
  {
    id: "dentures",
    slug: "dentures",
    category: "prosthetics",
    title: {
      ar: "الأطقم المتحركة",
      en: "Dentures",
    },
    shortDescription: {
      ar: "أطقم كاملة أو جزئية مصممة بعناية لتعيد الثقة في ابتسامتك ومضغك.",
      en: "Complete or partial dentures crafted carefully to bring back your confidence in smiling and chewing.",
    },
    fullDescription: {
      ar: "الأطقم المتحركة حل عملي لتعويض فقدان عدد من الأسنان أو جميعها، ونجعل تصميمها يراعي شكل الوجه واللثة والمظهر الطبيعي. نأخذ بصمات دقيقة ونوفر جلسات تجربة لضبط الراحة والإطباق قبل التسليم النهائي، مع تعليمات واضحة للعناية بالأطقم والحفاظ عليها.",
      en: "Dentures are a practical solution for missing some or all of your teeth, and we design them to respect the shape of your face, your gums and a natural appearance. We take accurate impressions and schedule try-in visits to refine comfort and bite before the final delivery, with clear guidance on caring for your denture.",
    },
    benefits: {
      ar: [
        "استعادة القدرة على الأكل والكلام بثقة",
        "مظهر طبيعي يناسب ملامح الوجه",
        "خيار عملي لتعويض عدد كبير من الأسنان المفقودة",
        "إمكانية إعادة التهيئة مستقبلاً بسهولة",
      ],
      en: [
        "Eating and speaking with confidence again",
        "A natural look that suits your facial features",
        "A practical option for replacing multiple missing teeth",
        "Easy to readjust in the future when needed",
      ],
    },
    processSteps: [
      {
        title: { ar: "الفحص والبصمات", en: "Exam & impressions" },
        description: {
          ar: "تقييم الفم واللثة وأخذ بصمات دقيقة للفك.",
          en: "Assessing your mouth and gums and taking accurate jaw impressions.",
        },
      },
      {
        title: { ar: "التصميم والتصنيع", en: "Design & fabrication" },
        description: {
          ar: "تصميم الطقم بما يراعي شكل الوجه واللون الطبيعي.",
          en: "Designing the denture to suit your face shape and natural shade.",
        },
      },
      {
        title: { ar: "جلسات التجربة والضبط", en: "Try-in & adjustments" },
        description: {
          ar: "تجربة الطقم وضبط الراحة والإطباق قبل التسليم.",
          en: "Trying the denture and adjusting comfort and bite before delivery.",
        },
      },
      {
        title: { ar: "التسليم وتعليمات العناية", en: "Delivery & care" },
        description: {
          ar: "تسليم الطقم وتعليمك كيفية تنظيفه والعناية به.",
          en: "Delivering your denture and showing you how to clean and care for it.",
        },
      },
    ],
    imageUrl: "/images/services/dentures.jpg",
    active: true,
    order: 8,
  },
  {
    id: "dental-implants",
    slug: "dental-implants",
    category: "implants",
    title: {
      ar: "زراعة الأسنان",
      en: "Dental Implants",
    },
    shortDescription: {
      ar: "تعويض الأسنان المفقودة بزرعات ثابتة تبدو وتعمل كالأسنان الطبيعية.",
      en: "Replacing missing teeth with fixed implants that look and function like natural teeth.",
    },
    fullDescription: {
      ar: "زراعة الأسنان هي الخيار الأقرب للأسنان الطبيعية لتعويض سن أو أكثر مفقود. تُوضع الزرعة المصنوعة من التيتانيوم داخل عظم الفك بجلسة دقيقة تحت تخدير موضعي، وبعد فترة التئام نركّب التاج النهائي. نقوم بتقييم العظم والأشعة أولاً ونشرح لك كل المراحل والمدة المتوقعة بشفافية.",
      en: "Dental implants are the closest option to natural teeth for replacing one or more missing teeth. A titanium implant is placed in the jawbone during a precise procedure under local anesthesia; after a healing period, the final crown is attached. We assess your bone and imaging first and explain every stage and expected timeline transparently.",
    },
    benefits: {
      ar: [
        "ثبات ومضغ قريب من السن الطبيعي",
        "الحفاظ على عظم الفك ومنع تراجعه",
        "لا يؤثر على الأسنان السليمة المجاورة",
        "مظهر وملمس طبيعيان وثقة تدوم لسنوات",
      ],
      en: [
        "Stability and chewing close to a natural tooth",
        "Preserving jawbone and preventing bone loss",
        "No impact on your healthy neighboring teeth",
        "Natural look and feel with confidence that lasts",
      ],
    },
    processSteps: [
      {
        title: { ar: "الاستشارة والفحص بالأشعة", en: "Consultation & imaging" },
        description: {
          ar: "تقييم صحة اللثة وكثافة العظم لتحديد ملاءمة الزراعة.",
          en: "Assessing gum health and bone density to confirm you're a suitable candidate.",
        },
      },
      {
        title: { ar: "وضع الزرعة", en: "Implant placement" },
        description: {
          ar: "إدخال الزرعة بدقة داخل عظم الفك تحت تخدير موضعي.",
          en: "Precisely placing the implant into the jawbone under local anesthesia.",
        },
      },
      {
        title: { ar: "فترة الالتئام والمتابعة", en: "Healing & follow-up" },
        description: {
          ar: "متابعة دورية حتى يلتحم العظم مع الزرعة بإحكام.",
          en: "Regular check-ups while the bone integrates firmly with the implant.",
        },
      },
      {
        title: { ar: "تركيب التاج النهائي", en: "Final crown" },
        description: {
          ar: "تصميم وتثبيت تاج متناسق مع أسنانك يعيد وظيفتك وابتسامتك.",
          en: "Designing and fitting a crown that matches your teeth and restores function.",
        },
      },
    ],
    imageUrl: "/images/services/dental-implants.jpg",
    featured: true,
    active: true,
    order: 9,
  },
  {
    id: "orthodontics",
    slug: "orthodontics",
    category: "orthodontics",
    title: {
      ar: "تقويم الأسنان",
      en: "Orthodontics",
    },
    shortDescription: {
      ar: "تقويم بالأقواس المعدنية أو الخزفية لتصحيح إطباق أسنانك وترتيبها.",
      en: "Metal or ceramic braces to straighten your teeth and correct your bite.",
    },
    fullDescription: {
      ar: "التقويم لا يقتصر على المظهر؛ فترتيب الأسنان والإطباق الصحيح يحسّنان المضغ وصحة اللثة وراحة الفك. ندرس حالتك بالصور والأشعة ونختار بين الأقواس المعدنية أو الخزفية أو التقويم الشفاف حسب احتياجك، مع متابعة منتظمة لضبط الخطة حتى النتيجة النهائية.",
      en: "Orthodontics is about more than looks: straight teeth and a correct bite improve chewing, gum health and jaw comfort. We study your case with photos and imaging and choose between metal braces, ceramic braces or clear aligners depending on your needs, with regular visits to fine-tune the plan through to the final result.",
    },
    benefits: {
      ar: [
        "ابتسامة أكثر انتظاماً وتناسقاً",
        "إطباق أفضل ومضغ أسهل",
        "تسهيل تنظيف الأسنان وحماية اللثة",
        "خيارات متعددة تناسب المظهر ونمط الحياة",
      ],
      en: [
        "A straighter, more balanced smile",
        "A better bite and easier chewing",
        "Easier brushing and healthier gums",
        "Multiple options to suit your look and lifestyle",
      ],
    },
    processSteps: [
      {
        title: { ar: "الفحص والتشخيص", en: "Exam & diagnosis" },
        description: {
          ar: "تقييم اصطفاف الأسنان والإطباق بالصور والأشعة.",
          en: "Evaluating tooth alignment, bite, photos and radiographs.",
        },
      },
      {
        title: { ar: "تصميم خطة التقويم", en: "Planning treatment" },
        description: {
          ar: "اختيار نوع الجهاز المناسب وتوضيح المدة المتوقعة.",
          en: "Choosing the right appliance and explaining the expected duration.",
        },
      },
      {
        title: { ar: "تركيب الجهاز والمتابعات", en: "Fitting & follow-ups" },
        description: {
          ar: "تركيب الأقواس وشدّها تدريجياً في زيارات منتظمة.",
          en: "Fitting the braces and adjusting them gradually at regular visits.",
        },
      },
      {
        title: { ar: "التثبيت بعد العلاج", en: "Retention" },
        description: {
          ar: "تركيب مثبت للحفاظ على النتيجة ومنع عودة الأسنان.",
          en: "Fitting a retainer to hold your new alignment in place.",
        },
      },
    ],
    imageUrl: "/images/services/orthodontics.jpg",
    featured: true,
    active: true,
    order: 10,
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
      ar: "قوالب شفافة قابلة للإزالة لترتيب الأسنان دون أقواس معدنية.",
      en: "Removable transparent trays that straighten your teeth without metal braces.",
    },
    fullDescription: {
      ar: "التقويم الشفاف وسيلة حديثة ومريحة لتصحيح ازدحام الأسنان والفراغات البسيطة والمتوسطة. تُصمم سلسلة قوالب شفافة مخصصة لك بتقنية رقمية، وتُبدَّل دورياً لتحريك الأسنان تدريجياً. القوالب شبه غير مرئية ويمكن خلعها عند الأكل والتفريش، مما يجعلها مناسبة لكثير من البالغين.",
      en: "Clear aligners are a modern, comfortable way to correct crowding and mild to moderate spacing. A series of transparent trays is designed digitally just for you and changed at intervals to move your teeth step by step. They are nearly invisible and removable for eating and brushing, which makes them a great fit for many adults.",
    },
    benefits: {
      ar: [
        "مظهر شفاف يكاد لا يُلاحظ",
        "إمكانية خلعها للأكل والتنظيف",
        "راحة أكبر دون جروح الأقواس",
        "متابعة رقمية دقيقة لكل مرحلة",
      ],
      en: [
        "A clear look that is barely noticeable",
        "Removable for eating and cleaning",
        "More comfort without brace wires or brackets",
        "Precise digital monitoring at every stage",
      ],
    },
    processSteps: [
      {
        title: { ar: "الفحص وتقييم الملاءمة", en: "Exam & suitability check" },
        description: {
          ar: "التأكد من أن حالتك مناسبة للتقويم الشفاف.",
          en: "Confirming whether clear aligners are right for your case.",
        },
      },
      {
        title: { ar: "التصوير الرقمي والتصميم", en: "Digital scan & planning" },
        description: {
          ar: "مسح رقمي للأسنان وتصميم خطة الحركة خطوة بخطوة.",
          en: "A digital scan and a step-by-step plan for moving your teeth.",
        },
      },
      {
        title: { ar: "القوالب والتبديل الدوري", en: "Trays & regular changes" },
        description: {
          ar: "استلام القوالب وتبديلها وفق الجدول المحدد مع متابعة منتظمة.",
          en: "Receiving your trays and changing them on schedule with regular check-ins.",
        },
      },
      {
        title: { ar: "المتابعة والتثبيت", en: "Follow-up & retention" },
        description: {
          ar: "التأكد من النتيجة النهائية واستخدام المثبت للحفاظ عليها.",
          en: "Confirming your final result and using a retainer to keep it.",
        },
      },
    ],
    imageUrl: "/images/services/clear-aligners.jpg",
    featured: true,
    active: true,
    order: 11,
  },
  {
    id: "teeth-whitening",
    slug: "teeth-whitening",
    category: "cosmetic",
    title: {
      ar: "تبييض الأسنان",
      en: "Teeth Whitening",
    },
    shortDescription: {
      ar: "جلسات تبييض احترافية آمنة تمنح أسنانك درجات أفتح وإشراقاً طبيعياً.",
      en: "Safe professional whitening sessions that give your teeth brighter, naturally radiant shades.",
    },
    fullDescription: {
      ar: "نبدأ دائماً بفحص الأسنان واللثة والتأكد من عدم وجود تسوس أو التهاب قبل التبييض. تُجرى الجلسة في العيادة بمواد مخصصة ومناسبة لحساسية أسنانك، للحصول على نتيجة ملحوظة وطبيعية مع حماية اللثة. نشاركك أيضاً نصائح للحفاظ على النتيجة لأطول فترة ممكنة.",
      en: "We always begin by checking your teeth and gums to make sure there is no decay or inflammation before whitening. The session is performed in-clinic with materials matched to your sensitivity, delivering a visible yet natural result while protecting your gums. We also share practical tips to help you keep the shade for as long as possible.",
    },
    benefits: {
      ar: [
        "ابتسامة أكثر إشراقاً بدرجات ملحوظة",
        "نتائج سريعة في جلسة واحدة غالباً",
        "إجراء آمن تحت إشراف طبي",
        "نصائح عملية للحفاظ على اللون",
      ],
      en: [
        "A noticeably brighter, more radiant smile",
        "Fast results, often in a single session",
        "A safe procedure supervised by a dentist",
        "Practical advice for maintaining your new shade",
      ],
    },
    processSteps: [
      {
        title: { ar: "فحص الأسنان واللثة", en: "Exam & shade check" },
        description: {
          ar: "التأكد من خلو الأسنان من التسوس واللثة من الالتهاب.",
          en: "Confirming your teeth are free of decay and your gums are healthy.",
        },
      },
      {
        title: { ar: "تحديد اللون والدرجة", en: "Shade selection" },
        description: {
          ar: "تسجيل لون أسنانك الحالي واختيار درجة التبييض المناسبة.",
          en: "Recording your starting shade and choosing the right whitening strength.",
        },
      },
      {
        title: { ar: "جلسة التبييض في العيادة", en: "In-clinic whitening" },
        description: {
          ar: "تطبيق المادة المبيضة بعناية مع حماية اللثة.",
          en: "Applying the whitening agent carefully while protecting your gums.",
        },
      },
      {
        title: { ar: "العناية بعد الجلسة", en: "Aftercare" },
        description: {
          ar: "إرشادات للعناية اليومية والطعام للحفاظ على النتيجة.",
          en: "Guidance on daily care and food to help protect the result.",
        },
      },
    ],
    imageUrl: "/images/services/teeth-whitening.jpg",
    featured: true,
    active: true,
    order: 12,
  },
  {
    id: "veneers",
    slug: "veneers",
    category: "cosmetic",
    title: {
      ar: "الفينير وقشور الأسنان",
      en: "Veneers",
    },
    shortDescription: {
      ar: "قشور رقيقة من الخزف أو الكومبوزيت تصحح شكل الأسنان ولونها لابتسامة متناسقة.",
      en: "Thin ceramic or composite shells that refine the shape and color of your teeth for a balanced smile.",
    },
    fullDescription: {
      ar: "الفينير قشور رقيقة جداً توضع على الوجه الأمامي للأسنان لتحسين لونها وشكلها وإغلاق الفراغات البسيطة أو إخفاء الكسور والتشققات. نختار بين الفينير الخزفي (مثل الإيماكس) والكومبوزيت المباشر حسب حالتك، ونهتم بتصميم الابتسامة ليكون الناتج طبيعياً ومتناسباً مع ملامح وجهك.",
      en: "Veneers are ultra-thin shells bonded to the front of your teeth to improve their color and shape, close small gaps and cover chips or cracks. Depending on your case, we choose between ceramic veneers (such as E-max) and direct composite, paying close attention to smile design so the result looks natural and suits your facial features.",
    },
    benefits: {
      ar: [
        "ابتسامة متناسقة تناسب ملامح وجهك",
        "تغطية التصبغات والكسور البسيطة",
        "خيارات خزفية تدوم طويلاً أو كومبوزيت يحافظ على السن",
        "نتيجة طبيعية المظهر بإجراء بسيط",
      ],
      en: [
        "A balanced smile that suits your features",
        "Covering stains and minor chips",
        "Long-lasting ceramic options or conservative composite",
        "A naturally looking result with a simple procedure",
      ],
    },
    processSteps: [
      {
        title: { ar: "الاستشارة وتصميم الابتسامة", en: "Consultation & smile design" },
        description: {
          ar: "مناقشة النتيجة المرغوبة وتصميم شكل الأسنان المناسب.",
          en: "Discussing the look you want and designing the right tooth shape.",
        },
      },
      {
        title: { ar: "تحضير بسيط وأخذ المقاسات", en: "Minimal prep & impressions" },
        description: {
          ar: "تحضير بسيط لسطح السن وأخذ مقاسات دقيقة.",
          en: "Minimal preparation of the tooth surface and precise impressions.",
        },
      },
      {
        title: { ar: "تجربة القشور وتحديد اللون", en: "Try-in & shade matching" },
        description: {
          ar: "ضبط الشكل واللون والإطباق قبل التثبيت النهائي.",
          en: "Fine-tuning shape, shade and bite before final bonding.",
        },
      },
      {
        title: { ar: "التثبيت النهائي", en: "Final bonding" },
        description: {
          ar: "تثبيت القشور بعناية وتقديم إرشادات العناية.",
          en: "Carefully bonding the veneers and sharing care guidance.",
        },
      },
    ],
    imageUrl: "/images/services/veneers.jpg",
    featured: true,
    active: true,
    order: 13,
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
      ar: "خطة تجميلية متكاملة تراعي ملامح وجهك ولثة أسنانك وطبيعة ابتسامتك.",
      en: "An integrated cosmetic plan shaped around your facial features, gums and the way you smile.",
    },
    fullDescription: {
      ar: "تصميم الابتسامة ليس علاجاً واحداً؛ بل نهج شامل يبدأ بدراسة ابتسامتك ووجهك وخط الشفة واللثة. ثم نجمع بين العلاجات المناسبة — تبييض، فينير، تيجان تجميلية، حشوات أو تعديل لثة — لنصل إلى ابتسامة متناسقة تبدو طبيعية وتناسبك أنت. نناقش معك النتيجة المتوقعة قبل البدء.",
      en: "Smile design is not a single treatment; it is a comprehensive approach that starts with studying your smile, face, lip line and gums. We then combine the right treatments — whitening, veneers, cosmetic crowns, bonding or gum contouring — to reach a balanced smile that looks natural and unmistakably yours. We discuss the expected result with you before we begin.",
    },
    benefits: {
      ar: [
        "ابتسامة مصممة خصيصاً لملامحك",
        "تناسق بين الأسنان واللثة والشفاه",
        "الحفاظ على أكبر قدر من الأسنان الطبيعية",
        "خطة تتدرج من الأبسط إلى الأشمل حسب احتياجك",
      ],
      en: [
        "A smile designed specifically for your features",
        "Harmony between your teeth, gums and lips",
        "Preserving as much of your natural teeth as possible",
        "A plan that scales from simple to comprehensive as needed",
      ],
    },
    processSteps: [
      {
        title: { ar: "تحليل الابتسامة", en: "Smile analysis" },
        description: {
          ar: "فحص شامل ودراسة تناسق الأسنان واللثة وخط الابتسامة.",
          en: "A comprehensive exam studying tooth proportions, gums and your smile line.",
        },
      },
      {
        title: { ar: "تصميم ومحاكاة النتيجة", en: "Design & simulation" },
        description: {
          ar: "رسم الابتسامة المقترحة ومناقشتها معك قبل التنفيذ.",
          en: "Visualizing the proposed smile and discussing it with you before starting.",
        },
      },
      {
        title: { ar: "تنفيذ العلاجات المتفق عليها", en: "Treatment execution" },
        description: {
          ar: "تنفيذ الخطوات العلاجية بالتتابع ووفق الخطة الزمنية.",
          en: "Carrying out the agreed treatments in sequence according to the timeline.",
        },
      },
      {
        title: { ar: "التقييم النهائي والمتابعة", en: "Final review & follow-up" },
        description: {
          ar: "مراجعة النتيجة والتأكد من رضاك وتقديم نصائح العناية.",
          en: "Reviewing the outcome, making sure you're happy and sharing care tips.",
        },
      },
    ],
    imageUrl: "/images/services/smile-design.jpg",
    featured: true,
    active: true,
    order: 14,
  },
  {
    id: "pediatric-dentistry",
    slug: "pediatric-dentistry",
    category: "pediatric",
    title: {
      ar: "طب أسنان الأطفال",
      en: "Pediatric Dentistry",
    },
    shortDescription: {
      ar: "رعاية لطيفة وممتعة لأسنان أطفالك، من الفحص الأول إلى علاج التسوس والوقاية.",
      en: "Gentle, friendly care for your children's teeth — from the first check-up to decay treatment and prevention.",
    },
    fullDescription: {
      ar: "نعلم أن تجربة الطفل الأولى مع طبيب الأسنان تصنع علاقة تدوم مدى الحياة. لذلك نستقبل أطفالك بأسلوب هادئ ومطمئن، ونبدأ بالتعرف عليهم قبل الفحص. نقدم الفحوص الدورية، علاج تسوس الأسنان اللبنية، الفلورايد والحشوات الوقائية، ومتابعة نمو الأسنان والإطباق، مع إشراك الوالدين في كل خطوة.",
      en: "A child's first dental experience shapes a lifelong relationship with oral care. That is why we welcome your children calmly and at their pace, getting to know them before the exam. We provide routine check-ups, treatment of decay in baby teeth, fluoride and preventive sealants, and monitoring of tooth growth and bite — keeping parents involved at every step.",
    },
    benefits: {
      ar: [
        "تجربة إيجابية تُجنّب الطفل رهبة طبيب الأسنان",
        "حماية الأسنان اللبنية والدائمة من التسوس",
        "متابعة نمو الأسنان والإطباق مبكراً",
        "تعليم الطفل عادات صحية ممتعة",
      ],
      en: [
        "A positive experience that prevents dental fear",
        "Protecting baby and adult teeth from decay",
        "Early monitoring of tooth growth and bite",
        "Teaching children enjoyable, healthy habits",
      ],
    },
    processSteps: [
      {
        title: { ar: "تهيئة الطفل والتعرف عليه", en: "Getting to know your child" },
        description: {
          ar: "بداية هادئة ومحببة تجعل الطفل مرتاحاً قبل الفحص.",
          en: "A calm, friendly start that helps your child feel at ease.",
        },
      },
      {
        title: { ar: "فحص الأسنان واللثة", en: "Checking teeth & gums" },
        description: {
          ar: "فحص شامل ولطيف للأسنان اللبنية والدائمة ومراقبة النمو.",
          en: "A gentle exam of baby and adult teeth and monitoring development.",
        },
      },
      {
        title: { ar: "العلاج المناسب للعمر", en: "Age-appropriate treatment" },
        description: {
          ar: "حشوات أو تيجان أو وقاية تُختار حسب حالة السن وعمر الطفل.",
          en: "Fillings, crowns or preventive care chosen for the tooth and your child's age.",
        },
      },
      {
        title: { ar: "الوقاية والنصائح للوالدين", en: "Prevention & parent tips" },
        description: {
          ar: "إرشادات غذائية ونظافة يومية تناسب عمر طفلك.",
          en: "Diet and daily hygiene guidance suited to your child's age.",
        },
      },
    ],
    imageUrl: "/images/family.webp",
    featured: true,
    active: true,
    order: 15,
  },
];
