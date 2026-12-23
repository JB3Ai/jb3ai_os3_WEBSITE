export type DocumentStatus = 'available' | 'missing' | 'placeholder';

export interface BrochureAsset {
    id: string;
    title: string;
    category: string;
    description: string;
    pdfUrl: string;
    imageUrl?: string;
    featured?: boolean;
    fileSize?: string;
    status: DocumentStatus;
}

const image = {
    operations: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    security: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop',
    voice: 'https://images.unsplash.com/photo-1588600878108-578307a3cc9d?q=80&w=2076&auto=format&fit=crop',
    education: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop',
    advisory: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop',
    intelligence: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop',
    satellite: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop',
} as const;

export const DOCUMENTS = {
    os3dash: {
        id: 'os3dash', title: 'OS³ Dash', category: 'OS³ CORE',
        description: 'The modular AI operating system designed for enterprise-scale integration.',
        pdfUrl: '/documents/JB³ OS³ Dash The Operating SystemF1.pdf', imageUrl: image.operations, featured: true, status: 'available',
    },
    businessIntelligenceCatalogue: {
        id: 'businessIntelligenceCatalogue', title: 'Business Intelligence Reports Catalogue', category: 'BUSINESS & ADVISORY',
        description: 'The 2026 catalogue of JB³ business intelligence and research deliverables.',
        pdfUrl: '/documents/JB3_Business_Intelligence_Reports_Catalogue_2026_v2_F1.pdf', imageUrl: image.advisory, status: 'available',
    },
    consultingAccelerator: {
        id: 'consultingAccelerator', title: 'Consulting & Accelerator', category: 'BUSINESS & ADVISORY',
        description: 'Strategic roadmaps and high-impact deployment frameworks for practical AI transformation.',
        pdfUrl: '/documents/JB3_Consulting & Accelerator_F1.pdf', imageUrl: image.advisory, featured: true, status: 'available',
    },
    superagents: {
        id: 'superagents', title: 'SuperAgents Operating System', category: 'OS³ CORE',
        description: 'Technical overview of the SuperAgents operating system within OS³.',
        pdfUrl: '/documents/JB3Ai_Super_Agent_Operating_System_V5.pdf', imageUrl: image.intelligence, status: 'available',
    },
    investigatorDash: {
        id: 'investigatorDash', title: 'Investigator Dashboard', category: 'INTELLIGENCE & INVESTIGATION',
        description: 'Platform brief for Investigator AI within OS³ Dash.',
        pdfUrl: '/documents/JB3InvestigatorAi VER2 DashF1.pdf', imageUrl: image.security, status: 'available',
    },
    investmentIntelligence: {
        id: 'investmentIntelligence', title: 'Investment Intelligence in Motion', category: 'BUSINESS & ADVISORY',
        description: 'A strategic overview of quantitative intelligence modelling and institutional asset oversight.',
        pdfUrl: '/documents/JBInvestment Intelligence in MotionV2_F!.pdf', imageUrl: image.intelligence, status: 'available',
    },
    clipboardai: {
        id: 'clipboardai', title: 'ClipboardAI', category: 'COMMUNICATIONS',
        description: 'Technical product brief for secure containerized communications.',
        pdfUrl: '/documents/OS³ CLIPBOARDAI.pdf', status: 'available',
    },
    corePlatformBriefing: {
        id: 'corePlatformBriefing', title: 'Core Platform Briefing', category: 'OS³ CORE',
        description: 'A briefing on managed intelligence services and the OS³ core platform.',
        pdfUrl: '/documents/OS³ Core Platform Briefings WEB F1.pdf', imageUrl: image.intelligence, status: 'available',
    },
    corePlatformCutsheet: {
        id: 'corePlatformCutsheet', title: 'Core Platform Cutsheet', category: 'OS³ CORE',
        description: 'Cutsheet for the OS³ core platform.',
        pdfUrl: '/documents/OS³ Core Platform Briefings CUTSHEETS.pdf', status: 'available',
    },
    dukebox: {
        id: 'dukebox', title: 'DukeBox', category: 'MEDIA & SPECIALIST SYSTEMS',
        description: 'Hardware specification for the OS³ London Dukebox console.',
        pdfUrl: '/documents/OS³ DUKEBOX LONDON CUTSHEET.pdf', status: 'available',
    },
    investigatorCutsheet: {
        id: 'investigatorCutsheet', title: 'Investigator Cutsheet', category: 'INTELLIGENCE & INVESTIGATION',
        description: 'Technical product cutsheet for Investigator AI.',
        pdfUrl: '/documents/OS³ INVESTIGATOR_CUTSHEET_WEB.pdf', status: 'available',
    },
    investigatorOpenBriefing: {
        id: 'investigatorOpenBriefing', title: 'Investigator Open Briefing', category: 'INTELLIGENCE & INVESTIGATION',
        description: 'Open briefing for Investigator AI.',
        pdfUrl: '/documents/CHECK OS³ INVESTIGATORAI OPEN.pdf', status: 'available',
    },
    investigatorForensicOverview: {
        id: 'investigatorForensicOverview', title: 'Investigator Forensic Overview', category: 'INTELLIGENCE & INVESTIGATION',
        description: 'Forensic intelligence systems overview for high-stakes investigations.',
        pdfUrl: '/documents/FINAL V2 JB³Ai Forensic Intelligence Systems Overview F1.pdf', imageUrl: image.security, featured: true, status: 'available',
    },
    coreOpenBriefing: {
        id: 'coreOpenBriefing', title: 'Core Open Briefing', category: 'OS³ CORE',
        description: 'Open technical briefing for the OS³ core platform.',
        pdfUrl: '/documents/CHECK OS³ Core Platform BriefingsF1OPEN.pdf', status: 'available',
    },
    isikoloCutsheet: {
        id: 'isikoloCutsheet', title: 'Isikolo Cutsheet', category: 'EDUCATION & SOCIAL IMPACT',
        description: 'Cutsheet for the Isikolo AI education platform.',
        pdfUrl: '/documents/OS³ ISIKOLOAI CUTSHEET.pdf', status: 'available',
    },
    isikoloLearners: {
        id: 'isikoloLearners', title: 'Isikolo for Learners', category: 'EDUCATION & SOCIAL IMPACT',
        description: 'Learner-facing introduction to Isikolo AI.',
        pdfUrl: '/documents/IsikoloAi for learnersF1.pdf', status: 'available',
    },
    isikoloStory: {
        id: 'isikoloStory', title: 'The Bridge of Voices', category: 'EDUCATION & SOCIAL IMPACT',
        description: 'The story of Isikolo AI and accessible multilingual education.',
        pdfUrl: '/documents/The Bridge of Voices_ The Story of Isikolo AI.pdf', status: 'available',
    },
    isikoloSponsorship: {
        id: 'isikoloSponsorship', title: 'Isikolo Sponsorship', category: 'EDUCATION & SOCIAL IMPACT',
        description: 'Sponsorship overview for the Isikolo AI education initiative.',
        pdfUrl: '/documents/AD_ISIKOLOAI - ADVERT SPONCERSHIP F1.pdf', status: 'available',
    },
    newsroom: {
        id: 'newsroom', title: 'NewsRoom', category: 'MEDIA & SPECIALIST SYSTEMS',
        description: 'Technical product cutsheet for NewsRoom AI.',
        pdfUrl: '/documents/OS³ NEWSROOMAI CUTSHEET.pdf', status: 'available',
    },
    voicegridBrief: {
        id: 'voicegridBrief', title: 'VoiceGrid Brief', category: 'COMMUNICATIONS',
        description: 'Platform overview for OS³ VoiceGrid.',
        pdfUrl: '/documents/OS³ VER1 Voice Grid_F1.pdf', status: 'available',
    },
    voicegridCutsheet: {
        id: 'voicegridCutsheet', title: 'VoiceGrid Cutsheet', category: 'COMMUNICATIONS',
        description: 'Cutsheet for OS³ VoiceGrid.',
        pdfUrl: '/documents/OS³ VOICEGRID CUTSHEET.pdf', status: 'available',
    },
    voicegridInfrastructure: {
        id: 'voicegridInfrastructure', title: 'Sovereign VoiceGrid Infrastructure Manual', category: 'COMMUNICATIONS',
        description: 'Infrastructure manual for sovereign VoiceGrid deployments.',
        pdfUrl: '/documents/Sovereign VOICEGRID V2 Infrastructure ManualF1.pdf', status: 'available',
    },
    voicegridTelephoneCutsheet: {
        id: 'voicegridTelephoneCutsheet', title: 'VoiceGrid Telephone Cutsheet', category: 'COMMUNICATIONS',
        description: 'Cutsheet for OS³ VoiceGrid telephone integration.',
        pdfUrl: '/documents/OS³ VoiceGridAi Telephone CUTSHEET.pdf', status: 'available',
    },
    sentinelEye: {
        id: 'sentinelEye', title: 'The Sentinel Eye', category: 'MEDIA & SPECIALIST SYSTEMS',
        description: 'Global satellite overlay and surveillance intelligence.',
        pdfUrl: '/documents/Global Satellite Overlay The Sentinel EyeF1.pdf', imageUrl: image.satellite, status: 'available',
    },
    digitalForensicsGlobalFinancial: {
        id: 'digitalForensicsGlobalFinancial', title: 'Digital Forensics / Global Financial', category: 'INTELLIGENCE & INVESTIGATION',
        description: 'Digital forensics overview for global financial investigations.',
        pdfUrl: '/documents/JB³Ai Digital Forensics - Global Financial.pdf', status: 'available',
    },
} as const satisfies Record<string, BrochureAsset>;

export type BrochureKey = keyof typeof DOCUMENTS;
export const BROCHURES = DOCUMENTS;
export const LIBRARY_DOCUMENTS: BrochureAsset[] = Object.values(DOCUMENTS);

export const isDocumentAvailable = (document: BrochureAsset | undefined): document is BrochureAsset =>
    document?.status === 'available';

export const getDocumentDownloadName = (document: BrochureAsset): string =>
    document.pdfUrl.split('/').pop() || `${document.id}.pdf`;
