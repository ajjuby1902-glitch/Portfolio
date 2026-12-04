export interface AboutCardItem {
  num: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  shortMark: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface BlueprintItem {
  id: string;
  label: string;
  index: string;
  categoryLabel: string;
  title: string;
  context: string;
  description: string;
  impactFocus: string;
  tools: string[];
  previewType: 'ampscript-demo' | 'journey-flow' | 'sql-query' | 'mobile-channels';
  codeSnippet?: string;
  deliverables: string[];
}

export const PROFILE = {
  firstName: 'Arjun',
  lastName: 'Yadav',
  name: 'Arjun Yadav',
  brandMark: 'ARJUN',
  title: 'Senior Email Marketing Specialist',
  kicker: 'Email Marketing · SFMC · Lifecycle Automation',
  headlineLead: 'Turning subscriber data into personalized journeys, scalable automations, and measurable engagement.',
  headlineSub:
    'Senior Email Marketing Specialist at Greenstaff Medical USA — building on 5+ years across Email Studio, Journey Builder, AMPscript, SQL, CloudPages, and Mobile Studio.',
  location: 'Delhi NCR / Noida, India',
  email: 'ajjuby1902@gmail.com',
  linkedin: 'https://www.linkedin.com/in/arjun-yadav-ab3a4b38a',
  photoUrl: '/assets/aistudio/Modern_executive_in_a_slate-blue_blazer_4a8007ef.png',
  resumeUrl: '/assets/aistudio/Profile_3c92cfbb.pdf',
  currentRoleBadgeTitle: 'Senior Email Marketing Specialist',
  currentRoleBadgeSub: 'Greenstaff Medical USA · Aug 2026—Present',
};

export const ABOUT_CARDS: AboutCardItem[] = [
  {
    num: '01',
    title: 'Email & Journey Architecture',
    description:
      'Designing data-driven lifecycle campaigns, multi-branch automations, and A/B experiments across Email Studio, Journey Builder, and Automation Studio.',
  },
  {
    num: '02',
    title: 'AMPscript, SQL & CloudPages',
    description:
      'Engineering dynamic LookupRows email personalization, interactive CloudPages lead capture forms, and relational SQL audience segmentation.',
  },
  {
    num: '03',
    title: 'Omnichannel Mobile & QA',
    description:
      'Executing SMS, WhatsApp, and Push notification journeys backed by cross-client HTML rendering QA, deliverability monitoring, and GDPR compliance.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'greenstaff-medical',
    company: 'Greenstaff Medical USA',
    shortMark: 'GM',
    role: 'Senior Email Marketing Specialist',
    period: 'August 2026 — Present',
    location: 'Noida, Uttar Pradesh, India',
    summary:
      'Leading lifecycle email operations, targeted candidate outreach, and deliverability governance for US healthcare staffing pipelines.',
    highlights: [
      'Architecting automated lifecycle email campaigns tailored to US healthcare staffing and candidate engagement.',
      'Overseeing cross-client rendering QA, sender reputation health, and campaign analytics optimization.',
      'Collaborating with cross-functional teams to align CRM data syncs with timely, personalized outreach.',
    ],
    tags: ['Email Studio', 'Journey Builder', 'AMPscript', 'Deliverability QA'],
  },
  {
    id: 'cgm-aria',
    company: 'CGM Aria',
    shortMark: 'CA',
    role: 'Senior Salesforce Marketing Cloud Developer',
    period: 'July 2023 — July 2026',
    location: 'Noida, Uttar Pradesh, India',
    summary:
      'Designed and optimized data-driven marketing campaigns using Journey Builder, Automation Studio, and Contact Builder while developing AMPscript-powered CloudPages and CRM integrations.',
    highlights: [
      'Designed and optimized data-driven marketing campaigns using Journey Builder, Automation Studio, and Contact Builder.',
      'Developed and maintained CloudPages forms with AMPscript for lead capture and customer interactions.',
      'Implemented email personalization using AMPscript and dynamic content blocks.',
      'Created SQL queries to segment audiences and build targeted campaign Data Extensions.',
      'Collaborated with cross-functional teams to integrate SFMC with CRM data sources.',
      'Conducted A/B testing and analytics to improve campaign effectiveness and reporting accuracy.',
      'Supported GDPR and compliance requirements, ensuring secure handling of customer data.',
    ],
    tags: ['Journey Builder', 'Automation Studio', 'CloudPages', 'AMPscript', 'SQL', 'CRM Integration'],
  },
  {
    id: 'access-healthcare',
    company: 'Access Healthcare',
    shortMark: 'AH',
    role: 'Marketing Associate',
    period: 'November 2022 — May 2023',
    location: 'India',
    summary:
      'Executed high-precision email campaigns in Email Studio and Content Builder, owning cross-client QA rendering validation, Data Extension accuracy, and deliverability monitoring.',
    highlights: [
      'Executed email campaigns using Email Studio and Content Builder with strict layout fidelity.',
      'Conducted QA testing and rendering validation across desktop, webmail, and mobile email clients.',
      'Supported creation of automation workflows in Automation Studio and ensured Data Extension segmentation accuracy.',
      'Monitored deliverability metrics and partnered with senior developers on AMPscript personalization.',
    ],
    tags: ['Email Studio', 'Content Builder', 'Automation Studio', 'QA Rendering', 'Data Extensions'],
  },
  {
    id: 'lifecircles',
    company: 'Lifecircles Infomedia Private Limited',
    shortMark: 'LI',
    role: 'SFMC Associate',
    period: 'September 2021 — November 2022',
    location: 'Delhi, India',
    summary:
      'Worked on Mobile Studio, SMS Studio, and WhatsApp notifications to design, configure, and execute transactional and promotional mobile engagement journeys.',
    highlights: [
      'Designed, configured, and executed SMS, WhatsApp, and mobile push notification journeys based on business requirements.',
      'Managed message templates, personalization, and dynamic content to improve customer reach and response rates.',
      'Coordinated with business and marketing teams to implement transactional and promotional messaging across mobile channels.',
    ],
    tags: ['Mobile Studio', 'SMS Studio', 'WhatsApp Notifications', 'Push Journeys'],
  },
];

export const EDUCATION = {
  institution: 'Dr. Bhim Rao Ambedkar University, Agra',
  shortMark: 'DB',
  degree: 'Bachelor of Commerce (B.Com) — Business / Commerce, General',
  period: 'April 2017 — May 2020',
};

export const CAPABILITY_CARDS: BlueprintItem[] = [
  {
    id: 'ampscript-cloudpages',
    index: '01',
    label: '01. Personalization & Web',
    categoryLabel: 'AMPscript & CloudPages',
    title: 'Dynamic AMPscript & CloudPages',
    context: 'CGM Aria · Enterprise Personalization',
    description:
      'Interactive CloudPages lead capture forms and dynamic email personalization built with AMPscript LookupRows, AttributeValue fallbacks, and GDPR consent handling.',
    impactFocus: 'Zero-latency form capture with instant subscriber-level personalization and safe fallback logic.',
    tools: ['AMPscript', 'CloudPages', 'Content Builder', 'Data Extensions'],
    previewType: 'ampscript-demo',
    codeSnippet: `%%[
  SET @SubscriberKey = AttributeValue("_subscriberkey")
  SET @Rows = LookupRows("Subscriber_Preferences_DE", "SubscriberKey", @SubscriberKey)

  IF RowCount(@Rows) > 0 THEN
    SET @Row = Row(@Rows, 1)
    SET @FirstName = Field(@Row, "FirstName")
    SET @Segment = Field(@Row, "SpecialtySegment")
    SET @Region = Field(@Row, "Region")
    SET @OptInStatus = Field(@Row, "GDPR_Consent")
  ELSE
    SET @FirstName = "Colleague"
    SET @Segment = "General"
    SET @OptInStatus = "Pending"
  ENDIF

  SET @Headline = IIF(@Segment == "CriticalCare",
    "Priority Critical Care Opportunities in Your Region",
    "Curated Weekly Roles Tailored to Your Profile"
  )
]%%`,
    deliverables: [
      'AMPscript LookupRows & AttributeValue personalization logic with safe defaults',
      'CloudPages interactive lead capture forms writing directly to SFMC Data Extensions',
      'GDPR consent timestamping and double-opt-in confirmation handling',
    ],
  },
  {
    id: 'journey-orchestration',
    index: '02',
    label: '02. Lifecycle Orchestration',
    categoryLabel: 'Journey & Automation Studio',
    title: 'Journey Builder & Automation',
    context: 'Greenstaff Medical USA & CGM Aria',
    description:
      'Multi-step CRM-triggered customer journeys combining Decision Splits, Wait durations, Engagement Splits, and A/B test optimization paths for consistent lifecycle delivery.',
    impactFocus: 'Automated audience routing across email and mobile touchpoints without manual list pulls.',
    tools: ['Journey Builder', 'Automation Studio', 'Contact Builder', 'A/B Testing'],
    previewType: 'journey-flow',
    deliverables: [
      'Salesforce Data Entry Event & scheduled Automation Studio SQL entry sources',
      'Decision Splits evaluating engagement, profile completeness, and consent flags',
      'Built-in A/B Path Optimizer testing subject lines and send-time cadence',
    ],
  },
  {
    id: 'sql-segmentation',
    index: '03',
    label: '03. Data & CRM Architecture',
    categoryLabel: 'SQL & Contact Builder',
    title: 'SQL Segmentation & CRM Sync',
    context: 'CGM Aria & Access Healthcare',
    description:
      'Relational SQL Query Activities joining SFMC Data Views (_Sent, _Open, _Click) with Synchronized CRM Data Extensions for targeted segmentation and automated suppression.',
    impactFocus: 'Clean Data Extension hygiene, engagement scoring, and strict GDPR suppression enforcement.',
    tools: ['SQL Query Activity', 'Data Views', 'Contact Builder', 'CRM Integration'],
    previewType: 'sql-query',
    codeSnippet: `SELECT
  c.SubscriberKey,
  c.EmailAddress,
  c.FirstName,
  c.SpecialtySegment,
  MAX(o.EventDate) AS LastOpenDate
FROM [Master_Contacts_DE] c
INNER JOIN [_Open] o
  ON c.SubscriberKey = o.SubscriberKey
WHERE
  c.GDPR_Consent = 'True'
  AND c.Status = 'Active'
  AND o.IsUnique = 1
  AND o.EventDate >= DATEADD(day, -90, GETDATE())
GROUP BY
  c.SubscriberKey,
  c.EmailAddress,
  c.FirstName,
  c.SpecialtySegment`,
    deliverables: [
      'Multi-table SQL joins across CRM Synchronized Data Extensions and SFMC Data Views',
      'Automated 90-day engagement recency filters to protect sender reputation',
      'Scheduled daily Automation Studio overwrite & update pipelines',
    ],
  },
  {
    id: 'mobile-omnichannel',
    index: '04',
    label: '04. Omnichannel & QA',
    categoryLabel: 'Mobile Studio & Deliverability',
    title: 'Mobile Messaging & Email QA',
    context: 'Lifecircles Infomedia & Access Healthcare',
    description:
      'Transactional and promotional SMS, WhatsApp, and Push notification journeys paired with cross-client HTML email rendering QA and deliverability monitoring.',
    impactFocus: 'Cohesive omnichannel reach across inbox and mobile with verified rendering fidelity.',
    tools: ['Mobile Studio', 'SMS Studio', 'WhatsApp', 'HTML/CSS QA'],
    previewType: 'mobile-channels',
    deliverables: [
      'Transactional & promotional SMS keyword flows and opt-out governance',
      'Approved WhatsApp template messaging with dynamic variable injection',
      'Cross-client Outlook, Gmail & Apple Mail HTML rendering validation',
    ],
  },
];
