import type { NetworkEdge, NetworkNode, Publication, Talk, TimelineEvent, Tool } from './types';

/*
  Health Research & Innovation.
  Sources: résumé (2026), the archived HealthHubUs site, NHSJS article pages,
  YouTube oEmbed for exact talk titles. Summaries are paraphrased, not quoted.
*/

export const researchIntro = {
  kicker: 'Health Research & Innovation',
  headline: 'Seventeen months between a first test and surgery.',
  /** Shown under the headline: one sentence, the question */
  lede: 'A family member’s wait inside Canada’s public system, and one question: how could people understand their symptoms sooner, and the system respond faster?',
  /** Longer form, kept for reference and share text */
  motivation:
    'A family member’s wait inside Canada’s public system raised a question I kept returning to: how can people understand their symptoms sooner, and how could the system respond faster? I pursued it three ways: by building a tool, by researching how other countries do it, and by making the case in public.',
};

export const healthHubUs = {
  name: 'HealthHubUs',
  role: 'Founder & Developer',
  period: 'July 2023 – present',
  summary:
    'A digital health platform for the uncertain moment before a diagnosis. It tracks symptoms and gives context-aware guidance that shows its reasoning, states its uncertainty, and hands off to a professional when it should.',
  impact: [
    { value: '500+', label: 'user sessions' },
    { value: '2', label: 'LLM consultation tools' },
  ],
  impactNote: 'Users reported more clarity and confidence in working through vague symptoms.',
  flow: [
    { step: 'Symptom', detail: 'The person describes what they are experiencing, in their own words.' },
    { step: 'Reasoning', detail: 'Guidance explains why, instead of only giving a verdict.' },
    { step: 'Uncertainty', detail: 'It gives a range of possibilities, not false precision.' },
    { step: 'Handoff', detail: 'Rest at home, a walk-in visit, or a call to a doctor: it points to the right professional next step.' },
  ],
  credits: [
    { name: 'Yonina Wu', role: 'Founder & Developer' },
    { name: 'Tony Yin', role: 'UI Designer' },
  ],
  site: { label: 'Explore HealthHubUs', href: 'https://yoninawu.me/HealthHubUs/' },
  archive: { label: 'Archived HealthHubUs site', href: 'https://healthhubuscom.wixsite.com/healthhubus' },
};

export const tools: Tool[] = [
  {
    name: 'MediQuery',
    focus: 'Everyday symptoms',
    description:
      'A conversational guide for general symptoms that helps a person judge whether something calls for home rest, a walk-in clinic or a doctor’s call.',
    href: 'https://chatgpt.com/g/g-680d805043388191b4e35771152e0655-mediquery-h2u',
  },
  {
    name: 'NeuroRisk',
    focus: 'Neurological red flags',
    description:
      'A screener for warning signs such as persistent headaches and vision changes, built around recognised clinical criteria and symptom patterns.',
    href: 'https://chatgpt.com/g/g-67aec1427d8c8191a96986f5527d9398-tumor-detector-h2u',
  },
];

export const publications: Publication[] = [
  {
    id: 'comparative-analysis',
    title: 'Comparative Analysis of Public Health Care Systems and Call of Reform in Canada',
    journal: 'National High School Journal of Science',
    journalShort: 'NHSJS',
    section: 'NHSJS Reports',
    published: '2025-08-16',
    url: 'https://nhsjs.com/2025/comparative-analysis-of-public-health-care-systems-and-call-of-reform-in-canada/',
    summary:
      'A comparative literature review of Canadian primary care, read against Brazil, China and Germany. It credits Brazil’s community-based family health teams, China’s procurement-driven cost control and Germany’s insurance-based efficiency. It traces Canada’s difficulties to low preventive spending, uneven physician distribution and siloed delivery, and ends with recommendations: more investment in primary care, integrated dental and drug coverage, and pilots of decentralised funding.',
    keywords: [],
    comparedSystems: ['Canada', 'Brazil', 'China', 'Germany'],
    outline: [
      'Introduction and theoretical framework',
      'Methodology: search strategy, inclusion criteria, synthesis, quality assessment',
      'Results: Brazil, China, Germany, Canada',
      'Historical evolution of each system',
      'Demographic and medical-personnel context',
      'Principal challenges: access, mental health, family medicine',
      'Comparative analysis',
      'Lessons from Brazil, China and Germany',
      'Recommendations for Canadian reform',
    ],
    apparatus: 'Four comparative tables, with population and expenditure figures',
    cover: 'comparison',
  },
  {
    id: 'tech-driven-reform',
    title: 'Tech-Driven Reform in Canadian Healthcare: Present Impact, Future Pathways, and Ethical Challenges',
    journal: 'National High School Journal of Science',
    journalShort: 'NHSJS',
    section: 'NHSJS Reports',
    published: '2025-12-17',
    url: 'https://nhsjs.com/2025/tech-driven-reform-in-canadian-healthcare-present-impact-future-pathways-and-ethical-challenges/',
    summary:
      'Asks how artificial intelligence and telemedicine could help reform Canada’s public system. Drawing on government and agency reports, OECD reviews, meta-analyses and evaluations of pilots in Canada and abroad, it finds that AI documentation and diagnostic tools made Canadian pilots more efficient and that telemedicine improved continuity of care in underserved regions. It then sets out what stands in the way: inconsistent regulation, privacy risk, fragmented systems, infrastructure gaps and algorithmic bias.',
    keywords: [
      'AI in healthcare',
      'Telemedicine',
      'Virtual wards',
      'Digital health reform',
      'Canada',
      'Health equity',
      'Healthcare innovation',
    ],
    outline: [
      'Introduction, problem statement and theoretical framework',
      'Methodology: search, inclusion log, extraction, quality assessment',
      'Present impact: AI medical scribes, conversational diagnostic AI, AI-guided remote monitoring',
      'Future pathways: precision genomics, generative AI in clinical training, synthetic data',
      'Equity, digital readiness and barriers to adoption',
      'Ethical challenges: autonomy, data sovereignty, black-box liability, bias',
      'Conclusion and future research directions',
    ],
    apparatus: 'Two tables summarising Canadian digital-health pilots, and a summary figure',
    cover: 'pathways',
  },
];

export const talks: Talk[] = [
  {
    id: 'urgent-need-for-reform',
    youtubeId: '-ILcVuEtJOg',
    title: 'The Urgent Need For Reform in Canadian Society',
    event: 'TEDxGarth Webb School',
    channel: 'TEDx Talks',
    url: 'https://www.youtube.com/watch?v=-ILcVuEtJOg',
    date: null,
  },
  {
    id: 'moment-purpose-found-me',
    youtubeId: 't6WvMtTMYOQ',
    title: 'The Moment Purpose Found me.',
    event: 'TEDxGarth Webb School',
    channel: 'TEDx Talks',
    url: 'https://www.youtube.com/watch?v=t6WvMtTMYOQ',
    date: null,
  },
];

export const speaking = {
  summary:
    'Two TEDx talks on healthcare equity and reform, both published on the official TEDx Talks YouTube channel, with 700+ views between them.',
  organizing:
    'Behind the stage, I secured the school’s official TEDx licence and co-led logistics, speaker coaching and event execution for two fully licensed TEDx events.',
};

export const researchTimeline: TimelineEvent[] = [
  {
    date: '2023-02',
    label: 'The wait begins',
    detail: 'A family member’s first tests are scheduled. Surgery comes seventeen months later.',
    kind: 'origin',
  },
  { date: '2023-07', label: 'HealthHubUs founded', detail: 'The platform launches with symptom tracking and guidance.', kind: 'build' },
  {
    date: '2024-10',
    label: 'Editorial on care delays',
    detail: 'HealthHubUs publishes “So…How Do Delays Shape Patient Outcomes?”',
    kind: 'investigate',
  },
  {
    date: '2025-04',
    label: 'Essay: Seventeen Months of Waiting',
    detail: 'The family story, written out, with digital triage as part of the remedy.',
    kind: 'speak',
  },
  { date: '2025-08', label: 'Paper I published', detail: 'Comparative analysis of four public systems, in NHSJS.', kind: 'investigate' },
  { date: '2025-12', label: 'Paper II published', detail: 'Technology-driven reform and its ethics, in NHSJS.', kind: 'investigate' },
];

/* Research network: how the initiatives inform one another. Coordinates are in a 1000 × 560 viewBox. */
export const networkNodes: NetworkNode[] = [
  { id: 'origin', label: 'A seventeen-month wait', sub: 'Origin, 2023–24', kind: 'origin', x: 80, y: 290, target: 'origin' },
  { id: 'healthhubus', label: 'HealthHubUs', sub: 'Platform, 2023–', kind: 'build', x: 330, y: 290, target: 'build' },
  { id: 'mediquery', label: 'MediQuery', sub: 'Everyday symptoms', kind: 'build', x: 255, y: 120, target: 'tools' },
  { id: 'neurorisk', label: 'NeuroRisk', sub: 'Neurological red flags', kind: 'build', x: 410, y: 130, target: 'tools' },
  { id: 'paper1', label: 'Comparative Analysis', sub: 'Paper I · Aug 2025', kind: 'investigate', x: 585, y: 215, target: 'publications' },
  { id: 'paper2', label: 'Tech-Driven Reform', sub: 'Paper II · Dec 2025', kind: 'investigate', x: 610, y: 395, target: 'publications' },
  { id: 'essay', label: 'Seventeen Months of Waiting', sub: 'Essay · Apr 2025', kind: 'speak', x: 330, y: 470, target: 'origin' },
  { id: 'talk1', label: 'The Urgent Need For Reform', sub: 'TEDx talk', kind: 'speak', x: 870, y: 185, target: 'talks' },
  { id: 'talk2', label: 'The Moment Purpose Found me.', sub: 'TEDx talk', kind: 'speak', x: 885, y: 345, target: 'talks' },
  { id: 'tedx', label: 'Organising TEDx', sub: 'Licence · two events', kind: 'speak', x: 820, y: 480, target: 'talks' },
];

export const networkEdges: NetworkEdge[] = [
  { from: 'origin', to: 'healthhubus', relation: 'The wait motivated a tool for understanding symptoms sooner.' },
  { from: 'origin', to: 'essay', relation: 'The essay tells the story behind the work.' },
  { from: 'healthhubus', to: 'mediquery', relation: 'MediQuery is the platform’s everyday guide.' },
  { from: 'healthhubus', to: 'neurorisk', relation: 'NeuroRisk screens for neurological red flags.' },
  { from: 'essay', to: 'healthhubus', relation: 'The essay names digital triage tools as part of the remedy.' },
  { from: 'healthhubus', to: 'paper1', relation: 'Two scales of the same problem: a tool for one person, policy for a whole system.' },
  { from: 'paper1', to: 'paper2', relation: 'From comparing systems to the technology that could change one.' },
  { from: 'paper2', to: 'healthhubus', relation: 'The paper examines AI triage and guidance, the kind of tool HealthHubUs offers.' },
  { from: 'paper1', to: 'talk1', relation: 'The case for reform, argued on stage.' },
  { from: 'talk1', to: 'talk2', relation: 'Both talks address healthcare equity and reform.' },
  { from: 'tedx', to: 'talk1', relation: 'Organising the event that hosted the talks.' },
  { from: 'tedx', to: 'talk2', relation: 'Organising the event that hosted the talks.' },
];
