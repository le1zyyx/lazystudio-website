import type { Lang } from '../i18n/ui';

export const LEADS_STORAGE_KEY = 'lazystudio_leads_v1';
export const AVAILABILITY_STORAGE_KEY = 'lazystudio_availability_v1';
export const MAX_LEADS = 500;

export const LEAD_STATUSES = ['new', 'in_progress', 'done'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type Availability = 'open' | 'next_month';

export interface Lead {
  id: string;
  name: string;
  contact: string;
  service: string;
  message: string;
  lang: Lang;
  status: LeadStatus;
  createdAt: string;
}

export interface LeadDraft {
  name: string;
  contact: string;
  service: string;
  message: string;
  lang: Lang;
}

export interface DemoLead extends LeadDraft {
  ageMinutes: number;
  status: LeadStatus;
}

export const DEMO_LEADS: readonly DemoLead[] = [
  {
    name: 'Відділ продажів',
    contact: 'sales@example.com',
    service: 'systems',
    lang: 'uk',
    status: 'new',
    ageMinutes: 42,
    message:
      'Потрібна власна CRM для відділу продажів: облік клієнтів, задачі менеджерів і щотижневі звіти. Зараз усе ведеться в таблицях.',
  },
  {
    name: 'Операційна команда',
    contact: '@demo_ops',
    service: 'ai',
    lang: 'uk',
    status: 'new',
    ageMinutes: 128,
    message:
      'Хочемо автоматизувати синхронізацію товарів між сайтом і складом, а також щоденні звіти в Telegram. Підкажіть, з чого почати.',
  },
  {
    name: 'Marketing team',
    contact: 'marketing@example.com',
    service: 'web',
    lang: 'en',
    status: 'in_progress',
    ageMinutes: 310,
    message:
      'We need a fast marketing site with a client portal and EN/UA localization. Target launch is in six weeks.',
  },
  {
    name: 'Growth client',
    contact: '@demo_growth',
    service: 'growth',
    lang: 'en',
    status: 'done',
    ageMinutes: 1324,
    message:
      'Our organic traffic stalled after a redesign. Looking for a technical SEO audit, Core Web Vitals fixes, and a clear growth plan.',
  },
];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const asText = (value: unknown, maxLength: number): string =>
  typeof value === 'string' ? value.slice(0, maxLength) : '';

const isLang = (value: unknown): value is Lang => value === 'uk' || value === 'en';

const isStatus = (value: unknown): value is LeadStatus =>
  typeof value === 'string' && (LEAD_STATUSES as readonly string[]).includes(value);

export function createLeadId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `lead-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function normalizeLead(value: unknown): Lead | null {
  if (!isRecord(value)) return null;

  const name = asText(value.name, 80).trim();
  const contact = asText(value.contact, 254).trim();
  const message = asText(value.message, 2000).trim();

  if (!name || !contact || !message) return null;

  const parsedDate = typeof value.createdAt === 'string' ? new Date(value.createdAt) : null;
  const createdAt =
    parsedDate && !Number.isNaN(parsedDate.getTime())
      ? parsedDate.toISOString()
      : new Date().toISOString();

  return {
    id: asText(value.id, 64).trim() || createLeadId(),
    name,
    contact,
    service: asText(value.service, 40).trim() || 'other',
    message,
    lang: isLang(value.lang) ? value.lang : 'uk',
    status: isStatus(value.status) ? value.status : 'new',
    createdAt,
  };
}

export function parseLeads(raw: string | null): Lead[] {
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const seen = new Set<string>();
    const leads: Lead[] = [];

    for (const entry of parsed) {
      const lead = normalizeLead(entry);
      if (!lead || seen.has(lead.id)) continue;
      seen.add(lead.id);
      leads.push(lead);
    }

    return leads;
  } catch {
    return [];
  }
}

export function readLeads(): Lead[] {
  if (typeof localStorage === 'undefined') return [];

  try {
    return parseLeads(localStorage.getItem(LEADS_STORAGE_KEY));
  } catch {
    return [];
  }
}

export function writeLeads(leads: readonly Lead[]): boolean {
  if (typeof localStorage === 'undefined') return false;

  try {
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
    return true;
  } catch {
    return false;
  }
}

export function appendLead(draft: LeadDraft): Lead | null {
  const lead = normalizeLead({
    ...draft,
    id: createLeadId(),
    status: 'new',
    createdAt: new Date().toISOString(),
  });

  if (!lead) return null;

  const leads = readLeads();
  leads.push(lead);

  const capped = leads
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
    .slice(0, MAX_LEADS);

  return writeLeads(capped) ? lead : null;
}

export function buildDemoLeads(templates: readonly DemoLead[], now = Date.now()): Lead[] {
  return templates.map((template) => ({
    id: createLeadId(),
    name: template.name,
    contact: template.contact,
    service: template.service,
    message: template.message,
    lang: template.lang,
    status: template.status,
    createdAt: new Date(now - template.ageMinutes * 60_000).toISOString(),
  }));
}

export function readAvailability(): Availability {
  if (typeof localStorage === 'undefined') return 'open';

  try {
    return localStorage.getItem(AVAILABILITY_STORAGE_KEY) === 'next_month'
      ? 'next_month'
      : 'open';
  } catch {
    return 'open';
  }
}

export function writeAvailability(value: Availability): boolean {
  if (typeof localStorage === 'undefined') return false;

  try {
    localStorage.setItem(AVAILABILITY_STORAGE_KEY, value);
    return true;
  } catch {
    return false;
  }
}

const CSV_HEADERS = [
  'Created at',
  'Name',
  'Contact',
  'Service',
  'Language',
  'Status',
  'Message',
] as const;

const csvCell = (value: string): string => {
  const guarded = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${guarded.replace(/"/g, '""')}"`;
};

export function leadsToCsv(
  leads: readonly Lead[],
  resolveService: (lead: Lead) => string,
  resolveStatus: (status: LeadStatus) => string,
): string {
  const rows = leads.map((lead) =>
    [
      lead.createdAt,
      lead.name,
      lead.contact,
      resolveService(lead),
      lead.lang.toUpperCase(),
      resolveStatus(lead.status),
      lead.message,
    ]
      .map(csvCell)
      .join(','),
  );

  return [CSV_HEADERS.map(csvCell).join(','), ...rows].join('\r\n');
}
