export const DEMO_LEAD_STORAGE_KEY = 'jb3ai_lead';
const DEMO_LEAD_TTL_MS = 30 * 60 * 1000;

export interface DemoLeadHandoff {
  email: string;
  phone: string;
  lead_type: 'os3grid_access' | 'clipboard_access';
  requested_module: string;
  requested_destination: string;
  access_status: 'pending_manual_provisioning';
  timestamp: string;
  expiresAt: number;
}

type DemoLeadInput = Omit<DemoLeadHandoff, 'expiresAt'>;

const handleStorageFailure = (error: unknown, message: string): void => {
  if (error instanceof DOMException && error.name === 'SecurityError') {
    console.warn(message, error);
    return;
  }

  throw error;
};

const isDemoLeadHandoff = (value: unknown): value is DemoLeadHandoff => {
  if (!value || typeof value !== 'object') return false;

  const lead = value as Record<string, unknown>;
  return (
    typeof lead.email === 'string' &&
    typeof lead.phone === 'string' &&
    (lead.lead_type === 'os3grid_access' || lead.lead_type === 'clipboard_access') &&
    typeof lead.requested_module === 'string' &&
    typeof lead.requested_destination === 'string' &&
    lead.access_status === 'pending_manual_provisioning' &&
    typeof lead.timestamp === 'string' &&
    typeof lead.expiresAt === 'number'
  );
};

export const storeDemoLeadHandoff = (lead: DemoLeadInput): DemoLeadHandoff => {
  const handoff: DemoLeadHandoff = {
    ...lead,
    expiresAt: Date.now() + DEMO_LEAD_TTL_MS,
  };

  sessionStorage.setItem(DEMO_LEAD_STORAGE_KEY, JSON.stringify(handoff));
  return handoff;
};

const clearLegacyPersistentLeadData = (): void => {
  try {
    localStorage.removeItem(DEMO_LEAD_STORAGE_KEY);
  } catch (error) {
    handleStorageFailure(error, 'Unable to clear legacy persistent demo lead data.');
  }
};

export const clearDemoLeadHandoff = (): void => {
  sessionStorage.removeItem(DEMO_LEAD_STORAGE_KEY);
  clearLegacyPersistentLeadData();
};

export const readDemoLeadHandoff = (): DemoLeadHandoff | null => {
  clearLegacyPersistentLeadData();

  let saved: string | null;
  try {
    saved = sessionStorage.getItem(DEMO_LEAD_STORAGE_KEY);
  } catch (error) {
    handleStorageFailure(error, 'Temporary demo lead storage is unavailable.');
    return null;
  }

  if (!saved) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(saved);
  } catch (error) {
    console.warn('Failed to parse temporary demo lead data; clearing it.', error);
    sessionStorage.removeItem(DEMO_LEAD_STORAGE_KEY);
    return null;
  }

  if (!isDemoLeadHandoff(parsed) || parsed.expiresAt <= Date.now()) {
    sessionStorage.removeItem(DEMO_LEAD_STORAGE_KEY);
    return null;
  }

  return parsed;
};
