export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  brand: 'Data Sense',
  tagline: 'Check email and WhatsApp in one upload.',
  description:
    'Verify email addresses and WhatsApp registration, review domain details, and export combined results in one file.',
  disclaimer:
    'WhatsApp checks indicate whether a number is registered on WhatsApp; they do not establish recent activity. Email checks provide available validation signals and do not guarantee delivery.',
};

export const HEADER_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Support', href: '/support' },
];

export const FOOTER_NAV: NavItem[] = [
  { label: 'About Us', href: '/about' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Contact', href: '/contact' },
  { label: 'Support', href: '/support' },
];

export const HOME_WORKFLOW_PILLARS = [
  {
    index: '01',
    title: 'Upload once',
    description: 'Bring email addresses and phone numbers together in one contact list.',
    badge: 'CSV / XLSX / Manual',
  },
  {
    index: '02',
    title: 'Choose your checks',
    description: 'Run email checks, WhatsApp checks, or both.',
    badge: 'Flexible selection',
  },
  {
    index: '03',
    title: 'Review together',
    description:
      'See verification results and available domain details alongside the original contact information.',
    badge: 'Domain signals included',
  },
  {
    index: '04',
    title: 'Export one file',
    description: 'Filter your results and download a combined working list.',
    badge: 'Clean combined output',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Add your contacts',
    description:
      'Upload your contact list or enter details manually. Match your email and phone columns before processing.',
    detail: 'Supports CSV, spreadsheets, or direct single-contact entry with column mapping.',
  },
  {
    number: '02',
    title: 'Choose the checks',
    description:
      'Select Email, WhatsApp, or both. Domain details returned with an email check are included.',
    detail: 'Run single-channel checks or verify both channels in one combined job.',
  },
  {
    number: '03',
    title: 'Preview token usage',
    description: 'Review the selected checks and estimated token requirement before starting.',
    detail:
      'For example, checking both email and WhatsApp for 1,000 contacts requires 2,000 tokens, assuming all checks produce conclusive results.',
  },
  {
    number: '04',
    title: 'Review combined results',
    description:
      'View results in one table, filter by outcome, and identify contacts that need further review. Unknown results remain clearly marked.',
    detail: 'Filter by conclusive, unknown, or review states without leaving your workspace.',
  },
  {
    number: '05',
    title: 'Export your results',
    description:
      'Download one file containing your original contact data and the available verification results.',
    detail: 'Keeps original contact columns intact alongside email, domain, and WhatsApp statuses.',
  },
];

export const TOKEN_CONSUMPTION_TABLE = [
  { check: 'One email check', tokens: '1' },
  { check: 'One WhatsApp number check', tokens: '1' },
  { check: 'Email and WhatsApp for one contact', tokens: '2' },
  { check: 'Domain details included in an email result', tokens: 'No additional token' },
];

export interface PricingPlan {
  id: 'individual' | 'organization' | 'custom';
  name: string;
  tagline: string;
  featured?: boolean;
  monthlyUsd: string;
  monthlyInr: string;
  yearlyUpfrontUsd: string;
  yearlyUpfrontInr: string;
  yearlyEffectiveUsd: string;
  yearlyEffectiveInr: string;
  tokensMonthly: string;
  tokensYearlyTotal: string;
  users: string;
  ctaLabel: string;
  ctaHref: string;
  highlights: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'individual',
    name: 'Individual',
    tagline: 'For a focused, single-user verification workflow.',
    monthlyUsd: '$15',
    monthlyInr: '₹1,500',
    yearlyUpfrontUsd: '$144',
    yearlyUpfrontInr: '₹14,400',
    yearlyEffectiveUsd: '$12',
    yearlyEffectiveInr: '₹1,200',
    tokensMonthly: '5,000',
    tokensYearlyTotal: '60,000',
    users: '1 user',
    ctaLabel: 'Start Free Trial',
    ctaHref: '/pricing#trial',
    highlights: [
      '5,000 tokens issued each month (60,000 over 12 months)',
      '1 included user',
      'Email, WhatsApp, or combined workflow',
      'Domain details included in email results',
      'Standard support',
    ],
  },
  {
    id: 'organization',
    name: 'Organization',
    tagline: 'For teams sharing a token balance and workspace controls.',
    featured: true,
    monthlyUsd: '$45',
    monthlyInr: '₹4,500',
    yearlyUpfrontUsd: '$432',
    yearlyUpfrontInr: '₹43,200',
    yearlyEffectiveUsd: '$36',
    yearlyEffectiveInr: '₹3,600',
    tokensMonthly: '15,000 shared',
    tokensYearlyTotal: '180,000',
    users: '3 users',
    ctaLabel: 'Start Free Trial',
    ctaHref: '/pricing#trial',
    highlights: [
      '15,000 shared tokens issued each month (180,000 over 12 months)',
      '3 included users in a shared workspace',
      'Member roles, access controls, and usage limits',
      'Member usage tracking across your workspace',
      'Priority support queue',
    ],
  },
  {
    id: 'custom',
    name: 'Custom Organization',
    tagline: 'Tailored token allocations, users, and workflow support.',
    monthlyUsd: 'Contact us',
    monthlyInr: 'Contact us',
    yearlyUpfrontUsd: 'Contact us',
    yearlyUpfrontInr: 'Contact us',
    yearlyEffectiveUsd: 'Negotiated',
    yearlyEffectiveInr: 'Negotiated',
    tokensMonthly: 'Custom allocation',
    tokensYearlyTotal: 'Custom allocation',
    users: 'Custom allowance',
    ctaLabel: 'Contact Us',
    ctaHref: '/contact?type=custom',
    highlights: [
      'Custom monthly token allocation',
      'Custom user seat allowance',
      'Tailored roles, access controls, and usage limits',
      'Agreed support terms',
    ],
  },
];

export const INCLUDED_FEATURES = [
  { feature: 'Combined email and WhatsApp verification workflow', individual: 'Included', organization: 'Included', custom: 'Included' },
  { feature: 'Run either check individually', individual: 'Included', organization: 'Included', custom: 'Included' },
  { feature: 'Domain details within email results', individual: 'Included', organization: 'Included', custom: 'Included' },
  { feature: 'Single checks and bulk upload', individual: 'Included', organization: 'Included', custom: 'Included' },
  { feature: 'Token estimate before processing', individual: 'Included', organization: 'Included', custom: 'Included' },
  { feature: 'Combined results and filtering', individual: 'Included', organization: 'Included', custom: 'Included' },
  { feature: 'Result export and history', individual: 'Included', organization: 'Included', custom: 'Included' },
  { feature: 'Shared organization workspace', individual: '—', organization: 'Included', custom: 'Included' },
  { feature: 'Shared token balance', individual: '—', organization: 'Included', custom: 'Included' },
  { feature: 'Member roles and access controls', individual: '—', organization: 'Included', custom: 'Tailored requirements' },
  { feature: 'Member usage tracking and limits', individual: '—', organization: 'Included', custom: 'Tailored requirements' },
  { feature: 'Support', individual: 'Standard', organization: 'Priority queue', custom: 'Agreed support terms' },
];

export const TOKEN_COVERAGE_EXAMPLES = [
  { scenario: 'Email checks only', individual: '5,000', organization: '15,000' },
  { scenario: 'WhatsApp checks only', individual: '5,000', organization: '15,000' },
  { scenario: 'Contacts checked for both email and WhatsApp', individual: '2,500', organization: '7,500' },
];

export const TRIAL_ALLOWANCE = [
  { label: 'Trial duration', value: '7 days' },
  { label: 'Daily token allowance', value: '20 tokens per day' },
  { label: 'Token usage', value: '1 token per email or WhatsApp check' },
  { label: 'Users', value: '1' },
  { label: 'Included workflow', value: 'Upload, select checks, review combined results, filter' },
];

export const TRIAL_NOTES = [
  'You receive 20 tokens per day for 7 days, usable for either email checks or WhatsApp number checks.',
  'Each completed, conclusive check consumes 1 token from your daily 20-token allowance (email + WhatsApp for 1 contact uses 2 tokens).',
  'For example, you can run 20 email checks, 20 WhatsApp checks, or both checks for 10 contacts in a day.',
  'Daily trial tokens reset each day and do not accumulate.',
  'The trial ends after seven days. Choose a paid plan to continue checking contacts.',
];

export const TOKEN_BILLING_RULES = [
  'One completed, conclusive email check consumes one token.',
  'One completed, conclusive WhatsApp check consumes one token.',
  'Positive and negative conclusive results both consume tokens.',
  'Unknown results, provider errors, and duplicates removed before processing do not consume tokens.',
  'Domain details returned within an email check do not consume an additional token.',
  "Paid plans use monthly token allowances rather than the trial's 20-token daily allowance.",
  "Subscription tokens are issued monthly, including on yearly subscriptions. The full year's tokens are not issued upfront.",
  'Unused subscription tokens expire at the end of their monthly allowance period; they do not roll over.',
  'Yearly subscriptions are paid upfront and cost 20% less than 12 monthly payments.',
  'If the available balance cannot cover a job, show the required tokens and offer a top-up before processing.',
];

export const CONTACT_ENQUIRY_TYPES = [
  'General enquiry',
  'Custom Organization',
  'Support',
] as const;

export const SUPPORT_ISSUE_CATEGORIES = [
  'Account and sign-in',
  'Subscription and billing',
  'Tokens and usage',
  'Upload and export',
  'Email verification',
  'WhatsApp verification',
  'Other',
] as const;

export const SUPPORT_TIERS = [
  { plan: 'Individual', level: 'Standard support', detail: 'Support requests reviewed in standard queue order.' },
  { plan: 'Organization', level: 'Priority queue', detail: 'Workspace and team enquiries routed to priority handling.' },
  { plan: 'Custom Organization', level: 'Agreed support terms', detail: 'Handled according to agreed organizational support terms.' },
];
