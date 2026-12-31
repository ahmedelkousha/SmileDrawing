import type { Post } from "@/types";

/**
 * Blog articles. Content uses a light markdown subset:
 * blank-line separated paragraphs, "## " headings and "- " bullet lists.
 * TODO: replace content — review articles with the medical team before publishing updates.
 */
export const seedPosts: Post[] = [
  {
    id: "choosing-dental-implants",
    slug: "choosing-dental-implants",
    title: {
      ar: "كيف تختار زرعة الأسنان المناسبة لك؟",
      en: "How to choose the right dental implant for you",
    },
    excerpt: {
      ar: "الزراعة ليست كلها متشابهة. تعرّف على العوامل التي تحدد نوع الزرعة والتاج المناسبين لحالتك.",
      en: "Not all implants are the same. Learn which factors determine the right implant and crown for your case.",
    },
    content: {
      ar: `زراعة الأسنان من أكثر العلاجات فعالية لتعويض الأسنان المفقودة، لكن النجاح لا يعتمد على الزرعة وحدها، بل على دقة التخطيط واختيار المكوّنات المناسبة لحالتك.

## ما الذي يحدده الطبيب قبل الزراعة؟
قبل وضع الزرعة، يجري الطبيب فحصاً سريرياً وأشعة لتقييم كثافة العظم وشكل اللثة وعلاقة السن المفقود بالأسنان المجاورة. هذه الخطوة هي التي تحدد طول الزرعة وقطرها، وما إذا كنت بحاجة إلى تعويض عظم أولاً.

- مساحة العظم المتاحة في الفك
- جودة اللثة وصحتها
- وجود أمراض مزمنة تؤثر على الالتئام
- نمط حياتك وعاداتك اليومية

## مكونات الزرعة: ما الفرق؟
تتكون الزرعة من ثلاثة أجزاء: الجسم المغروز في العظم، والوصلة الداعمة، ثم التاج الظاهر. تختلف المواد والتصاميم بين الشركات، لكن الأهم هو أن تكون المكوّنات متناسقة ومتوافقة مع بعضها، وأن يختار الطبيب النظام الذي يتقنه ويضمن توفر قطع الغيار الخاصة به مستقبلاً.

## التاج النهائي: الوجه الظاهر لابتسامتك
بعد التئام العظم، يُصنع التاج النهائي ليطابق لون وشكل أسنانك الطبيعية. تُستخدم مواد خزفية مثل الزركونيا أو الإيماكس، ويُختار نوعها حسب موقع السن ووضع الإطباق.

## نصيحة أخيرة
لا تستعجل القرار. اسأل طبيبك عن خطة العلاج الكاملة، والمدة المتوقعة، وكيفية العناية بالزرعة بعد تركيبها، ولا تنسَ أن الفحص الدوري والتنظيف المنتظم هما ما يحافظان على النتيجة لسنوات طويلة.`,
      en: `Dental implants are one of the most effective ways to replace missing teeth, but success depends less on the implant alone and more on precise planning and choosing components that fit your case.

## What does your dentist assess first?
Before placing an implant, your dentist performs a clinical exam and takes imaging to evaluate bone density, gum shape and how the gap relates to neighboring teeth. This step determines the length and width of the implant — and whether you need bone grafting first.

- The amount of bone available in the jaw
- The quality and health of your gums
- Chronic conditions that affect healing
- Your lifestyle and daily habits

## Implant components: what's the difference?
An implant has three parts: the body placed in the bone, the connecting abutment, and the visible crown. Materials and designs vary between manufacturers, but what matters most is that the components are compatible with each other and that your dentist chooses a system they master and can maintain over time.

## The final crown: the visible part of your smile
Once the bone has healed, the final crown is crafted to match the color and shape of your natural teeth. Ceramic materials such as zirconia or E-max are selected based on the tooth's position and your bite.

## A final tip
Don't rush the decision. Ask your dentist about the full treatment plan, the expected timeline and how to care for the implant afterwards — and remember that regular check-ups and professional cleaning are what keep your result healthy for years.`,
    },
    coverImageUrl: "/images/services/dental-implants.jpeg",
    category: { ar: "زراعة الأسنان", en: "Dental Implants" },
    published: true,
    publishedAt: "2026-11-18",
    readingTimeMinutes: 6,
  },
  {
    id: "clear-aligners-vs-braces",
    slug: "clear-aligners-vs-braces",
    title: {
      ar: "التقويم الشفاف أم الأقواس التقليدية: أيهما يناسبك؟",
      en: "Clear aligners vs. traditional braces: which is right for you?",
    },
    excerpt: {
      ar: "مقارنة مبسطة بين الخيارين تساعدك على فهم الفرق قبل استشارة طبيب التقويم.",
      en: "A simple comparison to help you understand the difference before your orthodontic consultation.",
    },
    content: {
      ar: `أصبح ترتيب الأسنان ممكناً اليوم بخيارات أكثر مرونة من الماضي. ومع تنوع الخيارات، يبقى السؤال الأكثر تكراراً: هل أختار التقويم الشفاف أم الأقواس التقليدية؟

## كيف يعمل كل خيار؟
الأقواس التقليدية تعتمد على حاصرات صغيرة تُلصق على الأسنان وسلك يضبط اتجاهها تدريجياً، وتكون مثبتة طوال فترة العلاج. أما التقويم الشفاف فيعتمد على سلسلة قوالب بلاستيكية شفافة تُصنع خصيصاً لك، وتُبدَّل كل فترة قصيرة لتحريك الأسنان تدريجياً.

## أيهما أنسب؟
يعتمد الاختيار على طبيعة الحالة أولاً:

- حالات الازدحام والفراغات البسيطة والمتوسطة: غالباً مناسب للتقويم الشفاف
- الحالات المعقدة أو مشاكل الإطباق الكبيرة: قد تكون الأقواس أكثر فعالية
- من يفضل نتيجة أقل ظهوراً أثناء العمل: التقويم الشفاف
- من لا يستطيع الالتزام بخلع القالب عند الأكل: الأقواس التقليدية

## دورك في نجاح العلاج
نجاح التقويم الشفاف يعتمد بشكل كبير على التزامك بارتداء القوالب لمدة 20 إلى 22 ساعة يومياً، وخلعها فقط عند الأكل والشرب والتنظيف. أما مع الأقواس فالتحدي الأكبر هو الحفاظ على نظافة دقيقة حول الحاصرات وتجنب الأطعمة الصلبة واللاصقة.

## الخلاصة
لا يوجد خيار «أفضل» للجميع. الفحص السريري والأشعة هما ما يحددان الخيار المناسب لك، وطبيب التقويم سيوضح لك المزايا والعيوب والمدة المتوقعة لكل منهما قبل أن تبدأ.`,
      en: `Straightening your teeth is now more flexible than ever. With more options available, one question comes up again and again: should I choose clear aligners or traditional braces?

## How each option works
Traditional braces use small brackets bonded to your teeth and a wire that guides them gradually into place, staying fixed for the length of treatment. Clear aligners rely on a series of transparent trays made specifically for you and changed every short period to move your teeth step by step.

## Which one suits you?
The right choice depends first on your case:

- Mild to moderate crowding and spacing: clear aligners are often suitable
- Complex cases or significant bite problems: braces may be more effective
- If you prefer a less visible option: clear aligners
- If removing a tray to eat is difficult for you: traditional braces

## Your role in success
With clear aligners, success depends a great deal on wearing them 20 to 22 hours a day and removing them only to eat, drink and clean your teeth. With braces, the biggest challenge is keeping the area around the brackets thoroughly clean and avoiding hard or sticky foods.

## The takeaway
There is no single “best” option for everyone. A clinical exam and imaging are what determine the right choice for you, and your orthodontist will walk you through the pros, cons and expected duration of each before you start.`,
    },
    coverImageUrl: "/images/services/clear-aligners.jpg",
    category: { ar: "التقويم", en: "Orthodontics" },
    published: true,
    publishedAt: "2026-10-27",
    readingTimeMinutes: 5,
  },
  {
    id: "emax-crowns-and-veneers",
    slug: "emax-crowns-and-veneers",
    title: {
      ar: "الإيماكس والفينير: الفرق ومتى تختار كلاً منهما",
      en: "E-max crowns vs. veneers: the difference and how to choose",
    },
    excerpt: {
      ar: "كلاهما يجمّل الابتسامة، لكن لكل منهما استخدامه المناسب. إليك الفرق ببساطة.",
      en: "Both can transform a smile, but each has its place. Here is the difference in simple terms.",
    },
    content: {
      ar: `يسمع الكثيرون بمصطلحي «الإيماكس» و«الفينير» في عيادات تجميل الأسنان، وقد يبدو أنهما مترادفان. في الحقيقة لكل منهما دور مختلف في رسم الابتسامة.

## ما هو الإيماكس؟
الإيماكس مادة خزفية زجاجية تُصنع منها التيجان والقشور. تتميز بقوتها وشفافيتها الطبيعية وقدرتها على محاكاة مظهر مينا الأسنان، لذلك تُستخدم في التيجان الأمامية والخلفية والقشور التجميلية.

## ما هو الفينير؟
الفينير قشرة رقيقة جداً تلتصق على الوجه الأمامي للسن، ويمكن تصنيعها من الخزف (بما فيه الإيماكس) أو من الكومبوزيت. الهدف منها تحسين لون الأسنان وشكلها وإغلاق الفراغات البسيطة أو إخفاء الكسور والتشققات.

## الفرق الجوهري
- التاج يغطي السن بالكامل ويُستخدم عندما يكون السن متضرراً بشكل كبير
- الفينير يغطي الوجه الأمامي فقط ويُستخدم غالباً لأغراض تجميلية
- التاج يناسب الأسنان الضعيفة أو المعالجة بالعصب
- الفينير يناسب الأسنان السليمة نسبياً التي تحتاج تحسيناً في المظهر

## متى يكون الكومبوزيت خياراً؟
الفينير الكومبوزيت يُنجز غالباً بجلسة واحدة بتكلفة أقل، لكنه قد يحتاج إلى صيانة أو تجديد بعد سنوات. الفينير الخزفي (الإيماكس) يدوم أطول ويحافظ على لونه بشكل أفضل.

## الخلاصة
القرار يعتمد على حالة السن ووظيفته والمظهر الذي ترغب فيه. الفحص السريري هو ما يحدد الخيار الأنسب لك.`,
      en: `Many people hear the terms “E-max” and “veneers” at cosmetic dental clinics and assume they mean the same thing. In fact, each plays a different role in designing a smile.

## What is E-max?
E-max is a glass-ceramic material used to make crowns and veneers. It is known for its strength, natural translucency and its ability to mimic the look of natural tooth enamel, which is why it is used for front and back crowns as well as cosmetic veneers.

## What are veneers?
A veneer is a very thin shell bonded to the front surface of a tooth, made either from ceramic (including E-max) or composite. Their purpose is to refine tooth color and shape, close small gaps and hide chips or cracks.

## The key difference
- A crown covers the entire tooth and is used when a tooth is significantly damaged
- A veneer covers only the front surface and is mostly used for cosmetic reasons
- Crowns suit weak teeth or teeth that have had root canal treatment
- Veneers suit relatively healthy teeth that need a cosmetic improvement

## When is composite an option?
Composite veneers are often completed in a single visit at a lower cost, but may need maintenance or replacement after a few years. Ceramic E-max veneers last longer and hold their color better.

## The takeaway
The decision depends on the tooth's condition, its function and the look you want. A clinical exam will determine which option is right for you.`,
    },
    coverImageUrl: "/images/services/veneers.jpg",
    category: { ar: "تجميل الأسنان", en: "Cosmetic Dentistry" },
    published: true,
    publishedAt: "2026-10-05",
    readingTimeMinutes: 5,
  },
  {
    id: "childs-first-dental-visit",
    slug: "childs-first-dental-visit",
    title: {
      ar: "الزيارة الأولى لطبيب أسنان الأطفال: دليلك لطفل مطمئن",
      en: "Your child's first dental visit: a parent's guide",
    },
    excerpt: {
      ar: "خطوات بسيطة قبل وأثناء الزيارة الأولى تجعل تجربة طفلك إيجابية وتدوم أثرها.",
      en: "Simple steps before and during the first visit that make your child's experience positive and lasting.",
    },
    content: {
      ar: `الزيارة الأولى لطبيب الأسنان قد تحدد علاقة طفلك بالعناية الفموية لسنوات قادمة. الخبر الجيد أن استعداداً بسيطاً منك يجعل التجربة أسهل وأكثر متعة.

## متى تكون الزيارة الأولى؟
ننصح بأول فحص عند ظهور الأسنان اللبنية الأولى أو في عمر سنة تقريباً، ثم زيارات دورية كل ستة أشهر. الهدف من الزيارة الأولى هو التعرف على الطبيب والتأقلم مع العيادة أكثر من كونه علاجاً.

## قبل الزيارة
- تحدث عن الزيارة بلغة إيجابية: «سنعدّ أسناننا ونأخذ صورة جميلة»
- تجنب الكلمات التي قد تخيف الطفل مثل «ألم» أو «إبرة»
- اختيار وقت يكون فيه الطفل مرتاحاً وغير جائع
- اترك حديث التفاصيل الطبية للطبيب

## أثناء الزيارة
سيبدأ الطبيب بالتعارف على الطفل بأسلوب لطيف، ثم يفحص أسنانه وهو مطمئن. في كثير من الحالات تكون الزيارة الأولى قصيرة وممتعة، وتنتهي بجلسة توعية بسيطة للطفل والوالدين.

## ماذا نقدم للأطفال؟
في مركزنا، نحرص على تقديم الفحوص الدورية، وعلاج تسوس الأسنان اللبنية، والفلورايد والحشوات الوقائية، ومتابعة نمو الأسنان والإطباق، مع إشراكك أنت كوالد في كل خطوة.

## تذكير مهم
لا تنتظر حتى يشعر طفلك بالألم لزيارة الطبيب. الفحص المبكر والوقاية يجعلان العلاج أبسط وأقصر وأكثر راحة.`,
      en: `Your child's first dental visit can shape their relationship with oral care for years to come. The good news is that a little preparation from you makes the experience easier and more enjoyable.

## When should the first visit be?
We recommend a first check-up when the first baby tooth appears or around the age of one, followed by visits every six months. The goal of the first visit is getting to know the dentist and the clinic, rather than treatment itself.

## Before the visit
- Talk about the visit in positive language: “we're going to count our teeth and take a nice photo”
- Avoid words that may scare your child, such as “pain” or “needle”
- Pick a time when your child is rested and not hungry
- Leave the medical details to the dentist

## During the visit
The dentist will start by getting to know your child gently, then examine their teeth while they feel at ease. In many cases the first visit is short and fun, ending with simple guidance for both child and parents.

## What do we offer children?
At our center, we provide routine check-ups, treatment of decay in baby teeth, fluoride and preventive sealants, and monitoring of tooth growth and bite — keeping you involved at every step.

## A gentle reminder
Don't wait until your child is in pain to see a dentist. Early check-ups and prevention make treatment simpler, shorter and far more comfortable.`,
    },
    coverImageUrl: "/images/hero-desktop.webp",
    category: { ar: "طب أسنان الأطفال", en: "Pediatric Dentistry" },
    published: true,
    publishedAt: "2026-09-14",
    readingTimeMinutes: 4,
  },
  {
    id: "daily-oral-care-guide",
    slug: "daily-oral-care-guide",
    title: {
      ar: "روتين يومي بسيط لابتسامة أكثر صحة",
      en: "A simple daily routine for a healthier smile",
    },
    excerpt: {
      ar: "عادات صغيرة تستغرق دقائق معدودة، لكنها تصنع فرقاً كبيراً في صحة أسنانك ولثتك.",
      en: "Small habits that take only minutes a day, yet make a real difference to your teeth and gums.",
    },
    content: {
      ar: `العناية بالأسنان اليومية لا تحتاج إلى أدوات معقدة أو وقت طويل، بل إلى عادات ثابتة وصحيحة. إليك روتيناً بسيطاً يمكنك البدء به اليوم.

## صباحاً ومساءً
- فرّش أسنانك مرتين يومياً لمدة دقيقتين باستخدام فرشاة ناعمة ومعجون يحتوي على الفلورايد
- استخدم الخيط الطبي أو الخيط المائي مرة واحدة يومياً على الأقل، ويفضل قبل النوم
- غيّر فرشاة أسنانك كل ثلاثة إلى أربعة أشهر أو عند تلف شعيراتها

## أثناء اليوم
- اشرب الماء بكثرة، فهو يساعد على غسل بقايا الطعام
- قلل من المشروبات الغازية والعصائر المحلاة والقهوة المتكررة
- إذا تناولت طعاماً حمضياً، انتظر نصف ساعة قبل التفريش لتجنب إضعاف المينا
- أكثر من الخضار والفواكه المقرمشة التي تحفز إفراز اللعاب

## لا تنسَ اللسان
تنظيف اللسان بلطف يساعد على تقليل البكتيريا المسببة لرائحة الفم، ويمكن استخدام مكشطة اللسان أو الفرشاة نفسها.

## الفحص الدوري
حتى مع أفضل روتين منزلي، تبقى الزيارة الدورية كل ستة أشهر ضرورية للكشف المبكر عن التسوس ومشاكل اللثة وإزالة الجير المتراكم في الأماكن التي لا تصل إليها الفرشاة.

## الخلاصة
الانتظام أهم من الكمال. ابدأ بعادات بسيطة والتزم بها، وستلاحظ الفرق في نظافة فمك ورائحة نفسك وابتسامتك.`,
      en: `Daily oral care doesn't require complicated tools or a lot of time — just steady, correct habits. Here is a simple routine you can start today.

## Morning and night
- Brush twice a day for two minutes with a soft brush and fluoride toothpaste
- Use dental floss or a water flosser at least once a day, ideally before bed
- Replace your toothbrush every three to four months, or sooner if the bristles fray

## Throughout the day
- Drink plenty of water — it helps wash away food particles
- Limit fizzy drinks, sweetened juices and frequent coffee
- After acidic food or drink, wait about half an hour before brushing to protect your enamel
- Enjoy crunchy vegetables and fruit, which stimulate saliva flow

## Don't forget your tongue
Gently cleaning your tongue helps reduce the bacteria behind bad breath — use a tongue scraper or your toothbrush.

## Regular check-ups
Even with the best home routine, a visit every six months is essential to catch decay and gum problems early and remove tartar from places a brush can't reach.

## The takeaway
Consistency beats perfection. Start with simple habits, stick to them, and you'll notice the difference in how clean your mouth feels, how fresh your breath is and how your smile looks.`,
    },
    coverImageUrl: "/images/services/teeth-cleaning.jpeg",
    category: { ar: "العناية بالأسنان", en: "Oral Care" },
    published: true,
    publishedAt: "2026-08-22",
    readingTimeMinutes: 4,
  },
  {
    id: "root-canal-myths",
    slug: "root-canal-myths",
    title: {
      ar: "علاج العصب: 5 مفاهيم خاطئة يوضحها أطباؤنا",
      en: "Root canal treatment: 5 myths our dentists clear up",
    },
    excerpt: {
      ar: "هل علاج العصب مؤلم؟ وهل الأفضل خلع السن؟ إليك الحقيقة وراء أشهر المفاهيم الخاطئة.",
      en: "Is a root canal painful? Is extraction better? Here's the truth behind the most common myths.",
    },
    content: {
      ar: `علاج العصب من أكثر العلاجات التي تحيط بها شائعات تجعل بعض المرضى يؤجلونه حتى تتدهور الحالة. لنصحح معاً أشهر خمسة مفاهيم خاطئة.

## 1. «علاج العصب مؤلم جداً»
الحقيقة أن الجلسة تُجرى تحت تخدير موضعي فعال، فلا تشعر بالألم أثناء العلاج. غالباً يكون الألم الذي دفعك للزيارة ناتجاً عن الالتهاب نفسه، والعلاج هو ما يزيله.

## 2. «خلع السن أسهل وأفضل»
السن الطبيعي لا يعوَّض مثله أي بديل، حتى مع أفضل الزرعات. علاج العصب يحافظ على سنك الطبيعي وجذره وعظم الفك المحيط به، بينما الخلع يفتح الباب لعلاجات تعويضية إضافية.

## 3. «العلاج يحتاج زيارات كثيرة»
معظم حالات علاج العصب تُنجز في جلسة أو جلستين، حسب شدة الالتهاب وعدد القنوات. بعدها تحتاج غالباً إلى تاج لحماية السن من الكسر.

## 4. «بعد العلاج لن أشعر بالسن مرة أخرى»
السن المعالج يبقى جزءاً حياً من فمك من حيث الإحساس بالمضغ والضغط، لكنه يفقد الإحساس بالألم فقط لأن العصب أُزيل منه.

## 5. «لا داعي للتاج بعد علاج العصب»
السن المعالج بالعصب يصبح أكثر هشاشة، وتركيبه تاج يحميه من الكسر ويعيد له شكله الطبيعي ووظيفته الكاملة.

## الخلاصة
إذا شعرت بألم مستمر أو حساسية شديدة أو تورم في اللثة، لا تنتظر. الفحص المبكر بالأشعة يحدد ما إذا كان السن بحاجة إلى علاج عصب ويجنبك مضاعفات أكبر.`,
      en: `Root canal treatment is surrounded by myths that make some patients delay it until the tooth gets much worse. Let's clear up the five most common ones.

## 1. “Root canals are extremely painful”
The truth is that the procedure is performed under effective local anesthesia, so you won't feel pain during treatment. The pain that brought you in usually comes from the inflammation itself — and treatment is what relieves it.

## 2. “Extraction is easier and better”
Nothing replaces a natural tooth like it, not even the best implants. Root canal treatment keeps your natural tooth, its root and the surrounding jawbone, while extraction opens the door to additional replacement treatment.

## 3. “Treatment takes many visits”
Most root canal cases are completed in one or two visits, depending on the severity of inflammation and the number of canals. Afterwards you usually need a crown to protect the tooth from fracture.

## 4. “I won't feel the tooth again”
A treated tooth remains a living part of your mouth when it comes to sensing pressure and chewing — it only loses pain sensation because the nerve has been removed.

## 5. “A crown isn't needed after a root canal”
A root-canal-treated tooth becomes more brittle, and a crown protects it from fracture while restoring its natural shape and full function.

## The takeaway
If you have persistent pain, sharp sensitivity or gum swelling, don't wait. An early exam with imaging can tell whether your tooth needs a root canal and help you avoid bigger complications.`,
    },
    coverImageUrl: "/images/services/root-canal.jpg",
    category: { ar: "العلاجات الترميمية", en: "Restorative Care" },
    published: true,
    publishedAt: "2026-07-30",
    readingTimeMinutes: 5,
  },
  {
    id: "wisdom-teeth-removal",
    slug: "wisdom-teeth-removal",
    title: {
      ar: "ضرس العقل: متى يكون خلعه ضرورياً؟",
      en: "Wisdom teeth: when is removal necessary?",
    },
    excerpt: {
      ar: "ليس كل ضرس عقل يحتاج إلى خلع. تعرّف على الحالات التي تستدعي التدخل ومتى يمكن تركه.",
      en: "Not every wisdom tooth needs to be removed. Learn when intervention is necessary and when it can stay.",
    },
    content: {
      ar: `ضرس العقل هو آخر ما يظهر من الأسنان، غالباً بين 17 و25 عاماً. ومع ازدحام الفك أحياناً، يجد ضرس العقل مساحة غير كافية للبزوغ بشكل طبيعي، وهنا تبدأ المشاكل.

## متى يستدعي الخلع؟
- عند انطمار الضرس وظهوره جزئياً أو بزاوية خاطئة تسبب ألماً أو تورم اللثة
- عند إصابة الضرس نفسه بالتسوس في مكان يصعب الوصول إليه
- عند إضراره بالسن المجاور أو إحداث ضغط عليه
- عند تكوّن كيس أو التهاب حول الضرس المطمور
- قبل أو أثناء علاج التقويم إذا كان يعيق النتائج

## ومتى يمكن إبقاؤه؟
إذا بزغ ضرس العقل بشكل سليم وكامل، وكان نظيفاً وخالياً من التسوس، ولا يؤثر على الإطباق أو الأسنان المجاورة، فلا حاجة لخلعه. يحتاج حينها إلى التنظيف الجيد والمتابعة الدورية.

## كيف يتم التقييم؟
يبدأ الطبيب بالفحص السريري ثم الأشعة البانورامية أو المقطعية لتحديد شكل الجذور وعلاقتها بالعصب المجاور. بعدها يوضح لك ما إذا كان الخلع ضرورياً والمدة المتوقعة للالتئام.

## نصائح بعد الخلع
- التزم بتعليمات الطبيب حول الكمادات والأدوية
- تناول أطعمة طرية وباردة في اليوم الأول
- تجنب الشفط بالشفاطة والتدخين والمضمضة القوية في أول 24 ساعة
- تواصل مع العيادة إذا استمر النزيف أو ظهر تورم متزايد

## الخلاصة
الفحص الدوري هو الطريقة الأفضل لمعرفة حالة ضروس العقل مبكراً قبل أن تسبب مشاكل تؤثر على بقية الأسنان.`,
      en: `Wisdom teeth are the last teeth to appear, usually between the ages of 17 and 25. In a jaw that may already be crowded, there is often not enough room for them to emerge normally — and that's where problems begin.

## When is removal needed?
- When the tooth is impacted or partly emerged at an angle, causing pain or gum swelling
- When the wisdom tooth itself has decay in a spot that's hard to reach
- When it damages or presses against the neighboring tooth
- When a cyst or infection develops around an impacted tooth
- Before or during orthodontic treatment if it would interfere with results

## And when can it stay?
If a wisdom tooth has emerged fully and healthily, is free of decay and doesn't affect your bite or neighboring teeth, there's no need to remove it. It simply needs good cleaning and regular check-ups.

## How is it assessed?
Your dentist starts with a clinical exam, then takes a panoramic or CBCT scan to map the roots and their relation to nearby nerves. They'll then explain whether removal is necessary and how long healing should take.

## Tips after removal
- Follow your dentist's instructions on ice packs and medication
- Eat soft, cool foods on the first day
- Avoid straws, smoking and vigorous rinsing for the first 24 hours
- Contact the clinic if bleeding continues or swelling increases

## The takeaway
Regular check-ups are the best way to know how your wisdom teeth are doing — before they cause problems that affect the rest of your smile.`,
    },
    coverImageUrl: "/images/services/tooth-extraction.jpeg",
    category: { ar: "العلاجات الترميمية", en: "Restorative Care" },
    published: true,
    publishedAt: "2026-06-12",
    readingTimeMinutes: 5,
  },
];
