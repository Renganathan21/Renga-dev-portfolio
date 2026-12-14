import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { JourneyDock } from './HeroArt'
import './EngineeringCase.css'

export function EngineeringCase() {
  return <section className="engineering-case" id="engineering" aria-labelledby="engineering-heading">
    <div className="wrap">
      <header className="engineering-header">
        <JourneyDock name="engineering" />
        <div>
          <p className="eyebrow">Product leadership · Vivant360</p>
          <h2 id="engineering-heading" tabIndex={-1}>Leading an insurance product’s frontend.</h2>
        </div>
        <p className="engineering-intro">I led a team of 10 frontend engineers at Vivant360, setting technical direction and delivering features across automation, workflows, and AI for enterprise insurance.</p>
      </header>

      <div className="engineering-areas">
        <article>
          <h3>Automation and workflows</h3>
          <p>I helped turn insurance processes into software that teams could use day to day. My work included an interactive process designer, reusable workflow components, and connecting frontend actions to backend services.</p>
        </article>
        <article>
          <h3>AI and retrieval-augmented generation</h3>
          <p>I’ve built retrieval-augmented generation (RAG) workflows that pull relevant source material into the model’s context before it drafts a response. On the insurance product, I contributed to AI-assisted conversations, document extraction, and Arabic translation.</p>
        </article>
      </div>
      <Link className="text-link engineering-link" to="/product">Explore the product work <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </div>
  </section>
}
