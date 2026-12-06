export type BrochureStatus = 'available' | 'placeholder' | 'missing';

export interface BrochureEntry {
  url: string;
  status: BrochureStatus;
  fileSize?: string;
}

export const BROCHURES: Record<string, BrochureEntry> = {
  os3dash: {
    url: '/assets/pdfs/JB³ OS³ Dash The Operating SystemF1.pdf',
    status: 'placeholder',
  },
  mindcare: {
    url: '',
    status: 'missing',
  },
  shield: {
    url: '',
    status: 'missing',
  },
  investigator: {
    url: '/assets/pdfs/OS³ INVESTIGATOR_CUTSHEET_WEB.pdf',
    status: 'placeholder',
  },
  consulting: {
    url: '/assets/pdfs/JB3_Consulting & Accelerator_F1.pdf',
    status: 'placeholder',
  },
  investment: {
    url: '/assets/pdfs/JBInvestment Intelligence in MotionV2_F!.pdf',
    status: 'placeholder',
  },
  voicegrid: {
    url: '/assets/pdfs/OS³ VER1 Voice Grid_F1.pdf',
    status: 'placeholder',
  },
} as const;

export type BrochureKey = keyof typeof BROCHURES;

export const getBrochure = (key: BrochureKey): BrochureEntry => BROCHURES[key];

export const isBrochureAvailable = (key: BrochureKey): boolean =>
  BROCHURES[key].status === 'available' && Boolean(BROCHURES[key].url);
