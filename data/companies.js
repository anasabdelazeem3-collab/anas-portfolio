// Experience — seven companies (roles & periods from the current site). Photo per company from data/personal-photos.js.
const t = (en, ar) => ({ en, ar });
export const companies = [
  { slug: 'scalen', name: 'SCALEN', chapter: t('Global stories', 'حكايات عالمية'), photo: 'assets/companies/scalen.jpg', logo: null,
    role: t('Media Buyer — Scalen Marketing Agency', 'ميديا باير — سكيلن للتسويق'),
    period: t('November 2026 – Present', 'نوفمبر ٢٠٢٦ – الآن'), place: t('Remote · USA, Canada, UK & Europe', 'عن بُعد · أمريكا وكندا وبريطانيا وأوروبا'),
    points: [
      t('High-ticket medical tourism for Turkish clinics (dental implants, All-on-4/6, Hollywood Smile), targeting patients in the USA, Canada, the UK and Europe.', 'سياحة علاجية هاي تيكت لعيادات تركية (زراعة أسنان، All-on-4/6، هوليوود سمايل)، بتستهدف مرضى في أمريكا وكندا وبريطانيا وأوروبا.'),
      t('WhatsApp lead campaigns on Meta, lead qualification in the CRM, and daily and monthly reports per market.', 'حملات ليدز واتساب على ميتا، وتأهيل الليدز على الـ CRM، وتقارير يومية وشهرية لكل سوق.'),
      t('Video ad scripts and creative direction for each market.', 'سكريبتات إعلانات الفيديو والكريتيف دايركشن لكل سوق.'),
    ], cases: [] },
  { slug: 'e-cart', name: 'E-CART', chapter: t('Growth stories', 'حكايات النمو'), photo: 'assets/companies/ecart.jpg', logo: 'assets/logos/ecart.png',
    role: t('Creative Strategist — E-Cart Solutions & Academy', 'مخطط استراتيجي إبداعي — إي كارت سوليوشنز والأكاديمية'),
    period: t('May 2026 – October 2026', 'مايو ٢٠٢٦ – أكتوبر ٢٠٢٦'), place: t('Hybrid · Mansoura', 'هايبرد · المنصورة'),
    points: [
      t('Content plan, scripts, filming and on-camera hosting for the agency’s short-form series.', 'خطة المحتوى والكتابة والتصوير والتقديم أمام الكاميرا لسلسلة فيديوهات الوكالة.'),
      t('Content partner on the founder’s Q&A-style personal-brand content.', 'شريك محتوى في البرسونال براندينج للمؤسس بأسلوب سؤال وجواب.'),
      t('Campaigns for the academy’s courses and lead generation for Shopify store builds.', 'حملات كورسات الأكاديمية، وحملات ليد جن لإنشاء متاجر Shopify.'),
    ], cases: ['ecart-content-growth'] },
  { slug: 'al-ahly', parent: 'tag', name: 'AL AHLY', chapter: t('Marketing stories', 'حكايات التسويق'), photo: 'assets/companies/alahly.jpg', logo: 'assets/logos/alahly.png',
    role: t('Marketing Specialist (In-House) — Al Ahly Marketing Agency', 'أخصائي تسويق — وكالة الأهلي للتسويق'),
    period: t('March 2025 – April 2026', 'مارس ٢٠٢٥ – أبريل ٢٠٢٦'), place: t('Saudi Arabia', 'السعودية'),
    points: [
      t('Lead generation and client acquisition for the Saudi market across Snapchat, Meta and TikTok.', 'توليد العملاء واستقطابهم للسوق السعودي على سناب وميتا وتيك توك.'),
      t('Monthly target tracking: budget, leads, meetings and paid clients — later moved into a CRM.', 'متابعة شهرية للتارجت: الميزانية والليدز والاجتماعات والعملاء — واتنقلت بعدها على CRM.'),
      t('The “Matrix” motion + AI explainer series as a top-of-funnel lead magnet.', 'سلسلة «ماتريكس» بالموشن والـ AI كليد ماجنت لأعلى الفانل.'),
    ], cases: ['alahli-snapchat', 'alahly-matrix-lead-magnet', 'snapchat-leadgen'] },
  { slug: 'azraq', name: 'AZZRAK', chapter: t('Digital stories', 'حكايات رقمية'), photo: 'assets/companies/azzrak.jpg', logo: 'assets/logos/azzrak.png',
    role: t('Media Buyer (promoted from Junior) — Azzrak', 'ميديا باير (اترقّيت من جونيور) — أزرك'),
    period: t('April 2024 – March 2025', 'أبريل ٢٠٢٤ – مارس ٢٠٢٥'), place: t('Remote', 'عن بُعد'),
    points: [
      t('Paid campaigns on TikTok, Snapchat and Meta for private products and Darb Shipping.', 'حملات مدفوعة على تيك توك وسناب وميتا لمنتجات خاصة ولدرب شيبينج.'),
      t('Budget management focused on cost-efficiency and return.', 'إدارة ميزانيات بتركيز على الكفاءة والعائد.'),
    ], cases: ['maysara', 'sheis', 'operamck', 'oneline'],
    quote: t('Azzrak was the beginning — the place that opened marketing up for me. It taught me to persevere, and to treat people’s work and the money they spend as a trust. I hit real numbers for clients there and learned more than I can count. I’m proud I started somewhere like this.',
      'أزرك كانت البداية، المكان اللي فتحلي باب التسويق. علّمني أثابر في شغلي، وأتعامل مع شغل الناس وفلوسهم اللي بتتصرف كأمانة. حققت أرقام لعملاء واتعلمت حاجات كتير قوي. وأنا فخور إني بدأت في مكان زي ده.') },
  { slug: 'mohareb', name: 'MOHARB', chapter: t('Conversion stories', 'حكايات التحويل'), photo: 'assets/companies/moharb.jpg', logo: 'assets/logos/moharb.png',
    role: t('Lead Generation Specialist — Moharb Corporation', 'أخصائي توليد عملاء — مؤسسة محارب'),
    period: t('May 2026 – Present', 'مايو ٢٠٢٦ – الآن'), place: t('Remote · Saudi market', 'عن بُعد · السوق السعودي'),
    points: [
      t('Lead generation for a digital-marketing service in Saudi Arabia: WhatsApp message funnels on Meta.', 'توليد عملاء لخدمة تسويق رقمي في السعودية: فانلز رسائل واتساب على ميتا.'),
      t('Lead quality first: tracking per ad, lead distribution and follow-up in the CRM.', 'جودة الليد أولًا: تتبع لكل إعلان، وتوزيع الليدز ومتابعتها على الـ CRM.'),
      t('Daily spend tracking, plus weekly and monthly performance reports. Results will be added here when the role ends.', 'متابعة يومية للصرف، وتقارير أداء أسبوعية وشهرية. النتايج هتتضاف هنا بعد ما الشغل يخلص.'),
    ], cases: [] },
  { slug: 'seet', parent: 'tag', name: 'SEET / SMT', chapter: t('Creative stories', 'حكايات إبداعية'), photo: 'assets/companies/seet.jpg', logo: 'assets/logos/seet.svg',
    role: t('Business Development & Paid Ads Specialist — Seet / SMT', 'تطوير أعمال وإعلانات مدفوعة — صيت / SMT'),
    period: t('April 2025 – April 2026', 'أبريل ٢٠٢٥ – أبريل ٢٠٢٦'), place: t('Saudi Arabia', 'السعودية'),
    points: [
      t('Ad copywriting, campaign launches, sales follow-up and CRM — the whole pipeline.', 'كتابة الإعلانات وإطلاق الحملات ومتابعة السيلز والـ CRM — الرحلة كاملة.'),
      t('Celebrity-based packages for business owners.', 'باقات مشاهير لأصحاب البيزنس.'),
    ], cases: ['seet-crm-pipeline'] },
  { slug: 'tag', name: 'TAG', chapter: t('Al-Ahly & Seet, under one roof', 'الأهلي وصيت تحت سقف واحد'), photo: 'assets/companies/tag.jpg', logo: null,
    role: t('Media Buyer In-House (Lead Generation) — TAG Creative Hub (Al-Ahly Marketing Agency · Seet / SMT)', 'ميديا باير إن هاوس (توليد عملاء) — TAG Creative Hub (وكالة الأهلي للتسويق · صيت / SMT)'),
    period: t('March 2025 – April 2026', 'مارس ٢٠٢٥ – أبريل ٢٠٢٦'), place: t('On-site · Egypt (Saudi clients)', 'من المكتب · مصر (عملاء في السعودية)'),
    children: ['al-ahly', 'seet'],
    points: [
      t('One role across the TAG umbrella: Al-Ahly Marketing Agency and Seet / SMT are both TAG companies.', 'دور واحد تحت مظلة TAG: وكالة الأهلي للتسويق وصيت / SMT الاتنين شركات تابعة لـ TAG.'),
      t('End-to-end lead generation on Snapchat, Meta and TikTok — from copy and launch to sales follow-up and CRM.', 'توليد عملاء من الأول للآخر على سناب وميتا وتيك توك — من كتابة الإعلان والإطلاق لحد متابعة السيلز والـ CRM.'),
      t('Monthly performance reports for both companies: budget, leads, meetings and paying clients.', 'تقارير أداء شهرية للشركتين: الميزانية والليدز والاجتماعات والعملاء اللي دفعوا.'),
    ], cases: ['alahli-snapchat', 'seet-crm-pipeline', 'alahly-matrix-lead-magnet', 'meta-b2b-contract'] },
];
export const contact = {
  email: 'anasabdelazeem3@gmail.com',
  phone: '+20 100 835 2018', phoneTel: '+201008352018', whatsapp: '201008352018', cv: 'assets/cv/Anas_Abdelazeem_CV.pdf',
  social: [
    ['Instagram', 'https://www.instagram.com/anas.abdel3zeem/'],
    ['LinkedIn', 'https://www.linkedin.com/in/anas-abdelazeem/'],
    ['Facebook', 'https://www.facebook.com/anss.abdelazeem'],
  ],
};
// Display order (top-level only; Al-Ahly & Seet live under TAG).
export const companyOrder = ['scalen', 'mohareb', 'e-cart', 'tag', 'azraq'];
