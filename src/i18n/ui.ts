import type { IconName } from '../lib/icons';

export const languages = { uk: 'Українська', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'uk';

export type PipelineState = 'done' | 'active' | 'queued';

const uk = {
  meta: {
    home: {
      title: 'LazyStudio — інженерія, AI та цифрові продукти',
      description:
        'Компактна інженерна команда з Києва: вебплатформи, AI-автоматизація, CRM/WMS/LMS, кібербезпека та SEO для малого й середнього бізнесу.',
    },
    privacy: {
      title: 'Політика конфіденційності — LazyStudio',
      description: 'Як LazyStudio збирає, використовує та захищає дані, надіслані через сайт.',
    },
    terms: {
      title: 'Умови використання — LazyStudio',
      description:
        'Умови використання сайту LazyStudio: правила роботи з сайтом, інтелектуальна власність і обмеження відповідальності.',
    },
  },
  nav: {
    home: 'Головна',
    services: 'Послуги',
    process: 'Підхід',
    stack: 'Стек',
    contact: 'Контакти',
    cta: 'Обговорити проєкт',
    menu: 'Відкрити меню',
    closeMenu: 'Закрити меню',
    language: 'Мова',
    themeToLight: 'Увімкнути світлу тему',
    themeToDark: 'Увімкнути темну тему',
  },
  a11y: {
    skipToContent: 'Перейти до вмісту',
    primaryNav: 'Основна навігація',
    footerNav: 'Навігація у футері',
    legalNav: 'Правові документи',
    social: 'Соціальні мережі',
  },
  hero: {
    eyebrow: 'Інженерія · Безпека · Продукт · QA',
    titleLead: 'Будуємо цифрові продукти, які ',
    titleAccent: 'приносять результат',
    titleTail: '.',
    subtitle:
      'Кастомні вебплатформи, AI-автоматизація, внутрішні бізнес-системи, кібербезпека та цифрове зростання для малого й середнього бізнесу. Агільна команда з Києва працює по всій Україні та світі.',
    primaryCta: 'Обговорити проєкт',
    secondaryCta: 'Дивитись послуги',
    location: 'Київ, Україна',
    global: 'Працюємо по всьому світу',
    pipelineTitle: 'Шлях проєкту',
    pipelineFooter: 'Стек під задачу, а не навпаки',
    badge: 'Безпека за замовчуванням',
    pipelineSteps: [
      { label: 'Аналіз', status: 'Готово', state: 'done' as PipelineState },
      { label: 'Розробка', status: 'В роботі', state: 'active' as PipelineState },
      { label: 'Безпека', status: 'Заплановано', state: 'queued' as PipelineState },
      { label: 'Реліз', status: 'Заплановано', state: 'queued' as PipelineState },
    ],
  },
  services: {
    eyebrow: 'Послуги',
    title: 'Від ідеї до стабільного продукту',
    description:
      'П’ять напрямів, які закривають повний цикл: від першого прототипу до безпечної інфраструктури та зростання.',
    blocks: [
      {
        id: 'web',
        number: '01',
        icon: 'code' as IconName,
        title: 'Веб-розробка та Mini Apps',
        description:
          'Швидкі, зрозумілі продукти під бізнес-задачу — від лендінгу до B2B-порталу.',
        items: [
          'Landing Page',
          'Сайт-візитка та корпоративний сайт',
          'Сайт-каталог / інтернет-магазин',
          'Telegram Mini Apps',
          'MVP для стартапів',
          'Особисті кабінети та B2B-портали',
          'REST API та інтеграції',
          'Підтримка та міграція сайтів',
        ],
      },
      {
        id: 'ai',
        number: '02',
        icon: 'sparkles' as IconName,
        title: 'AI та автоматизація',
        description:
          'Прибираємо рутину та додаємо інтелект у процеси, які щодня з’їдають час.',
        items: [
          'Telegram-боти та чат-боти',
          'Парсери даних та ETL-скрипти',
          'LLM / AI-асистенти (RAG)',
          'Синхронізація складів і товарів (XML/YML, Prom, Rozetka, Хорошоп)',
          'Автоматизація звітності (Google Sheets / Telegram)',
        ],
      },
      {
        id: 'systems',
        number: '03',
        icon: 'layers' as IconName,
        title: 'Внутрішні системи (CRM / WMS / LMS)',
        description:
          'Системи, які впорядковують склад, клієнтів і навчання під ваші процеси.',
        items: [
          'Кастомні CRM та адмін-панелі',
          'WMS-системи (облік товарів, залишків, прийомки та відвантаження на складі)',
          'Системи бронювання та електронних черг',
          'LMS-системи для онлайн-навчання',
        ],
      },
      {
        id: 'security',
        number: '04',
        icon: 'shield' as IconName,
        title: 'Кібербезпека та інфраструктура',
        description: 'Захищаємо продукт і дані ще до того, як це стане проблемою.',
        items: [
          'Базовий аудит безпеки веб-додатків і Telegram-ботів (XSS, SQLi, витоки токенів)',
          'Захист від DDoS, ботів і парсингу (Cloudflare WAF, rate-limiting)',
          'Налаштування серверів, Docker, CI/CD та бекапів',
        ],
      },
      {
        id: 'growth',
        number: '05',
        icon: 'chart' as IconName,
        title: 'SEO та просування',
        description: 'Робимо так, щоб продукт знаходили, розуміли й обирали.',
        items: [
          'Технічне SEO та швидкість (Core Web Vitals)',
          'Пошукова оптимізація сайтів (UA/EN)',
          'Запуск та налаштування реклами (Google Ads, Meta Ads, TikTok Ads)',
          'Підключення веб-аналітики',
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Підхід',
    title: 'Прозорий процес без сюрпризів',
    description: 'Короткі цикли, зрозумілі статуси та контроль якості на кожному етапі.',
    steps: [
      {
        title: 'Аналіз та архітектура',
        description:
          'Фіксуємо цілі, обмеження та технічну архітектуру. Ви отримуєте план, а не обіцянки.',
      },
      {
        title: 'Швидка розробка з контролем якості',
        description:
          'Працюємо короткими ітераціями, показуємо прогрес і тестуємо кожен етап.',
      },
      {
        title: 'Перевірка безпеки',
        description:
          'Перевіряємо доступ, залежності, обробку даних і типові вразливості.',
      },
      {
        title: 'Реліз і підтримка',
        description: 'Запускаємо, моніторимо та розвиваємо продукт разом із вами.',
      },
    ],
  },
  stack: {
    eyebrow: 'Стек',
    title: 'Технології під задачу',
    description:
      'Обираємо інструменти під задачу, а не під моду. Мінімум залежностей, максимум контролю.',
    items: ['Python', 'FastAPI', 'Astro', 'TypeScript', 'PostgreSQL', 'Docker', 'Linux', 'Cloudflare'],
  },
  contact: {
    eyebrow: 'Контакти',
    title: 'Розкажіть про задачу',
    description:
      'Опишіть, що хочете зробити. Ми відповімо з питаннями та наступними кроками — без довгих презентацій.',
    response: 'Зазвичай відповідаємо протягом одного робочого дня.',
    name: 'Ім’я',
    namePlaceholder: 'Як до вас звертатися?',
    contact: 'Telegram або Email',
    contactPlaceholder: '@username або you@company.com',
    service: 'Напрямок послуги',
    servicePlaceholder: 'Оберіть напрямок',
    message: 'Коротко про задачу',
    messagePlaceholder: 'Що потрібно зробити, для кого і в які терміни?',
    submit: 'Надіслати запит',
    submitting: 'Надсилаємо…',
    successTitle: 'Дякуємо! Запит прийнято.',
    successText: 'Ми зв’яжемося з вами найближчим часом.',
    errorSummary: 'Перевірте поля та спробуйте ще раз.',
    privacyNote: 'Надсилаючи форму, ви погоджуєтесь з ',
    privacyLink: 'політикою конфіденційності',
    closeToast: 'Закрити сповіщення',
    validation: {
      nameRequired: 'Вкажіть, будь ласка, ім’я.',
      nameInvalid: 'Ім’я має містити 2–80 символів.',
      contactRequired: 'Додайте Telegram або email.',
      contactInvalid: 'Вкажіть коректний email або Telegram-username.',
      serviceRequired: 'Оберіть напрямок послуги.',
      messageRequired: 'Опишіть, будь ласка, задачу.',
      messageInvalid: 'Опис має містити 10–2000 символів.',
    },
  },
  footer: {
    tagline: 'Компактна інженерна команда з Києва. Будуємо продукти для України та світу.',
    location: 'Київ, Україна',
    navTitle: 'Навігація',
    legalTitle: 'Документи',
    contactTitle: 'Зв’язатися',
    privacy: 'Політика конфіденційності',
    terms: 'Умови використання',
    rights: '© 2026 LazyStudio. Усі права захищені.',
    socialSoon: 'Незабаром',
    backHome: 'На головну',
  },
};

export type SiteContent = typeof uk;

const en: SiteContent = {
  meta: {
    home: {
      title: 'LazyStudio — engineering, AI and digital products',
      description:
        'A compact engineering team from Kyiv: web platforms, AI automation, CRM/WMS/LMS, cybersecurity and SEO for small and medium businesses.',
    },
    privacy: {
      title: 'Privacy Policy — LazyStudio',
      description: 'How LazyStudio collects, uses and protects data submitted through the site.',
    },
    terms: {
      title: 'Terms of Service — LazyStudio',
      description: 'Terms of use for the LazyStudio website and services.',
    },
  },
  nav: {
    home: 'Home',
    services: 'Services',
    process: 'Process',
    stack: 'Stack',
    contact: 'Contact',
    cta: 'Discuss a project',
    menu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
  },
  a11y: {
    skipToContent: 'Skip to content',
    primaryNav: 'Primary navigation',
    footerNav: 'Footer navigation',
    legalNav: 'Legal documents',
    social: 'Social media',
  },
  hero: {
    eyebrow: 'Engineering · Security · Product · QA',
    titleLead: 'We build digital products that ',
    titleAccent: 'deliver results',
    titleTail: '.',
    subtitle:
      'Custom web platforms, AI automation, internal business systems, cybersecurity and digital growth for small and medium businesses. An agile team from Kyiv, working across Ukraine and worldwide.',
    primaryCta: 'Discuss a project',
    secondaryCta: 'View services',
    location: 'Kyiv, Ukraine',
    global: 'Working worldwide',
    pipelineTitle: 'Project path',
    pipelineFooter: 'The stack fits the task, not the other way around',
    badge: 'Security by default',
    pipelineSteps: [
      { label: 'Discovery', status: 'Done', state: 'done' as PipelineState },
      { label: 'Build', status: 'In progress', state: 'active' as PipelineState },
      { label: 'Security', status: 'Planned', state: 'queued' as PipelineState },
      { label: 'Release', status: 'Planned', state: 'queued' as PipelineState },
    ],
  },
  services: {
    eyebrow: 'Services',
    title: 'From idea to a stable product',
    description:
      'Five areas covering the full cycle: from the first prototype to secure infrastructure and growth.',
    blocks: [
      {
        id: 'web',
        number: '01',
        icon: 'code' as IconName,
        title: 'Web development & Mini Apps',
        description:
          'Fast, clear products built around the business goal — from a landing page to a B2B portal.',
        items: [
          'Landing pages',
          'Brochure and corporate websites',
          'Catalog websites / online stores',
          'Telegram Mini Apps',
          'MVPs for startups',
          'Personal accounts and B2B portals',
          'REST APIs and integrations',
          'Website support and migration',
        ],
      },
      {
        id: 'ai',
        number: '02',
        icon: 'sparkles' as IconName,
        title: 'AI & automation',
        description:
          'We remove routine and add intelligence to the processes that eat your time every day.',
        items: [
          'Telegram and chat bots',
          'Data parsers and ETL scripts',
          'LLM / AI assistants (RAG)',
          'Inventory and product sync (XML/YML, Prom, Rozetka, Khoroshop)',
          'Reporting automation (Google Sheets / Telegram)',
        ],
      },
      {
        id: 'systems',
        number: '03',
        icon: 'layers' as IconName,
        title: 'Internal systems (CRM / WMS / LMS)',
        description:
          'Systems that bring inventory, customers and learning in line with your processes.',
        items: [
          'Custom CRMs and admin panels',
          'WMS systems (products, stock, receiving and shipping)',
          'Booking systems and electronic queues',
          'LMS platforms for online learning',
        ],
      },
      {
        id: 'security',
        number: '04',
        icon: 'shield' as IconName,
        title: 'Cybersecurity & infrastructure',
        description: 'We protect the product and its data before they become a problem.',
        items: [
          'Baseline security audits for web apps and Telegram bots (XSS, SQLi, token leaks)',
          'DDoS, bot and scraping protection (Cloudflare WAF, rate limiting)',
          'Server setup, Docker, CI/CD and backups',
        ],
      },
      {
        id: 'growth',
        number: '05',
        icon: 'chart' as IconName,
        title: 'SEO & growth',
        description: 'We make sure people can find, understand and choose your product.',
        items: [
          'Technical SEO and performance (Core Web Vitals)',
          'Search optimization for UA/EN websites',
          'Ad campaign setup (Google Ads, Meta Ads, TikTok Ads)',
          'Web analytics integration',
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Process',
    title: 'A transparent process without surprises',
    description: 'Short cycles, clear statuses and quality control at every stage.',
    steps: [
      {
        title: 'Analysis & architecture',
        description:
          'We lock goals, constraints and technical architecture. You get a plan, not promises.',
      },
      {
        title: 'Fast development with quality control',
        description:
          'We work in short iterations, show progress and test every stage.',
      },
      {
        title: 'Security review',
        description:
          'We check access, dependencies, data handling and common vulnerabilities.',
      },
      {
        title: 'Release & support',
        description: 'We launch, monitor and evolve the product with you.',
      },
    ],
  },
  stack: {
    eyebrow: 'Stack',
    title: 'Technology that fits the task',
    description:
      'We choose tools for the task, not for the hype. Minimum dependencies, maximum control.',
    items: ['Python', 'FastAPI', 'Astro', 'TypeScript', 'PostgreSQL', 'Docker', 'Linux', 'Cloudflare'],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Tell us about your project',
    description:
      'Describe what you want to build. We’ll reply with questions and next steps — no long presentations.',
    response: 'We usually reply within one business day.',
    name: 'Name',
    namePlaceholder: 'How should we address you?',
    contact: 'Telegram or Email',
    contactPlaceholder: '@username or you@company.com',
    service: 'Service area',
    servicePlaceholder: 'Choose a direction',
    message: 'Briefly about the task',
    messagePlaceholder: 'What needs to be done, for whom, and by when?',
    submit: 'Send request',
    submitting: 'Sending…',
    successTitle: 'Thank you! Request received.',
    successText: 'We’ll get back to you shortly.',
    errorSummary: 'Please check the fields and try again.',
    privacyNote: 'By submitting the form, you agree to the ',
    privacyLink: 'Privacy Policy',
    closeToast: 'Close notification',
    validation: {
      nameRequired: 'Please enter your name.',
      nameInvalid: 'Name must be 2–80 characters.',
      contactRequired: 'Please add Telegram or email.',
      contactInvalid: 'Enter a valid email or Telegram username.',
      serviceRequired: 'Choose a service area.',
      messageRequired: 'Please describe the task.',
      messageInvalid: 'The description must be 10–2000 characters.',
    },
  },
  footer: {
    tagline: 'A compact engineering team from Kyiv. We build products for Ukraine and the world.',
    location: 'Kyiv, Ukraine',
    navTitle: 'Navigation',
    legalTitle: 'Legal',
    contactTitle: 'Get in touch',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    rights: '© 2026 LazyStudio. All rights reserved.',
    socialSoon: 'Soon',
    backHome: 'Back to home',
  },
};

export const ui: Record<Lang, SiteContent> = { uk, en };
