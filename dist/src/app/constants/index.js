"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TECH_STACK = exports.SKILL_GROUPS = exports.SKILL_RADAR = exports.ADDITIONAL_SKILLS = exports.PROJECT_DATA = exports.PORTFOLIO_HEADING = exports.PROFESSIONAL_EXPERIENCE = exports.NOTABLE_CONTRIBUTIONS = exports.PROFESSIONAL_SUMMARY = exports.KEY_STRENGTHS = void 0;
const free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
const free_brands_svg_icons_1 = require("@fortawesome/free-brands-svg-icons");
exports.KEY_STRENGTHS = [
    'Advanced React patterns, hooks and performance tuning',
    'Next.js App Router, SSR/SSG and SEO',
    'REST APIs with Node.js, Express and ASP.NET Web API',
    'PostgreSQL, SQL Server, MongoDB and Supabase',
    'Auth, role-based access and multi-tenant SaaS',
    'Real-time apps with WebSockets and Socket.IO',
    'AI-driven solutions: LLM integration, RAG chatbots and AI assistants'
];
exports.PROFESSIONAL_SUMMARY = 'Senior Software Engineer with 6+ years of experience building scalable, high-performance web applications and AI-driven solutions. Proficient in React.js, Next.js, TypeScript and Node.js, with hands-on experience in .NET, PostgreSQL and Supabase. I build AI features that solve real business problems, including LLM-powered assistants, RAG chatbots trained on company knowledge, and AI-assisted content tools. Adept at working across cross-functional teams, improving web vitals, and leading development efforts in fast-moving environments.';
exports.NOTABLE_CONTRIBUTIONS = [
    'Reduced frontend load times by 40% via code-splitting and core web vital improvements',
    'Led end-to-end development of forecasting and health care platforms',
    'Streamlined CI/CD process cutting deployment time by 60%',
    'Mentored junior developers and onboarded new team members',
    'Built AI-powered customer service assistants with knowledge bases, test chat and usage analytics',
    'Open-sourced ReplyDesk, a multi-service AI customer inbox built with Next.js, Node.js, .NET, Python and Supabase'
];
exports.PROFESSIONAL_EXPERIENCE = [
    {
        role: 'Senior Software Engineer',
        company: 'Pulseem',
        period: 'Nov 2025 - Dec 2026',
        location: 'Remote',
        description: 'Building features for a multi-tenant marketing automation SaaS that runs email, SMS and WhatsApp campaigns for businesses.',
        achievements: [
            'Built an AI customer-service assistant with a knowledge base, test chat and analytics, plus an AI proxy with per-account usage quotas.',
            'Developed a WhatsApp Business chat inbox with combined filters (group, campaign, tag, agent, date) and agent team management.',
            'Built the backend for a drag-and-drop email and landing-page designer: saved blocks, template gallery, optimistic concurrency and server-side thumbnail rendering with Puppeteer.',
            'Delivered English and Hebrew (right-to-left) localisation for the automation editor, multilingual back-office content and WCAG accessibility fixes.',
            'Built public API endpoints for campaigns and contacts documented in Swagger, and dynamic customer segments driven by page-view events.'
        ],
        tech: ['C#', 'ASP.NET Web API', 'SQL Server', 'React', 'Node.js', 'JavaScript', 'LLM APIs', 'Puppeteer', 'Swagger']
    },
    {
        role: 'Senior Engineer',
        company: 'Celestial Systems Inc.',
        period: 'May 2021 - Nov 2025',
        location: 'Noida, India',
        description: 'Leading the frontend development team in building enterprise-level React applications.',
        achievements: [
            'Designed and developed high-performance UIs for large-scale enterprise products.',
            'Improved application performance, achieving a 30% reduction in core loading times.',
            'Led the integration of JWT-based authentication with BigCommerce and custom apps',
            'Mentored junior engineers, conducted code reviews, and participated in architectural decisions.',
            'Implemented dynamic dashboards, multi-tenant solutions, and scalable web modules.'
        ],
        tech: ['React', 'Next.js', 'TypeScript', 'GraphQL', 'Node.js', 'MongoDB', 'CI/CD', 'Jest', 'AWS']
    },
    {
        role: 'Frontend Developer',
        company: 'Source Coad Labs',
        period: 'Sep 2020 - Feb 2021',
        location: 'Mumbai, India',
        description: 'Developed and maintained multiple client-facing React applications.',
        achievements: [
            'Built a drag-and-drop website builder platform with reusable component libraries.',
            'Focused on scalability and maintainability, ensuring long-term product evolution.',
            'Collaborated with UX teams to enhance user flows and responsive design practices.'
        ],
        tech: ['React', 'Redux', 'Node.js', 'MongoDB', 'Material UI']
    }
];
exports.PORTFOLIO_HEADING = 'Transforming business requirements into scalable modern applications with 6+ years of expertise in building enterprise-level and AI-driven solutions.';
exports.PROJECT_DATA = [
    {
        title: 'ReplyDesk — AI Customer Inbox (Open Source)',
        description: 'AI-powered customer inbox for small businesses: an embeddable chat widget, a RAG support bot that answers from the business\'s own documents, a live shared inbox and scheduled email campaigns. Multi-service monorepo with tests and CI.',
        image: '/images/replydesk.png',
        tags: ['Next.js', 'TypeScript', 'Node.js', '.NET', 'Python', 'Supabase', 'AI / RAG'],
        demo: '#',
        github: 'https://github.com/Taimoorjabran/replydesk',
    },
    {
        title: 'Pulseem — Marketing Automation SaaS',
        description: 'Owned the pop-up, SMS, newsletter, WhatsApp and billing modules of a multi-tenant marketing platform. Built an AI campaign generator on the Claude API, a RAG-style assistant and token management for the platform\'s MCP integration.',
        image: '/images/pulseem.png',
        tags: ['React', 'C# / ASP.NET', 'SQL Server', 'Node.js', 'Claude API', 'MCP'],
        demo: 'https://site.pulseem.com/',
        github: '#',
    },
    {
        title: 'Kinexis — Enterprise Integration Platform',
        description: 'Built complex UI to manage Salesforce, BigCommerce, and third-party integrations. Implemented OAuth 2.0 PKCE flows and an activity dashboard with real-time notifications.',
        image: '/images/kinexis.png',
        tags: ['Next.js', 'TypeScript', 'GraphQL', 'Node.js', 'PostgreSQL'],
        demo: '#',
        github: '#',
    },
    {
        title: '360 Learning — Collaborative Learning Platform',
        description: 'Built complex UI for Admin Dashboard flow, added class management features, learner approval flow and third-party integrations.',
        image: '/images/360_Learning.png',
        tags: ['React.js', 'TypeScript', 'GraphQL', 'Node.js', 'PostgreSQL'],
        demo: 'https://360learning.com',
        github: '#',
    },
    {
        title: 'PCU — Forecasting Platform',
        description: 'Created a project dashboard with forecasting, custom settings, and enhanced reporting using visual KPIs and interactive charts. Also implemented estimation module.',
        image: '/images/PCU.png',
        tags: ['React', 'Context API', 'Node.js', 'ECharts', 'PostgreSQL'],
        demo: '#',
        github: '#',
    },
    {
        title: 'MEDGuide — Healthcare Platform',
        description: 'Developed dynamic forms, dashboards, and offline-ready components with PWA support for enhanced medical data accessibility.',
        image: '/images/medGuide.png',
        tags: ['React', 'Context API', 'Material UI', 'SSR', 'Apollo GraphQL'],
        demo: 'https://medguide-rc1.csi-infra.com/medguide',
        github: '#',
    },
    {
        title: 'SQLDM — Network Management System',
        description: 'Delivered responsive dashboards and real-time visualizations for network analytics and dynamic table views.',
        image: '/images/SQLDM.png',
        tags: ['React', 'Redux', 'Material UI', 'React charts'],
        demo: 'https://www.idera.com/products/sql-diagnostic-manager',
        github: '#',
    },
];
exports.ADDITIONAL_SKILLS = [
    { name: 'AI-Driven Solutions', icon: free_solid_svg_icons_1.faRobot },
    { name: 'Multi-Tenant SaaS', icon: free_solid_svg_icons_1.faLayerGroup },
    { name: 'Performance Optimization', icon: free_solid_svg_icons_1.faTachometerAlt },
    { name: 'Accessibility (WCAG)', icon: free_solid_svg_icons_1.faUniversalAccess },
    { name: 'i18n and RTL Layouts', icon: free_solid_svg_icons_1.faLanguage },
    { name: 'Responsive Design', icon: free_solid_svg_icons_1.faMobileAlt },
    { name: 'SEO', icon: free_solid_svg_icons_1.faSearch },
    { name: 'Testing', icon: free_solid_svg_icons_1.faVial },
    { name: 'Agile/Scrum', icon: free_solid_svg_icons_1.faTasks },
    { name: 'AWS', icon: free_solid_svg_icons_1.faCloud },
    { name: 'Docker', icon: free_brands_svg_icons_1.faDocker }
];
exports.SKILL_RADAR = [
    { name: 'React / Next.js', level: 95 },
    { name: 'TypeScript', level: 88 },
    { name: 'Node.js & APIs', level: 88 },
    { name: 'Databases', level: 82 },
    { name: '.NET / C#', level: 78 },
    { name: 'AI & LLMs', level: 82 }
];
exports.SKILL_GROUPS = [
    {
        title: 'Frontend',
        icon: free_solid_svg_icons_1.faCode,
        skills: [
            { name: 'React.js', level: 95 },
            { name: 'Next.js', level: 90 },
            { name: 'TypeScript', level: 88 },
            { name: 'Redux/Context', level: 90 },
            { name: 'Tailwind CSS / SASS', level: 88 }
        ]
    },
    {
        title: 'Backend',
        icon: free_solid_svg_icons_1.faServer,
        skills: [
            { name: 'Node.js & Express', level: 88 },
            { name: 'REST APIs', level: 90 },
            { name: '.NET (C#, ASP.NET Web API)', level: 78 },
            { name: 'GraphQL', level: 75 },
            { name: 'WebSockets / Socket.IO', level: 82 }
        ]
    },
    {
        title: 'Databases',
        icon: free_solid_svg_icons_1.faDatabase,
        skills: [
            { name: 'PostgreSQL', level: 82 },
            { name: 'SQL Server', level: 78 },
            { name: 'MongoDB', level: 80 },
            { name: 'Supabase', level: 82 },
            { name: 'Stored Procedures & Indexing', level: 75 }
        ]
    },
    {
        title: 'AI & DevOps',
        icon: free_solid_svg_icons_1.faBrain,
        skills: [
            { name: 'LLM APIs (OpenAI, Claude)', level: 85 },
            { name: 'RAG & Vector Search', level: 80 },
            { name: 'Python', level: 72 },
            { name: 'CI/CD & GitHub Actions', level: 85 },
            { name: 'Docker & AWS', level: 75 }
        ]
    }
];
exports.TECH_STACK = [
    'React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Node.js', 'Express',
    '.NET (C#)', 'Python', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Supabase',
    'OpenAI / Claude APIs', 'RAG / LLMs', 'GraphQL', 'REST APIs', 'Socket.IO',
    'Redux Toolkit', 'Tailwind CSS', 'Material UI', 'Jest', 'React Testing Library',
    'Docker', 'AWS', 'CI/CD', 'Salesforce', 'BigCommerce', 'Vite', 'Webpack'
];
