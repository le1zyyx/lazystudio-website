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
    storageError:
      'Не вдалося зберегти запит у цьому браузері. Перевірте налаштування приватності або напишіть нам напряму.',
    noscript:
      'Форма потребує JavaScript. Напишіть нам на admin@lazystudio.com — ми відповімо особисто.',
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
  admin: {
    meta: {
      title: 'LazyStudio Admin - CRM заявок',
      description: 'Внутрішня панель LazyStudio для роботи із заявками.',
    },
    brand: {
      suffix: 'Admin',
    },
    skipLink: 'Перейти до заявок',
    login: {
      eyebrow: 'Внутрішній доступ',
      title: 'Вхід до адмін-панелі',
      description:
        'Керуйте заявками, статусами та доступністю студії. Усі дані зберігаються локально у вашому браузері.',
      password: 'Пароль',
      passwordPlaceholder: 'Введіть пароль',
      submit: 'Увійти',
      checking: 'Перевіряємо…',
      demo: 'Демо-вхід (для перегляду)',
      demoNote:
        'Демо-режим відкриває панель без пароля. Заявки зберігаються лише у цьому браузері.',
      secureNote: 'Пароль перевіряється через Web Crypto SHA-256 і не зберігається.',
      or: 'або',
      errorEmpty: 'Введіть пароль.',
      errorInvalidAttempts: 'Невірний пароль. Залишилося спроб: {count}.',
      errorLocked: 'Забагато спроб. Повторіть через {seconds} с.',
      lockedButton: 'Заблоковано: {seconds} с.',
      errorCrypto: 'Не вдалося перевірити пароль: браузер не підтримує Web Crypto.',
    },
    topbar: {
      language: 'Мова інтерфейсу',
      themeToLight: 'Увімкнути світлу тему',
      themeToDark: 'Увімкнути темну тему',
      site: 'На сайт',
      logout: 'Вийти',
      demoBadge: 'Демо-режим',
    },
    dashboard: {
      title: 'Панель заявок',
      subtitle: 'Вхідні запити, статуси та готовність студії до нових проєктів.',
    },
    kpi: {
      total: 'Усього заявок',
      new: 'Нові',
      progress: 'В роботі',
      done: 'Завершені',
    },
    availability: {
      title: 'Доступність студії',
      description: 'Показуйте, чи приймаєте нові проєкти.',
      open: 'Приймаємо нові проєкти',
      busy: 'Запис на наступний місяць',
      openShort: 'Відкрито',
      busyShort: 'Наступний місяць',
      saved: 'Статус доступності оновлено.',
    },
    actions: {
      title: 'Швидкі дії',
      description: 'Демонстраційні дані для перевірки CRM.',
      seed: 'Додати тестові заявки',
      seedHint: 'Додає 4 реалістичні заявки.',
      seedDisabled: 'Доступно лише для порожнього списку заявок.',
      seedDone: 'Додано 4 тестові заявки.',
      export: 'Експорт CSV',
      exportDone: 'Файл CSV завантажено.',
      exportEmpty: 'Немає заявок для експорту.',
    },
    leads: {
      title: 'Заявки',
      description: 'Пошук, фільтри та керування статусами.',
      count: 'Показано: {count}',
    },
    filters: {
      all: 'Усі',
      new: 'Нові',
      progress: 'В роботі',
      done: 'Завершені',
    },
    search: {
      label: 'Пошук заявок',
      placeholder: 'Ім’я, контакт, послуга або текст',
    },
    table: {
      client: 'Клієнт',
      contact: 'Контакт',
      service: 'Послуга',
      message: 'Повідомлення',
      status: 'Статус',
      actions: 'Дії',
    },
    statuses: {
      new: 'Нова',
      progress: 'В роботі',
      done: 'Завершена',
    },
    lead: {
      language: 'Мова заявки',
      statusLabel: 'Статус заявки',
      delete: 'Видалити',
      deleteConfirm: 'Підтвердити',
      deleteLabel: 'Видалити заявку від {name}',
      deleted: 'Заявку видалено.',
      statusUpdated: 'Статус заявки оновлено.',
    },
    empty: {
      title: 'Заявок поки немає',
      text: 'Надішліть форму на сайті або додайте демонстраційні заявки.',
      searchTitle: 'Нічого не знайдено',
      searchText: 'Змініть запит або фільтр.',
    },
    serviceOther: 'Інший напрямок',
    errors: {
      storage: 'Не вдалося зберегти зміни. Перевірте налаштування браузера.',
    },
    toast: {
      close: 'Закрити сповіщення',
    },
    footer: {
      note: 'Дані зберігаються локально у вашому браузері. Панель демонстраційна, без серверної частини.',
      local: 'Локальне сховище',
    },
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
    otherService: 'Other service',
    message: 'About the task',
    messagePlaceholder: 'Describe your task, goals, and preferred timeline.',
    submit: 'Send request',
    submitting: 'Sending…',
    successTitle: 'Thank you! Request received.',
    successText: 'We’ll get back to you shortly.',
    errorSummary: 'Please check the fields and try again.',
    storageError:
      'We could not save your request in this browser. Check your privacy settings or write to us directly.',
    noscript:
      'This form needs JavaScript. Email us at admin@lazystudio.com and we will reply personally.',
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
  admin: {
    meta: {
      title: 'LazyStudio Admin - Leads CRM',
      description: 'LazyStudio internal dashboard for managing incoming leads.',
    },
    brand: {
      suffix: 'Admin',
    },
    skipLink: 'Skip to leads',
    login: {
      eyebrow: 'Internal access',
      title: 'Sign in to the admin panel',
      description:
        'Manage leads, statuses, and studio availability. All data stays in your browser.',
      password: 'Password',
      passwordPlaceholder: 'Enter your password',
      submit: 'Sign in',
      checking: 'Checking…',
      demo: 'Demo Access (for review)',
      demoNote:
        'Demo mode opens the dashboard without a password. Leads are stored in this browser only.',
      secureNote: 'The password is verified with Web Crypto SHA-256 and never stored.',
      or: 'or',
      errorEmpty: 'Enter your password.',
      errorInvalidAttempts: 'Incorrect password. Attempts left: {count}.',
      errorLocked: 'Too many attempts. Try again in {seconds}s.',
      lockedButton: 'Locked: {seconds}s',
      errorCrypto: 'Password check failed: this browser does not support Web Crypto.',
    },
    topbar: {
      language: 'Interface language',
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
      site: 'View site',
      logout: 'Log out',
      demoBadge: 'Demo mode',
    },
    dashboard: {
      title: 'Leads dashboard',
      subtitle: 'Incoming requests, statuses, and the studio’s readiness for new projects.',
    },
    kpi: {
      total: 'Total leads',
      new: 'New',
      progress: 'In progress',
      done: 'Completed',
    },
    availability: {
      title: 'Studio availability',
      description: 'Show whether you are taking new projects.',
      open: 'Taking new projects',
      busy: 'Booking for next month',
      openShort: 'Open',
      busyShort: 'Next month',
      saved: 'Availability updated.',
    },
    actions: {
      title: 'Quick actions',
      description: 'Demo data for exploring the CRM.',
      seed: 'Seed demo leads',
      seedHint: 'Adds 4 realistic sample leads.',
      seedDisabled: 'Available only when the lead list is empty.',
      seedDone: '4 demo leads added.',
      export: 'Export CSV',
      exportDone: 'CSV file downloaded.',
      exportEmpty: 'No leads to export.',
    },
    leads: {
      title: 'Leads',
      description: 'Search, filter, and manage statuses.',
      count: 'Showing: {count}',
    },
    filters: {
      all: 'All',
      new: 'New',
      progress: 'In progress',
      done: 'Completed',
    },
    search: {
      label: 'Search leads',
      placeholder: 'Name, contact, service, or message',
    },
    table: {
      client: 'Client',
      contact: 'Contact',
      service: 'Service',
      message: 'Message',
      status: 'Status',
      actions: 'Actions',
    },
    statuses: {
      new: 'New',
      progress: 'In progress',
      done: 'Completed',
    },
    lead: {
      language: 'Lead language',
      statusLabel: 'Lead status',
      delete: 'Delete',
      deleteConfirm: 'Confirm',
      deleteLabel: 'Delete lead from {name}',
      deleted: 'Lead deleted.',
      statusUpdated: 'Lead status updated.',
    },
    empty: {
      title: 'No leads yet',
      text: 'Submit the site form or add demo leads to get started.',
      searchTitle: 'Nothing found',
      searchText: 'Adjust your search or filter.',
    },
    serviceOther: 'Other service',
    errors: {
      storage: 'Could not save changes. Check your browser settings.',
    },
    toast: {
      close: 'Close notification',
    },
    footer: {
      note: 'Data is stored locally in your browser. This dashboard is a front-end demo without a server.',
      local: 'Local storage',
    },
  },
};

export const ui: Record<Lang, SiteContent> = { uk, en };
