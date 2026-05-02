/* ═══════════════════════════════════════════════════════
   PRODUCTIONS RAYN — i18n (Internationalisation)
   Supports: EN | FR | AR
   ═══════════════════════════════════════════════════════ */

const translations = {
  en: {
    brand:           "PRODUCTIONS RAYN",
    nav_about:       "About",
    nav_services:    "Services",
    nav_portfolio:   "Portfolio",
    nav_reviews:     "Reviews",
    nav_contact:     "Contact",
    hero_eyebrow:    "Creative Production House",
    hero_title:      "We Craft Visual Stories That Last.",
    hero_sub:        "From concept to final cut — cinematic, purposeful, unforgettable.",
    cta_quote:       "Request a Quote",
    cta_work:        "View Our Work",
    label_about:     "About Us",
    about_title:     "A Studio Built on Intention",
    about_body1:     "Productions Rayn is a creative production company dedicated to cinematic storytelling. We work with brands, artists, and institutions to produce content that moves people — visually and emotionally.",
    about_body2:     "From commercial films to documentary work, every project begins with a single question: what do you want your audience to feel?",
    stat_projects:   "Projects",
    stat_years:      "Years",
    stat_clients:    "Clients",
    label_services:  "What We Do",
    services_title:  "Our Offerings",
    srv_more:        "Learn more",
    srv1_title:      "Commercial Production",
    srv1_desc:       "High-impact commercial films for brands ready to stand out in a crowded market.",
    srv1_detail:     "Full pre-production, on-set direction, post-production color grading and sound design included.",
    srv2_title:      "Documentary Film",
    srv2_desc:       "Authentic, human-centered storytelling from field research to final cut.",
    srv2_detail:     "Interview direction, cinema vérité filming, archival research, and narrative structuring for broadcast-ready documentaries.",
    srv3_title:      "Event Coverage",
    srv3_desc:       "Elegant multi-camera event films that preserve every meaningful moment.",
    srv3_detail:     "Corporate events, galas, cultural ceremonies, and private commissions. Delivered as cinema-grade films, not simple recordings.",
    srv4_title:      "Photography",
    srv4_desc:       "Editorial and commercial photography with a cinematic eye for light and composition.",
    srv4_detail:     "Portrait, product, architectural, and event photography. Delivered with full retouching and licensing.",
    srv5_title:      "Post-Production",
    srv5_desc:       "Color grading, sound design, VFX compositing, and motion graphics.",
    srv5_detail:     "Our post suite handles projects of any scale — from social reels to broadcast-quality feature films.",
    srv6_title:      "Brand Content",
    srv6_desc:       "Strategic content series designed to build brand equity across digital platforms.",
    srv6_detail:     "Long-form brand storytelling, social series, behind-the-scenes content, and creator collaborations.",
    label_portfolio: "Selected Work",
    portfolio_title: "Our Portfolio",
    filter_all:      "All",
    filter_commercial: "Commercial",
    filter_doc:      "Documentary",
    filter_event:    "Event",
    filter_photo:    "Photography",
    label_reviews:   "Client Voices",
    reviews_title:   "What They Say",
    rev1_text:       '"Productions Rayn elevated our brand film beyond anything we imagined. The team\'s attention to detail is extraordinary."',
    rev1_name:       "Sophie Laurent",
    rev1_role:       "Marketing Director, Luxe Co.",
    rev2_text:       '"The documentary they produced for us won a regional award. True storytellers with a cinematic vision that\'s rare to find."',
    rev2_name:       "Karim Benali",
    rev2_role:       "Executive Producer, Canal Plus",
    rev3_text:       '"Our gala coverage was breathtaking. Every frame felt intentional. We\'ve worked with many production houses — Rayn is simply different."',
    rev3_name:       "Amina Rousseau",
    rev3_role:       "Events Director, Fondation Arc",
    rev4_text:       '"Professional, creative, and always on time. The brand content series they produced drove a 40% increase in engagement for us."',
    rev4_name:       "Thomas Mbeki",
    rev4_role:       "CEO, Horizon Retail Group",
    cta_label:       "Start a Project",
    cta_title:       "Ready to Create Something Extraordinary?",
    cta_sub:         "Let's talk about your vision. We'll take it from there.",
    label_contact:   "Get In Touch",
    contact_title:   "Let's Talk",
    contact_intro:   "Whether you have a project brief or just an idea — we'd love to hear from you.",
    contact_location:"Paris, France · Available Worldwide",
    form_name:       "Full Name",
    form_email:      "Email Address",
    form_phone:      "Phone (optional)",
    form_service:    "Service Needed",
    form_select:     "Select a service...",
    form_message:    "Tell us about your project",
    form_submit:     "Send Message",
    form_success:    "Thank you! We'll be in touch shortly.",
    footer_copy:     "© 2025 Dev-Shofiqur | All rights reserved.",
    footer_privacy:  "Privacy",
    footer_legal:    "Legal"
  },

  fr: {
    brand:           "PRODUCTIONS RAYN",
    nav_about:       "À Propos",
    nav_services:    "Services",
    nav_portfolio:   "Portfolio",
    nav_reviews:     "Avis",
    nav_contact:     "Contact",
    hero_eyebrow:    "Maison de Production Créative",
    hero_title:      "Nous Créons des Histoires Visuelles qui Durent.",
    hero_sub:        "Du concept à la dernière image — cinématographique, intentionnel, inoubliable.",
    cta_quote:       "Demander un Devis",
    cta_work:        "Voir Nos Réalisations",
    label_about:     "À Propos",
    about_title:     "Un Studio Fondé sur l'Intention",
    about_body1:     "Productions Rayn est une maison de production créative dédiée à la narration cinématographique. Nous collaborons avec des marques, des artistes et des institutions pour produire des contenus qui touchent les gens.",
    about_body2:     "Des films commerciaux aux documentaires, chaque projet commence par une question : qu'est-ce que vous voulez que votre public ressente ?",
    stat_projects:   "Projets",
    stat_years:      "Années",
    stat_clients:    "Clients",
    label_services:  "Ce Que Nous Faisons",
    services_title:  "Nos Services",
    srv_more:        "En savoir plus",
    srv1_title:      "Production Commerciale",
    srv1_desc:       "Films commerciaux à fort impact pour des marques qui veulent se démarquer.",
    srv1_detail:     "Pré-production complète, direction sur set, étalonnage couleur et design sonore inclus.",
    srv2_title:      "Film Documentaire",
    srv2_desc:       "Narration authentique et humaine, de la recherche terrain au montage final.",
    srv2_detail:     "Direction d'interviews, tournage cinéma vérité, recherche d'archives et structuration narrative.",
    srv3_title:      "Couverture Événementielle",
    srv3_desc:       "Films événementiels multi-caméras qui préservent chaque moment significatif.",
    srv3_detail:     "Événements d'entreprise, galas, cérémonies culturelles et commandes privées.",
    srv4_title:      "Photographie",
    srv4_desc:       "Photographie éditoriale et commerciale avec un regard cinématographique.",
    srv4_detail:     "Portrait, produit, architecture et événements. Livré avec retouche complète et droits.",
    srv5_title:      "Post-Production",
    srv5_desc:       "Étalonnage couleur, design sonore, compositing VFX et motion graphics.",
    srv5_detail:     "Notre suite de post-production gère des projets de toute envergure.",
    srv6_title:      "Contenu de Marque",
    srv6_desc:       "Séries de contenu stratégique pour renforcer l'image de marque sur les plateformes numériques.",
    srv6_detail:     "Narration de marque longue durée, séries sociales, coulisses et collaborations créateurs.",
    label_portfolio: "Travaux Sélectionnés",
    portfolio_title: "Notre Portfolio",
    filter_all:      "Tous",
    filter_commercial: "Commercial",
    filter_doc:      "Documentaire",
    filter_event:    "Événement",
    filter_photo:    "Photographie",
    label_reviews:   "Voix de Clients",
    reviews_title:   "Ce Qu'Ils Disent",
    rev1_text:       '"Productions Rayn a élevé notre film de marque au-delà de tout ce que nous imaginions."',
    rev1_name:       "Sophie Laurent",
    rev1_role:       "Directrice Marketing, Luxe Co.",
    rev2_text:       '"Le documentaire qu\'ils ont produit a remporté un prix régional. De vrais conteurs avec une vision cinématographique rare."',
    rev2_name:       "Karim Benali",
    rev2_role:       "Producteur Exécutif, Canal Plus",
    rev3_text:       '"Notre couverture de gala était époustouflante. Chaque image semblait intentionnelle."',
    rev3_name:       "Amina Rousseau",
    rev3_role:       "Directrice Événements, Fondation Arc",
    rev4_text:       '"Professionnel, créatif et toujours ponctuel. La série de contenu a augmenté notre engagement de 40 %."',
    rev4_name:       "Thomas Mbeki",
    rev4_role:       "PDG, Horizon Retail Group",
    cta_label:       "Démarrer un Projet",
    cta_title:       "Prêt à Créer Quelque Chose d'Extraordinaire ?",
    cta_sub:         "Parlons de votre vision. Nous ferons le reste.",
    label_contact:   "Contactez-Nous",
    contact_title:   "Parlons-En",
    contact_intro:   "Que vous ayez un brief ou simplement une idée — nous aimerions vous entendre.",
    contact_location:"Paris, France · Disponible dans le monde entier",
    form_name:       "Nom Complet",
    form_email:      "Adresse Email",
    form_phone:      "Téléphone (optionnel)",
    form_service:    "Service Requis",
    form_select:     "Sélectionner un service...",
    form_message:    "Parlez-nous de votre projet",
    form_submit:     "Envoyer le Message",
    form_success:    "Merci ! Nous vous recontacterons rapidement.",
    footer_copy:     "© 2026 Dve-Shofiqur | Tous droits réservés.",
    footer_privacy:  "Confidentialité",
    footer_legal:    "Mentions légales"
  },

  ar: {
    brand:           "برودكشنز رين",
    nav_about:       "من نحن",
    nav_services:    "خدماتنا",
    nav_portfolio:   "أعمالنا",
    nav_reviews:     "آراء العملاء",
    nav_contact:     "تواصل معنا",
    hero_eyebrow:    "شركة إنتاج إبداعية",
    hero_title:      "نصنع قصصاً بصرية تدوم.",
    hero_sub:        "من الفكرة إلى اللقطة الأخيرة — سينمائي، هادف، لا يُنسى.",
    cta_quote:       "طلب عرض سعر",
    cta_work:        "مشاهدة أعمالنا",
    label_about:     "من نحن",
    about_title:     "استوديو مبني على الهدف",
    about_body1:     "برودكشنز رين هي شركة إنتاج إبداعية متخصصة في رواية القصص السينمائية. نعمل مع العلامات التجارية والفنانين والمؤسسات لإنتاج محتوى يُحرك الناس بصرياً وعاطفياً.",
    about_body2:     "من الأفلام التجارية إلى الوثائقية، يبدأ كل مشروع بسؤال واحد: ماذا تريد أن يشعر به جمهورك؟",
    stat_projects:   "مشروع",
    stat_years:      "سنوات",
    stat_clients:    "عميل",
    label_services:  "ما نقدمه",
    services_title:  "خدماتنا",
    srv_more:        "اعرف المزيد",
    srv1_title:      "الإنتاج التجاري",
    srv1_desc:       "أفلام تجارية عالية التأثير للعلامات التجارية الراغبة في التميز.",
    srv1_detail:     "الإنتاج الكامل، الإخراج الميداني، تصحيح الألوان وتصميم الصوت.",
    srv2_title:      "الفيلم الوثائقي",
    srv2_desc:       "رواية أصيلة ومتمحورة حول الإنسان من البحث الميداني إلى المونتاج النهائي.",
    srv2_detail:     "إخراج المقابلات، التصوير الواقعي، البحث الأرشيفي والبناء السردي.",
    srv3_title:      "تغطية الفعاليات",
    srv3_desc:       "أفلام فعاليات متعددة الكاميرا تحفظ كل لحظة ذات معنى.",
    srv3_detail:     "الفعاليات المؤسسية، حفلات الجالا، المراسيم الثقافية والطلبيات الخاصة.",
    srv4_title:      "التصوير الفوتوغرافي",
    srv4_desc:       "تصوير تحريري وتجاري بعين سينمائية للضوء والتكوين.",
    srv4_detail:     "تصوير الشخصيات، المنتجات، العمارة والفعاليات. مع تعديل كامل وترخيص.",
    srv5_title:      "ما بعد الإنتاج",
    srv5_desc:       "تصحيح الألوان، تصميم الصوت، مؤثرات بصرية وموشن جرافيك.",
    srv5_detail:     "نتعامل مع مشاريع من جميع الأحجام، من مقاطع السوشيال ميديا إلى الأفلام.",
    srv6_title:      "محتوى العلامة التجارية",
    srv6_desc:       "سلاسل محتوى استراتيجية لبناء قيمة العلامة التجارية على المنصات الرقمية.",
    srv6_detail:     "رواية القصص الموسعة، السلاسل الاجتماعية، محتوى الكواليس والتعاون مع المبدعين.",
    label_portfolio: "أعمال مختارة",
    portfolio_title: "محفظة أعمالنا",
    filter_all:      "الكل",
    filter_commercial: "تجاري",
    filter_doc:      "وثائقي",
    filter_event:    "فعاليات",
    filter_photo:    "تصوير",
    label_reviews:   "أصوات العملاء",
    reviews_title:   "ماذا يقولون",
    rev1_text:       '"رفعت برودكشنز رين فيلم علامتنا التجارية إلى ما هو أبعد مما تخيلناه. الاهتمام بالتفاصيل لا مثيل له."',
    rev1_name:       "Sophie Laurent",
    rev1_role:       "مديرة التسويق، Luxe Co.",
    rev2_text:       '"الفيلم الوثائقي الذي أنتجوه لنا فاز بجائزة إقليمية. رواة حقيقيون برؤية سينمائية نادرة."',
    rev2_name:       "Karim Benali",
    rev2_role:       "منتج تنفيذي، Canal Plus",
    rev3_text:       '"تغطية الجالا كانت مذهلة. كل لقطة بدت مقصودة. رين ببساطة مختلفة."',
    rev3_name:       "Amina Rousseau",
    rev3_role:       "مديرة الفعاليات، Fondation Arc",
    rev4_text:       '"محترف، مبدع ودائماً في الوقت المحدد. سلسلة المحتوى التي أنتجوها رفعت تفاعلنا بنسبة 40%."',
    rev4_name:       "Thomas Mbeki",
    rev4_role:       "الرئيس التنفيذي، Horizon Retail Group",
    cta_label:       "ابدأ مشروعاً",
    cta_title:       "مستعد لإنشاء شيء استثنائي؟",
    cta_sub:         "دعنا نتحدث عن رؤيتك. سنتولى الباقي.",
    label_contact:   "تواصل معنا",
    contact_title:   "لنتحدث",
    contact_intro:   "سواء كان لديك ملف مشروع أو مجرد فكرة — يسعدنا أن نسمع منك.",
    contact_location:"باريس، فرنسا · متاح في جميع أنحاء العالم",
    form_name:       "الاسم الكامل",
    form_email:      "البريد الإلكتروني",
    form_phone:      "الهاتف (اختياري)",
    form_service:    "الخدمة المطلوبة",
    form_select:     "اختر خدمة...",
    form_message:    "أخبرنا عن مشروعك",
    form_submit:     "إرسال الرسالة",
    form_success:    "شكراً! سنتواصل معك قريباً.",
    footer_copy:     "© 2025 برودكشنز رين. جميع الحقوق محفوظة.",
    footer_privacy:  "الخصوصية",
    footer_legal:    "الشروط القانونية"
  }
};

/**
 * Apply translations to the page.
 * @param {string} lang - 'en' | 'fr' | 'ar'
 */
function applyTranslations(lang) {
  const t = translations[lang];
  if (!t) return;

  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.setAttribute('lang', lang);

  // RTL for Arabic
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  // Update document title
  document.title = lang === 'fr'
    ? 'Productions Rayn | Production Cinématographique'
    : lang === 'ar'
    ? 'برودكشنز رين | إنتاج إبداعي سينمائي'
    : 'Productions Rayn | Cinematic Creative Production';

  // Mark active lang button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  // Persist
  try { localStorage.setItem('rayn_lang', lang); } catch(e) {}
}

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  let savedLang = 'en';
  try { savedLang = localStorage.getItem('rayn_lang') || 'en'; } catch(e) {}
  applyTranslations(savedLang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyTranslations(btn.getAttribute('data-lang'));
    });
  });
});