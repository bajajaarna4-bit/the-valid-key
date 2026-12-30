export type SourceId =
  | 'cert-in-0046'
  | 'cert-in-0058'
  | 'delhi-police-ifso'
  | 'rbi-trend-2025-26'
  | 'our-analysis';

export interface SourceRef {
  id: SourceId;
  shortLabel: string;
  title: string;
  publisher: string;
  url?: string;
  note: string;
}

export const SOURCES: Record<SourceId, SourceRef> = {
  'cert-in-0046': {
    id: 'cert-in-0046',
    shortLabel: 'CERT-In CIAD-2026-0046',
    title: 'CERT-In Advisory CIAD-2026-0046',
    publisher: 'Indian Computer Emergency Response Team (CERT-In)',
    url: 'https://www.cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2026-0046',
    note: 'Entry vectors, credential hygiene, API inventory, workflow controls, network segregation, and 180-day logging.',
  },
  'cert-in-0058': {
    id: 'cert-in-0058',
    shortLabel: 'CERT-In CIAD-2026-0058',
    title: 'CERT-In Advisory CIAD-2026-0058 (CRAFTY FALCON update)',
    publisher: 'Indian Computer Emergency Response Team (CERT-In)',
    url: 'https://www.cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2026-0058',
    note: 'Test and staging systems sharing credentials with production environments.',
  },
  'delhi-police-ifso': {
    id: 'delhi-police-ifso',
    shortLabel: 'Delhi Police IFSO (Dec 2026)',
    title: 'Delhi Police IFSO Press Release on NBFC Cyber Fraud',
    publisher: 'Delhi Police — Intelligence Fusion & Strategic Operations (IFSO)',
    url: 'https://www.delhipolice.gov.in/Images/newpressrelease/29927_13%2012%2026%20IFSO%20NBFC%20%20CYBER%20FRAUDSTERS.pdf',
    note: 'Instant settlement speed vs. next-day checks; payment APIs callable without step-by-step permission checks, keys in the open, root privileges.',
  },
  'rbi-trend-2025-26': {
    id: 'rbi-trend-2025-26',
    shortLabel: 'RBI Trend & Progress 2025-26',
    title: 'RBI Report on Trend and Progress of Banking in India 2025-26',
    publisher: 'Reserve Bank of India (RBI)',
    url: 'https://rbi.org.in/scriptS/BS_PressReleaseDisplay.aspx?prid=64263',
    note: 'Tightly connected ecosystem across banks, NBFCs, fintechs, and third-party vendors.',
  },
  'our-analysis': {
    id: 'our-analysis',
    shortLabel: 'Our analysis',
    title: 'Architectural & Operational Analysis',
    publisher: 'Briefing Synthesis',
    note: 'Analytical synthesis of payout velocity, mule dispersion, and team-silo dynamics.',
  },
};

export interface ChapterMeta {
  index: number;
  id: string;
  shortTitle: string;
  title: string;
  phase: 'threat' | 'defence';
  durationSec: number;
  caption: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    index: 0,
    id: 'opening',
    shortTitle: 'Opening',
    title: 'THE VALID KEY',
    phase: 'threat',
    durationSec: 20,
    caption: 'What if the system trusted the request... and the request was the attack?',
  },
  {
    index: 1,
    id: 'why-now',
    shortTitle: 'Why Now',
    title: 'WHY NOW',
    phase: 'threat',
    durationSec: 25,
    caption: 'AI is an accelerator. The weaknesses are mostly old.',
  },
  {
    index: 2,
    id: 'how-they-get-in',
    shortTitle: 'How They Get In',
    title: 'HOW THEY GET IN',
    phase: 'threat',
    durationSec: 30,
    caption: 'Six open doors — plus shared test and production credentials.',
  },
  {
    index: 3,
    id: 'how-money-moves',
    shortTitle: 'How Money Moves',
    title: 'HOW MONEY MOVES',
    phase: 'threat',
    durationSec: 30,
    caption: 'A valid login is not a valid payment.',
  },
  {
    index: 4,
    id: 'why-defences-fail',
    shortTitle: 'Why Defences Fail',
    title: 'WHY DEFENCES FAIL',
    phase: 'threat',
    durationSec: 25,
    caption: 'Separate teams saw separate pieces while the payment key looked genuine.',
  },
  {
    index: 5,
    id: 'how-we-stop-it',
    shortTitle: 'How We Stop It',
    title: 'HOW WE STOP IT',
    phase: 'defence',
    durationSec: 30,
    caption: 'Close every door, bind every approval, and verify every payout.',
  },
  {
    index: 6,
    id: 'what-we-build',
    shortTitle: 'What We Build',
    title: 'WHAT WE BUILD: FinShield AI',
    phase: 'defence',
    durationSec: 30,
    caption: 'Rules enforce. Models warn. People investigate.',
  },
  {
    index: 7,
    id: 'decision',
    shortTitle: 'Decision & Sources',
    title: 'DECISION',
    phase: 'defence',
    durationSec: 20,
    caption: 'A valid login is not a valid payment.',
  },
];

export const TOTAL_FILM_DURATION = CHAPTERS.reduce((acc, c) => acc + c.durationSec, 0);

export const CORE_LINE = 'A valid login is not a valid payment.';

export const SITE_META = {
  title: 'THE VALID KEY',
  subtitle: 'Why and how money leaves Indian lenders',
  audience: 'Executive Briefing for NBFC Leadership',
  footerDisclaimer: "Educational case study. Not an assessment of any specific company's systems.",
};

export const SCENE_0 = {
  hook: 'What if the system trusted the request... and the request was the attack?',
  subtitle: 'Why and how money leaves Indian lenders',
};

export const SCENE_1_FORCES: Array<{
  id: string;
  label: string;
  headline: string;
  detail: string;
  sourceId: SourceId;
  sourceNote: string;
}> = [
  {
    id: 'ai-speed',
    label: 'FORCE 01',
    headline: 'AI shortens the time from finding a weakness to using it.',
    detail: 'Automated discovery and scripting compress the window between exposure and exploitation.',
    sourceId: 'cert-in-0046',
    sourceNote: 'CERT-In: possible AI-assisted tooling',
  },
  {
    id: 'tight-mesh',
    label: 'FORCE 02',
    headline: 'Banks, NBFCs, fintechs and vendors are tightly connected.',
    detail: 'Shared APIs and third-party integrations expand the trust boundary beyond any single lender.',
    sourceId: 'rbi-trend-2025-26',
    sourceNote: 'RBI Trend and Progress report 2025-26',
  },
  {
    id: 'instant-rails',
    label: 'FORCE 03',
    headline: 'Payments are instant; next-day checking is too late.',
    detail: 'Real-time settlement rails move funds out before batch end-of-day reconciliation runs.',
    sourceId: 'delhi-police-ifso',
    sourceNote: 'Delhi Police IFSO',
  },
  {
    id: 'mule-velocity',
    label: 'FORCE 04',
    headline: 'Mule accounts spread money faster than account-by-account checks can follow.',
    detail: 'Funds fan out across layered accounts in minutes, outpacing manual investigation.',
    sourceId: 'our-analysis',
    sourceNote: 'Our analysis',
  },
];

export const SCENE_1_CAPTION = 'AI is an accelerator. The weaknesses are mostly old.';

export const SCENE_2_DOORS: Array<{
  id: string;
  number: string;
  title: string;
  detail: string;
  sourceId: SourceId;
  isExtra?: boolean;
  badge?: string;
}> = [
  {
    id: 'door-1',
    number: '01',
    title: 'Exposed internet-facing apps and unpatched middleware',
    detail: 'Publicly reachable portals and middleware with known unpatched weaknesses give an initial foothold.',
    sourceId: 'cert-in-0046',
  },
  {
    id: 'door-2',
    number: '02',
    title: 'Old, unused or unauthenticated APIs that allow file uploads',
    detail: 'Legacy or forgotten endpoints left active without authentication permit arbitrary file placement.',
    sourceId: 'cert-in-0046',
  },
  {
    id: 'door-3',
    number: '03',
    title: 'Long-lived API tokens written into source code',
    detail: 'Static credentials hardcoded in repositories remain valid indefinitely once discovered.',
    sourceId: 'cert-in-0046',
  },
  {
    id: 'door-4',
    number: '04',
    title: 'Passwords stored in plain text in files and databases',
    detail: 'Unencrypted secrets in config files or tables allow lateral movement without cracking.',
    sourceId: 'cert-in-0046',
  },
  {
    id: 'door-5',
    number: '05',
    title: 'Tampered source-code repositories (forged commits)',
    detail: 'Forged or unauthorized commits introduce hidden logic directly into deployment pipelines.',
    sourceId: 'cert-in-0046',
  },
  {
    id: 'door-6',
    number: '06',
    title: 'Remote access without multi-factor authentication',
    detail: 'Single-factor remote entry lets stolen or guessed passwords unlock internal environments.',
    sourceId: 'cert-in-0046',
  },
  {
    id: 'door-7',
    number: '07',
    title: 'Test/staging systems that share credentials with production',
    detail: 'Lower-security test or staging environments holding production keys create a direct bridge into live systems.',
    sourceId: 'cert-in-0058',
    isExtra: true,
    badge: 'CRAFTY FALCON update',
  },
];

export const SCENE_3_PIPELINE = {
  normalGates: [
    { id: 'g-kyc', label: 'KYC' },
    { id: 'g-sanction', label: 'Loan Sanction' },
    { id: 'g-bene', label: 'Beneficiary Check' },
    { id: 'g-limits', label: 'Limits' },
    { id: 'g-rail', label: 'IMPS / NEFT' },
  ],
  attackSteps: [
    {
      id: 's-entry',
      label: 'Entry',
      detail: 'Initial access through an exposed door or shared credential.',
      sourceId: 'cert-in-0046' as SourceId,
    },
    {
      id: 's-backdoor',
      label: 'Hidden backdoor',
      detail: 'Persistent internal foothold established quietly inside the environment.',
      sourceId: 'cert-in-0046' as SourceId,
    },
    {
      id: 's-map',
      label: 'Mapping payment integrations',
      detail: 'Discovering how internal services call partner banks and payment gateways.',
      sourceId: 'cert-in-0046' as SourceId,
    },
    {
      id: 's-creds',
      label: 'Stolen gateway / bank credentials',
      detail: 'Genuine API keys or signing secrets recovered from config or code.',
      sourceId: 'delhi-police-ifso' as SourceId,
    },
    {
      id: 's-server',
      label: "Payout API called from lender's OWN trusted server",
      detail: 'Because the call originates from an allow-listed internal server with valid keys, upstream checks trust it.',
      sourceId: 'delhi-police-ifso' as SourceId,
    },
    {
      id: 's-skip',
      label: 'KYC, loan sanction, beneficiary check & limits skipped',
      detail: 'The bypass calls the payout step directly, leaving loan-origination gates untouched.',
      sourceId: 'our-analysis' as SourceId,
    },
    {
      id: 's-rails',
      label: 'IMPS / NEFT',
      detail: 'Instant payment rails settle the unauthorized instruction.',
      sourceId: 'delhi-police-ifso' as SourceId,
    },
    {
      id: 's-mules',
      label: 'Mule accounts',
      detail: 'Funds disperse rapidly across layered beneficiary accounts.',
      sourceId: 'our-analysis' as SourceId,
    },
    {
      id: 's-logs',
      label: 'Logs erased',
      detail: 'Local traces are cleared to delay detection until reconciliation.',
      sourceId: 'cert-in-0046' as SourceId,
    },
  ],
};

export const SCENE_4_WHY_CHAIN: Array<{
  id: string;
  question: string;
  answer: string;
  badge?: string;
  sourceId: SourceId;
}> = [
  {
    id: 'why-1',
    question: 'Why did money move?',
    answer: 'The payment system accepted the instruction.',
    sourceId: 'delhi-police-ifso',
  },
  {
    id: 'why-2',
    question: 'Why accept it?',
    answer: 'The credential was genuine and came from a trusted place.',
    sourceId: 'delhi-police-ifso',
  },
  {
    id: 'why-3',
    question: 'Why was that enough?',
    answer: 'The payment step did not verify that earlier approvals happened.',
    sourceId: 'our-analysis',
  },
  {
    id: 'why-4',
    question: 'Why not stopped?',
    answer: 'Monitoring and reconciliation were too slow.',
    sourceId: 'delhi-police-ifso',
  },
  {
    id: 'why-5',
    question: 'Why did this persist?',
    answer: 'API security, fraud, vendor risk and cyber teams see separate pieces.',
    badge: 'HYPOTHESIS TO TEST',
    sourceId: 'our-analysis',
  },
];

export const SCENE_4_FINDINGS: Array<{
  id: string;
  label: string;
  text: string;
  sourceId: SourceId;
}> = [
  {
    id: 'finding-1',
    label: 'Delhi Police finding',
    text: 'Payment APIs callable without step-by-step permission checks.',
    sourceId: 'delhi-police-ifso',
  },
  {
    id: 'finding-2',
    label: 'Delhi Police finding',
    text: 'Keys stored in the open.',
    sourceId: 'delhi-police-ifso',
  },
  {
    id: 'finding-3',
    label: 'Delhi Police finding',
    text: 'Applications running with root (full) privileges.',
    sourceId: 'delhi-police-ifso',
  },
];

export const SCENE_5_CONTROLS: Array<{
  id: string;
  stage: string;
  controls: string;
  sourceId: SourceId;
}> = [
  {
    id: 'ctrl-entry',
    stage: 'Entry',
    controls: 'API inventory, remove unused APIs, patching, MFA',
    sourceId: 'cert-in-0046',
  },
  {
    id: 'ctrl-creds',
    stage: 'Credentials',
    controls: 'Secrets vault or HSM, rotation, per-session authentication',
    sourceId: 'cert-in-0046',
  },
  {
    id: 'ctrl-workflow',
    stage: 'Workflow',
    controls: 'Cryptographically link each approval step to the debit; validate every payout against a sanctioned record; maker-checker',
    sourceId: 'cert-in-0046',
  },
  {
    id: 'ctrl-payment',
    stage: 'Payment',
    controls: 'Per-transaction and daily ceilings, beneficiary name check, velocity limits, hold or block',
    sourceId: 'cert-in-0046',
  },
  {
    id: 'ctrl-network',
    stage: 'Network',
    controls: 'Outbound allow-list, separate test from production',
    sourceId: 'cert-in-0046',
  },
  {
    id: 'ctrl-detection',
    stage: 'Detection',
    controls: 'Real-time monitoring, near-real-time reconciliation, 180-day central logs, tamper-protected endpoint security',
    sourceId: 'cert-in-0046',
  },
];

export const SCENE_6_FINSHIELD = {
  badge: 'PROPOSED PROTOTYPE · SYNTHETIC DATA',
  caption: 'Rules enforce. Models warn. People investigate.',
  inputs: ['API logs', 'Payments', 'Vendor access', 'Account links'],
  engines: [
    { id: 'rules', name: 'Rules', role: 'Hard limits & workflow checks' },
    { id: 'iforest', name: 'Isolation Forest', role: 'Unusual behaviour' },
    { id: 'xgboost', name: 'XGBoost', role: 'Known fraud patterns' },
    { id: 'graph', name: 'Graph analysis', role: 'Mule networks' },
  ],
  outcomes: ['Allow', 'Verify', 'Hold'],
};

export const SCENE_7_DECISION = {
  headline: 'We should test whether these gaps exist here.',
  roadmapBadge: 'PROPOSED',
  roadmap: [
    {
      horizon: '0–7 days',
      items: 'Inventory keys and APIs, rotate exposed credentials, disable unused access, check payout validation.',
    },
    {
      horizon: '30 days',
      items: 'API behaviour monitoring pilot and near-real-time reconciliation.',
    },
    {
      horizon: '90 days',
      items: 'Mule-network graph pilot and attack simulation.',
    },
  ],
};
