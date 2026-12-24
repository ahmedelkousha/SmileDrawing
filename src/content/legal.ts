import type { LocalizedList, LocalizedString } from "@/types";

export type LegalSection = {
  heading: LocalizedString;
  paragraphs?: LocalizedString[];
  bullets?: LocalizedList;
};

export type LegalDocument = {
  lastUpdated: string;
  sections: LegalSection[];
};

/** Date shown in the "Last updated" line of both legal pages. */
export const LEGAL_LAST_UPDATED = "2026-12-23";

/**
 * Bilingual legal copy. TODO: replace content — have the clinic's legal counsel
 * review both documents before publishing (contact details, retention periods, jurisdiction).
 */
export const privacyDocument: LegalDocument = {
  lastUpdated: LEGAL_LAST_UPDATED,
  sections: [
    {
      heading: { ar: "مقدمة", en: "Introduction" },
      paragraphs: [
        {
          ar: "يهتم مركز رسمة الابتسامة لطب وتجميل الأسنان («نحن»، «المركز») بخصوصية زوار موقعه الإلكتروني. توضح هذه السياسة نوع المعلومات التي نتعامل معها عند استخدامك للموقع، وكيفية استخدامها وحمايتها، وحقوقك فيما يتعلق بها.",
          en: "Smile Drawing Dental & Cosmetic Center (“we”, “the Center”) respects the privacy of visitors to its website. This policy explains what information we handle when you use the site, how it is used and protected, and your rights in relation to it.",
        },
      ],
    },
    {
      heading: { ar: "المعلومات التي نجمعها", en: "Information we collect" },
      paragraphs: [
        {
          ar: "لا يحتوي الموقع على قاعدة بيانات للمرضى، ولا نحتفظ ببياناتك الشخصية على خوادم الموقع. المعلومات التي تدخلها في نماذج الحجز أو التواصل — مثل الاسم ورقم الجوال والخدمة المطلوبة والتاريخ والملاحظات — تُستخدم فقط لصياغة رسالة واتساب تُفتح على جهازك لترسلها بنفسك إلى المركز.",
          en: "This website has no patient database and does not store your personal details on its servers. The information you enter in the booking or contact forms — such as your name, mobile number, requested service, date and notes — is used only to prepare a WhatsApp message that opens on your device for you to send to the Center yourself.",
        },
        {
          ar: "قد تُسجَّل تلقائياً معلومات تقنية عامة لا تحدد هويتك، مثل نوع المتصفح والجهاز والصفحات التي زرتها، وذلك لأغراض تشغيل الموقع وتحسين أدائه.",
          en: "General technical information that does not identify you — such as browser type, device and pages visited — may be logged automatically for the purpose of operating and improving the site.",
        },
      ],
    },
    {
      heading: { ar: "كيف نستخدم المعلومات", en: "How we use information" },
      paragraphs: [
        {
          ar: "نستخدم المعلومات التي تصلنا عبر واتساب أو الهاتف أو البريد الإلكتروني للرد على استفساراتك، وتنسيق مواعيدك، وتقديم الرعاية الصحية لك، ولأغراض المتابعة الإدارية المرتبطة بذلك فقط. لا نبيع بياناتك الشخصية ولا نشاركها مع أطراف أخرى لأغراض تسويقية.",
          en: "Information you send us through WhatsApp, phone or email is used only to answer your enquiries, coordinate your appointments, provide your dental care and handle related administrative follow-up. We do not sell your personal data or share it with others for marketing purposes.",
        },
      ],
    },
    {
      heading: { ar: "واتساب والخدمات الخارجية", en: "WhatsApp and third-party services" },
      paragraphs: [
        {
          ar: "تُفتح روابط واتساب في تطبيق واتساب أو نسخته على الويب، وتخضع المحادثات لسياسة خصوصية واتساب التابعة لشركة ميتا. كما يتضمن الموقع خريطة Google Maps لعرض موقع المركز، وقد يؤدي تحميلها إلى معالجة معلومات تقنية من قِبل Google وفق سياساتها.",
          en: "WhatsApp links open in the WhatsApp app or WhatsApp Web, and conversations there are governed by WhatsApp’s privacy policy under Meta. The website also embeds a Google Maps map to show the Center’s location; loading it may involve Google processing technical information under its own policies.",
        },
      ],
    },
    {
      heading: { ar: "ملفات تعريف الارتباط", en: "Cookies" },
      paragraphs: [
        {
          ar: "لا يستخدم الموقع ملفات تعريف ارتباط إعلانية أو تتبعية. قد يستخدم ملفات تقنية ضرورية لتذكر اختيار اللغة وتشغيل وظائف الموقع الأساسية، ويمكنك التحكم بها من إعدادات متصفحك.",
          en: "The website does not use advertising or tracking cookies. It may use essential technical storage to remember your language choice and operate core site features; you can manage this through your browser settings.",
        },
      ],
    },
    {
      heading: { ar: "حفظ البيانات وحمايتها", en: "Retention and security" },
      paragraphs: [
        {
          ar: "تُحفظ محادثات واتساب والسجلات الإدارية لدى المركز للمدة اللازمة لتنسيق الموعد وتقديم الرعاية، وفق الأنظمة الصحية المعمول بها في المملكة العربية السعودية. ونطبّق إجراءات تنظيمية وتقنية معقولة لحماية معلوماتك من الوصول أو الاستخدام غير المصرح به.",
          en: "WhatsApp conversations and administrative records are kept by the Center for as long as needed to coordinate your appointment and provide care, in line with applicable health regulations in the Kingdom of Saudi Arabia. We apply reasonable organizational and technical safeguards to protect your information from unauthorized access or use.",
        },
      ],
    },
    {
      heading: { ar: "حقوقك", en: "Your rights" },
      paragraphs: [
        {
          ar: "وفقاً لنظام حماية البيانات الشخصية في المملكة، يحق لك طلب الوصول إلى بياناتك الشخصية التي نحتفظ بها، أو تصحيحها، أو طلب حذفها حيث لا يمنع ذلك التزام نظامي. يمكنك تقديم أي طلب عبر بيانات التواصل أدناه وسنستجيب خلال مدة معقولة.",
          en: "Under the Saudi Personal Data Protection Law, you may request access to the personal data we hold about you, ask for it to be corrected, or request its deletion where no legal obligation prevents it. You can make a request using the contact details below and we will respond within a reasonable period.",
        },
      ],
    },
    {
      heading: { ar: "خصوصية الأطفال", en: "Children’s privacy" },
      paragraphs: [
        {
          ar: "الموقع مخصص للاستخدام العام، ونطلب من الأطفال دون سن 18 عاماً عدم إرسال بياناتهم الشخصية عبر النماذج إلا بمشاركة ولي الأمر أو بإذنه.",
          en: "The website is intended for general audiences. We ask children under 18 not to submit personal details through the forms except with the involvement or permission of a parent or guardian.",
        },
      ],
    },
    {
      heading: { ar: "تحديثات هذه السياسة", en: "Updates to this policy" },
      paragraphs: [
        {
          ar: "قد نحدّث سياسة الخصوصية من وقت لآخر لمواكبة التطورات التنظيمية أو التشغيلية، وسيظهر تاريخ آخر تحديث في أعلى الصفحة. ننصحك بمراجعتها دورياً.",
          en: "We may update this privacy policy from time to time to reflect regulatory or operational changes; the date of the latest update appears at the top of the page. We encourage you to review it periodically.",
        },
      ],
    },
    {
      heading: { ar: "التواصل معنا", en: "Contact us" },
      paragraphs: [
        {
          ar: "لأي سؤال أو طلب يتعلق بالخصوصية، تواصل معنا عبر البريد الإلكتروني smiledrawing9@gmail.com أو الهاتف 0568032681، أو بزيارة المركز في شارع فلسطين، مقابل الراية الحمراء، جدة.",
          en: "For any privacy question or request, contact us at smiledrawing9@gmail.com or on 0568032681, or visit the Center at Palestine Street, opposite Al Raya Al Hamra, Jeddah.",
        },
      ],
    },
  ],
};

export const termsDocument: LegalDocument = {
  lastUpdated: LEGAL_LAST_UPDATED,
  sections: [
    {
      heading: { ar: "قبول الشروط", en: "Acceptance of terms" },
      paragraphs: [
        {
          ar: "باستخدامك موقع مركز رسمة الابتسامة لطب وتجميل الأسنان فإنك توافق على هذه الشروط والأحكام وعلى سياسة الخصوصية. إذا لم توافق على أي منها، يُرجى عدم استخدام الموقع. الموقع متاح باللغتين العربية والإنجليزية، وفي حال وجود اختلاف يُرجَّح النص العربي.",
          en: "By using the Smile Drawing Dental & Cosmetic Center website you agree to these Terms & Conditions and to the Privacy Policy. If you do not agree with any part of them, please do not use the site. The site is available in Arabic and English; in case of discrepancy, the Arabic text prevails.",
        },
      ],
    },
    {
      heading: { ar: "طبيعة المحتوى", en: "Nature of the content" },
      paragraphs: [
        {
          ar: "المحتوى المنشور في الموقع — بما في ذلك صفحات الخدمات والمقالات والأسئلة الشائعة — هو لأغراض التوعية والمعلومات العامة فقط، ولا يُعد استشارة طبية أو تشخيصاً أو خطة علاجية. لا يمكن أن يحل المحتوى الرقمي محل الفحص السريري لدى طبيب الأسنان.",
          en: "Content published on this website — including service pages, articles and FAQs — is provided for general awareness and information only and does not constitute medical advice, diagnosis or a treatment plan. Digital content is no substitute for an in-person clinical examination by a dentist.",
        },
        {
          ar: "إذا كنت تعاني من ألم شديد أو تورم أو إصابة في الفم أو الأسنان، يُرجى التواصل مع المركز هاتفياً أو مراجعة أقرب قسم طوارئ دون تأخير.",
          en: "If you are experiencing severe pain, swelling or an injury to your mouth or teeth, please contact the Center by phone or visit the nearest emergency department without delay.",
        },
      ],
    },
    {
      heading: { ar: "المواعيد والحجز", en: "Appointments and booking" },
      paragraphs: [
        {
          ar: "إرسال طلب الموعد عبر النماذج أو واتساب لا يُعد تأكيداً نهائياً للموعد. يُعد الموعد مؤكداً فقط بعد رد فريق تنسيق المواعيد في المركز عليك وتأكيد التاريخ والوقت، بحسب توفر الأطباء. مواعيد العمل من السبت إلى الخميس بين 1:00 ظهراً و10:00 مساءً، والجمعة إجازة، وقد تختلف المواعيد في رمضان والأعياد.",
          en: "Submitting an appointment request through the forms or WhatsApp is not a final confirmation. An appointment is confirmed only after the Center’s coordination team replies and confirms the date and time, subject to doctor availability. Working hours are Saturday to Thursday, 1:00 PM to 10:00 PM; Fridays are closed, and hours may differ during Ramadan and public holidays.",
        },
        {
          ar: "قد تحتاج بعض الخدمات إلى استشارة وفحص أولي وأشعة قبل تحديد الخطة العلاجية والمدة والتكلفة، ويتم إعلامك بذلك في العيادة قبل بدء أي إجراء.",
          en: "Some services require an initial consultation, examination and imaging before the treatment plan, duration and cost can be determined; you will be informed of this at the clinic before any procedure begins.",
        },
      ],
    },
    {
      heading: { ar: "المدفوعات", en: "Payments" },
      paragraphs: [
        {
          ar: "لا يستوفي الموقع أي مبالغ مالية ولا يعالج مدفوعات إلكترونية. تُدفع التكاليف في المركز مباشرةً وفق وسائل الدفع المتاحة، ويُطلعك فريق المركز على التكلفة قبل بدء العلاج.",
          en: "The website does not collect any payments and does not process online transactions. Fees are paid at the Center directly using the available payment methods, and our team will inform you of the cost before treatment begins.",
        },
      ],
    },
    {
      heading: { ar: "الاستخدام المسموح للموقع", en: "Acceptable use" },
      paragraphs: [
        {
          ar: "يلتزم الزائر باستخدام الموقع للأغراض المشروعة فقط، وعدم إرسال معلومات كاذبة عبر النماذج، أو محاولة الوصول غير المصرح به إلى أنظمة الموقع، أو استخدام أي وسيلة آلية لجمع محتواه أو نسخه أو إعادة نشره دون إذن مسبق.",
          en: "Visitors agree to use the site only for lawful purposes, not to submit false information through the forms, not to attempt unauthorized access to the site’s systems, and not to use automated means to scrape, copy or republish its content without prior permission.",
        },
      ],
    },
    {
      heading: { ar: "الملكية الفكرية", en: "Intellectual property" },
      paragraphs: [
        {
          ar: "اسم «مركز رسمة الابتسامة» وشعاره ونصوص الموقع وتصاميمه وصوره مملوكة للمركز أو مرخصة له، ولا يجوز إعادة استخدامها أو تعديلها أو توزيعها لأي غرض تجاري دون موافقة كتابية مسبقة من المركز.",
          en: "The “Smile Drawing” name and logo, and the site’s text, designs and images, are owned by or licensed to the Center and may not be reused, modified or distributed for any commercial purpose without the Center’s prior written consent.",
        },
      ],
    },
    {
      heading: { ar: "الروابط والخدمات الخارجية", en: "External links and services" },
      paragraphs: [
        {
          ar: "يتضمن الموقع روابط لخدمات خارجية مثل واتساب وخرائط Google ومواقع التواصل الاجتماعي. لا نتحكم في تلك الخدمات ولا نتحمل مسؤولية محتواها أو سياساتها، واستخدامك لها يخضع لشروطها الخاصة.",
          en: "The website includes links to external services such as WhatsApp, Google Maps and social media platforms. We do not control those services and are not responsible for their content or policies; your use of them is subject to their own terms.",
        },
      ],
    },
    {
      heading: { ar: "حدود المسؤولية", en: "Limitation of liability" },
      paragraphs: [
        {
          ar: "نبذل جهداً معقولاً للحفاظ على دقة المحتوى وتحديثه وتوفر الموقع، لكننا لا نضمن خلو الموقع من الأخطاء أو الانقطاع المؤقت. لا يتحمل المركز المسؤولية عن أي أضرار غير مباشرة أو تبعية تنشأ عن الاعتماد على محتوى الموقع العام دون مراجعة الطبيب المختص.",
          en: "We make reasonable efforts to keep the content accurate and current and the site available, but we do not guarantee that it will be error-free or uninterrupted. The Center is not liable for any indirect or consequential loss arising from reliance on general website content without consulting a qualified dentist.",
        },
      ],
    },
    {
      heading: { ar: "التعديلات", en: "Changes to these terms" },
      paragraphs: [
        {
          ar: "يحق للمركز تحديث هذه الشروط في أي وقت، ويُعد استمرارك في استخدام الموقع بعد نشر التعديلات موافقة عليها. يُرجى مراجعة هذه الصفحة دورياً للاطلاع على آخر نسخة.",
          en: "The Center may update these terms at any time, and your continued use of the site after changes are posted constitutes acceptance of them. Please review this page periodically for the latest version.",
        },
      ],
    },
    {
      heading: { ar: "القانون الواجب التطبيق", en: "Governing law" },
      paragraphs: [
        {
          ar: "تخضع هذه الشروط وتُفسَّر وفقاً لأنظمة المملكة العربية السعودية، وتختص محاكم مدينة جدة بأي نزاع ينشأ عن استخدام الموقع، دون الإخلال بحقوق المرضى المقررة بموجب أنظمة القطاع الصحي.",
          en: "These terms are governed by and construed in accordance with the laws of the Kingdom of Saudi Arabia, and the courts of Jeddah have jurisdiction over any dispute arising from use of the site, without prejudice to patients’ rights under health-sector regulations.",
        },
      ],
    },
    {
      heading: { ar: "التواصل معنا", en: "Contact us" },
      paragraphs: [
        {
          ar: "لأي استفسار حول هذه الشروط، تواصل معنا عبر البريد الإلكتروني smiledrawing9@gmail.com أو الهاتف 0568032681، أو بزيارة المركز في شارع فلسطين، مقابل الراية الحمراء، جدة.",
          en: "For any question about these terms, contact us at smiledrawing9@gmail.com or on 0568032681, or visit the Center at Palestine Street, opposite Al Raya Al Hamra, Jeddah.",
        },
      ],
    },
  ],
};
