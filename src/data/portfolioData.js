// ─────────────────────────────────────────────────────────────
//  portfolioData.js  — single source of truth for all content
// ─────────────────────────────────────────────────────────────

export const personal = {
  name: 'Victor Oluwadamilare Oguntoyinbo',
  nameShort: 'Victor Oguntoyinbo',
  initials: 'VOO',
  title: 'IT Support Specialist | IT Operations | System Administration',
  location: 'Lagos State, Nigeria',
  email: 'oguntoyinbo50@gmail.com',
  phone: '+234 815 973 0671',
  linkedin: 'https://linkedin.com/in/Oguntoyinbo-victor',
  linkedinLabel: 'linkedin.com/in/Oguntoyinbo-victor',
  summary:
    'IT Support Specialist and Public Sector Banking Professional with over 5 years of experience in system administration, technical troubleshooting, and financial operations. Proven ability to maintain system efficiency, resolve technical issues, and support organizational processes.',
  available: 'Available for IT Roles · Lagos, Nigeria',
}

export const metrics = [
  { num: '6+', label: 'Years Exp.' },
  { num: '9+', label: 'Certifications' },
  { num: '6+', label: 'Systems Managed' },
  { num: '3',  label: 'Sectors Served' },
]

export const about = {
  paragraphs: [
    'Victor Oguntoyinbo. I am technically grounded in IT Support Specialist with over five years of hands-on experience spanning system administration, technical troubleshooting, and financial operations in both public sector and private enterprise environments.',
    'My career trajectory — from service technician to banking operations officer — reflects a professional who understands IT not merely as a technical discipline, but as a business enabler. I bridge the gap between end-user needs and system performance.',
  ],
  quote:
    '"Passionate about maintaining system efficiency, solving technical problems, and ensuring smooth IT operations that support organizational success."',
  strengths: [
    'Troubleshooting Complex Technical Issues',
    'System Administration & Maintenance',
    'Networking & Connectivity Management',
    'End-User Support & Training',
  ],
}

export const education = [
  {
    degree: 'Higher National Diploma (HND)',
    field: 'Computer Engineering Technology',
    institution: 'Lagos State Polytechnic',
    period: '2017 – 2019',
  },
  {
    degree: 'National Diploma (ND)',
    field: 'Computer Engineering Technology',
    institution: 'Lagos State Polytechnic',
    period: '2013 – 2015',
  },
]

export const skillCategories = [
  {
    icon: '🖥️',
    title: 'Operating Systems',
    tags: ['Windows', 'Linux', 'macOS'],
  },
  {
    icon: '🌐',
    title: 'Networking',
    tags: ['TCP/IP', 'DNS', 'DHCP', 'VPN'],
  },
  {
    icon: '🗄️',
    title: 'Database',
    tags: ['SQL', 'PostgreSQL', 'MS Access'],
  },
  {
    icon: '💻',
    title: 'Programming',
    tags: ['Python', 'JavaScript', 'HTML', 'CSS', 'React'],
  },
  {
    icon: '🛠️',
    title: 'Tools & Platforms',
    tags: ['MS 365', 'Slack', 'Zoho', 'HubSpot', 'Salesforce', 'Zendesk', 'Gohighlevel', 'Nutshell'],
  },
  {
    icon: '🏦',
    title: 'Banking Systems',
    tags: ['IPPS', 'Remita', 'Finacle', 'Temenos', 'T24'],
  },
  {
    icon: '🎨',
    title: 'Design Tools',
    tags: ['CorelDRAW', 'Adobe Photoshop', 'Adobe Illustrator'],
  },
]

export const softSkills = [
  { icon: '🗣️', name: 'Communication' },
  { icon: '🧩', name: 'Problem-Solving' },
  { icon: '🤝', name: 'Team Collaboration' },
  { icon: '📊', name: 'Analytical Thinking' },
]

export const experience = [
  {
    role: 'Public Sector Banking Officer',
    org: 'Lotus Bank',
    period: 'Jan 2025 – August 2025',
    active: true,
    points: [
      'Manage end-to-end financial operations and system processes in a regulated banking environment.',
      'Ensure strict compliance and accuracy in transactions, minimizing error rates across digital banking workflows.',
      'Support system-related banking operations using Temenos T24, Remita, and Finacle platforms.',
      'Coordinate with IT teams to report and resolve system anomalies affecting transaction processing.',
    ],
  },
  {
    role: 'IT Support Officer',
    org: 'National Identity Management Commission (NIMC)',
    period: 'Dec 2020 – Jan 2025',
    active: false,
    points: [
      'Delivered technical troubleshooting and Tier-1/Tier-2 system support across NIMC enrollment infrastructure.',
      'Maintained consistent system uptime, contributing to stable service delivery for national identity operations.',
      'Assisted with system configuration, data processing operations, and user access management.',
      'Trained end-users on system usage, reducing repeat support tickets by improving self-sufficiency.',
      'Resolved 200+ technical incidents annually, ensuring operational continuity across the enrollment center.',
    ],
  },
  {
    role: 'ICT / Data Processing Educator',
    org: 'Lampada Christy Academy',
    period: 'Sep 2023 – Feb 2024',
    active: false,
    points: [
      'Designed and delivered ICT and data processing curriculum to secondary-level students.',
      'Simplified complex technical concepts into accessible, practical learning modules.',
      'Introduced students to Microsoft Office tools, basic networking, and digital literacy fundamentals.',
    ],
  },
  {
    role: 'Service Technician',
    org: 'Zerocast Global Ventures',
    period: 'Nov 2019 – Dec 2020',
    active: false,
    points: [
      'Performed hands-on hardware repairs, preventive maintenance, and component replacements.',
      'Diagnosed and resolved system faults, reducing average equipment downtime through rapid fault isolation.',
      'Managed hardware inventory and maintained service logs for all repaired units.',
    ],
  },
]

export const certifications = [
  { icon: '🎓', name: 'Google IT Support Professional Certificate', issuer: 'Google / Coursera' },
  { icon: '🎨', name: 'UI/UX Design',                               issuer: 'AQSkill' },
  { icon: '🐍', name: 'Python Programming',                          issuer: 'WAVE Academy' },
  { icon: '📊', name: 'SQL, Excel & Power BI',                       issuer: 'SkillUp' },
  { icon: '🌐', name: 'Tech Support & Virtual Assistance',           issuer: 'Digital Witch' },
  { icon: '⚙️', name: 'Computer Hardware Engineering',               issuer: 'MikroTik Computer Academy' },
  { icon: '💻', name: 'Front-End Web Development',                   issuer: 'HNG Internship' },
  { icon: '🖥️', name: 'Computer Basics & Microsoft Office',          issuer: 'AFPLI (2012)' },
  { icon: '🛡️', name: 'Health, Safety & Environment (HSE Stage 1)',  issuer: 'Global Flameshield (2016)' },
]

export const projects = [
  {
    tag: 'Case Study 01 · System Stability',
    title: 'IT Support Optimization & Downtime Reduction',
    summary:
      'Identified recurring system failure patterns at a public sector enrollment center and implemented a structured incident resolution framework to restore operational stability.',
    problem:
      'Frequent system downtime disrupting daily enrollment operations and causing escalating user frustration.',
    action:
      'Performed root-cause analysis on hardware and software failures; implemented preventive maintenance schedules and system health monitoring routines.',
    result: '📈 ~40% reduction in system downtime · Improved enrollment throughput',
  },
  {
    tag: 'Case Study 02 · Network Infrastructure',
    title: 'Network Troubleshooting & Connectivity Restoration',
    summary:
      'Investigated and resolved widespread connectivity failures affecting multiple workstations and biometric enrollment units across the facility.',
    problem:
      'Intermittent network connectivity failures causing enrollment delays across multiple workstations.',
    action:
      'Audited TCP/IP configurations, DNS and DHCP settings; identified and corrected misconfigured network parameters and faulty patch connections.',
    result: '📡 Stable connectivity restored · Zero recurrence over 60-day period',
  },
  {
    tag: 'Case Study 03 · Helpdesk Operations',
    title: 'Helpdesk Restructuring & User Satisfaction Improvement',
    summary:
      'Overhauled the informal support request process by introducing structured ticket handling and user education to reduce repeat complaints and resolution times.',
    problem:
      'High volume of unstructured user complaints with no triage system, leading to long resolution queues and low satisfaction.',
    action:
      'Established a structured troubleshooting workflow, categorized issues by priority, and conducted user training sessions to reduce avoidable tickets.',
    result: '✅ ~35% drop in repeat tickets · Measurable improvement in user satisfaction',
  },
]

export const tools = [
  { icon: '📧', name: 'Microsoft 365',  cat: 'Productivity' },
  { icon: '🌐', name: 'TCP/IP Stack',   cat: 'Networking' },
  { icon: '🎯', name: 'Salesforce',     cat: 'CRM' },
  { icon: '🎧', name: 'Zendesk',        cat: 'Helpdesk' },
  { icon: '🏦', name: 'Finacle / T24',  cat: 'Banking' },
  { icon: '🗄️', name: 'PostgreSQL',     cat: 'Database' },
  { icon: '🔵', name: 'Remita',         cat: 'Banking' },
  { icon: '📞', name: 'HubSpot',        cat: 'CRM' },
  { icon: '🐍', name: 'Python',         cat: 'Scripting' },
  { icon: '💬', name: 'Slack / Zoho',   cat: 'Collaboration' },
]
