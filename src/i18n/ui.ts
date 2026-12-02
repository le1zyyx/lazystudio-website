import type { IconName } from '../lib/icons';

export const languages = { uk: 'Українська', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'uk';

export type AuditStatus = 'good' | 'info';

export interface AuditRow {
  label: string;
  value: string;
  status: string;
  tone: AuditStatus;
  live?: 'timing';
}

export interface AuditTab {
  id: 'overview' | 'seo' | 'security';
  label: string;
  rows: readonly [AuditRow, AuditRow, AuditRow, AuditRow];
}

const uk = {
  meta: {
    home: {
      title: 'LazyStudio - інженерія, AI та цифрові продукти',
      description:
        'Індивідуальні вебплатформи, бізнес-системи, AI-автоматизація, SEO, реклама та кібербезпека для малого й середнього бізнесу. Інженерна студія з Києва.',
    },
    og: {
      alt: 'LazyStudio - інженерія, AI та цифрові продукти',
    },
    privacy: {
      title: 'Політика конфіденційності - LazyStudio',
      description: 'Як LazyStudio збирає, використовує та захищає дані, надіслані через сайт.',
    },
    terms: {
      title: 'Умови використання - LazyStudio',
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
      'Індивідуальні вебплатформи, бізнес-системи, AI-автоматизація, SEO, реклама та кібербезпека для малого й середнього бізнесу. Інженерна студія з Києва - працюємо в Україні та по всьому світу.',
    primaryCta: 'Обговорити проєкт',
    secondaryCta: 'Переглянути послуги',
    location: 'Київ, Україна',
    global: 'Працюємо в Україні та по всьому світу',
    audit: {
      title: 'Живий аудит сторінки',
      note: 'Реальні показники цього сайту',
      rerun: 'Оновити замір',
      tabs: [
        {
          id: 'overview',
          label: 'Огляд',
          rows: [
            { label: 'Швидкість відкриття', value: 'Вимірюємо…', status: 'Миттєво', tone: 'good', live: 'timing' },
            { label: 'Готовність до Google', value: 'Schema.org + Sitemap', status: '100%', tone: 'good' },
            { label: 'Захист та шифрування', value: 'CSP + HSTS + Anti-XSS', status: 'Активно', tone: 'good' },
            { label: 'Оптимізація коду', value: '0 KB зайвого JS', status: 'Оптимально', tone: 'good' },
          ],
        },
        {
          id: 'seo',
          label: 'SEO',
          rows: [
            { label: 'Структуровані дані', value: 'JSON-LD Schema', status: 'Валідно', tone: 'good' },
            { label: 'Локалізація (Hreflang)', value: 'UA / EN зв’язка', status: 'Налаштовано', tone: 'good' },
            { label: 'Карта сайту та індекс', value: 'sitemap.xml', status: 'Доступно', tone: 'good' },
            { label: 'Соцмережі та прев’ю', value: 'OG + Meta теги', status: 'Активно', tone: 'good' },
          ],
        },
        {
          id: 'security',
          label: 'Безпека',
          rows: [
            { label: 'Захист від підміни коду', value: 'Content-Security-Policy', status: 'Суворий', tone: 'good' },
            { label: 'Захист від клікджекінгу', value: 'X-Frame-Options: DENY', status: 'Увімкнено', tone: 'good' },
            { label: 'Безпечне з’єднання', value: 'HSTS + HTTPS', status: 'Захищено', tone: 'good' },
            { label: 'Форма без спаму', value: 'Клієнтська фільтрація', status: 'Перевірено', tone: 'good' },
          ],
        },
      ] satisfies readonly AuditTab[],
    },
  },
  services: {
    eyebrow: 'Послуги',
    title: 'Від ідеї до стабільного продукту',
    description:
      'П’ять напрямів, що охоплюють повний цикл: від першого прототипу до безпечної інфраструктури та зростання.',
    blocks: [
      {
        id: 'web',
        number: '01',
        icon: 'code' as IconName,
        title: 'Веброзробка та Mini Apps',
        description:
          'Швидкі, зрозумілі продукти під бізнес-задачу - від лендингу до B2B-порталу.',
        items: [
          'Лендинги під конкретну бізнес-ціль',
          'Сайти-візитівки та корпоративні сайти',
          'Сайти-каталоги та інтернет-магазини',
          'Telegram Mini Apps для сервісів і продажів',
          'MVP для стартапів і нових продуктів',
          'Особисті кабінети та B2B-портали',
          'REST API та інтеграції зі сторонніми сервісами',
          'Підтримка та міграція наявних сайтів',
        ],
      },
      {
        id: 'ai',
        number: '02',
        icon: 'sparkles' as IconName,
        title: 'AI та автоматизація',
        description:
          'Звільняємо вас від рутини та додаємо інтелект у процеси, які щодня забирають час.',
        items: [
          'Telegram-боти та чат-боти для бізнесу',
          'Парсери даних та ETL-скрипти',
          'AI-асистенти на основі LLM та RAG',
          'Синхронізація складів і товарів (XML, YML, Prom, Rozetka, Хорошоп)',
          'Автоматизація звітності в Google Sheets та Telegram',
        ],
      },
      {
        id: 'systems',
        number: '03',
        icon: 'layers' as IconName,
        title: 'Внутрішні бізнес-системи (CRM, WMS, LMS)',
        description:
          'Системи, які впорядковують склад, клієнтів і навчання під ваші процеси.',
        items: [
          'Власні CRM та адмін-панелі',
          'WMS-системи для обліку товарів, залишків, приймання та відвантаження на складі',
          'LMS-системи для онлайн-навчання',
          'Системи бронювання та електронних черг',
        ],
      },
      {
        id: 'security',
        number: '04',
        icon: 'shield' as IconName,
        title: 'Кібербезпека та інфраструктура',
        description: 'Захищаємо продукт і дані ще до того, як це стане проблемою.',
        items: [
          'Базовий аудит безпеки вебзастосунків і Telegram-ботів (XSS, SQLi, витоки токенів)',
          'Захист від DDoS, ботів і парсингу (Cloudflare WAF, обмеження частоти запитів)',
          'Налаштування серверів, Docker, CI/CD та резервного копіювання',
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
          'Пошукова оптимізація сайтів українською та англійською мовами',
          'Запуск та налаштування реклами (Google Ads, Meta Ads, TikTok Ads, Telegram Ads)',
          'Налаштування вебаналітики',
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
    title: 'Технології для задачі',
    description:
      'Обираємо перевірені інструменти для конкретної задачі. Мінімум залежностей, максимум контролю.',
    rows: [
      { id: 'frontend', label: 'Frontend' },
      { id: 'backend', label: 'Backend' },
      { id: 'infra', label: 'Data & Infra' },
    ],
  },
  contact: {
    eyebrow: 'Контакти',
    title: 'Розкажіть про задачу',
    description:
      'Опишіть, що хочете зробити. Ми відповімо з питаннями та наступними кроками - без довгих презентацій.',
    response: 'Зазвичай відповідаємо протягом години.',
    name: 'Ім’я',
    namePlaceholder: 'Ваше ім’я',
    contact: 'Telegram або Email',
    contactPlaceholder: '@username або email@company.com',
    service: 'Напрямок послуги',
    servicePlaceholder: 'Оберіть напрямок',
    otherService: 'Інший напрямок',
    message: 'Коротко про задачу',
    messagePlaceholder: 'Опишіть задачу, цілі та бажані терміни.',
    submit: 'Надіслати запит',
    submitting: 'Надсилаємо…',
    successTitle: 'Дякуємо! Запит прийнято.',
    successText: 'Ми зв’яжемося з вами найближчим часом.',
    errorSummary: 'Перевірте поля та спробуйте ще раз.',
    privacyNote: 'Надсилаючи форму, ви погоджуєтеся з ',
    privacyLink: 'Політикою конфіденційності',
    closeToast: 'Закрити сповіщення',
    validation: {
      nameRequired: 'Вкажіть, будь ласка, ім’я.',
      nameInvalid: 'Ім’я має містити 2-80 символів.',
      contactRequired: 'Додайте Telegram або email.',
      contactInvalid: 'Вкажіть коректний email або ім’я користувача в Telegram.',
      serviceRequired: 'Оберіть напрямок послуги.',
      messageRequired: 'Опишіть, будь ласка, задачу.',
      messageInvalid: 'Опис має містити 10-2000 символів.',
    },
  },
  footer: {
    tagline: 'Інженерна студія з Києва. Створюємо продукти для клієнтів в Україні та світі.',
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
      title: 'LazyStudio - engineering, AI and digital products',
      description:
        'Custom web platforms, business systems, AI automation, SEO, paid acquisition, and cybersecurity for SMBs. Engineering studio from Kyiv.',
    },
    og: {
      alt: 'LazyStudio - engineering, AI and digital products',
    },
    privacy: {
      title: 'Privacy Policy - LazyStudio',
      description: 'How LazyStudio collects, uses and protects data submitted through the site.',
    },
    terms: {
      title: 'Terms of Use - LazyStudio',
      description: 'Terms of use for the LazyStudio website: acceptable use, intellectual property and limits of liability.',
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
      'Custom web platforms, business systems, AI automation, SEO, paid acquisition, and cybersecurity for SMBs. Engineering studio from Kyiv - working across Ukraine and worldwide.',
    primaryCta: 'Discuss a project',
    secondaryCta: 'View services',
    location: 'Kyiv, Ukraine',
    global: 'Working in Ukraine and worldwide',
    audit: {
      title: 'Live Page Audit',
      note: 'Real metrics of this live site',
      rerun: 'Re-run check',
      tabs: [
        {
          id: 'overview',
          label: 'Overview',
          rows: [
            { label: 'Page Load Speed', value: 'Measuring…', status: 'Instant', tone: 'good', live: 'timing' },
            { label: 'Google SEO Ready', value: 'Schema.org + Sitemap', status: '100%', tone: 'good' },
            { label: 'Security & Protection', value: 'CSP + HSTS + Anti-XSS', status: 'Active', tone: 'good' },
            { label: 'Code Efficiency', value: 'Zero bloat JS', status: 'Optimal', tone: 'good' },
          ],
        },
        {
          id: 'seo',
          label: 'SEO',
          rows: [
            { label: 'Structured Data', value: 'JSON-LD Schema', status: 'Valid', tone: 'good' },
            { label: 'Multilingual SEO', value: 'UA / EN linked', status: 'Configured', tone: 'good' },
            { label: 'Sitemap & Robots', value: 'sitemap.xml', status: 'Ready', tone: 'good' },
            { label: 'Social & OpenGraph', value: 'OG + Meta tags', status: 'Active', tone: 'good' },
          ],
        },
        {
          id: 'security',
          label: 'Security',
          rows: [
            { label: 'Script Protection', value: 'Content-Security-Policy', status: 'Strict', tone: 'good' },
            { label: 'Clickjacking Shield', value: 'X-Frame-Options: DENY', status: 'Enabled', tone: 'good' },
            { label: 'Transport Security', value: 'HSTS + HTTPS', status: 'Secured', tone: 'good' },
            { label: 'Form Validation', value: 'Sanitized inputs', status: 'Verified', tone: 'good' },
          ],
        },
      ],
    },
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
        title: 'Web development and Mini Apps',
        description:
          'Fast, clear products built around the business goal - from a landing page to a B2B portal.',
        items: [
          'Landing pages for specific business goals',
          'Brochure and corporate websites',
          'Catalog websites and online stores',
          'Telegram Mini Apps for services and sales',
          'MVPs for startups and new products',
          'Client portals and B2B platforms',
          'REST APIs and third-party integrations',
          'Support and migration for existing websites',
        ],
      },
      {
        id: 'ai',
        number: '02',
        icon: 'sparkles' as IconName,
        title: 'AI and automation',
        description:
          'We free you from routine and add intelligence to the processes that take up your time every day.',
        items: [
          'Telegram bots and chatbots for business',
          'Data parsers and ETL scripts',
          'AI assistants based on LLM and RAG',
          'Inventory and product sync (XML, YML, Prom, Rozetka, Khoroshop)',
          'Reporting automation in Google Sheets and Telegram',
        ],
      },
      {
        id: 'systems',
        number: '03',
        icon: 'layers' as IconName,
        title: 'Internal business systems (CRM, WMS, LMS)',
        description:
          'Systems that bring inventory, customers and learning in line with your processes.',
        items: [
          'Custom CRM and admin dashboards',
          'WMS systems for inventory tracking, receiving, and warehouse dispatch',
          'LMS platforms for online education and training',
          'Booking and electronic queue management systems',
        ],
      },
      {
        id: 'security',
        number: '04',
        icon: 'shield' as IconName,
        title: 'Cybersecurity and infrastructure',
        description: 'We protect products and their data before issues arise.',
        items: [
          'Baseline security audits for web apps and Telegram bots (XSS, SQLi, token leaks)',
          'Protection against DDoS, bots, and scraping (Cloudflare WAF, rate limiting)',
          'Server setup, Docker, CI/CD, and backups',
        ],
      },
      {
        id: 'growth',
        number: '05',
        icon: 'chart' as IconName,
        title: 'SEO and growth',
        description: 'We make sure people can find, understand and choose your product.',
        items: [
          'Technical SEO and performance (Core Web Vitals)',
          'Search optimization for Ukrainian and English websites',
          'Paid advertising setup and management (Google Ads, Meta Ads, TikTok Ads, Telegram Ads)',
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
          'We pin down goals, constraints and the technical architecture. You get a plan, not promises.',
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
    title: 'Technology for the task',
    description:
      'We choose proven tools for the problem, not for the trend. Minimum dependencies, maximum control.',
    rows: [
      { id: 'frontend', label: 'Frontend' },
      { id: 'backend', label: 'Backend' },
      { id: 'infra', label: 'Data & Infra' },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Tell us about your project',
    description:
      'Describe what you want to build. We’ll reply with questions and next steps - no long presentations.',
    response: 'We usually reply within an hour.',
    name: 'Name',
    namePlaceholder: 'Your name',
    contact: 'Telegram or email',
    contactPlaceholder: '@username or email@company.com',
    service: 'Service',
    servicePlaceholder: 'Select a service',
    otherService: 'Other direction',
    message: 'About the task',
    messagePlaceholder: 'Describe your task, goals, and preferred timeline.',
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
      nameInvalid: 'Name must be 2-80 characters.',
      contactRequired: 'Please add Telegram or email.',
      contactInvalid: 'Enter a valid email or Telegram username.',
      serviceRequired: 'Select a service.',
      messageRequired: 'Please describe the task.',
      messageInvalid: 'The description must be 10-2000 characters.',
    },
  },
  footer: {
    tagline: 'Engineering studio from Kyiv. We build products for clients in Ukraine and worldwide.',
    location: 'Kyiv, Ukraine',
    navTitle: 'Navigation',
    legalTitle: 'Legal',
    contactTitle: 'Get in touch',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    rights: '© 2026 LazyStudio. All rights reserved.',
    socialSoon: 'Soon',
    backHome: 'Back to home',
  },
};

export const ui: Record<Lang, SiteContent> = { uk, en };
