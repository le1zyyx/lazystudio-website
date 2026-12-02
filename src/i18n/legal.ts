import type { Lang } from './ui';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  items?: string[];
}

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

const ukPrivacy: LegalDoc = {
  title: 'Політика конфіденційності',
  updated: 'Останнє оновлення: 2 грудня 2026 року',
  intro:
    'Ця Політика конфіденційності пояснює, які дані LazyStudio отримує через сайт lazystudio.dev, як ми їх використовуємо, зберігаємо та захищаємо.',
  sections: [
    {
      heading: '1. Хто ми',
      paragraphs: [
        'LazyStudio — компактна інженерна команда з Києва, Україна. Ми надаємо послуги з веброзробки, автоматизації, внутрішніх систем, кібербезпеки та цифрового зростання.',
        'З питань конфіденційності пишіть на hello@lazystudio.dev.',
      ],
    },
    {
      heading: '2. Які дані ми збираємо',
      paragraphs: [
        'Ми збираємо лише дані, які ви добровільно надсилаєте через контактну форму:',
      ],
      items: [
        'ім’я;',
        'Telegram або email;',
        'обраний напрямок послуги;',
        'короткий опис задачі.',
      ],
    },
    {
      heading: '3. Навіщо ми використовуємо дані',
      paragraphs: [
        'Щоб відповісти на ваш запит, уточнити деталі задачі, підготувати пропозицію та підтримувати комунікацію. Ми не використовуємо дані для автоматизованого профілювання чи реклами без вашої згоди.',
      ],
    },
    {
      heading: '4. Правова підстава',
      paragraphs: [
        'Обробка ґрунтується на вашій згоді (надсилання форми), наших законних інтересах (відповідь на запит, безпека сайту) та, за потреби, на виконанні договору.',
      ],
    },
    {
      heading: '5. Cookies та localStorage',
      paragraphs: [
        'Сайт не використовує рекламні або трекінгові cookies. Ми зберігаємо ваш вибір теми оформлення в localStorage під ключем theme. Ці дані не передаються третім сторонам.',
        'Аналітичні інструменти наразі не підключені. Якщо ми їх додамо, то оновимо цю Політику.',
      ],
    },
    {
      heading: '6. Передача третім сторонам',
      paragraphs: [
        'Ми не продаємо і не передаємо ваші дані для маркетингу. Дані можуть оброблятися постачальниками інфраструктури (Cloudflare) та сервісами комунікації (email, Telegram) виключно для надання послуг і в межах чинного законодавства.',
      ],
    },
    {
      heading: '7. Зберігання даних',
      paragraphs: [
        'Ми зберігаємо дані запиту не довше, ніж потрібно для відповіді, підготовки пропозиції та виконання юридичних зобов’язань. Після цього дані видаляються або анонімізуються.',
      ],
    },
    {
      heading: '8. Ваші права',
      paragraphs: ['Ви маєте право:'],
      items: [
        'отримати доступ до своїх даних;',
        'виправити неточні дані;',
        'видалити дані;',
        'обмежити обробку або заперечити проти неї;',
        'відкликати згоду в будь-який момент.',
      ],
    },
    {
      heading: '9. Безпека',
      paragraphs: [
        'Ми застосовуємо розумні технічні та організаційні заходи: шифрування з’єднання (HTTPS), обмеження доступу, оновлення залежностей і регулярні перевірки. Жоден метод передачі чи зберігання даних не є абсолютно безпечним.',
      ],
    },
    {
      heading: '10. Зміни до Політики',
      paragraphs: [
        'Ми можемо оновлювати цю Політику. Актуальна версія завжди доступна на цій сторінці, а дата оновлення вказана вгорі. Про суттєві зміни ми повідомимо на сайті.',
      ],
    },
    {
      heading: '11. Контакти',
      paragraphs: [
        'LazyStudio, Київ, Україна.',
        'Email: hello@lazystudio.dev.',
      ],
    },
  ],
};

const ukTerms: LegalDoc = {
  title: 'Умови використання',
  updated: 'Останнє оновлення: 2 грудня 2026 року',
  intro:
    'Ці Умови регулюють використання сайту LazyStudio. Будь ласка, прочитайте їх перед використанням сайту або надсиланням запиту.',
  sections: [
    {
      heading: '1. Загальні положення',
      paragraphs: [
        'Використовуючи сайт, ви погоджуєтеся з цими Умовами. Якщо ви не погоджуєтеся, будь ласка, не використовуйте сайт.',
      ],
    },
    {
      heading: '2. Характер інформації',
      paragraphs: [
        'Матеріали сайту мають ознайомлювальний характер і не є публічною офертою. Описи послуг, строки та вартість можуть змінюватися.',
      ],
    },
    {
      heading: '3. Послуги та співпраця',
      paragraphs: [
        'Обсяг робіт, строки, вартість і порядок оплати визначаються окремою пропозицією або договором. Надсилання форми не створює зобов’язань для жодної зі сторін до підписання відповідного документа.',
      ],
    },
    {
      heading: '4. Інтелектуальна власність',
      paragraphs: [
        'Контент сайту, включно з текстами, дизайном, логотипом і кодом, належить LazyStudio або використовується на законних підставах. Результати робіт передаються клієнту на умовах окремого договору.',
      ],
    },
    {
      heading: '5. Обов’язки користувача',
      paragraphs: [
        'Ви зобов’язуєтеся не порушувати роботу сайту, не надсилати шкідливий код, спам або недостовірні дані, не намагатися отримати несанкціонований доступ до систем.',
      ],
    },
    {
      heading: '6. Обмеження відповідальності',
      paragraphs: [
        'Сайт надається «як є». У межах, дозволених законом, LazyStudio не несе відповідальності за непрямі, випадкові або опосередковані збитки, пов’язані з використанням сайту.',
      ],
    },
    {
      heading: '7. Посилання третіх сторін',
      paragraphs: [
        'Сайт може містити посилання на сервіси третіх сторін. Ми не контролюємо їхній контент і не відповідаємо за їхні умови та політики.',
      ],
    },
    {
      heading: '8. Зміни до Умов',
      paragraphs: [
        'Ми можемо оновлювати ці Умови. Нова версія набирає чинності з моменту публікації на цій сторінці.',
      ],
    },
    {
      heading: '9. Застосовне право',
      paragraphs: [
        'Ці Умови регулюються законодавством України. Спори вирішуються шляхом переговорів, а за неможливості — у компетентному суді відповідно до закону.',
      ],
    },
    {
      heading: '10. Контакти',
      paragraphs: ['LazyStudio, Київ, Україна.', 'Email: hello@lazystudio.dev.'],
    },
  ],
};

const enPrivacy: LegalDoc = {
  title: 'Privacy Policy',
  updated: 'Last updated: December 2, 2026',
  intro:
    'This Privacy Policy explains what data LazyStudio receives through lazystudio.dev, how we use it, store it and protect it.',
  sections: [
    {
      heading: '1. Who we are',
      paragraphs: [
        'LazyStudio is a compact engineering team based in Kyiv, Ukraine. We provide web development, automation, internal systems, cybersecurity and digital growth services.',
        'For privacy matters, email hello@lazystudio.dev.',
      ],
    },
    {
      heading: '2. Data we collect',
      paragraphs: [
        'We only collect data you voluntarily submit through the contact form:',
      ],
      items: [
        'your name;',
        'Telegram or email;',
        'the selected service area;',
        'a brief description of the task.',
      ],
    },
    {
      heading: '3. Why we use your data',
      paragraphs: [
        'To respond to your request, clarify the task, prepare a proposal and maintain communication. We do not use your data for automated profiling or advertising without your consent.',
      ],
    },
    {
      heading: '4. Legal basis',
      paragraphs: [
        'Processing is based on your consent (submitting the form), our legitimate interests (responding to requests and site security) and, where necessary, performance of a contract.',
      ],
    },
    {
      heading: '5. Cookies and localStorage',
      paragraphs: [
        'The site does not use advertising or tracking cookies. We store your theme preference in localStorage under the key theme. This data is not shared with third parties.',
        'Analytics tools are not currently connected. If we add them, we will update this Policy.',
      ],
    },
    {
      heading: '6. Sharing with third parties',
      paragraphs: [
        'We do not sell or share your data for marketing. Data may be processed by infrastructure providers (Cloudflare) and communication services (email, Telegram) solely to provide our services and within applicable law.',
      ],
    },
    {
      heading: '7. Data retention',
      paragraphs: [
        'We keep request data no longer than necessary to respond, prepare a proposal and meet legal obligations. After that, the data is deleted or anonymized.',
      ],
    },
    {
      heading: '8. Your rights',
      paragraphs: ['You have the right to:'],
      items: [
        'access your data;',
        'correct inaccurate data;',
        'delete your data;',
        'restrict or object to processing;',
        'withdraw consent at any time.',
      ],
    },
    {
      heading: '9. Security',
      paragraphs: [
        'We apply reasonable technical and organizational measures: HTTPS encryption, access restrictions, dependency updates and regular reviews. No method of transmission or storage is completely secure.',
      ],
    },
    {
      heading: '10. Changes to this Policy',
      paragraphs: [
        'We may update this Policy. The current version is always available on this page, with the update date shown above. We will announce material changes on the site.',
      ],
    },
    {
      heading: '11. Contact',
      paragraphs: ['LazyStudio, Kyiv, Ukraine.', 'Email: hello@lazystudio.dev.'],
    },
  ],
};

const enTerms: LegalDoc = {
  title: 'Terms of Service',
  updated: 'Last updated: December 2, 2026',
  intro:
    'These Terms govern the use of the LazyStudio website. Please read them before using the site or submitting a request.',
  sections: [
    {
      heading: '1. General',
      paragraphs: [
        'By using this site, you agree to these Terms. If you do not agree, please do not use the site.',
      ],
    },
    {
      heading: '2. Nature of information',
      paragraphs: [
        'Site materials are for information only and do not constitute a public offer. Service descriptions, timelines and pricing may change.',
      ],
    },
    {
      heading: '3. Services and engagement',
      paragraphs: [
        'The scope of work, timeline, price and payment terms are defined by a separate proposal or contract. Submitting the form does not create obligations for either party until the relevant document is signed.',
      ],
    },
    {
      heading: '4. Intellectual property',
      paragraphs: [
        'Site content, including text, design, logo and code, belongs to LazyStudio or is used on lawful grounds. Work results are transferred to the client under a separate agreement.',
      ],
    },
    {
      heading: '5. User obligations',
      paragraphs: [
        'You agree not to disrupt the site, send malicious code, spam or false data, or attempt unauthorized access to systems.',
      ],
    },
    {
      heading: '6. Limitation of liability',
      paragraphs: [
        'The site is provided “as is”. To the extent permitted by law, LazyStudio is not liable for indirect, incidental or consequential damages related to the use of the site.',
      ],
    },
    {
      heading: '7. Third-party links',
      paragraphs: [
        'The site may contain links to third-party services. We do not control their content and are not responsible for their terms or policies.',
      ],
    },
    {
      heading: '8. Changes to these Terms',
      paragraphs: [
        'We may update these Terms. The new version takes effect when published on this page.',
      ],
    },
    {
      heading: '9. Governing law',
      paragraphs: [
        'These Terms are governed by the laws of Ukraine. Disputes are resolved through negotiation and, if necessary, in a competent court in accordance with the law.',
      ],
    },
    {
      heading: '10. Contact',
      paragraphs: ['LazyStudio, Kyiv, Ukraine.', 'Email: hello@lazystudio.dev.'],
    },
  ],
};

export const legal: Record<Lang, { privacy: LegalDoc; terms: LegalDoc }> = {
  uk: { privacy: ukPrivacy, terms: ukTerms },
  en: { privacy: enPrivacy, terms: enTerms },
};
