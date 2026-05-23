export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceProcess {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  accentColor: string;
  features: ServiceFeature[];
  technologies: string[];
  process: ServiceProcess[];
  industries: string[];
  faqs: ServiceFAQ[];
}

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    tagline: "High-performance websites built to convert.",
    description:
      "We design and develop fast, modern websites that reflect your brand and drive real business results — from landing pages to complex web applications.",
    icon: "Globe",
    accentColor: "blue",
    features: [
      { title: "Custom Design", description: "Every pixel crafted to match your brand identity and business goals." },
      { title: "Mobile-First", description: "Responsive layouts that look perfect on every device and screen size." },
      { title: "SEO-Optimized", description: "Technical SEO baked in from day one — fast loading, clean markup, structured data." },
      { title: "CMS Integration", description: "Edit your content without touching code — powered by modern headless CMS." },
      { title: "Performance-First", description: "99+ Lighthouse scores through image optimization, code splitting, and edge deployment." },
      { title: "Analytics Ready", description: "Google Analytics, heatmaps, and conversion tracking set up from launch." },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "WordPress", "Sanity CMS", "Vercel"],
    process: [
      { step: "01", title: "Discovery", description: "We understand your goals, audience, and competitive landscape." },
      { step: "02", title: "Design", description: "Wireframes and high-fidelity mockups for your review and approval." },
      { step: "03", title: "Development", description: "Clean, scalable code with regular progress check-ins." },
      { step: "04", title: "Testing", description: "Cross-browser, cross-device QA with performance audits." },
      { step: "05", title: "Launch", description: "Smooth deployment with monitoring and post-launch support." },
    ],
    industries: ["Professional Services", "Healthcare", "Finance", "Education", "Hospitality", "Real Estate", "Retail", "Startups"],
    faqs: [
      { question: "How long does a website take?", answer: "A typical 5–10 page website takes 3–5 weeks. Complex web applications may take 8–12 weeks depending on scope and integrations required." },
      { question: "Will I be able to update the content myself?", answer: "Absolutely. We integrate a CMS so you can update text, images, and pages without any developer help." },
      { question: "Do you provide hosting?", answer: "We deploy on Vercel, AWS, or your preferred host. We can manage hosting and maintenance as an ongoing service." },
      { question: "How many revisions are included?", answer: "We include 3 rounds of design revisions and unlimited minor tweaks during development. We work collaboratively until you're happy." },
    ],
  },
  {
    slug: "ecommerce-development",
    title: "Ecommerce Development",
    tagline: "Online stores built to sell and scale.",
    description:
      "From product catalog to checkout, we build ecommerce experiences that turn visitors into customers and customers into repeat buyers.",
    icon: "ShoppingCart",
    accentColor: "emerald",
    features: [
      { title: "Custom Storefront", description: "Unique designs that stand out from template-based stores." },
      { title: "Payment Integrations", description: "Razorpay, Stripe, PayPal, UPI, and cash-on-delivery options." },
      { title: "Inventory Management", description: "Real-time stock tracking with low-stock alerts and bulk management." },
      { title: "Mobile Shopping", description: "Native-quality mobile experience with fast checkout flows." },
      { title: "Order & Shipping Management", description: "Automated order processing, shipping label generation, and tracking." },
      { title: "Analytics Dashboard", description: "Revenue, conversion, and product performance in one clean dashboard." },
    ],
    technologies: ["Next.js", "Shopify", "WooCommerce", "Stripe", "Razorpay", "Firebase", "MongoDB", "Vercel"],
    process: [
      { step: "01", title: "Store Strategy", description: "We map out product catalog, user flows, and conversion strategy." },
      { step: "02", title: "Design", description: "Product pages, cart, and checkout designed for maximum conversion." },
      { step: "03", title: "Development", description: "Full ecommerce buildout with payments, inventory, and order flows." },
      { step: "04", title: "Testing", description: "End-to-end transaction testing across all payment methods and devices." },
      { step: "05", title: "Launch & Growth", description: "Launch with analytics set up and a plan for growth." },
    ],
    industries: ["Fashion & Apparel", "Electronics", "Beauty & Wellness", "Food & Beverage", "Jewellery", "D2C Brands", "B2B Wholesale"],
    faqs: [
      { question: "Which platform do you recommend?", answer: "It depends on your needs. Shopify is great for quick launch and ease of use. Custom Next.js + headless gives more flexibility for scale and unique experiences." },
      { question: "Can you migrate my existing store?", answer: "Yes. We migrate products, orders, and customer data from any existing platform including Magento, WooCommerce, or Wix." },
      { question: "How do you handle peak sale traffic?", answer: "We architect for scale with CDN delivery, database optimization, and edge caching — so your store handles sale spikes without downtime." },
      { question: "Do you handle product photography?", answer: "We don't handle photography, but we optimize and set up display for your product images to look their absolute best." },
    ],
  },
  {
    slug: "ai-chatbots",
    title: "AI Chatbots",
    tagline: "Intelligent conversations, automated 24/7.",
    description:
      "We build AI-powered chatbots that answer customer questions, qualify leads, and handle support — reducing costs while improving response times.",
    icon: "Bot",
    accentColor: "violet",
    features: [
      { title: "Custom Knowledge Base", description: "Trained on your documents, FAQs, products, and business processes." },
      { title: "Multi-channel Deployment", description: "Deploy on your website, WhatsApp, Instagram, or any messaging platform." },
      { title: "Human Handoff", description: "Automatically escalates complex queries to your human team." },
      { title: "Lead Qualification", description: "Asks the right questions to qualify and capture leads automatically." },
      { title: "Multi-language Support", description: "Responds in the user's language for global and regional audiences." },
      { title: "Analytics & Insights", description: "Conversation analytics to improve responses and understand customer needs." },
    ],
    technologies: ["OpenAI GPT-4o", "Anthropic Claude", "LangChain", "Python", "Node.js", "Firebase", "Pinecone", "Twilio"],
    process: [
      { step: "01", title: "Scope & Use Case", description: "Define what the bot should handle and what success looks like." },
      { step: "02", title: "Knowledge Setup", description: "Feed your content, documents, and FAQs into the AI knowledge base." },
      { step: "03", title: "Conversation Design", description: "Map out conversation flows for common queries and escalation paths." },
      { step: "04", title: "Build & Train", description: "Develop the bot and refine responses through test iterations." },
      { step: "05", title: "Deploy & Monitor", description: "Launch on your channels with monitoring and monthly optimization." },
    ],
    industries: ["E-commerce", "Healthcare", "Real Estate", "Education", "Finance", "Customer Service", "Travel & Hospitality"],
    faqs: [
      { question: "How accurate are the responses?", answer: "With a well-built knowledge base, AI chatbots achieve 90%+ accuracy on common questions. We continuously monitor and improve response quality after launch." },
      { question: "What happens when the bot doesn't know an answer?", answer: "It gracefully acknowledges the limitation and either escalates to a human agent or collects the user's contact for follow-up." },
      { question: "Is my customer data secure?", answer: "Yes. We follow data privacy best practices, use encrypted connections, and can be deployed in a way that keeps customer data within your infrastructure." },
      { question: "Can the bot take actions, not just answer questions?", answer: "Yes. We can build bots that book appointments, process orders, check order status, raise tickets, and more — not just answer questions." },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    tagline: "Native-quality apps for iOS and Android.",
    description:
      "From consumer apps to enterprise tools, we build fast and beautiful mobile applications that users love and businesses depend on.",
    icon: "Smartphone",
    accentColor: "pink",
    features: [
      { title: "Cross-platform", description: "One codebase, two platforms — iOS and Android with native performance." },
      { title: "Custom UI/UX", description: "Beautiful, intuitive interfaces designed specifically for mobile interaction." },
      { title: "Offline Capability", description: "Apps that work without internet and sync when connectivity is restored." },
      { title: "Push Notifications", description: "Engage users with timely, personalized push notification campaigns." },
      { title: "API & Backend Integration", description: "Seamlessly connected to your existing systems and third-party services." },
      { title: "App Store Deployment", description: "We handle app store submissions, review processes, and release management." },
    ],
    technologies: ["React Native", "Expo", "TypeScript", "Firebase", "Node.js", "REST APIs", "Redux", "App Store / Play Store"],
    process: [
      { step: "01", title: "Product Definition", description: "Define the core user flows, features, and success metrics." },
      { step: "02", title: "UI/UX Design", description: "High-fidelity prototypes tested with real users before development." },
      { step: "03", title: "Development", description: "Iterative sprints with demo builds for you to review and test." },
      { step: "04", title: "QA Testing", description: "Testing on real devices across iOS and Android versions." },
      { step: "05", title: "Launch", description: "App store submission, approval management, and go-live support." },
    ],
    industries: ["Healthcare", "Logistics & Delivery", "Education", "Food & Beverage", "Fintech", "Retail", "Events"],
    faqs: [
      { question: "Native or cross-platform — which is better?", answer: "Cross-platform (React Native) covers 95% of use cases with near-native performance, at a fraction of the cost. We recommend native only for highly performance-sensitive applications." },
      { question: "How long does app development take?", answer: "A focused MVP typically takes 8–12 weeks. A full-featured app with complex logic can take 16–24 weeks." },
      { question: "Who owns the source code?", answer: "You do. 100%. We deliver the full source code along with documentation at the end of the project." },
      { question: "What about post-launch updates?", answer: "We offer monthly retainer plans for ongoing feature development, bug fixes, and OS compatibility updates." },
    ],
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    tagline: "Automate the repetitive. Focus on what matters.",
    description:
      "We identify bottlenecks in your operations and build automation systems that eliminate manual work, reduce errors, and free your team for high-value tasks.",
    icon: "Cog",
    accentColor: "amber",
    features: [
      { title: "Workflow Automation", description: "Trigger-based workflows that execute business logic automatically." },
      { title: "Email & Notification Sequences", description: "Automated communication flows based on customer behaviour." },
      { title: "Data Sync & Transformation", description: "Keep data consistent across all your business tools automatically." },
      { title: "CRM & Tool Integration", description: "Connect your CRM, billing, support, and operations tools seamlessly." },
      { title: "Scheduled Tasks & Reports", description: "Automated reports, data exports, and scheduled jobs — no manual effort." },
      { title: "Error Monitoring", description: "Alerts and fallbacks when automation runs into unexpected conditions." },
    ],
    technologies: ["n8n", "Make (Integromat)", "Zapier", "Python", "Node.js", "REST APIs", "PostgreSQL", "Redis"],
    process: [
      { step: "01", title: "Audit", description: "Map out your current manual processes and identify automation opportunities." },
      { step: "02", title: "Prioritize", description: "Rank automations by impact and effort for maximum ROI." },
      { step: "03", title: "Build", description: "Develop and test automation workflows in a staging environment." },
      { step: "04", title: "Deploy", description: "Roll out to production with monitoring and error alerts." },
      { step: "05", title: "Optimize", description: "Ongoing review and refinement based on real-world performance." },
    ],
    industries: ["Marketing Agencies", "E-commerce", "Real Estate", "Finance & Accounting", "Healthcare", "Manufacturing", "SaaS Companies"],
    faqs: [
      { question: "What kinds of tasks can be automated?", answer: "Almost any repeatable, rule-based task: data entry, email follow-ups, invoice generation, order processing, report creation, lead routing, and much more." },
      { question: "Will automation work with my existing tools?", answer: "We integrate with 500+ tools including Salesforce, HubSpot, QuickBooks, Google Workspace, Slack, Notion, Shopify, and custom software via APIs." },
      { question: "What if the automation breaks?", answer: "We build monitoring and alerting into every workflow. When something fails, you get notified immediately and we fix it quickly under our support agreements." },
      { question: "Is automation secure?", answer: "Yes. We use encrypted connections, minimal permissions, and audit logs to ensure automation is both reliable and secure." },
    ],
  },
  {
    slug: "erp-crm-systems",
    title: "ERP/CRM Systems",
    tagline: "Centralize operations. Eliminate chaos.",
    description:
      "Custom ERP and CRM systems built around how your business actually works — not the other way around. Replace spreadsheets and disconnected tools with one unified platform.",
    icon: "Database",
    accentColor: "indigo",
    features: [
      { title: "Sales Pipeline Management", description: "Track leads from first contact to closed deal with full visibility." },
      { title: "Customer Database", description: "360° customer profiles with history, notes, and interaction logs." },
      { title: "Inventory & Purchase Orders", description: "Real-time stock levels, purchase orders, and supplier management." },
      { title: "Financial Reporting", description: "P&L, cash flow, and custom reports generated automatically." },
      { title: "Role-based Access", description: "Granular permissions so every team member sees exactly what they need." },
      { title: "Custom Workflows", description: "Approval flows, escalations, and automated notifications built to your process." },
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "MongoDB", "Redis", "Docker", "REST APIs", "Chart.js"],
    process: [
      { step: "01", title: "Requirements Mapping", description: "Deep-dive sessions to document your exact business processes and data needs." },
      { step: "02", title: "System Architecture", description: "Design the data model, modules, and integration plan." },
      { step: "03", title: "Phased Development", description: "Build in phases — core modules first, then advanced features." },
      { step: "04", title: "Data Migration", description: "Migrate existing data from spreadsheets or legacy systems cleanly." },
      { step: "05", title: "Training & Go-live", description: "Team training, parallel running period, and smooth transition." },
    ],
    industries: ["Manufacturing", "Distribution & Wholesale", "Retail Chains", "Professional Services", "Healthcare", "Real Estate", "Education"],
    faqs: [
      { question: "Why custom instead of off-the-shelf ERP?", answer: "Off-the-shelf systems force you to adapt your business to their logic. Custom systems are built exactly for how you work, leading to higher adoption and better outcomes." },
      { question: "How long does an ERP/CRM project take?", answer: "A focused CRM takes 8–12 weeks. A full ERP with multiple modules typically takes 16–28 weeks depending on complexity and data migration scope." },
      { question: "Can it integrate with our existing software?", answer: "Yes. We build custom integrations with your existing accounting software, e-commerce platforms, communication tools, and any system with an API." },
      { question: "What about training our team?", answer: "We provide comprehensive documentation, video guides, and live training sessions. We also offer ongoing support to ensure smooth adoption." },
    ],
  },
  {
    slug: "ai-integrations",
    title: "AI Integrations",
    tagline: "Embed intelligence into every workflow.",
    description:
      "We integrate state-of-the-art AI models into your existing products and processes — making your software smarter without rebuilding everything from scratch.",
    icon: "Cpu",
    accentColor: "violet",
    features: [
      { title: "LLM Integration", description: "Connect OpenAI, Claude, Gemini, or open-source models to your product." },
      { title: "RAG Systems", description: "Retrieval-augmented generation for AI that knows your business data." },
      { title: "Prompt Engineering", description: "Carefully crafted prompts that deliver consistent, accurate outputs." },
      { title: "AI-Powered Search", description: "Semantic search that understands meaning, not just keywords." },
      { title: "Content Generation Pipelines", description: "Automated content creation, summarization, and transformation workflows." },
      { title: "Monitoring & Cost Optimization", description: "Track AI usage, costs, and performance with dashboards and alerts." },
    ],
    technologies: ["OpenAI API", "Anthropic Claude", "Google Gemini", "LangChain", "Pinecone", "Python", "Node.js", "Vector Databases"],
    process: [
      { step: "01", title: "Use Case Definition", description: "Identify which specific problems AI can solve and the expected outcomes." },
      { step: "02", title: "Data Preparation", description: "Clean, structure, and prepare the data AI will learn from or reference." },
      { step: "03", title: "Prototype", description: "Build a working proof-of-concept to validate approach and accuracy." },
      { step: "04", title: "Integration", description: "Connect the AI system to your existing product or workflow." },
      { step: "05", title: "Monitor & Improve", description: "Track performance, reduce hallucinations, and continuously improve quality." },
    ],
    industries: ["SaaS Products", "E-commerce", "Legal & Compliance", "Healthcare", "Finance", "Education", "HR & Recruitment"],
    faqs: [
      { question: "Which AI model should we use?", answer: "It depends on your use case, budget, and privacy requirements. We evaluate options and recommend the best fit — often a combination of models for different tasks." },
      { question: "Is our data safe when using AI APIs?", answer: "We can configure AI integrations with privacy-preserving options, including on-premise models and data anonymization for sensitive industries." },
      { question: "How much does AI cost to run?", answer: "API costs vary by usage. We optimize prompts, use caching, and select the right model tiers to minimize costs while maintaining quality." },
      { question: "Can you integrate AI into our existing product?", answer: "Yes, that's exactly what we specialize in. We add AI capabilities as a layer to your existing software without needing a full rebuild." },
    ],
  },
  {
    slug: "whatsapp-automation",
    title: "WhatsApp Automation",
    tagline: "Turn WhatsApp into a business growth engine.",
    description:
      "Automate customer communication, order updates, support, and marketing on the channel your customers use most — WhatsApp.",
    icon: "MessageSquare",
    accentColor: "green",
    features: [
      { title: "Automated Replies", description: "Instant responses to common questions, 24 hours a day." },
      { title: "Broadcast Messaging", description: "Send targeted campaigns to segmented customer lists." },
      { title: "Order & Delivery Updates", description: "Automatic notifications for order confirmations, shipping, and delivery." },
      { title: "Catalog Integration", description: "Showcase products and accept orders directly within WhatsApp." },
      { title: "Lead Capture & Qualification", description: "Qualify leads automatically through conversational flows." },
      { title: "Analytics Dashboard", description: "Track message delivery, open rates, and conversation outcomes." },
    ],
    technologies: ["WhatsApp Business API", "Twilio", "Node.js", "Webhooks", "MongoDB", "Firebase", "React Dashboard"],
    process: [
      { step: "01", title: "Account Setup", description: "Get your WhatsApp Business API approved and properly configured." },
      { step: "02", title: "Flow Design", description: "Map out conversation flows for every customer scenario." },
      { step: "03", title: "Integration", description: "Connect WhatsApp to your CRM, e-commerce, or order system." },
      { step: "04", title: "Testing", description: "Full testing of all flows, edge cases, and fallback scenarios." },
      { step: "05", title: "Launch", description: "Go live with monitoring, analytics, and team training." },
    ],
    industries: ["E-commerce", "Real Estate", "Healthcare", "Education", "Restaurants & Food", "Finance", "Hospitality"],
    faqs: [
      { question: "Do I need a WhatsApp Business API account?", answer: "Yes. We help you apply for and set up a WhatsApp Business API account through official BSPs (Business Solution Providers), which is required for automation at scale." },
      { question: "Is bulk messaging allowed on WhatsApp?", answer: "Yes, but within Meta's guidelines. Messages must go to opted-in users, use approved templates for marketing, and follow usage policies to maintain account health." },
      { question: "Can I handle complex queries automatically?", answer: "For complex queries, we build AI-powered responses that understand natural language and handle nuanced conversations, not just predefined flows." },
      { question: "What's the typical response time improvement?", answer: "Most businesses see response times drop from hours to under a minute for common queries, significantly improving customer satisfaction." },
    ],
  },
  {
    slug: "api-integrations",
    title: "API Integrations",
    tagline: "Connect your tools. Unlock your data.",
    description:
      "We design and build API integrations that connect your systems, automate data flows, and make your technology stack work as one unified whole.",
    icon: "Link2",
    accentColor: "cyan",
    features: [
      { title: "Third-party API Integration", description: "Connect payment gateways, logistics, SMS, email, CRMs, and more." },
      { title: "Custom API Development", description: "Build robust REST or GraphQL APIs for your own products and services." },
      { title: "Webhook Implementation", description: "Real-time event-driven data flows between your systems." },
      { title: "OAuth & Authentication", description: "Secure, standards-based authentication for all API connections." },
      { title: "API Documentation", description: "Clear, interactive documentation so your team and partners can use the API." },
      { title: "Error Handling & Retry Logic", description: "Reliable integrations that handle failures gracefully and recover automatically." },
    ],
    technologies: ["Node.js", "Python", "REST", "GraphQL", "Webhooks", "OAuth 2.0", "OpenAPI/Swagger", "Postman"],
    process: [
      { step: "01", title: "Mapping", description: "Document the systems to connect and data that needs to flow between them." },
      { step: "02", title: "Architecture", description: "Design the integration architecture, error handling, and security model." },
      { step: "03", title: "Development", description: "Build and test integrations in a staging environment." },
      { step: "04", title: "Validation", description: "End-to-end data flow validation and edge case testing." },
      { step: "05", title: "Deployment", description: "Deploy with monitoring, alerting, and documentation handoff." },
    ],
    industries: ["Fintech", "E-commerce", "Logistics", "Healthcare", "SaaS", "Analytics & BI", "Manufacturing"],
    faqs: [
      { question: "How do you handle APIs that don't have good documentation?", answer: "We're experienced at reverse-engineering undocumented APIs and working with legacy systems that have limited integration support." },
      { question: "How long does an integration project take?", answer: "Simple integrations (2–3 systems) take 1–2 weeks. Complex multi-system integrations with business logic take 4–8 weeks." },
      { question: "What about API rate limits and quotas?", answer: "We build smart queuing, caching, and retry mechanisms that respect rate limits while ensuring all data flows reliably." },
      { question: "Do you maintain integrations after launch?", answer: "Yes. APIs change over time. We offer maintenance plans that monitor integrations and handle breaking changes proactively." },
    ],
  },
  {
    slug: "portfolio-websites",
    title: "Portfolio Websites",
    tagline: "Showcase your best work to the world.",
    description:
      "A portfolio website that makes a strong first impression — beautifully designed to highlight your work, skills, and personal brand.",
    icon: "Layout",
    accentColor: "orange",
    features: [
      { title: "Bespoke Design", description: "A unique design that reflects your personal aesthetic and professional brand." },
      { title: "Project Gallery", description: "Beautiful project showcases with images, videos, and case study detail." },
      { title: "Easy Content Updates", description: "CMS integration so you can add new projects and update content yourself." },
      { title: "Contact & Inquiry System", description: "Integrated contact forms and booking links for potential clients." },
      { title: "SEO Optimization", description: "Rank on Google for your name and niche so clients find you easily." },
      { title: "Smooth Animations", description: "Subtle, premium motion that elevates the presentation of your work." },
    ],
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "GSAP", "Sanity CMS", "Vercel", "Cloudinary"],
    process: [
      { step: "01", title: "Brand Discussion", description: "Understand your aesthetic, work, and the impression you want to make." },
      { step: "02", title: "Design", description: "Custom design with a focus on showcasing your work beautifully." },
      { step: "03", title: "Development", description: "Build with performance and smooth interactions as top priorities." },
      { step: "04", title: "Content Setup", description: "Import your projects and configure the CMS for easy future updates." },
      { step: "05", title: "Launch", description: "Deploy with SEO setup, analytics, and custom domain configuration." },
    ],
    industries: ["Designers & Art Directors", "Photographers", "Architects", "Developers & Engineers", "Writers & Content Creators", "Creative Agencies", "Illustrators"],
    faqs: [
      { question: "How much content do I need to provide?", answer: "You provide your project images and descriptions. We handle the design, layout, and technical writing support if needed." },
      { question: "Can I add projects myself after launch?", answer: "Yes. We set up a CMS so adding new projects is as simple as filling out a form — no code required." },
      { question: "Do I need hosting separately?", answer: "No. We deploy on Vercel's free tier which is more than sufficient for portfolios. Custom domain setup is included." },
      { question: "Can I see examples of your portfolio work?", answer: "Yes. We'll share relevant examples during our initial consultation to align on aesthetic direction before starting." },
    ],
  },
  {
    slug: "catalogue-websites",
    title: "Catalogue Websites",
    tagline: "Present your products professionally online.",
    description:
      "A catalogue website lets B2B customers and retailers browse your full product range, get specifications, and submit inquiries — without the complexity of a full ecommerce store.",
    icon: "FileText",
    accentColor: "teal",
    features: [
      { title: "Product Catalog", description: "Organized product listing with categories, filters, and search." },
      { title: "Detailed Product Pages", description: "Specifications, dimensions, images, variants, and downloadable datasheets." },
      { title: "Inquiry System", description: "Request-for-quote forms so buyers can inquire about pricing and availability." },
      { title: "Easy Content Management", description: "Add, edit, and organize products through a simple CMS interface." },
      { title: "Brand-Consistent Design", description: "Professional presentation that matches your brand and builds supplier trust." },
      { title: "Mobile Responsive", description: "Looks great and functions perfectly on all devices." },
    ],
    technologies: ["Next.js", "Sanity CMS", "Algolia Search", "Tailwind CSS", "TypeScript", "Vercel", "Cloudinary"],
    process: [
      { step: "01", title: "Catalog Audit", description: "Review your product range, categories, and key attributes to display." },
      { step: "02", title: "Design", description: "Create a professional layout suited to your industry and buyers." },
      { step: "03", title: "CMS Setup", description: "Configure the CMS structure to match your product hierarchy." },
      { step: "04", title: "Product Import", description: "Bulk import your product data, images, and specifications." },
      { step: "05", title: "Launch", description: "Deploy with SEO setup and team training on content management." },
    ],
    industries: ["Manufacturers", "Distributors & Wholesalers", "B2B Suppliers", "Furniture & Interiors", "Jewellery & Accessories", "Industrial Equipment", "Building Materials"],
    faqs: [
      { question: "What is the difference between a catalogue and an ecommerce site?", answer: "A catalogue site showcases products with specs and allows inquiries, but doesn't have a shopping cart or payment processing. It's ideal for B2B sellers, custom pricing, or high-value products." },
      { question: "How many products can the site handle?", answer: "Our catalogue systems are built to handle thousands of SKUs with fast search and filtering performance." },
      { question: "Can customers place orders directly?", answer: "The default is an inquiry system. If you want to add ordering capability, we can extend it to a full ecommerce store." },
      { question: "Can I manage the catalog myself?", answer: "Yes. We provide a simple CMS dashboard where you can add products, update specs, change prices, and manage categories without any technical knowledge." },
    ],
  },
  {
    slug: "startup-mvp",
    title: "Startup MVP Development",
    tagline: "From idea to market in weeks, not months.",
    description:
      "We help founders validate their ideas with lean, well-built MVPs that are fast to market, built on a solid foundation, and ready to scale when traction comes.",
    icon: "Rocket",
    accentColor: "rose",
    features: [
      { title: "Rapid Prototyping", description: "Interactive prototypes validated with users before a single line of production code." },
      { title: "Core Feature Build", description: "Focus on the essential features that prove your value proposition." },
      { title: "Authentication & User Management", description: "Secure sign-up, login, and user profile systems from day one." },
      { title: "Scalable Database Design", description: "Data architecture that handles early users and can scale with growth." },
      { title: "API-First Backend", description: "Clean API design that supports web, mobile, and future integrations." },
      { title: "Deployment & CI/CD", description: "Production deployment with automated testing and deployment pipelines." },
    ],
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "MongoDB", "Supabase", "Vercel", "AWS"],
    process: [
      { step: "01", title: "Idea Validation", description: "Stress-test assumptions and define the smallest valuable product." },
      { step: "02", title: "Scope & Sprint Plan", description: "Create a lean scope and sprint-by-sprint delivery plan." },
      { step: "03", title: "Design & Build", description: "Design and develop in parallel — working software every two weeks." },
      { step: "04", title: "Beta Testing", description: "Launch to a small group of real users and gather actionable feedback." },
      { step: "05", title: "Iterate & Scale", description: "Refine based on feedback and prepare the architecture for growth." },
    ],
    industries: ["Fintech", "Healthtech", "Edtech", "Marketplace Platforms", "SaaS", "Logistics", "Social & Community"],
    faqs: [
      { question: "How long does an MVP take?", answer: "A well-scoped MVP can be ready in 6–10 weeks. We work with you to define a realistic scope that gets you to market quickly without cutting corners on quality." },
      { question: "Will the MVP be able to scale?", answer: "Yes. We build on solid foundations — not quick hacks. The code is production-quality and designed to be extended as your product evolves." },
      { question: "What happens after the MVP?", answer: "We offer ongoing development partnerships for feature additions, iterations based on user feedback, and scaling the infrastructure as you grow." },
      { question: "Do you help with product strategy?", answer: "Yes. Beyond code, we contribute to product thinking — feature prioritization, user flow design, and technology decisions that affect your long-term trajectory." },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllSlugs(): string[] {
  return services.map((s) => s.slug);
}
