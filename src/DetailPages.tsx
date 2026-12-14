import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BookCover } from './Writing'
import { RouteHeader, type AvatarPose } from './RouteHeader'

function DetailPage({ back, label, title, intro, pose, children }: {
  back: string
  label: string
  title: string
  intro: string
  pose: AvatarPose
  children: ReactNode
}) {
  return <article className="case-study wrap detail-page">
    <RouteHeader back={back} label={label} title={title} intro={intro} pose={pose} />
    {children}
  </article>
}

export function ProductPage() {
  return <DetailPage back="/#engineering" label="Vivant360 · Enterprise insurance" title="Product leadership" intro="I led frontend delivery for an enterprise insurance product at Vivant360. My work covered automation, visual workflows, and AI-assisted features." pose="build">
    <div className="detail-sections">
      <section><h2>Automation and workflows</h2><p>I worked on an interactive process designer that made steps and their dependencies visible. I built reusable workflow components and connected frontend actions to backend services so people could work through a process in the product.</p></section>
      <section><h2>Building with RAG</h2><p>I’ve built retrieval-augmented generation (RAG) workflows. When someone asks a question, the system looks up relevant passages and gives them to the model alongside the question. A team can use its own documents as the starting point for an answer.</p><p>My AI work on the insurance product also included AI-assisted conversations, document extraction, and Arabic translation. I helped connect these capabilities to the screens people used in their day-to-day work.</p></section>
    </div>
    <Link className="text-link" to="/experience">Read about my role and career <ArrowUpRight size={16} aria-hidden="true" /></Link>
  </DetailPage>
}

export function ExperiencePage() {
  return <DetailPage back="/#about" label="Career" title="Experience" intro="I lead frontend engineering at Vivant360 Software Services, where I work across product delivery, team leadership, and production support." pose="mentor">
    <div className="detail-sections">
      <section><h2>Frontend Team Lead</h2><p>I lead a team of 10 frontend engineers. I help set technical direction, review code, mentor teammates, and plan delivery. I also work directly on React and TypeScript interfaces and their integrations with backend services.</p><Link className="text-link" to="/product">Explore my product work <ArrowUpRight size={16} aria-hidden="true" /></Link></section>
      <section><h2>Onsite client delivery</h2><p>During an onsite engagement in Dubai, I supported a live product, resolved production issues, and worked with stakeholders to decide which fixes needed attention first.</p></section>
      <section><h2>Technical focus</h2><p>My core stack is React, TypeScript, Node.js, and API integration. I work across interface design, backend services, role-based user flows, and AI-assisted automation. I joined Vivant360 in June 2023 and work with product and QA teams to guide features through delivery.</p></section><section><h2>Education and recognition</h2><p>I received Vivant360’s Rising Star Award. I’m pursuing an MBA in Product Management at Alagappa University and hold a BSc in Computer Science from St. Xavier’s Autonomous College.</p></section>
    </div>
    <Link className="text-link" to="/#work">See my independent projects <ArrowUpRight size={16} aria-hidden="true" /></Link>
  </DetailPage>
}

export function WritingPage() {
  return <DetailPage back="/#writing" label="Fiction · Contemporary Indian romance" title="When We Meet Again" intro="I write fiction alongside engineering. When We Meet Again is my English-language novel about two people who choose to part, then find themselves face to face again at a wedding." pose="read">
    <div className="detail-book">
      <BookCover />
      <div className="detail-sections">
        <section><h2>About the story</h2><p>Financial uncertainty and family pressure pull Satish and Sara apart. When they meet again months later, the decisions they made to protect each other leave them with a question neither has answered: what do they owe the life they once planned together?</p></section>
        <section><h2>Stories in progress</h2><p>I?m writing Soulstone, a science-fantasy adventure exploring mysterious powers, civilizations, and humanity?s connection to the unknown. I?m also planning a sequel to When We Meet Again that continues the characters? emotional journey.</p></section><section><h2>English paperback</h2><p>The book is published in print. The publisher’s page includes a preview and ordering information.</p><a className="text-link" href="https://store.pothi.com/book/renga-nathan-when-we-meet-again/" target="_blank" rel="noreferrer">Publisher listing and print preview <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></section>
      </div>
    </div>
  </DetailPage>
}
