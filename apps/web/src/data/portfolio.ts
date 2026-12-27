export type Locale = 'fr' | 'en' | 'ar'
export type Dir = 'ltr' | 'rtl'

export interface LocalizedText {
  fr: string
  en: string
  ar: string
}

export const LOCALE_DIR: Record<Locale, Dir> = {
  fr: 'ltr',
  en: 'ltr',
  ar: 'rtl',
}

export const PROFILE = {
  brand: 'M.Marwan',
  name: 'Marwan Mohammad',
  email: 'contact@marwandev.com',
  avatarUrl: '/images/avatar.png',
  linkedinUrl: 'https://www.linkedin.com/in/marwan-mohammad-q',
  githubUrl: 'https://github.com/MaMohm',
  cvUrl: '/cv/marwan-mohammad-cv.pdf', // public/cv/: downloaded from the header and Contact
  siteUrl: 'https://marwandev.com',
  siteHost: 'marwandev.com',
  city: 'Strasbourg',
  region: 'Bas-Rhin (67)',
  country: 'France',
  legalStatus: 'Entrepreneur individuel (EI / Micro-entrepreneur)',
  siren: '949 421 515',
  siret: '949 421 515 00030',
  tvaMention: 'TVA non applicable, art. 293 B du CGI',
  hostPhone: '+1 (415) 735-4488', // GitHub, Inc. in the RIPE register, for the network of GitHub Pages
} as const

export interface ServiceItem {
  id: string
  icon: 'code' | 'server' | 'shield' | 'layers' | 'wrench' | 'globe'
  title: LocalizedText
  description: LocalizedText
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack',
    icon: 'code',
    title: {
      fr: 'Développement Web Full-Stack',
      en: 'Full-Stack Web Engineering',
      ar: 'تطوير الويب Full-Stack',
    },
    description: {
      fr: 'Applications modernes en React, Angular et TypeScript connectées à des API Node.js / PHP et bases de données MySQL structurées.',
      en: 'Modern React, Angular, and TypeScript applications paired with Node.js / PHP APIs and well-indexed MySQL databases.',
      ar: 'تطبيقات ويب حديثة بـ React وAngular وTypeScript متصلة بواجهات برمجة Node.js / PHP وقواعد بيانات MySQL مفهرسة.',
    },
  },
  {
    id: 'ui-a11y',
    icon: 'layers',
    title: {
      fr: 'UI Responsive, WebPerf & RGAA',
      en: 'Responsive UI, WebPerf & Accessibility',
      ar: 'واجهات متجاوبة وأداء وإمكانية الوصول',
    },
    description: {
      fr: 'Architecture SCSS modulaire, accessibilité WCAG AA, support multilingue LTR/RTL et performances mobiles élevées sans scripts tiers.',
      en: 'Modular SCSS architecture, WCAG AA contrast, trilingual LTR/RTL support, and fast mobile delivery with zero third-party scripts.',
      ar: 'بنية SCSS معيارية وتباين WCAG AA ودعم كامل للغات LTR/RTL وأداء عالٍ على الجوال دون أي سكربتات خارجية.',
    },
  },
  {
    id: 'infra-cloud',
    icon: 'server',
    title: {
      fr: 'Infrastructure Linux, Docker & Cloud',
      en: 'Linux, Docker & Cloud Infrastructure',
      ar: 'البنية التحتية Linux وDocker والسحابة',
    },
    description: {
      fr: 'Déploiement conteneurisé sous Linux/Docker derrière Caddy et Cloudflare, sauvegarde chiffrée et durcissement réseau.',
      en: 'Containerized deployments on Linux and Docker behind Caddy and Cloudflare with hardened networking and encrypted backups.',
      ar: 'نشر حاويات Docker على Linux خلف Caddy وCloudflare مع تحصين الشبكة ونسخ احتياطي مشفّر.',
    },
  },
  {
    id: 'security-rgpd',
    icon: 'shield',
    title: {
      fr: 'Sécurité Applicative & RGPD',
      en: 'Application Security & GDPR',
      ar: 'أمن التطبيقات والامتثال لـ RGPD',
    },
    description: {
      fr: 'Validation serveur Zod, requêtes SQL paramétrées, CSP stricte, authentification TOTP et conformité CNIL / RGPD dès la conception.',
      en: 'Server-side Zod validation, parameterized SQL, strict CSP headers, TOTP auth, and privacy-by-design GDPR compliance.',
      ar: 'تحقق Zod على الخادم، استعلامات SQL محمية، ترويسات CSP صارمة، مصادقة TOTP، وامتثال كامل لـ RGPD وCNIL.',
    },
  },
  {
    id: 'support-n2',
    icon: 'wrench',
    title: {
      fr: 'Support IT N1/N2 & Maintenance',
      en: 'IT N1/N2 Support & Maintenance',
      ar: 'دعم IT N1/N2 والصيانة الشاملة',
    },
    description: {
      fr: '13 ans de diagnostic avancé matériel et logiciel (smartphones, PC portables et fixes), réseaux locaux TCP/IP et virtualisation VMware.',
      en: '13 years of Tier-1/Tier-2 hardware and software diagnostics (smartphones, laptops, PCs), TCP/IP LANs, and VMware virtualization.',
      ar: '13 عاماً من الدعم التقني N1/N2 وتشخيص الأعطال العتادية والبرمجية للهواتف والحواسيب والشبكات المحلية وVMware.',
    },
  },
  {
    id: 'agile-delivery',
    icon: 'globe',
    title: {
      fr: 'Collaboration Agile & CI/CD',
      en: 'Agile Delivery & CI/CD',
      ar: 'العمل المرن Agile وCI/CD',
    },
    description: {
      fr: 'Intégration continue Git/GitHub, tests automatisés, revue de code rigoureuse et livraison itérative en équipe Scrum.',
      en: 'Git/GitHub workflows, automated tests, careful code review, and iterative delivery in Scrum teams.',
      ar: 'سير عمل Git/GitHub واختبارات آلية ومراجعة كود دقيقة وتسليم تدريجي ضمن فرق Scrum.',
    },
  },
]

export interface ExperienceItem {
  id: string
  period: LocalizedText
  organization: string
  role: LocalizedText
  location: LocalizedText
  summary: LocalizedText
  stack: string[]
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'safad-2025',
    period: { fr: '2025 – présent', en: '2025 – Present', ar: '2025 – الحاضر' },
    organization: 'Safad.ai',
    role: {
      fr: 'Développeur Full-Stack (SaaS)',
      en: 'Full-Stack Developer (SaaS)',
      ar: 'مطوّر Full-Stack (SaaS)',
    },
    location: { fr: 'Strasbourg', en: 'Strasbourg', ar: 'ستراسبورغ' },
    summary: {
      fr: "Je définis les besoins, développe avec l'aide d'outils d'IA, relis et teste le code, puis déploie en production.",
      en: 'I define the requirements, develop with the help of AI tools, review and test the code, then deploy to production.',
      ar: 'أحدد المتطلبات، وأطوّر بمساعدة أدوات الذكاء الاصطناعي، وأراجع الكود وأختبره، ثم أنشره.',
    },
    stack: ['Angular', 'TypeScript', 'Node.js', 'MySQL', 'Docker', 'Linux', 'Cloudflare'],
  },
  {
    id: 'pharmacie-2026',
    period: { fr: '2026', en: '2026', ar: '2026' },
    organization: 'Projet personnel',
    role: { fr: 'E-commerce pharmacie', en: 'Pharmacy e-commerce', ar: 'متجر إلكتروني لصيدلية' },
    location: { fr: 'pharmacy.safad.eu', en: 'pharmacy.safad.eu', ar: 'pharmacy.safad.eu' },
    summary: {
      fr: "Conçu et développé seul, du besoin à la mise en ligne : catalogue, panier, dépôt d'ordonnance et paiement en ligne avec Stripe.",
      en: 'Designed and built alone, from the requirements to going live: catalogue, basket, prescription upload, and online payment with Stripe.',
      ar: 'صُمّم وطُوّر بشكل فردي من الفكرة إلى النشر: كتالوج وسلة ورفع وصفات طبية ودفع إلكتروني عبر Stripe.',
    },
    stack: ['React', 'SCSS', 'Node.js', 'MySQL', 'Stripe'],
  },
  {
    id: 'aptees-2023',
    period: { fr: '2023', en: '2023', ar: '2023' },
    organization: 'Institut Aptees',
    role: {
      fr: 'Technicien Support IT & Accompagnement Utilisateurs',
      en: 'IT Support Technician & User Onboarding',
      ar: 'تقني دعم IT ومرافقة المستخدمين',
    },
    location: { fr: 'Strasbourg, France', en: 'Strasbourg, France', ar: 'ستراسبورغ، فرنسا' },
    summary: {
      fr: "Installation et maintenance de base des équipements informatiques, diagnostic d'incidents utilisateurs de premier niveau et accompagnement à la prise en main.",
      en: 'Hardware setup and basic maintenance, Tier-1 incident troubleshooting, technical guidance, and user onboarding.',
      ar: 'تثبيت وصيانة التجهيزات المعلوماتية، تشخيص أعطال المستخدمين من المستوى الأول N1، وتبسيط الأدوات التقنية ومرافقة المستخدمين.',
    },
    stack: ['Support IT N1', 'Diagnostic', 'Maintenance PC', 'Accompagnement'],
  },
  {
    id: 'al-hamza-sellphone',
    period: { fr: '2009 – 2022 (13 ans)', en: '2009 – 2022 (13 years)', ar: '2009 – 2022 (13 عاماً)' },
    organization: 'Al Hamza / Sellphone',
    role: {
      fr: 'Technicien Support IT N1/N2 & Maintenance Matérielle et Logicielle',
      en: 'IT Support Technician (N1/N2) & Hardware/Software Maintenance',
      ar: 'تقني دعم IT (N1/N2) وصيانة العتاد والبرمجيات',
    },
    location: {
      fr: 'Istanbul · Smartphones, PC portables & fixes',
      en: 'Istanbul · Smartphones, Laptops & Desktop PCs',
      ar: 'إسطنبول · الهواتف والحواسيب المحمولة والمكتبية',
    },
    summary: {
      fr: 'Support utilisateur N1 et diagnostic avancé N2, réparation matérielle et logicielle de smartphones, PC portables et fixes, réseaux locaux, virtualisation, sauvegardes, migrations Windows et Microsoft 365.',
      en: 'Tier-1 user support and Tier-2 diagnostics, hardware and software repair for smartphones, laptops, and desktop PCs, local networking, virtualization, backups, and Windows and Microsoft 365 migrations.',
      ar: 'دعم المستخدمين N1 وتشخيص الأعطال N2، صيانة العتاد والبرمجيات للهواتف والحواسيب المحمولة والمكتبية، وإدارة الشبكات المحلية والنسخ الاحتياطي وترحيل Windows وMicrosoft 365.',
    },
    stack: ['Support N1/N2', 'Smartphones & Laptops', 'Hardware & Software', 'TCP/IP', 'VMware', 'Windows & Microsoft 365'],
  },
  {
    id: 'unhcr-2007',
    period: { fr: '2007 – 2012', en: '2007 – 2012', ar: '2007 – 2012' },
    organization: 'UNHCR (Bénévole)',
    role: {
      fr: 'Gestionnaire de Bases de Données & Data',
      en: 'Database & Data Management Volunteer',
      ar: 'مسؤول قواعد البيانات والبيانات (متطوع)',
    },
    location: { fr: 'Syrie · Programmes humanitaires', en: 'Syria · Humanitarian Programs', ar: 'سوريا · برامج إنسانية' },
    summary: {
      fr: "Manipulation massive de données, qualification, contrôle d'intégrité, paramétrage et traitement rigoureux d'informations sensibles.",
      en: 'Large-scale data manipulation, qualification, integrity checks, application parameterization, and strict handling of sensitive records.',
      ar: 'معالجة وتدقيق كميات كبيرة من البيانات، التحقق من سلامتها وتكاملها، والضبط التطبيقي للبيانات الحساسة بدقة عالية.',
    },
    stack: ['SQL & Data', 'Intégrité', 'Paramétrage'],
  },
]

export interface SkillRecord {
  id: number
  name: string
  category: 'frontend' | 'backend' | 'devops' | 'design' | 'methodologies'
  proficiency: number
  display_order: number
}

export const DEFAULT_SKILLS: SkillRecord[] = [
  { id: 1, name: 'HTML5 / CSS3 / SCSS', category: 'frontend', proficiency: 90, display_order: 1 },
  { id: 2, name: 'TypeScript / JavaScript', category: 'frontend', proficiency: 85, display_order: 2 },
  { id: 3, name: 'React / React Native', category: 'frontend', proficiency: 85, display_order: 3 },
  { id: 4, name: 'Angular', category: 'frontend', proficiency: 75, display_order: 4 },
  { id: 5, name: 'Node.js / Fastify', category: 'backend', proficiency: 85, display_order: 5 },
  { id: 6, name: 'MySQL / SQL', category: 'backend', proficiency: 85, display_order: 6 },
  { id: 7, name: 'PHP / Symfony / WordPress', category: 'backend', proficiency: 75, display_order: 7 },
  { id: 8, name: 'Docker / Linux', category: 'devops', proficiency: 85, display_order: 8 },
  { id: 9, name: 'Git / GitHub / CI-CD', category: 'devops', proficiency: 85, display_order: 9 },
  { id: 10, name: 'Cloudflare / Caddy', category: 'devops', proficiency: 80, display_order: 10 },
  { id: 11, name: 'Figma & Accessibilité', category: 'design', proficiency: 80, display_order: 11 },
  { id: 12, name: 'Agile / Scrum', category: 'methodologies', proficiency: 85, display_order: 12 },
]

export interface ProjectRecord {
  id: number
  slug: string
  title_fr: string
  title_en: string
  title_ar: string
  summary_fr: string
  summary_en: string
  summary_ar: string
  category: 'fullstack' | 'infrastructure' | 'ecommerce' | 'design'
  status: 'live' | 'active-dev' | 'demo'
  period: string
  stack: string[]
  image_url: string
  live_url: string
  github_url: string
  featured: boolean
  display_order: number
}

export const DEFAULT_PROJECTS: ProjectRecord[] = [
  {
    id: 1,
    slug: 'safad-ai',
    title_fr: 'Safad.ai — plateforme SaaS IA',
    title_en: 'Safad.ai — AI SaaS platform',
    title_ar: 'Safad.ai — منصة SaaS للذكاء الاصطناعي',
    summary_fr: "Un espace de travail qui réunit des outils d'IA : rédaction, design, données et vidéo. Interface Angular, API Node.js et MySQL, développées avec l'aide d'outils d'IA et déployées sous Linux, Docker et Cloudflare.",
    summary_en: 'One workspace that brings AI tools together: writing, design, data, and video. Angular interface, Node.js API, and MySQL, built with the help of AI tools and deployed on Linux, Docker, and Cloudflare.',
    summary_ar: 'مساحة عمل تجمع أدوات الذكاء الاصطناعي: الكتابة والتصميم والبيانات والفيديو. واجهة Angular وواجهة برمجة Node.js وMySQL، طُوّرت بمساعدة أدوات الذكاء الاصطناعي ونُشرت على Linux وDocker وCloudflare.',
    category: 'fullstack',
    status: 'active-dev',
    period: '2025 – présent',
    stack: ['Angular', 'TypeScript', 'Node.js', 'MySQL', 'Docker', 'Linux', 'Cloudflare'],
    image_url: '/images/projects/safad-desktop.webp',
    live_url: 'https://safad.ai/',
    github_url: 'https://github.com/MaMohm',
    featured: true,
    display_order: 1,
  },
  {
    id: 2,
    slug: 'infra-n2-hybrid',
    title_fr: 'Support IT N1/N2, Maintenance & Infrastructure Hybride',
    title_en: 'IT N1/N2 Support, Maintenance & Hybrid Infrastructure',
    title_ar: 'دعم IT (N1/N2) وصيانة العتاد والبنية التحتية الهجينة',
    summary_fr: '13 ans en support IT N1/N2 et maintenance matérielle et logicielle (smartphones, PC portables et fixes), administration réseau local, VMware et nœuds cloud OCI / Azure.',
    summary_en: '13 years in IT N1/N2 support and hardware/software maintenance (smartphones, laptops, PCs), local networking, VMware VMs, and OCI / Azure cloud nodes.',
    summary_ar: '13 عاماً في دعم تقنية المعلومات N1 وN2 وصيانة الهواتف والحواسيب المحمولة والمكتبية مع إدارة الشبكات المحلية وVMware وعُقد OCI / Azure.',
    category: 'infrastructure',
    status: 'live',
    period: '2009 – 2022',
    stack: ['Support N1/N2', 'Hardware & Software', 'VMware', 'Linux', 'TCP/IP & DNS', 'OCI / Azure'],
    image_url: '/images/case-infra.webp',
    live_url: '',
    github_url: '',
    featured: false,
    display_order: 2,
  },
  {
    id: 3,
    slug: 'pharmacie-ibn-qutaiba',
    title_fr: 'Pharmacie Ibn Qutaiba — E-commerce de démonstration',
    title_en: 'Pharmacie Ibn Qutaiba — Demo Pharmacy E-Commerce',
    title_ar: 'صيدلية ابن قتيبة — منصة تجارة إلكترونية تجريبية',
    summary_fr: "Boutique en ligne de démonstration : catalogue pharmacie et parapharmacie, panier, livraison à domicile ou retrait en officine, dépôt d'ordonnance et paiement avec Stripe. Données fictives, consentement cookies (RGPD).",
    summary_en: 'Demo online shop: pharmacy and health catalogue, basket, home delivery or in-store pickup, prescription upload, and payment with Stripe. Fictional data, cookie consent (GDPR).',
    summary_ar: 'متجر إلكتروني تجريبي: كتالوج أدوية وعناية، سلة، توصيل أو استلام من الصيدلية، رفع وصفات طبية ودفع عبر Stripe. بيانات وهمية وموافقة على ملفات الارتباط (RGPD).',
    category: 'ecommerce',
    status: 'demo',
    period: '2026',
    stack: ['React', 'SCSS', 'Node.js', 'MySQL', 'Stripe'],
    image_url: '/images/projects/pharmacy-desktop.webp',
    live_url: 'https://pharmacy.safad.eu/',
    github_url: 'https://github.com/MaMohm',
    featured: false,
    display_order: 3,
  },
]

export interface CertificateRecord {
  id: number
  title: string
  issuer: string
  category: 'web' | 'cloud' | 'design' | 'maintenance'
  date_obtained: string
  skills: string[]
  image_url: string
  display_order: number
}

export const DEFAULT_CERTIFICATES: CertificateRecord[] = [
  {
    id: 1,
    title: 'Introduction au développement Front-End',
    issuer: 'META (Coursera)',
    category: 'web',
    date_obtained: '2024-05-06',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React'],
    image_url: '/images/certificates/cert-meta-frontend.jpg',
    display_order: 1,
  },
  {
    id: 2,
    title: 'Introduction au développement Back-End',
    issuer: 'META (Coursera)',
    category: 'web',
    date_obtained: '2024-04-16',
    skills: ['PHP', 'MySQL', 'API', 'Serveur'],
    image_url: '/images/certificates/cert-meta-backend.jpg',
    display_order: 2,
  },
  {
    id: 3,
    title: 'Programmation en Python',
    issuer: 'META (Coursera)',
    category: 'web',
    date_obtained: '2024-06-03',
    skills: ['Python', 'POO', 'Algorithmes'],
    image_url: '/images/certificates/cert-meta-python.jpg',
    display_order: 3,
  },
  {
    id: 4,
    title: 'Débuter en tant que développeur Azure',
    issuer: 'LinkedIn Learning',
    category: 'cloud',
    date_obtained: '2023-06-15',
    skills: ['Cloud', 'Azure', 'DevOps'],
    image_url: '/images/certificates/cert-microsoft-azure.jpg',
    display_order: 4,
  },
  {
    id: 5,
    title: 'Les fondements de la programmation',
    issuer: 'LinkedIn Learning',
    category: 'web',
    date_obtained: '2024-02-18',
    skills: ['Logique', 'Algorithmes', 'Structures'],
    image_url: '/images/certificates/cert-linkedin-programming.jpg',
    display_order: 5,
  },
  {
    id: 6,
    title: 'Concevez votre salle de classe virtuelle avec Canva',
    issuer: 'Coursera',
    category: 'design',
    date_obtained: '2024-11-03',
    skills: ['Design', 'Canva', 'Formation'],
    image_url: '/images/certificates/cert-coursera-canva.jpg',
    display_order: 6,
  },
  {
    id: 7,
    title: 'Maintenance des smartphones',
    issuer: 'UNRWA — Damascus Training Center',
    category: 'maintenance',
    date_obtained: '2014-05-29',
    skills: ['Diagnostic', 'Réparation', 'Hardware'],
    image_url: '/images/certificates/cert-smartphones-maintenance.jpg',
    display_order: 7,
  },
]

export const UI_COPY = {
  nav: {
    skip: { fr: 'Aller au contenu principal', en: 'Skip to main content', ar: 'الانتقال إلى المحتوى الرئيسي' },
    home: { fr: 'Accueil', en: 'Home', ar: 'الرئيسية' },
    about: { fr: 'À propos', en: 'About', ar: 'نبذة عني' },
    services: { fr: 'Services', en: 'Services', ar: 'الخدمات' },
    experience: { fr: 'Parcours', en: 'Experience', ar: 'الخبرة' },
    skills: { fr: 'Compétences', en: 'Skills', ar: 'المهارات' },
    portfolio: { fr: 'Portfolio', en: 'Portfolio', ar: 'الأعمال' },
    contact: { fr: 'Contact', en: 'Contact', ar: 'التواصل' },
    menuOpen: { fr: 'Ouvrir le menu', en: 'Open menu', ar: 'فتح القائمة' },
    menuClose: { fr: 'Fermer le menu', en: 'Close menu', ar: 'إغلاق القائمة' },
    langLabel: { fr: 'Choisir la langue', en: 'Select language', ar: 'اختيار اللغة' },
    themeLabel: { fr: 'Changer le thème', en: 'Toggle theme', ar: 'تبديل المظهر' },
  },
  hero: {
    eyebrow: {
      fr: 'Strasbourg (67/68) · Développeur Web Full-Stack · CDI / CDD / Alternance Bac+3',
      en: 'Strasbourg, France · Full-Stack Web Developer · Open to CDI / CDD / Alternance',
      ar: 'ستراسبورغ، فرنسا · مطوّر ويب Full-Stack · متاح لـ CDI / CDD / Alternance',
    },
    greeting: { fr: 'Bonjour, je suis', en: "Hello, I'm", ar: 'مرحباً، أنا' },
    subtitle: {
      fr: 'Développeur Web Full-Stack — React, Angular, TypeScript, Node.js, MySQL, Docker & Cloudflare. Appuyé par 13 ans en support IT N1/N2 et maintenance matérielle/logicielle.',
      en: 'Full-Stack Web Developer — React, Angular, TypeScript, Node.js, MySQL, Docker & Cloudflare. Backed by 13 years in IT N1/N2 support and hardware/software maintenance.',
      ar: 'مطوّر ويب Full-Stack باستخدام React وAngular وTypeScript وNode.js وMySQL وDocker وCloudflare، مدعوماً بخبرة 13 عاماً في دعم IT N1/N2 وصيانة العتاد والبرمجيات.',
    },
    ctaContact: { fr: 'Me contacter', en: 'Contact Me', ar: 'تواصل معي' },
    ctaProjects: { fr: 'Voir mes projets', en: 'View Projects', ar: 'استعراض أعمالي' },
  },
  about: {
    eyebrow: { fr: 'À propos', en: 'About Me', ar: 'نبذة عني' },
    title: { fr: 'Parcours & Ingénierie Web', en: 'Background & Engineering', ar: 'المسار والهندسة البرمجية' },
    p1: {
      fr: "Je suis Marwan Mohammad, développeur web Full-Stack basé à Strasbourg. Avant de me consacrer à l'ingénierie logicielle, j'ai exercé 13 ans chez Al Hamza et Sellphone en support IT N1/N2 et maintenance matérielle et logicielle (smartphones, PC portables et fixes, réseaux locaux, VMware).",
      en: "I'm Marwan Mohammad, a Full-Stack web developer based in Strasbourg. Before focusing on software engineering, I spent 13 years at Al Hamza and Sellphone in IT N1/N2 support and hardware/software maintenance for smartphones, laptops, and desktop PCs.",
      ar: 'أنا مروان محمد، مطوّر ويب Full-Stack في ستراسبورغ. قبل التفرغ لهندسة البرمجيات، عملت 13 عاماً في Al Hamza وSellphone في دعم تقنية المعلومات N1/N2 وصيانة العتاد والبرمجيات للهواتف والحواسيب والشبكات المحلية وVMware.',
    },
    p2: {
      fr: "Diplômé en Développement Web et Web Mobile (M2i / CCI Campus Strasbourg, poursuite Bac+3), je conçois des applications complètes : React, Angular et TypeScript côté interface, Node.js, PHP/Symfony et MySQL côté serveur, et déploiement sécurisé sous Linux, Docker et Cloudflare.",
      en: 'Trained in Web & Mobile Web Development (M2i / CCI Campus Strasbourg, pursuing Bac+3), I build end-to-end applications with React, Angular, and TypeScript on the frontend, Node.js, PHP/Symfony, and MySQL on the backend, deployed securely on Linux, Docker, and Cloudflare.',
      ar: 'خريج تطوير الويب وتطبيقات الويب للجوال (M2i / CCI Campus ستراسبورغ، مسار Bac+3)، أصمم وأبني تطبيقات متكاملة بـ React وAngular وTypeScript للواجهات وNode.js وPHP/Symfony وMySQL للخلفية، مع نشر آمن على Linux وDocker وCloudflare.',
    },
    p3: {
      fr: 'Chaque projet combine code maintenable, performances mobiles, accessibilité RGAA et conformité RGPD sans dépendances tierces superflues.',
      en: 'Every project focuses on maintainable code, mobile performance, WCAG accessibility, and privacy-by-design GDPR compliance.',
      ar: 'أركز في كل مشروع على نظافة الكود، الأداء العالي على الجوال، إمكانية الوصول WCAG/RGAA، والامتثال الكامل لـ RGPD.',
    },
  },
  services: {
    eyebrow: { fr: 'Expertise', en: 'Capabilities', ar: 'مجالات الخبرة' },
    title: { fr: 'Services & Savoir-Faire', en: 'Services & Expertise', ar: 'الخدمات والتخصصات' },
    lead: {
      fr: 'De la conception d’interfaces modernes à la mise en production sécurisée sur serveur Linux.',
      en: 'From accessible frontends to hardened Linux production deployments.',
      ar: 'من تصميم الواجهات المتجاوبة حتى النشر الآمن على خوادم Linux.',
    },
  },
  experience: {
    eyebrow: { fr: 'Expérience', en: 'Career Timeline', ar: 'المسار المهني' },
    title: { fr: 'Parcours Professionnel', en: 'Professional Experience', ar: 'الخبرات العملية' },
    lead: {
      fr: 'Développement Full-Stack en production, support IT N1/N2 et gestion rigoureuse de données.',
      en: 'Production Full-Stack engineering, Tier-1/2 IT support, and rigorous data management.',
      ar: 'تطوير Full-Stack في بيئة إنتاجية ودعم تقني N1/N2 وإدارة قواعد بيانات.',
    },
  },
  skills: {
    eyebrow: { fr: 'Stack Technique', en: 'Tech Stack', ar: 'المهارات التقنية' },
    title: { fr: 'Compétences Techniques', en: 'Technical Skills', ar: 'المهارات والأدوات' },
    lead: {
      fr: 'Technologies utilisées quotidiennement en développement Full-Stack, bases de données SQL et infrastructure.',
      en: 'Daily engineering stack across frontend, backend, SQL databases, and infrastructure.',
      ar: 'التقنيات المستخدمة يومياً في تطوير الواجهات والخلفية وقواعد البيانات والبنية التحتية.',
    },
    categories: {
      frontend: { fr: 'Développement Frontend', en: 'Frontend Development', ar: 'تطوير الواجهات Frontend' },
      backend: { fr: 'Backend & Bases de données', en: 'Backend & Databases', ar: 'الخلفية وقواعد البيانات' },
      devops: { fr: 'Cloud, Linux & DevOps', en: 'Cloud, Linux & DevOps', ar: 'السحابة وLinux وDevOps' },
      design: { fr: 'Design & Accessibilité', en: 'Design & Accessibility', ar: 'التصميم وإمكانية الوصول' },
      methodologies: { fr: 'Méthodologies', en: 'Methodologies', ar: 'منهجيات العمل' },
    },
  },
  portfolio: {
    eyebrow: { fr: 'Réalisations & Diplômes', en: 'Work & Credentials', ar: 'الأعمال والشهادات' },
    title: { fr: 'Portfolio & Certifications', en: 'Projects & Certificates', ar: 'المشاريع والشهادات' },
    lead: {
      fr: 'Études de cas réelles et certifications vérifiables en développement web, cloud et maintenance.',
      en: 'Real engineering case studies and verified credentials in web development, cloud, and hardware.',
      ar: 'مشاريع عملية حقيقية وشهادات معتمدة في تطوير الويب والسحابة والصيانة التقنية.',
    },
    certsTitle: { fr: 'Certifications vérifiées', en: 'Verified Certifications', ar: 'الشهادات المعتمدة' },
    allFilter: { fr: 'Tous', en: 'All', ar: 'الكل' },
    filters: {
      fullstack: { fr: 'Full-Stack', en: 'Full-Stack', ar: 'Full-Stack' },
      infrastructure: { fr: 'Infrastructure', en: 'Infrastructure', ar: 'البنية التحتية' },
      ecommerce: { fr: 'E-commerce', en: 'E-Commerce', ar: 'التجارة الإلكترونية' },
      design: { fr: 'Design', en: 'Design', ar: 'التصميم' },
    },
    viewDetails: { fr: 'Détails', en: 'Details', ar: 'التفاصيل' },
    liveSite: { fr: 'Voir en ligne', en: 'Live Site', ar: 'معاينة مباشرة' },
    sourceCode: { fr: 'GitHub', en: 'GitHub', ar: 'GitHub' },
    watermark: { fr: 'PORTFOLIO MARWAN', en: 'MARWAN PORTFOLIO', ar: 'شهادة مروان محمد' },
  },
  contact: {
    eyebrow: { fr: 'Contact Direct', en: 'Direct Contact', ar: 'تواصل مباشر' },
    title: { fr: 'Contactez-moi', en: 'Get in Touch', ar: 'تواصل معي' },
    lead: {
      fr: 'Formulaire sécurisé avec vérification anti-spam ALTCHA (sans cookies tiers) et conservation RGPD limitée à 12 mois.',
      en: 'Secured contact form with privacy-first ALTCHA anti-spam and 12-month GDPR retention.',
      ar: 'نموذج تواصل آمن محمي بـ ALTCHA (دون ملفات تتبع) مع حفظ للبيانات وفق RGPD لمدة 12 شهراً كحد أقصى.',
    },
    nameLabel: { fr: 'Nom complet *', en: 'Full name *', ar: 'الاسم الكامل *' },
    emailLabel: { fr: 'Adresse e-mail *', en: 'Email address *', ar: 'البريد الإلكتروني *' },
    companyLabel: { fr: 'Entreprise / Organisation (optionnel)', en: 'Company / Organization (optional)', ar: 'الشركة أو المؤسسة (اختياري)' },
    messageLabel: { fr: 'Votre message *', en: 'Your message *', ar: 'رسالتك *' },
    consentBefore: {
      fr: "J'accepte que mes données soient traitées uniquement pour répondre à ma demande et conservées 12 mois maximum conformément à la ",
      en: 'I agree that my data will be processed solely to answer my inquiry and retained for at most 12 months per the ',
      ar: 'أوافق على معالجة بياناتي للرد على طلبي فقط والاحتفاظ بها لمدة 12 شهراً كحد أقصى وفقاً لـ ',
    },
    privacyLink: { fr: 'Politique de confidentialité', en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
    submit: { fr: 'Envoyer le message', en: 'Send message', ar: 'إرسال الرسالة' },
    sending: { fr: 'Vérification & envoi…', en: 'Verifying & sending…', ar: 'جارٍ التحقق والإرسال…' },
    success: {
      fr: 'Message envoyé et enregistré. Je vous répondrai dans les plus brefs délais.',
      en: 'Message sent and received. I will get back to you shortly.',
      ar: 'تم إرسال رسالتك واستلامها بنجاح. سأرد عليك في أقرب وقت.',
    },
    errorGeneric: {
      fr: "L'envoi via le serveur a échoué. Vous pouvez réessayer ou écrire directement à contact@marwandev.com.",
      en: 'Server submission failed. Please retry or email contact@marwandev.com directly.',
      ar: 'تعذّر الإرسال عبر الخادم حالياً. يمكنك المحاولة مجدداً أو المراسلة مباشرة على contact@marwandev.com.',
    },
    copyEmail: { fr: 'Copier l’email', en: 'Copy email', ar: 'نسخ البريد' },
    copied: { fr: 'Copié !', en: 'Copied!', ar: 'تم النسخ!' },
  },
  footer: {
    legal: { fr: 'Mentions légales', en: 'Legal Notice', ar: 'الإشعارات القانونية' },
    privacy: { fr: 'Confidentialité', en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
    terms: { fr: "Conditions d'utilisation", en: 'Terms of Service', ar: 'شروط الاستخدام' },
    admin: { fr: 'Administration', en: 'Admin', ar: 'لوحة التحكم' },
    rights: {
      fr: '© 2026 Marwan Mohammad — Tous droits réservés.',
      en: '© 2026 Marwan Mohammad — All rights reserved.',
      ar: '© 2026 مروان محمد — جميع الحقوق محفوظة.',
    },
  },
} as const
