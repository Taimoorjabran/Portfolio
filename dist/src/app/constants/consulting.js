"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SUGGESTED_QUESTIONS = exports.ASSISTANT_KNOWLEDGE = exports.GOALS = exports.INDUSTRIES = exports.CONSULTING_STEPS = exports.CONSULTING_SERVICES = void 0;
const free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
exports.CONSULTING_SERVICES = [
    {
        icon: free_solid_svg_icons_1.faRobot,
        title: 'AI Assistants & RAG Chatbots',
        description: 'Support and sales assistants that answer from your own documents, cite their sources and hand over to a human when unsure.',
    },
    {
        icon: free_solid_svg_icons_1.faDiagramProject,
        title: 'AI Agents & Workflow Automation',
        description: 'Agents that use tools and MCP to read tickets, update your systems and take repetitive work off your team.',
    },
    {
        icon: free_solid_svg_icons_1.faWandMagicSparkles,
        title: 'LLM Features for Your SaaS',
        description: 'Content generators, summaries and smart search built into your product, with rate limits and token-cost tracking per account.',
    },
    {
        icon: free_solid_svg_icons_1.faLayerGroup,
        title: 'Full-Stack Product Engineering',
        description: 'React, Next.js, Node.js and .NET development, performance audits and modernisation of existing apps.',
    },
];
exports.CONSULTING_STEPS = [
    { title: 'Discovery call', description: 'We map your goals, data and the workflow worth automating first.' },
    { title: 'Proof of concept', description: 'A small working version on your real data, so you can judge the value early.' },
    { title: 'Production build', description: 'Security, guardrails, monitoring and cost controls, integrated with your stack.' },
    { title: 'Handover & support', description: 'Documentation, team walkthrough and ongoing improvements as you need them.' },
];
exports.INDUSTRIES = [
    { id: 'ecommerce', label: 'E-commerce', idea: 'An order-status and returns assistant that checks the order in your store before it answers, available around the clock.' },
    { id: 'saas', label: 'SaaS', idea: 'An in-app copilot that guides users through features, answers from your docs and turns feedback into tickets.' },
    { id: 'healthcare', label: 'Healthcare', idea: 'An appointment and intake assistant that pre-fills forms and routes anything clinical to your staff for review.' },
    { id: 'education', label: 'Education', idea: 'A course assistant that answers learners from course material and drafts quiz questions for instructors.' },
    { id: 'marketing', label: 'Marketing', idea: 'A brief-to-campaign generator that drafts email, SMS and social copy in your brand voice for approval.' },
    { id: 'realestate', label: 'Real estate', idea: 'A listing assistant that writes property descriptions and qualifies enquiries before they reach an agent.' },
];
exports.GOALS = [
    {
        id: 'support',
        label: 'Reduce support workload',
        solutions: [
            { title: 'AI support assistant (RAG)', description: 'Answers customer questions from your help docs, policies and past tickets, and hands off to a human when unsure.', stack: 'LLM API · pgvector · chat widget', start: 'Your 50 most common questions' },
            { title: 'Ticket triage & reply drafts', description: 'Tags incoming emails and chats by intent and urgency, and drafts replies for agents to approve.', stack: 'LLM API · webhooks · your helpdesk', start: 'One shared inbox' },
        ],
    },
    {
        id: 'automate',
        label: 'Automate manual work',
        solutions: [
            { title: 'AI agents for back-office tasks', description: 'Agents that read documents, update your CRM or ERP and report back, using tool use and MCP.', stack: 'Claude tool use · MCP · Node.js', start: 'One repetitive workflow' },
            { title: 'Document data extraction', description: 'Pulls structured data out of invoices, forms and PDFs into your database, with validation and review.', stack: 'Vision LLM · validation rules · SQL', start: 'One document type' },
        ],
    },
    {
        id: 'sales',
        label: 'Grow sales & engagement',
        solutions: [
            { title: 'AI campaign & content generator', description: 'Drafts on-brand emails, SMS and landing-page copy from a short brief, with cost limits per account.', stack: 'Claude API · prompt templates · React', start: 'One campaign type' },
            { title: 'Personalised recommendations', description: 'Suggests products or content per customer from behaviour and catalogue data.', stack: 'Embeddings · vector search · API', start: 'One homepage or email block' },
        ],
    },
    {
        id: 'data',
        label: 'Get answers from our data',
        solutions: [
            { title: 'Chat with your data', description: 'Ask questions in plain language and get answers from your database and reports, with the query shown.', stack: 'LLM · read-only SQL · guardrails', start: 'Read-only access to one database' },
            { title: 'Internal knowledge assistant', description: 'Searches your wikis, drives and docs so the team finds answers in seconds, with links to the source.', stack: 'RAG · access control · Slack or web', start: "One team's documents" },
        ],
    },
];
exports.ASSISTANT_KNOWLEDGE = [
    {
        keywords: ['experience', 'years', 'background', 'career', 'worked', 'work history', 'pulseem', 'celestial', 'job', 'company'],
        answer: 'Taimoor is a Senior Software Engineer with 6+ years of experience. Most recently he worked at Pulseem (Nov 2025 – Dec 2026) on a multi-tenant marketing platform, and before that at Celestial Systems (May 2021 – Nov 2025) on enterprise products.',
        sources: ['Experience'],
    },
    {
        keywords: ['skills', 'stack', 'tech', 'technologies', 'react', 'next', 'node', '.net', 'c#', 'typescript', 'languages', 'frontend', 'backend', 'database'],
        answer: 'Frontend: React, Next.js, TypeScript, Redux and Tailwind. Backend: Node.js, Express and C# / ASP.NET Web API. Data: SQL Server, PostgreSQL, MongoDB and Supabase. AI: Claude and OpenAI APIs, RAG, MCP and agentic workflows.',
        sources: ['Skills'],
    },
    {
        keywords: ['ai', 'llm', 'claude', 'openai', 'gpt', 'rag', 'mcp', 'agent', 'agents', 'machine learning', 'chatbot'],
        answer: "At Pulseem he built an AI campaign generator on the Claude API, a RAG-style assistant and token management for the platform's MCP integration. His open-source project ReplyDesk includes a RAG support bot with human hand-off.",
        sources: ['Experience', 'Projects'],
    },
    {
        keywords: ['available', 'availability', 'hire', 'hiring', 'freelance', 'consulting', 'contract', 'notice', 'join', 'rate', 'price', 'cost', 'budget'],
        answer: 'He is open to senior full-time roles and to consulting or freelance projects, remote or on-site, and can join immediately. Rates depend on scope: share your project through the contact form for a quote.',
        sources: ['Services'],
    },
    {
        keywords: ['replydesk', 'open source', 'github', 'project', 'projects', 'portfolio', 'built'],
        answer: 'ReplyDesk is his open-source AI customer inbox: an embeddable chat widget, a RAG support bot, a shared inbox and email campaigns, built with Next.js, Node.js, Python, .NET and Supabase. The code is on GitHub at github.com/Taimoorjabran/replydesk.',
        sources: ['Projects'],
    },
    {
        keywords: ['where', 'location', 'based', 'timezone', 'time zone', 'remote', 'india', 'pune', 'relocate'],
        answer: 'He is based in Pune, India (IST, UTC+5:30) and works remotely with teams in other time zones, as he did with the Israel-based team at Pulseem.',
        sources: ['Experience'],
    },
    {
        keywords: ['contact', 'email', 'reach', 'resume', 'cv', 'call', 'meeting', 'linkedin', 'talk'],
        answer: 'Email taimoorjabran@gmail.com, send a message through the contact form below, or download the resume from the top of the page.',
        sources: ['Contact'],
    },
    {
        keywords: ['education', 'degree', 'study', 'university', 'mca', 'college', 'qualification'],
        answer: 'He holds an MCA and a PGDCA from Indira Gandhi National Open University (IGNOU).',
        sources: ['Resume'],
    },
    {
        keywords: ['how', 'demo', 'this work', 'work?', 'built this', 'retrieval', 'how does'],
        answer: 'This demo scores your question against a small knowledge base in your browser and replies with the best match and its sources. In production, the same pattern uses embeddings in a vector database and an LLM to write the answer.',
        sources: ['About this demo'],
    },
];
exports.SUGGESTED_QUESTIONS = [
    'What AI work has Taimoor done?',
    'Is he available for consulting?',
    'What is his tech stack?',
    'Tell me about ReplyDesk',
];
