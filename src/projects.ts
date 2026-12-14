import type { AvatarPose } from './RouteHeader'

export type Project = {
  avatar?: AvatarPose
  slug: string
  title: string
  category: string
  status: string
  summary: string
  inquiryLabel: string
  problem: string
  built: string
  proof: string
  limits: string
  media?: { src: string; alt: string; caption: string; width: number; height: number }
  link?: { url: string; label: string }
}

export const github = 'https://github.com/Renganathan21'
export const email = 'sathishsatish2002@gmail.com'

const existingProjects: readonly Project[] = [
  {slug:'spendwise',title:'SpendWise',category:'Full-stack application',status:'Public demo and repository',summary:'Personal finance and recurring expense tracking with Next.js and MongoDB.',problem:'People need a single view of transactions, budgets, categories, and recurring expenses.',built:'Next.js App Router interfaces, authenticated API routes, MongoDB persistence, analytics, and import/export tools.',proof:'The public app and source cover transactions, budgets, recurring items, and financial analytics.',limits:'Independent full-stack application.',inquiryLabel:'Discuss a full-stack app',link:{url:'https://tracker-chi-orcin.vercel.app/',label:'Open SpendWise'}},

  {
    slug: 'formx', title: 'FormX', category: 'Frontend architecture', status: 'Public repository · In development',
    summary: 'A React and TypeScript library for building and editing forms and data grids.',
    inquiryLabel: 'Discuss a React improvement',
    problem: 'Building similar forms separately makes it harder to keep field and validation rules consistent.',
    built: 'I’m building a headless engine that tracks field dependencies, evaluates expressions and validates input, with a React renderer, editable grids and a visual builder.',
    proof: 'The repository includes a visual builder, expression and validation tooling, an editable data grid and browser-test snapshots. The README documents synthetic performance benchmarks.',
    limits: 'In development. The public benchmarks use synthetic workloads, and the CPU-throttled grid targets are still open.',
    media: { src: '/media/formx-studio.png', alt: 'FormX Studio with a component palette, workshop form builder, and live preview', caption: 'FormX Studio · Live builder and preview with sample data', width: 1440, height: 960 },
    link: { url: 'https://formex-xi.vercel.app/', label: 'Open FormX Studio' },
  },
  {
    slug: 'sipfinity', avatar: 'order', title: 'Sipfinity', category: 'Ordering workflow', status: 'Public ordering prototype',
    summary: 'A juice shop menu and mixer that turn ingredient choices into an order a customer can show a waiter.',
    inquiryLabel: 'Discuss an ordering app',
    problem: 'Ordering a custom drink can take several back-and-forth questions at the table.',
    built: 'I built the menu, ingredient mixer and order summary for the Chill & Crunch concept.',
    proof: 'Browse the menu or open Mix Drink to see the ingredient picker and shaker.',
    limits: 'A public demo. Restaurant fulfillment and payments were outside the verified scope.',
    link: { url: 'https://sipfinity.netlify.app/', label: 'Open Sipfinity demo' },
    media: { src: '/media/sipfinity.webp', alt: 'Sipfinity’s Mix Your Drink screen with a list of ingredients, a shaker and a creation area', caption: 'Sipfinity · Mix Drink screen from the public demo', width: 1360, height: 720 },
  },
  {
    slug: 'dentalist', avatar: 'design', title: 'Dentalist', category: 'Business website', status: 'Initial client landing page',
    summary: 'A dental clinic landing page with a clear path from services to an appointment inquiry.',
    inquiryLabel: 'Discuss a business website',
    problem: 'Prospective patients needed to understand what the clinic offers and where to ask about a visit.',
    built: 'I built the first landing page, including service sections and a visible appointment call to action.',
    proof: 'The preview shows the original hero and appointment link. The demo also includes service sections and draft copy.',
    limits: 'An early client preview. An operational booking flow has not been verified.',
    link: { url: 'https://dental-appoitment-app.netlify.app/', label: 'Open Dentalist demo' },
    media: { src: '/media/dentalist.webp', alt: 'Dentalist’s blue clinic landing page, with its headline and Book appointment link in the navigation', caption: 'Dentalist · Cropped view of the original client preview', width: 1360, height: 635 },
  },
  {
    slug: 'chicken-city', avatar: 'order', title: 'Chicken City', category: 'Restaurant', status: 'First restaurant project',
    summary: 'An early restaurant concept with a menu organized into browsable categories.',
    inquiryLabel: 'Discuss a restaurant website',
    problem: 'A long list of dishes needs a structure visitors can scan quickly.',
    built: 'For my first post-college project, I built a categorized restaurant menu and explored ordering and booking.',
    proof: 'The demo shows menu categories. Some item sections are empty.',
    limits: 'An early public build. Live orders, bookings and payments are unverified.',
    link: { url: 'https://chicken-city.netlify.app/', label: 'Open Chicken City demo' },
  },
  {
    slug: 'story-forge', avatar: 'read', title: 'Story Forge', category: 'Prototype', status: 'AI story UI prototype',
    summary: 'A short-story interface that guides a reader from prompt choices to a story view.',
    inquiryLabel: 'Discuss a product prototype',
    problem: 'A blank prompt leaves readers to decide what details a story needs.',
    built: 'I prototyped character and genre inputs and a story view for the intended AI-assisted workflow.',
    proof: 'The public interface shows character, genre and story controls.',
    limits: 'A client prototype. Live AI inference is unverified.',
    link: { url: 'https://epic-story-force.netlify.app/', label: 'Open Story Forge demo' },
  },
  {
    slug: 'friends-chat', title: 'Friends Chat', category: 'Full-stack project', status: 'Public repository',
    summary: 'A real-time messaging application built with React, Node.js, MongoDB and Socket.IO.',
    inquiryLabel: 'Discuss a real-time app',
    problem: 'Messages need to reach other connected clients as the conversation happens.',
    built: 'I collaborated on the React frontend and Node.js integration, connecting the interface to the messaging service and persistent data.',
    proof: 'The repository includes separate client and server code and links to the project.',
    limits: 'A collaborative portfolio project. The public repository contains the source for both client and server.',
    link: { url: 'https://github.com/Renganathan21/friends-chat-app', label: 'Explore the Friends Chat repository' },
  },
  {
    slug: 'local-test-lab', title: 'Local Test Generator', category: 'Developer tooling', status: 'Research in progress',
    summary: 'An experiment in generating unit-test starting points with locally hosted language models.',
    inquiryLabel: 'Discuss an internal tool',
    problem: 'Writing the first set of unit tests is often repetitive, especially when the relevant behavior is spread across existing source files.',
    built: 'I’m exploring a tool that passes source context to a local model through Ollama and drafts test scenarios for review.',
    proof: 'This project is described in my résumé. This page records its purpose and current scope.',
    limits: 'In development. Generated tests still need review, and model quality and time savings have not been measured.',
  },
  {
    slug: 'wedding-website', avatar: 'design', title: 'Wedding website', category: 'Event design', status: 'Personal event design',
    summary: 'A mobile-friendly event microsite that brought the schedule and gallery together.',
    inquiryLabel: 'Discuss an event website',
    problem: 'Wedding guests needed a simple place to find event details and revisit shared moments.',
    built: 'I built a family wedding site with a clear reading order for the event sections and gallery.',
    proof: 'This case study describes the layout and purpose of the site.',
    limits: 'A personal project. The original and family images are shared privately.',
  },
]

export const services = [

  {
    title: 'Business websites', audience: 'For small teams launching or replacing a site.',
    deliverable: 'A responsive website that explains what you offer and gives visitors a clear way to get in touch.',
    project: 'dentalist', example: 'See the Dentalist landing page',
  },
  {
    title: 'Custom React apps', audience: 'For teams that have outgrown a spreadsheet or manual process.',
    deliverable: 'A focused React app for the workflow, such as an order builder, internal form or dashboard.',
    project: 'sipfinity', example: 'See the Sipfinity ordering prototype',
  },
  {
    title: 'Improvements to existing React apps', audience: 'For teams with a working app and a feature that needs attention.',
    deliverable: 'A scoped fix or improvement, such as consolidating form logic, untangling a screen or fixing a performance issue.',
    project: 'formx', example: 'See the FormX engineering work',
  },
  {title:'AI integration and automation',audience:'For teams testing a focused AI-assisted workflow.',deliverable:'LLM integrations, guided prompts, and automation prototypes with a defined scope and validation.',project:'local-test-lab',example:'Explore my AI tooling'},
  {title:'UI and UX design',audience:'For teams shaping a usable product interface.',deliverable:'Dashboard layouts, reusable design patterns, interactive prototypes, and accessible user flows.',project:'journalist-beta',example:'See Journalist Beta'},
  {title:'Product and creative consulting',audience:'For founders turning an idea into a first release.',deliverable:'MVP scope, feature priorities, user flows, and product storytelling.',project:'node-hub',example:'Explore Node Hub'},

]

export const caseUrl = (slug: string) => '/work/' + slug

const referenceProjects: readonly Project[] = [
  {
    "slug": "formx",
    "title": "FormX — Schema-driven React form engine",
    "category": "Engineering",
    "status": "Open-source engineering",
    "summary": "A React and TypeScript form engine for dynamic fields, dependent rules, and complex form workflows.",
    "problem": "A React and TypeScript form engine for dynamic fields, dependent rules, and complex form workflows.",
    "built": "Author & Core Maintainer. Work includes ✓, Dynamic Field Schemas, ✓, Dependency-Tracked Recalculation, ✓, Conditional Rule Evaluation, ✓, Type-Safe Engine API.",
    "proof": "This case covers ✓, Dynamic Field Schemas, ✓, Dependency-Tracked Recalculation, ✓, Conditional Rule Evaluation, ✓, Type-Safe Engine API.",
    "limits": "Open-source engineering.",
    "inquiryLabel": "Discuss a similar project",
    "link": {
      "url": "https://github.com/Renganathan21/formex",
      "label": "Open project source"
    }
  },
  {
    "slug": "pipeline-builder",
    "title": "Pipeline Builder",
    "category": "Enterprise",
    "status": "Production",
    "summary": "Enterprise visual pipeline designer allowing teams to orchestrate, configure, and monitor workflow integration pipelines with logic mapping.",
    "problem": "Enterprise visual pipeline designer allowing teams to orchestrate, configure, and monitor workflow integration pipelines with logic mapping.",
    "built": "Lead Frontend Engineer. Work includes ✓, Visual Node Drag & Drop, ✓, Dynamic Validation Schema, ✓, Conditional Flow Routing, ✓, Realtime State Visualization.",
    "proof": "This case covers ✓, Visual Node Drag & Drop, ✓, Dynamic Validation Schema, ✓, Conditional Flow Routing, ✓, Realtime State Visualization.",
    "limits": "Production.",
    "inquiryLabel": "Discuss a similar project"
  },
  {
    "slug": "node-hub",
    "title": "Node Hub",
    "category": "Personal",
    "status": "Active build",
    "summary": "Relationship-first group task and expense tracker. Organizes collaboration around trusted personal nodes and shared networks with built-in proof-of-action confirmation.",
    "problem": "Relationship-first group task and expense tracker. Organizes collaboration around trusted personal nodes and shared networks with built-in proof-of-action confirmation.",
    "built": "Creator & Full-Stack Builder. Work includes ✓, Trusted Node Connections, ✓, Evidence-Scoped Comments, ✓, Multi-Stage Modules & Deadlines, ✓, Group Spend Analytics.",
    "proof": "This case covers ✓, Trusted Node Connections, ✓, Evidence-Scoped Comments, ✓, Multi-Stage Modules & Deadlines, ✓, Group Spend Analytics.",
    "limits": "Active build.",
    "inquiryLabel": "Discuss a similar project"
  },
  {
    "slug": "release-tracker",
    "title": "Organization Release & Issue Tracker",
    "category": "Enterprise",
    "status": "Private repo · organization tool",
    "summary": "All-in-one organization issue tracker and release governance platform with RBAC approvals across testing, config, QA, development, and DevOps teams.",
    "problem": "All-in-one organization issue tracker and release governance platform with RBAC approvals across testing, config, QA, development, and DevOps teams.",
    "built": "Full-Stack & Workflow Architect. Work includes ✓, QA Lead & Dev Lead Approval Gates, ✓, Environment Promotion & Test Status Feedback, ✓, Automated Release Notes for DevOps Handoff, ✓, Code Revert & Cross-Feature Conflict Detection.",
    "proof": "This case covers ✓, QA Lead & Dev Lead Approval Gates, ✓, Environment Promotion & Test Status Feedback, ✓, Automated Release Notes for DevOps Handoff, ✓, Code Revert & Cross-Feature Conflict Detection.",
    "limits": "Private repo · organization tool.",
    "inquiryLabel": "Discuss a similar project"
  },
  {
    "slug": "friends-chat",
    "title": "Friends Chat App",
    "category": "Engineering",
    "status": "Full-stack mern web app",
    "summary": "A MERN stack real-time messaging web application where users can create group chats, message friends, and share files.",
    "problem": "A MERN stack real-time messaging web application where users can create group chats, message friends, and share files.",
    "built": "Full-Stack Developer. Work includes ✓, Group Chat Creation, ✓, Real-Time Messaging, ✓, File Upload & Sharing, ✓, JWT Authentication.",
    "proof": "This case covers ✓, Group Chat Creation, ✓, Real-Time Messaging, ✓, File Upload & Sharing, ✓, JWT Authentication.",
    "limits": "Full-stack mern web app.",
    "inquiryLabel": "Discuss a similar project",
    "link": {
      "url": "https://github.com/Renganathan21/friends-chat-app",
      "label": "Open project source"
    }
  },
  {
    "slug": "5d-solutions",
    "title": "5D Solutions / EZIRA",
    "category": "Client & Agency",
    "status": "Client website",
    "summary": "Built a client website that brings the agency’s services, selected work, and project inquiries into one place. The inquiry form lets prospective clients specify a service, budget range, and project brief.",
    "problem": "Built a client website that brings the agency’s services, selected work, and project inquiries into one place. The inquiry form lets prospective clients specify a service, budget range, and project brief.",
    "built": "Frontend Developer. Work includes ✓, Services & Selected Work Showcase, ✓, Service & Budget-Range Inquiry Form, ✓, Responsive Client Navigation.",
    "proof": "This case covers ✓, Services & Selected Work Showcase, ✓, Service & Budget-Range Inquiry Form, ✓, Responsive Client Navigation.",
    "limits": "Client website.",
    "inquiryLabel": "Discuss a similar project",
    "link": {
      "url": "https://github.com/Renganathan21/5D-Solutions",
      "label": "Open project source"
    }
  },
  {
    "slug": "journalist-beta",
    "title": "Journalist Beta",
    "category": "Client & Agency",
    "status": "Client website · editorial portfolio",
    "summary": "Built a portfolio website for a journalist, with dedicated sections for articles, interviews, and career history. Readers can browse work through a categorized archive or open an individual story, with light, dark, and reader modes available.",
    "problem": "Built a portfolio website for a journalist, with dedicated sections for articles, interviews, and career history. Readers can browse work through a categorized archive or open an individual story, with light, dark, and reader modes available.",
    "built": "Frontend Developer. Work includes ✓, Articles, Interviews & Career History, ✓, Categorized Story Archive, ✓, Light, Dark & Reader Modes.",
    "proof": "This case covers ✓, Articles, Interviews & Career History, ✓, Categorized Story Archive, ✓, Light, Dark & Reader Modes.",
    "limits": "Client website · editorial portfolio.",
    "inquiryLabel": "Discuss a similar project",
    "link": {
      "url": "https://journalist-beta.vercel.app/",
      "label": "Open original project"
    }
  },
  {
    "slug": "sipfinity",
    "title": "Sipfinity — Custom ordering experience",
    "category": "Client & Agency",
    "status": "Interactive web app demo",
    "summary": "A juice-shop ordering experience where customers can mix their own drink from available ingredients and see an order summary.",
    "problem": "A juice-shop ordering experience where customers can mix their own drink from available ingredients and see an order summary.",
    "built": "Frontend & Interactive UI. Work includes ✓, Ingredient Mixer, ✓, On-Screen Order Summary, ✓, Responsive Ordering UI.",
    "proof": "This case covers ✓, Ingredient Mixer, ✓, On-Screen Order Summary, ✓, Responsive Ordering UI.",
    "limits": "Interactive web app demo.",
    "inquiryLabel": "Discuss a similar project",
    "link": {
      "url": "https://sipfinity.netlify.app/",
      "label": "Open original project"
    }
  },
  {
    "slug": "story-forge",
    "title": "Story Forge — AI story generator interface",
    "category": "Client & Agency",
    "status": "Client prototype · ui only",
    "summary": "A prototype for turning a short idea into a story. The interface lets a user describe the idea, shape the characters, and choose a genre.",
    "problem": "A prototype for turning a short idea into a story. The interface lets a user describe the idea, shape the characters, and choose a genre.",
    "built": "UI Design & React Build. Work includes ✓, Idea Prompt Input, ✓, Character Shaping Controls, ✓, Genre Selection Flow.",
    "proof": "This case covers ✓, Idea Prompt Input, ✓, Character Shaping Controls, ✓, Genre Selection Flow.",
    "limits": "Client prototype · ui only.",
    "inquiryLabel": "Discuss a similar project",
    "link": {
      "url": "https://epic-story-force.netlify.app/",
      "label": "Open original project"
    }
  },
  {
    "slug": "invoice-app",
    "title": "Invoice App",
    "category": "Engineering",
    "status": "React utility build",
    "summary": "A React app for creating customized invoices with business details, client information, and itemized charges.",
    "problem": "A React app for creating customized invoices with business details, client information, and itemized charges.",
    "built": "Frontend Developer. Work includes ✓, Custom Business Details, ✓, Client Information Fields, ✓, Itemized Charges Entry.",
    "proof": "This case covers ✓, Custom Business Details, ✓, Client Information Fields, ✓, Itemized Charges Entry.",
    "limits": "React utility build.",
    "inquiryLabel": "Discuss a similar project"
  },
  {
    "slug": "rackethub",
    "title": "RacketHub",
    "category": "Personal",
    "status": "Completed (phase 1)",
    "summary": "Racket sports portal delivering live scoring, match-by-match analytical tracking, 9-zone court heatmap diagnostics, and performance timelines.",
    "problem": "Racket sports portal delivering live scoring, match-by-match analytical tracking, 9-zone court heatmap diagnostics, and performance timelines.",
    "built": "Lead Developer. Work includes ✓, Match Scoring & Sync, ✓, Shot Event Analytics, ✓, 9-Zone Court Heatmap, ✓, Quick Result Logger.",
    "proof": "This case covers ✓, Match Scoring & Sync, ✓, Shot Event Analytics, ✓, 9-Zone Court Heatmap, ✓, Quick Result Logger.",
    "limits": "Completed (phase 1).",
    "inquiryLabel": "Discuss a similar project"
  },
  {
    "slug": "enterprise-core-ui",
    "title": "Enterprise Core UI",
    "category": "Enterprise",
    "status": "Production",
    "summary": "High-performance enterprise portal focused on customizable business modules and responsive UI systems.",
    "problem": "High-performance enterprise portal focused on customizable business modules and responsive UI systems.",
    "built": "Lead Frontend Engineer. Work includes ✓, Dynamic Forms, ✓, Process Visualizer, ✓, Role Based Access, ✓, Analytics Dashboard, ✓, Configurable Modules, ✓, Responsive UI.",
    "proof": "This case covers ✓, Dynamic Forms, ✓, Process Visualizer, ✓, Role Based Access, ✓, Analytics Dashboard, ✓, Configurable Modules, ✓, Responsive UI.",
    "limits": "Production.",
    "inquiryLabel": "Discuss a similar project"
  },
  {
    "slug": "flow-designer",
    "title": "Interactive Flow Designer",
    "category": "Enterprise",
    "status": "Production",
    "summary": "Visual canvas designer for interactive automation flow orchestration.",
    "problem": "Visual canvas designer for interactive automation flow orchestration.",
    "built": "Frontend Engineer. Work includes ✓, Node Editor, ✓, Flow Automation, ✓, Conditional Logic, ✓, Drag & Drop.",
    "proof": "This case covers ✓, Node Editor, ✓, Flow Automation, ✓, Conditional Logic, ✓, Drag & Drop.",
    "limits": "Production.",
    "inquiryLabel": "Discuss a similar project"
  },
  {
    "slug": "crypto-dashboard",
    "title": "Crypto Dashboard",
    "category": "Personal",
    "status": "Completed",
    "summary": "Cryptocurrency market interface with TradingView chart widgets and responsive layout.",
    "problem": "Cryptocurrency market interface with TradingView chart widgets and responsive layout.",
    "built": "Frontend Developer. Work includes ✓, Market Watchlist, ✓, Trading Charts, ✓, Dark Mode, ✓, Responsive Design.",
    "proof": "This case covers ✓, Market Watchlist, ✓, Trading Charts, ✓, Dark Mode, ✓, Responsive Design.",
    "limits": "Completed.",
    "inquiryLabel": "Discuss a similar project"
  }
]

export const projects: readonly Project[] = [...referenceProjects.map(item => {
  const existing = existingProjects.find(project => project.slug === item.slug)
  return existing ? { ...existing, summary: item.summary, built: item.built } : item
}), ...existingProjects.filter(item => !referenceProjects.some(project => project.slug === item.slug))]
export const featuredProjects = projects.slice(0, 14)
