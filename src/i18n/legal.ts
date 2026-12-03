import type { Lang } from './ui';

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  items?: string[];
}

export interface LegalDoc {
  title: string;
  effective: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export interface LegalLabels {
  eyebrow: string;
  effective: string;
  updated: string;
  contents: string;
}

export const legalLabels: Record<Lang, LegalLabels> = {
  uk: {
    eyebrow: 'Правові документи',
    effective: 'Чинність',
    updated: 'Оновлено',
    contents: 'Зміст',
  },
  en: {
    eyebrow: 'Legal',
    effective: 'Effective',
    updated: 'Updated',
    contents: 'Contents',
  },
};

const ukPrivacy: LegalDoc = {
  title: 'Політика конфіденційності',
  effective: '2 грудня 2026 року',
  updated: '2 грудня 2026 року',
  intro:
    'Ця Політика пояснює, які персональні дані LazyStudio обробляє через сайт lazystudio.dev, як, коли і кому передаємо їх, та як ми їх захищаємо. Ми прагнемо збирати мінімум даних і пояснювати все простою мовою.',
  sections: [
    {
      id: 'controller',
      heading: '1. Хто ми і хто контролює дані',
      paragraphs: [
        'LazyStudio - інженерна студія з Києва, Україна. Ми надаємо послуги з веброзробки, автоматизації, внутрішніх систем, кібербезпеки та цифрового розвитку. У межах цієї Політики LazyStudio є адміністратором персональних даних, які ви надсилаєте через сайт.',
        'Окрему особу, відповідальну за захист даних, ми не призначали, оскільки обсяг обробки цього не вимагає. Усі питання щодо конфіденційності надсилайте на admin@lazystudio.com - ми відповідаємо протягом одного місяця.',
      ],
    },
    {
      id: 'scope',
      heading: '2. Сфера дії',
      paragraphs: [
        'Політика застосовується до сайту lazystudio.dev, контактної форми, листів на нашу адресу та повідомлень у Telegram, якщо ви звертаєтеся до нас щодо послуг.',
        'Політика не поширюється на сайти, сервіси та застосунки третіх сторін, на які можуть вести посилання з нашого сайту. Такі сервіси мають власні правила обробки даних.',
      ],
    },
    {
      id: 'data-we-collect',
      heading: '3. Які дані ми збираємо',
      paragraphs: [
        'Ми обробляємо лише ті дані, які ви добровільно надаєте через контактну форму або в листуванні:',
      ],
      items: [
        'ім’я, яким до вас звертатися;',
        'Telegram або адресу електронної пошти;',
        'обраний напрямок послуги;',
        'текст вашого запиту разом із контекстом задачі, який ви описали;',
        'подальше листування, якщо ви відповідаєте на наші запитання.',
      ],
    },
    {
      id: 'technical-data',
      heading: '4. Технічні дані',
      paragraphs: [
        'Сайт статичний і не містить аналітики, рекламних пікселів чи профілювання. Однак наш хостинг-провайдер може автоматично обробляти технічні дані, потрібні для доставки сторінок і захисту від атак: IP-адресу, дату й час запиту, тип браузера, запитаний URL та статус відповіді.',
        'Ці дані використовуються виключно для роботи сайту, діагностики збоїв і безпеки. Ми не поєднуємо їх із вмістом контактної форми й не використовуємо для маркетингу.',
      ],
    },
    {
      id: 'purposes',
      heading: '5. Для чого ми використовуємо дані',
      paragraphs: ['Ми обробляємо ваші дані, щоб:'],
      items: [
        'відповісти на запит і уточнити деталі задачі;',
        'підготувати пропозицію, оцінку обсягу робіт і строків;',
        'узгодити умови та виконати договір, якщо ви вирішите працювати з нами;',
        'забезпечити безпеку сайту й запобігти зловживанням формою;',
        'виконати вимоги законодавства та захистити наші законні права.',
      ],
    },
    {
      id: 'legal-basis',
      heading: '6. Правові підстави обробки',
      paragraphs: [
        'Для користувачів у Європейському економічному просторі ми спираємося на статтю 6(1) GDPR: вашу згоду (надсилання форми), вжиття заходів на ваш запит до укладення договору, виконання договору та наш законний інтерес у безпеці й розвитку бізнесу. Ви можете відкликати згоду в будь-який момент, не впливаючи на законність попередньої обробки.',
        'Для користувачів в Україні обробка здійснюється відповідно до Закону України «Про захист персональних даних» № 2297-VI та інших застосовних актів. Ми не приймаємо рішень, що мають юридичні наслідки для вас, виключно на підставі автоматизованої обробки.',
      ],
    },
    {
      id: 'cookies',
      heading: '7. Cookies та локальне сховище',
      paragraphs: [
        'Сайт не використовує рекламні або трекінгові cookies. Для роботи інтерфейсу ми використовуємо localStorage у вашому браузері: вибір теми оформлення (ключ theme), вибір мови адмін-панелі (lazystudio_admin_lang_v1), статус доступності студії (lazystudio_availability_v1) та сесію демонстраційної адмін-панелі (lazystudio_admin_session_v1).',
        'Якщо ви надсилаєте контактну форму, введені вами ім’я, контакт, обрана послуга та текст повідомлення зберігаються у вашому браузері під ключем lazystudio_leads_v1, щоб демонстраційна адмін-панель могла показати заявку. Ці дані не залишають ваш пристрій і не передаються нам через сайт, доки не підключено серверну доставку. Ви можете видалити їх у налаштуваннях браузера або через адмін-панель.',
        'Аналітичні інструменти наразі не підключені. Якщо ми додамо їх у майбутньому, то спершу оновимо цю Політику та, за потреби, запровадимо згоду.',
      ],
    },
    {
      id: 'sharing',
      heading: '8. Кому ми передаємо дані',
      paragraphs: [
        'Ми не продаємо персональні дані та не передаємо їх для маркетингу третіх сторін. Дані можуть оброблятися постачальниками, які допомагають нам працювати:',
      ],
      items: [
        'Cloudflare - хостинг, CDN і захист від атак;',
        'постачальник електронної пошти - для отримання та надсилання листів;',
        'Telegram - лише якщо ви самі обираєте цей канал комунікації.',
      ],
    },
    {
      id: 'transfers',
      heading: '9. Міжнародні передачі',
      paragraphs: [
        'Деякі постачальники можуть обробляти дані за межами України або ЄЕП. У таких випадках ми покладаємося на договірні гарантії, зокрема стандартні договірні положення Європейської Комісії, або інші механізми, дозволені застосовним законодавством. Ми передаємо лише той обсяг даних, який необхідний для відповідної послуги.',
      ],
    },
    {
      id: 'retention',
      heading: '10. Строки зберігання',
      paragraphs: [
        'Дані запиту ми зберігаємо не довше, ніж потрібно для відповіді, підготовки пропозиції та виконання договору. Якщо співпраця не почалася, ми зазвичай видаляємо листування протягом 24 місяців після останнього контакту. Якщо укладено договір, строки зберігання визначаються договором і вимогами законодавства.',
        'Технічні журнали хостинг-провайдера зберігаються лише протягом обмеженого часу згідно з його політикою - зазвичай до 30 днів. Після завершення строків дані видаляються або анонімізуються.',
      ],
    },
    {
      id: 'rights',
      heading: '11. Ваші права',
      paragraphs: [
        'Залежно від вашого місцезнаходження та застосовного законодавства ви можете мати право:',
      ],
      items: [
        'отримати доступ до своїх даних і копію оброблюваної інформації;',
        'виправити неточні або неповні дані;',
        'видалити дані, якщо немає законних підстав для їх зберігання;',
        'обмежити обробку або заперечити проти неї;',
        'отримати дані в структурованому форматі та передати їх іншому контролеру;',
        'відкликати згоду в будь-який момент;',
        'подати скаргу до Уповноваженого Верховної Ради України з прав людини або до наглядового органу країни вашого проживання.',
      ],
    },
    {
      id: 'security',
      heading: '12. Безпека',
      paragraphs: [
        'Ми застосовуємо розумні технічні та організаційні заходи: HTTPS для всіх з’єднань, обмеження доступу до листування, оновлення залежностей, резервне копіювання та періодичні перевірки. Доступ до даних мають лише ті учасники команди, яким він потрібен для виконання роботи.',
        'Жоден метод передачі або зберігання даних не є абсолютно безпечним. Якщо станеться інцидент, що загрожує вашим правам, ми повідомимо вас і компетентні органи в строки, передбачені законом.',
      ],
    },
    {
      id: 'children',
      heading: '13. Дані дітей',
      paragraphs: [
        'Сайт орієнтований на бізнес-аудиторію та не призначений для дітей віком до 16 років. Ми свідомо не збираємо дані дітей. Якщо ви вважаєте, що дитина надіслала нам свої дані, напишіть на admin@lazystudio.com - ми видалимо їх.',
      ],
    },
    {
      id: 'changes',
      heading: '14. Зміни до Політики',
      paragraphs: [
        'Ми можемо оновлювати цю Політику, щоб відобразити зміни в процесах, сервісах або законодавстві. Актуальна версія завжди доступна на цій сторінці, а дати чинності й оновлення вказані вгорі. Про суттєві зміни ми повідомимо на сайті до їх набрання чинності.',
      ],
    },
    {
      id: 'contact',
      heading: '15. Контакти',
      paragraphs: [
        'Адміністратор даних: LazyStudio, Київ, Україна.',
        'Електронна пошта: admin@lazystudio.com. Ми відповідаємо на запити щодо персональних даних протягом одного місяця, а в складних випадках - у строк, дозволений законом, з поясненням причин продовження.',
      ],
    },
  ],
};

const ukTerms: LegalDoc = {
  title: 'Умови використання',
  effective: '2 грудня 2026 року',
  updated: '2 грудня 2026 року',
  intro:
    'Ці Умови регулюють доступ до сайту lazystudio.dev і використання його матеріалів. Будь ласка, прочитайте їх перед роботою із сайтом або надсиланням запиту. Якщо ви не погоджуєтеся з Умовами, не використовуйте сайт.',
  sections: [
    {
      id: 'acceptance',
      heading: '1. Прийняття Умов',
      paragraphs: [
        'Використовуючи сайт, ви підтверджуєте, що ознайомилися з цими Умовами та Політикою конфіденційності й погоджуєтеся з ними. Якщо ви дієте від імені компанії, ви підтверджуєте, що маєте повноваження зобов’язати її цими Умовами.',
      ],
    },
    {
      id: 'operator',
      heading: '2. Хто ми',
      paragraphs: [
        'Сайт належить і керується LazyStudio - інженерною студією з Києва, Україна. З питань щодо сайту та цих Умов пишіть на admin@lazystudio.com.',
      ],
    },
    {
      id: 'information',
      heading: '3. Характер інформації',
      paragraphs: [
        'Матеріали сайту мають ознайомлювальний характер. Описи послуг, технологій, строків і підходів не є публічною офертою, гарантією результату або фіксованою ціною. Ми можемо змінювати контент без попередження, прагнучи підтримувати його точність.',
        'Будь-які орієнтовні строки та оцінки залежать від обсягу, складності та вихідних даних конкретного проєкту.',
      ],
    },
    {
      id: 'services',
      heading: '4. Послуги та порядок співпраці',
      paragraphs: [
        'Обсяг робіт, строки, вартість, порядок оплати, права на результати та інші умови визначаються окремою пропозицією або договором. Надсилання форми, лист або попередня консультація не створюють зобов’язань для жодної зі сторін до підписання відповідного документа.',
        'Ми можемо відмовитися від співпраці, якщо запит суперечить закону, етичним принципам або нашим можливостям, повідомивши про це в розумний строк.',
      ],
    },
    {
      id: 'ip',
      heading: '5. Інтелектуальна власність',
      paragraphs: [
        'Тексти, дизайн, логотип, графіка, структура сайту та код належать LazyStudio або використовуються на законних підставах і захищені законодавством України та міжнародними договорами. Вам надається обмежене, відкличне, невиключне право переглядати сайт для власних некомерційних потреб.',
        'Забороняється копіювати, відтворювати, змінювати, публікувати або використовувати матеріали сайту в комерційних цілях без нашої письмової згоди, крім випадків, прямо дозволених законом.',
        'Права на результати проєктів передаються клієнту на умовах окремого договору. До моменту повної оплати та передачі прав LazyStudio зберігає всі права на проміжні й кінцеві результати.',
      ],
    },
    {
      id: 'acceptable-use',
      heading: '6. Допустиме використання',
      paragraphs: ['Ви зобов’язуєтеся не:'],
      items: [
        'порушувати роботу сайту, серверів або мереж;',
        'надсилати шкідливий код, віруси, спам або недостовірні дані;',
        'намагатися отримати несанкціонований доступ до систем, акаунтів або даних;',
        'здійснювати автоматизоване копіювання чи парсинг, що створює надмірне навантаження;',
        'видавати себе за LazyStudio, її представників або інших осіб;',
        'використовувати сайт у спосіб, що порушує закон або права третіх сторін.',
      ],
    },
    {
      id: 'third-party',
      heading: '7. Посилання третіх сторін',
      paragraphs: [
        'Сайт може містити посилання на зовнішні ресурси. Ми не контролюємо їхній контент, доступність і політики та не відповідаємо за них. Перехід за зовнішнім посиланням здійснюється на ваш розсуд і на умовах відповідного сервісу.',
      ],
    },
    {
      id: 'warranties',
      heading: '8. Відмова від гарантій',
      paragraphs: [
        'Сайт надається «як є» та «як доступно». У максимальному обсязі, дозволеному законом, ми не надаємо явних чи неявних гарантій, зокрема щодо придатності для конкретної мети, безперебійної роботи, відсутності помилок або точності окремих матеріалів.',
        'Це не обмежує гарантії, які не можна виключити за законом, і не впливає на права споживачів, передбачені обов’язковими нормами.',
      ],
    },
    {
      id: 'liability',
      heading: '9. Обмеження відповідальності',
      paragraphs: [
        'У максимальному обсязі, дозволеному законом, LazyStudio не несе відповідальності за непрямі, випадкові, спеціальні або похідні збитки, втрату прибутку, вигоди, даних, ділової репутації чи очікуваних результатів, пов’язаних із використанням або неможливістю використання сайту.',
        'Сукупна відповідальність LazyStudio за будь-якими вимогами, що виникають з використання сайту, обмежується сумою 1 000 гривень, якщо більший розмір не вимагається законом. Відповідальність за договірними проєктами визначається відповідним договором.',
      ],
    },
    {
      id: 'indemnity',
      heading: '10. Відшкодування',
      paragraphs: [
        'Ви погоджуєтеся відшкодувати LazyStudio розумні збитки та витрати на правову допомогу, що виникають унаслідок вашого порушення цих Умов, неправомірного використання сайту або порушення прав третіх сторін, у межах, дозволених законом.',
      ],
    },
    {
      id: 'changes',
      heading: '11. Зміни до Умов',
      paragraphs: [
        'Ми можемо оновлювати ці Умови. Нова редакція набирає чинності з моменту публікації на цій сторінці, якщо не вказано іншу дату. Продовжуючи користуватися сайтом після змін, ви приймаєте оновлену редакцію. Дати чинності й оновлення зазначені вгорі.',
      ],
    },
    {
      id: 'law',
      heading: '12. Застосовне право та спори',
      paragraphs: [
        'Ці Умови регулюються законодавством України без урахування колізійних норм. Сторони докладатимуть добросовісних зусиль для вирішення спорів шляхом переговорів протягом 30 днів із моменту письмового повідомлення.',
        'Якщо спір не вдалося вирішити шляхом переговорів, він передається на розгляд компетентного суду відповідно до законодавства України. Для споживачів це не обмежує право звернутися до суду за місцем проживання або скористатися обов’язковими правами захисту споживачів.',
      ],
    },
    {
      id: 'contact',
      heading: '13. Контакти',
      paragraphs: [
        'LazyStudio, Київ, Україна.',
        'Електронна пошта: admin@lazystudio.com. Питання щодо цих Умов, інтелектуальної власності або співпраці надсилайте на цю адресу.',
      ],
    },
  ],
};

const enPrivacy: LegalDoc = {
  title: 'Privacy Policy',
  effective: 'December 2, 2026',
  updated: 'December 2, 2026',
  intro:
    'This Policy explains what personal data LazyStudio receives through lazystudio.dev, on what basis we process it, who we share it with and how we protect it. We aim to collect the minimum and explain everything in plain language.',
  sections: [
    {
      id: 'controller',
      heading: '1. Who we are and who controls the data',
      paragraphs: [
        'LazyStudio is an engineering studio based in Kyiv, Ukraine. We provide web development, automation, internal systems, cybersecurity and digital growth services. For the purposes of this Policy, LazyStudio is the controller of the personal data you submit through the site.',
        'We have not appointed a separate data protection officer because the scale of processing does not require one. Send all privacy questions to admin@lazystudio.com - we reply within one month.',
      ],
    },
    {
      id: 'scope',
      heading: '2. Scope',
      paragraphs: [
        'This Policy applies to lazystudio.dev, the contact form, emails sent to our address and Telegram messages when you contact us about our services.',
        'It does not cover third-party websites, services or applications that may be linked from our site. Those services have their own data processing rules.',
      ],
    },
    {
      id: 'data-we-collect',
      heading: '3. Data we collect',
      paragraphs: [
        'We process only the data you voluntarily provide through the contact form or in correspondence:',
      ],
      items: [
        'the name you would like us to use;',
        'your Telegram handle or email address;',
        'the service area you select;',
        'the text of your request, including the task context you describe;',
        'any follow-up correspondence if you answer our questions.',
      ],
    },
    {
      id: 'technical-data',
      heading: '4. Technical data',
      paragraphs: [
        'The site is static and contains no analytics, advertising pixels or profiling. However, our hosting provider may automatically process technical data needed to deliver pages and protect against attacks: IP address, date and time of the request, browser type, requested URL and response status.',
        'This data is used solely to operate the site, diagnose failures and maintain security. We do not link it to the contents of the contact form or use it for marketing.',
      ],
    },
    {
      id: 'purposes',
      heading: '5. Why we use your data',
      paragraphs: ['We process your data to:'],
      items: [
        'respond to your request and clarify the task;',
        'prepare a proposal, scope estimate and timeline;',
        'agree and perform a contract if you choose to work with us;',
        'keep the site secure and prevent form abuse;',
        'comply with legal requirements and protect our legitimate rights.',
      ],
    },
    {
      id: 'legal-basis',
      heading: '6. Legal bases for processing',
      paragraphs: [
        'For users in the European Economic Area, we rely on Article 6(1) GDPR: your consent (submitting the form), taking steps at your request before entering a contract, performance of a contract and our legitimate interest in security and business development. You may withdraw consent at any time without affecting the lawfulness of prior processing.',
        'For users in Ukraine, processing is carried out in accordance with the Law of Ukraine “On Personal Data Protection” No. 2297-VI and other applicable acts. We do not make decisions with legal effects for you based solely on automated processing.',
      ],
    },
    {
      id: 'cookies',
      heading: '7. Cookies and local storage',
      paragraphs: [
        'The site does not use advertising or tracking cookies. To operate the interface we use localStorage in your browser: your theme preference (key theme), the admin panel language (lazystudio_admin_lang_v1), the studio availability status (lazystudio_availability_v1) and the demo admin session (lazystudio_admin_session_v1).',
        'If you submit the contact form, the name, contact details, selected service and message you enter are stored in your browser under the key lazystudio_leads_v1 so that the demo admin panel can display the request. This data does not leave your device and is not transmitted to us through the site until server-side delivery is connected. You can delete it in your browser settings or through the admin panel.',
        'Analytics tools are not currently connected. If we add them in the future, we will update this Policy first and introduce consent where required.',
      ],
    },
    {
      id: 'sharing',
      heading: '8. Who we share data with',
      paragraphs: [
        'We do not sell personal data or share it for third-party marketing. Data may be processed by providers that help us operate:',
      ],
      items: [
        'Cloudflare - hosting, CDN and attack protection;',
        'our email provider - to receive and send messages;',
        'Telegram - only if you choose this communication channel yourself.',
      ],
    },
    {
      id: 'transfers',
      heading: '9. International transfers',
      paragraphs: [
        'Some providers may process data outside Ukraine or the EEA. In such cases we rely on contractual safeguards, including the European Commission’s Standard Contractual Clauses or other mechanisms permitted by applicable law. We transfer only the data necessary for the relevant service.',
      ],
    },
    {
      id: 'retention',
      heading: '10. Retention',
      paragraphs: [
        'We keep request data no longer than necessary to respond, prepare a proposal and perform a contract. If no engagement begins, we normally delete correspondence within 24 months of the last contact. If a contract is signed, retention periods are set by the contract and legal requirements.',
        'Technical logs of the hosting provider are retained for a limited period under its policy, typically up to 30 days. Once the periods end, data is deleted or anonymized.',
      ],
    },
    {
      id: 'rights',
      heading: '11. Your rights',
      paragraphs: [
        'Depending on your location and applicable law, you may have the right to:',
      ],
      items: [
        'access your data and receive a copy of the information processed;',
        'correct inaccurate or incomplete data;',
        'erase data where there are no lawful grounds to keep it;',
        'restrict or object to processing;',
        'receive data in a structured format and transmit it to another controller;',
        'withdraw consent at any time;',
        'lodge a complaint with the Ukrainian Parliament Commissioner for Human Rights or the supervisory authority in your country of residence.',
      ],
    },
    {
      id: 'security',
      heading: '12. Security',
      paragraphs: [
        'We apply reasonable technical and organizational measures: HTTPS for all connections, restricted access to correspondence, dependency updates, backups and periodic reviews. Only team members who need access to perform their work can reach the data.',
        'No method of transmission or storage is completely secure. If an incident threatens your rights, we will notify you and the competent authorities within the periods required by law.',
      ],
    },
    {
      id: 'children',
      heading: '13. Children’s data',
      paragraphs: [
        'The site is aimed at a business audience and is not intended for children under 16. We do not knowingly collect children’s data. If you believe a child has sent us their data, email admin@lazystudio.com and we will delete it.',
      ],
    },
    {
      id: 'changes',
      heading: '14. Changes to this Policy',
      paragraphs: [
        'We may update this Policy to reflect changes in our processes, services or the law. The current version is always available on this page, with the effective and updated dates shown above. We will announce material changes on the site before they take effect.',
      ],
    },
    {
      id: 'contact',
      heading: '15. Contact',
      paragraphs: [
        'Data controller: LazyStudio, Kyiv, Ukraine.',
        'Email: admin@lazystudio.com. We respond to personal data requests within one month and, in complex cases, within the period permitted by law with an explanation for any extension.',
      ],
    },
  ],
};

const enTerms: LegalDoc = {
  title: 'Terms of Use',
  effective: 'December 2, 2026',
  updated: 'December 2, 2026',
  intro:
    'These Terms govern access to lazystudio.dev and the use of its materials. Please read them before using the site or submitting a request. If you do not agree with these Terms, do not use the site.',
  sections: [
    {
      id: 'acceptance',
      heading: '1. Acceptance of these Terms',
      paragraphs: [
        'By using the site, you confirm that you have read these Terms and the Privacy Policy and agree to them. If you act on behalf of a company, you confirm that you have authority to bind it to these Terms.',
      ],
    },
    {
      id: 'operator',
      heading: '2. Who we are',
      paragraphs: [
        'The site is owned and operated by LazyStudio, an engineering studio based in Kyiv, Ukraine. For questions about the site or these Terms, email admin@lazystudio.com.',
      ],
    },
    {
      id: 'information',
      heading: '3. Nature of information',
      paragraphs: [
        'Site materials are provided for information only. Descriptions of services, technologies, timelines and approaches are not a public offer, a guarantee of results or a fixed price. We may change content without notice while aiming to keep it accurate.',
        'Any indicative timelines and estimates depend on the scope, complexity and source materials of a specific project.',
      ],
    },
    {
      id: 'services',
      heading: '4. Services and engagement',
      paragraphs: [
        'Scope, timeline, price, payment terms, rights in deliverables and other conditions are defined by a separate proposal or contract. Submitting the form, sending an email or holding a preliminary consultation does not create obligations for either party until the relevant document is signed.',
        'We may decline an engagement if a request is unlawful, unethical or beyond our capacity, notifying you within a reasonable period.',
      ],
    },
    {
      id: 'ip',
      heading: '5. Intellectual property',
      paragraphs: [
        'Text, design, logo, graphics, site structure and code are owned by LazyStudio or used on lawful grounds and are protected by Ukrainian law and international treaties. You are granted a limited, revocable, non-exclusive right to view the site for your own non-commercial needs.',
        'You may not copy, reproduce, modify, publish or use site materials for commercial purposes without our written consent, except where expressly permitted by law.',
        'Rights in project deliverables are transferred to the client under a separate agreement. Until full payment and transfer of rights, LazyStudio retains all rights in interim and final deliverables.',
      ],
    },
    {
      id: 'acceptable-use',
      heading: '6. Acceptable use',
      paragraphs: ['You agree not to:'],
      items: [
        'interfere with the site, servers or networks;',
        'send malicious code, viruses, spam or false data;',
        'attempt unauthorized access to systems, accounts or data;',
        'carry out automated copying or scraping that creates excessive load;',
        'impersonate LazyStudio, its representatives or any other person;',
        'use the site in a way that violates the law or the rights of third parties.',
      ],
    },
    {
      id: 'third-party',
      heading: '7. Third-party links',
      paragraphs: [
        'The site may contain links to external resources. We do not control their content, availability or policies and are not responsible for them. Following an external link is at your discretion and subject to that service’s terms.',
      ],
    },
    {
      id: 'warranties',
      heading: '8. Disclaimer of warranties',
      paragraphs: [
        'The site is provided “as is” and “as available”. To the maximum extent permitted by law, we make no express or implied warranties, including fitness for a particular purpose, uninterrupted operation, freedom from errors or the accuracy of individual materials.',
        'This does not limit warranties that cannot be excluded by law and does not affect consumer rights under mandatory provisions.',
      ],
    },
    {
      id: 'liability',
      heading: '9. Limitation of liability',
      paragraphs: [
        'To the maximum extent permitted by law, LazyStudio is not liable for indirect, incidental, special, punitive or consequential damages, loss of profit, opportunity, data, goodwill or expected results arising from the use of or inability to use the site.',
        'LazyStudio’s aggregate liability for any claims arising from the use of the site is limited to UAH 1,000 unless a higher amount is required by law. Liability under contractual projects is governed by the relevant contract.',
      ],
    },
    {
      id: 'indemnity',
      heading: '10. Indemnity',
      paragraphs: [
        'You agree to reimburse LazyStudio for reasonable costs, losses and legal expenses arising from your breach of these Terms, unlawful use of the site or infringement of third-party rights, to the extent permitted by law.',
      ],
    },
    {
      id: 'changes',
      heading: '11. Changes to these Terms',
      paragraphs: [
        'We may update these Terms. The new version takes effect when published on this page unless another date is stated. By continuing to use the site after changes, you accept the updated version. Effective and updated dates are shown above.',
      ],
    },
    {
      id: 'law',
      heading: '12. Governing law and disputes',
      paragraphs: [
        'These Terms are governed by the laws of Ukraine without regard to conflict-of-law rules. The parties will make good-faith efforts to resolve disputes through negotiation within 30 days of written notice.',
        'If a dispute cannot be resolved through negotiation, it will be referred to a competent court in accordance with Ukrainian law. For consumers, this does not limit the right to bring proceedings at their place of residence or to rely on mandatory consumer protections.',
      ],
    },
    {
      id: 'contact',
      heading: '13. Contact',
      paragraphs: [
        'LazyStudio, Kyiv, Ukraine.',
        'Email: admin@lazystudio.com. Send questions about these Terms, intellectual property or cooperation to this address.',
      ],
    },
  ],
};

export const legal: Record<Lang, { privacy: LegalDoc; terms: LegalDoc }> = {
  uk: { privacy: ukPrivacy, terms: ukTerms },
  en: { privacy: enPrivacy, terms: enTerms },
};
