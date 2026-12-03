/**
 * Central site data for SolveNest. Every component reads from this file.
 * Edit text here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const CONTACT = {
  email: 'solvenestbussiness@gmail.com',
  whatsapp: '919277319516', // country code + number, no "+" or spaces
  instagram: 'team.solvenest',
};

export const waLink = (text = "Hi SolveNest, I'd like to discuss a project.") => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

export const profile = {
  fullName: 'SolveNest',
  displayName: 'SolveNest',
  firstName: 'SOLVENEST',
  seriesTag: 'BUILT FOR GROWTH',
  /** Studio card shown at the very start of the opening sequence. */
  originalLabel: 'A SOLVENEST ORIGINAL',
  role: 'Technology Studio',
  tagline: ['Web & Apps', 'AI Automation', 'Custom Software'],
  intro:
    'SolveNest is a technology studio building websites, AI chatbots, WhatsApp automation, CRM systems and custom software that help businesses grow and run smoother.',
  location: 'India',
  email: CONTACT.email,
  links: {
    whatsapp: waLink(),
    instagram: `https://instagram.com/${CONTACT.instagram}`,
  },
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'The SolveNest founders: Sarthak, Sanskar and Shrushti',
  },
  interests: ['Web & Apps', 'AI & Chatbots', 'Automation', 'Marketing & SEO'],
};

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };
const palettes = [crimson, ocean, amber, violet, jade];
const motifs: Project['motif'][] = ['shield', 'flow', 'tenants'];

type ServiceDef = { id: string; title: string; genre: string; logline: string; build: string; features: string[]; stack: string[] };

const serviceDefs: ServiceDef[] = [
  { id: 'web-development', title: 'Website & Web Apps', genre: 'Web • Design • Development', logline: 'Fast, responsive websites and web applications that represent your brand and convert visitors.', build: 'We design and build business websites, landing pages and full web applications — from first sketch to live deployment.', features: ['Responsive, mobile-first design', 'Fast loading and SEO-ready', 'Admin panels and dashboards', 'Deployment and hosting setup'], stack: ['React', 'Node.js', 'TypeScript'] },
  { id: 'ecommerce', title: 'E-commerce & Online Stores', genre: 'Commerce • Payments', logline: 'Online stores with product catalogs, carts, payments and order management.', build: 'We set up stores that are easy to manage and easy to buy from, with payment and delivery workflows connected.', features: ['Product and inventory management', 'Cart, checkout and payments', 'Order tracking and notifications', 'Store analytics'], stack: ['React', 'Node.js', 'Payment gateways'] },
  { id: 'ai-automation', title: 'AI Automation & Chatbots', genre: 'AI • Chatbots • LLM', logline: 'AI assistants and automations that answer customers, qualify leads and save hours of manual work.', build: 'We build AI chatbots and automations trained on your business information, connected to the tools you already use.', features: ['Custom AI chatbots for web and apps', 'Lead qualification and FAQ handling', 'Document and data automation', 'Integration with your existing tools'], stack: ['LLMs', 'Python', 'REST APIs'] },
  { id: 'whatsapp-automation', title: 'WhatsApp Automation & Bots', genre: 'WhatsApp • Messaging', logline: 'Reach and serve customers where they already are, with automated WhatsApp Business flows.', build: 'We set up WhatsApp Business automation for replies, bookings, order updates and follow-ups, with a human handover when needed.', features: ['Automated replies and menus', 'Booking and order updates', 'Broadcasts and follow-ups', 'CRM and sheet integration'], stack: ['WhatsApp Business API', 'Node.js'] },
  { id: 'crm-leads', title: 'CRM & Lead Management', genre: 'CRM • Sales', logline: 'Capture every lead, track every conversation and never lose a follow-up.', build: 'We build CRM and lead systems around the way your team actually sells, from enquiry to closed deal.', features: ['Lead capture from web, WhatsApp and ads', 'Pipeline and follow-up reminders', 'Team assignment and notes', 'Reports on conversions'], stack: ['React', 'Node.js', 'PostgreSQL'] },
  { id: 'process-automation', title: 'Business Process Automation', genre: 'Automation • Workflow', logline: 'Replace repetitive manual work with workflows that run on their own.', build: 'We map your routine processes, then automate approvals, reports, data entry and notifications.', features: ['Workflow mapping and cleanup', 'Automated reports and alerts', 'Approvals and task routing', 'Fewer errors, less manual effort'], stack: ['Python', 'APIs', 'Automation tools'] },
  { id: 'custom-software', title: 'Custom Software Development', genre: 'Software • Architecture', logline: 'Software built for the way your business works, not the other way around.', build: 'When off-the-shelf tools do not fit, we design and develop custom systems with a clean, maintainable architecture.', features: ['Requirement analysis and planning', 'Scalable architecture', 'Secure user roles and access', 'Documentation and handover'], stack: ['Node.js', 'React', 'PostgreSQL'] },
  { id: 'digital-marketing-seo', title: 'Digital Marketing & SEO', genre: 'Marketing • Growth', logline: 'Get found on search and turn attention into enquiries.', build: 'We improve your visibility with on-page SEO, content structure and campaign support that fits your business.', features: ['SEO audit and on-page optimization', 'Google Business profile setup', 'Social media and campaign support', 'Tracking and performance reports'], stack: ['SEO', 'Analytics', 'Social media'] },
  { id: 'mobile-apps', title: 'Mobile App Development', genre: 'Mobile • Apps', logline: 'Mobile apps for your customers or your team, built to feel smooth and simple.', build: 'We plan, design and build mobile apps connected to your backend, with the features your users actually need.', features: ['Clean, intuitive interface', 'Backend and API connection', 'Notifications and user accounts', 'Testing and release support'], stack: ['React Native', 'REST APIs'] },
  { id: 'dashboards-analytics', title: 'Business Dashboards & Analytics', genre: 'Data • Dashboards', logline: 'See your sales, customers and operations in one clear view.', build: 'We turn scattered data into live dashboards and reports so you can decide faster.', features: ['Live KPI dashboards', 'Charts and filtered reports', 'Data from sheets, databases and APIs', 'Role-based views'], stack: ['React', 'Charts', 'SQL'] },
  { id: 'integrations', title: 'API & Third-Party Integrations', genre: 'Integrations • APIs', logline: 'Connect your tools so data moves by itself.', build: 'We connect payment gateways, CRMs, messaging platforms, accounting tools and more, so your systems work as one.', features: ['Payment, SMS and email APIs', 'CRM and accounting connections', 'Webhooks and data sync', 'Custom API development'], stack: ['REST APIs', 'Webhooks', 'Node.js'] },
  { id: 'support-maintenance', title: 'Technical Support & Maintenance', genre: 'Support • Reliability', logline: 'Keep what we build, and what you already have, running smoothly.', build: 'We provide ongoing fixes, updates, monitoring and improvements so your technology never becomes a worry.', features: ['Bug fixes and updates', 'Performance and security checks', 'Content and feature changes', 'Quick support when something breaks'], stack: ['Monitoring', 'Backups', 'Updates'] },
];

export const projects: Project[] = serviceDefs.map((s, i) => ({
  id: s.id,
  title: s.title,
  year: 'Services',
  genre: s.genre,
  logline: s.logline,
  stack: s.stack,
  build: [s.build],
  features: s.features,
  metrics: [
    { value: 'Custom', label: 'built around your business' },
    { value: 'End-to-end', label: 'planning to launch' },
    { value: 'Support', label: 'available after launch' },
  ],
  palette: palettes[i % palettes.length],
  motif: motifs[i % motifs.length],
}));

export type Achievement = { id: string; title: string; org: string; detail: string; laurel: string; link?: string };

/** The team — shown as award-poster cards. */
export const achievements: Achievement[] = [
  { id: 'sarthak', title: 'Sarthak Bhamare', org: 'Founder & Entrepreneur', detail: 'AI innovator, creative technologist and product builder. With a background in Information Technology, prompt engineering, design, Canva and web development, he builds original products instead of following trends. Think differently. Build uniquely. Create impact.', laurel: 'Founder' },
  { id: 'sanskar', title: 'Sanskar Jaiswal', org: 'Founder & Entrepreneur', detail: 'Product builder and technology enthusiast who turns ambitious ideas into meaningful digital products that solve real-world problems. He believes in learning by building. Driven by curiosity. Built through execution. Focused on impact.', laurel: 'Founder' },
  { id: 'shrushti', title: 'Shrushti Borde', org: 'Co-Founder & Entrepreneur', detail: 'Mechatronics enthusiast and technology explorer. Her engineering background brings an interdisciplinary view to problem-solving, combining fundamentals with creativity. Driven by curiosity. Inspired by innovation. Focused on impact.', laurel: 'Co-Founder' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  { id: 'web', title: 'Web & Apps', subtitle: 'Interfaces that convert', skills: [{ name: 'React', mono: 'Re' }, { name: 'HTML / CSS', mono: 'Ht' }, { name: 'JavaScript', mono: 'Js' }, { name: 'TypeScript', mono: 'Ts' }, { name: 'React Native', mono: 'Rn' }] },
  { id: 'backend', title: 'Backend', subtitle: 'Reliable server-side logic', skills: [{ name: 'Node.js', mono: 'No' }, { name: 'Python', mono: 'Py' }, { name: 'REST APIs', mono: 'Ap' }, { name: 'Webhooks', mono: 'Wh' }] },
  { id: 'ai', title: 'AI & Automation', subtitle: 'Work that runs itself', skills: [{ name: 'AI Chatbots', mono: 'Ai' }, { name: 'LLM Integration', mono: 'Ll' }, { name: 'WhatsApp Business', mono: 'Wa' }, { name: 'Workflow Automation', mono: 'Au' }] },
  { id: 'data', title: 'Data', subtitle: 'Store it, show it', skills: [{ name: 'PostgreSQL', mono: 'Pg' }, { name: 'MongoDB', mono: 'Mg' }, { name: 'MySQL', mono: 'My' }, { name: 'Dashboards', mono: 'Db' }] },
  { id: 'growth', title: 'Growth', subtitle: 'Get found, get leads', skills: [{ name: 'SEO', mono: 'Se' }, { name: 'Analytics', mono: 'An' }, { name: 'CRM', mono: 'Cr' }, { name: 'Social Media', mono: 'Sm' }] },
];

/** Shown when a skill card is hovered/tapped: which services use it. */
export const skillEvidence: Record<string, string[]> = {
  React: ['Website & Web Apps', 'CRM & Lead Management', 'Dashboards'],
  'Node.js': ['Custom Software', 'Integrations', 'WhatsApp Automation'],
  Python: ['AI Automation', 'Process Automation'],
  'AI Chatbots': ['AI Automation & Chatbots'],
  'WhatsApp Business': ['WhatsApp Automation & Bots'],
  SEO: ['Digital Marketing & SEO'],
  CRM: ['CRM & Lead Management'],
  Dashboards: ['Business Dashboards & Analytics'],
  'React Native': ['Mobile App Development'],
};

export type Episode = { code: string; title: string; description: string; tags: string[]; runtime: string; palette: Palette };
export type Season = { number: number; title: string; period: string; synopsis: string; episodes: Episode[] };

const ep = (code: string, title: string, description: string, tags: string[], runtime: string, palette: Palette): Episode => ({ code, title, description, tags, runtime, palette });

/** "How we work" — told as seasons. */
export const seasons: Season[] = [
  { number: 1, title: 'Discover', period: 'Step 1', synopsis: 'We start by understanding your business, your customers and what you want to achieve.', episodes: [
    ep('S01 E01', 'The Conversation', 'A relaxed call on WhatsApp or video to understand your goals and challenges.', ['Call', 'Goals'], 'Day 1', amber),
    ep('S01 E02', 'The Scope', 'We turn your needs into a clear list of features, timeline and cost.', ['Scope', 'Quote'], 'Proposal', crimson),
  ] },
  { number: 2, title: 'Design', period: 'Step 2', synopsis: 'We plan how it looks and how it works before a line of code is written.', episodes: [
    ep('S02 E01', 'The Blueprint', 'Wireframes, flows and architecture for your approval.', ['UX', 'Architecture'], 'Planning', violet),
    ep('S02 E02', 'The Look', 'Visual design that matches your brand.', ['UI', 'Brand'], 'Design', ocean),
  ] },
  { number: 3, title: 'Build', period: 'Step 3', synopsis: 'We develop in clear stages and show progress along the way.', episodes: [
    ep('S03 E01', 'The Build', 'Frontend, backend, automations and integrations come together.', ['Frontend', 'Backend'], 'Development', jade),
    ep('S03 E02', 'The Test', 'We test on real devices and real scenarios before anything goes live.', ['Testing', 'Quality'], 'Testing', crimson),
  ] },
  { number: 4, title: 'Launch', period: 'Step 4', synopsis: 'We take it live and make sure you know how to run it.', episodes: [
    ep('S04 E01', 'Go Live', 'Deployment, domain, hosting and final checks.', ['Deploy', 'Hosting'], 'Launch', amber),
    ep('S04 E02', 'The Handover', 'Walkthrough and guidance so your team is confident from day one.', ['Training', 'Docs'], 'Handover', ocean),
  ] },
  { number: 5, title: 'Grow', period: 'Ongoing', synopsis: 'We stay with you, fixing, improving and adding what comes next.', episodes: [
    ep('S05 E01', 'The Support', 'Maintenance, updates and quick help when you need it.', ['Support', 'Updates'], 'Ongoing', violet),
    ep('S05 E02', 'The Next Season', 'New features, automations and marketing as your business grows.', ['Growth', 'Automation'], 'Next', jade),
  ] },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

/** "Why SolveNest" row. */
export const topPicks: TopPick[] = [
  { label: 'One team', title: '12 Services', detail: 'Web, AI, WhatsApp, CRM, apps and marketing under one roof', palette: crimson },
  { label: 'Made for you', title: 'Custom Built', detail: 'Solutions shaped around your business, not templates', palette: ocean },
  { label: 'Where customers are', title: 'WhatsApp-first', detail: 'Automation and chatbots on the platform people already use', palette: jade },
  { label: 'Work smarter', title: 'AI That Helps', detail: 'Practical AI that saves time instead of adding complexity', palette: violet },
  { label: 'Direct access', title: 'Talk to the Founders', detail: 'A small team that is close to your project', palette: amber },
  { label: 'After launch', title: 'We Stay', detail: 'Technical support and maintenance as you grow', palette: ocean },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

/** Slides for the "▶ Play Intro" reel. */
export const introSlides: IntroSlide[] = [
  { kicker: 'Who we are', title: 'SolveNest', lines: ['A technology studio for growing businesses', 'Founded by Sarthak, Sanskar and Shrushti'] },
  { kicker: 'Build', title: 'Web, Apps & Software', lines: ['Websites, web apps, online stores and mobile apps', 'Custom software built around your business'], chips: ['Websites', 'E-commerce', 'Mobile Apps', 'Custom Software'] },
  { kicker: 'Automate', title: 'AI & WhatsApp', lines: ['AI chatbots and WhatsApp Business automation', 'CRM, lead management and process automation'], chips: ['AI Chatbots', 'WhatsApp', 'CRM', 'Automation'] },
  { kicker: 'Connect & Grow', title: 'Data, APIs & Marketing', lines: ['Dashboards, integrations and SEO', 'Technical support to keep everything running'] },
  { kicker: 'Next', title: "Let's build yours", lines: ['Message us on WhatsApp or send an email'] },
];

export type ProfileId = 'solvenest' | 'startup' | 'business' | 'enterprise';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: { id: ProfileId; name: string; blurb: string; color: string; order: SectionId[] }[] = [
  { id: 'solvenest', name: 'SolveNest', blurb: 'The full series, in order', color: '#e5132b', order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'] },
  { id: 'startup', name: 'Startup', blurb: 'Services, process & quote first', color: '#4cc9ff', order: ['originals', 'journey', 'story', 'picks', 'skills', 'about', 'moments'] },
  { id: 'business', name: 'Business Owner', blurb: 'Why us, services & quote first', color: '#46e3a8', order: ['picks', 'originals', 'story', 'journey', 'about', 'moments', 'skills'] },
  { id: 'enterprise', name: 'Tech Team', blurb: 'Stack, process & services first', color: '#ffb547', order: ['skills', 'originals', 'journey', 'about', 'picks', 'moments', 'story'] },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Us', meta: 'The Pilot • Who we are', palette: violet },
  journey: { nav: 'Process', card: 'How We Work', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Services', card: 'Our Services', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Why Us', card: 'Why SolveNest', meta: `Top ${topPicks.length} reasons`, palette: jade },
  skills: { nav: 'Tech', card: 'Our Tech', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Team', card: 'The Team', meta: `${achievements.length} Founders`, palette: crimson },
  story: { nav: 'Get a Quote', card: 'Start a Project', meta: 'WhatsApp • Email', palette: violet },
};
