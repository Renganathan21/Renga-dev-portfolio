import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { caseUrl, projects, featuredProjects, services } from './projects'
import { ProjectFacts, ProjectLink, ProjectPreview, Work } from './Work'
import { HeroArt, JourneyDock } from './HeroArt'
import { EngineeringCase } from './EngineeringCase'
import { Writing } from './Writing'
import { ExperiencePage, ProductPage, WritingPage } from './DetailPages'
import { RouteHeader } from './RouteHeader'
import { Contact } from './Contact'
import './App.css'
import './Studio.css'
import { Theme } from './Theme'

const pageTitle = 'Renga Nathan | Frontend Lead & Writer'

const detailTitles: ReadonlyMap<string, string> = new Map([
  ['/product', 'Product leadership'],
  ['/experience', 'Experience'],
  ['/writing', 'When We Meet Again'],
])

function Header() {
  const { pathname, hash } = useLocation()
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const current = pathname + hash
  const pages = [['/#work', 'Work'], ['/product', 'Product'], ['/experience', 'Experience'], ['/writing', 'Writing'], ['/#contact', 'Contact']]
  return <header className="site-header"><div className="wrap header-inner">
    <Link className="identity" to="/"><span className="monogram" aria-hidden="true">RN</span><span>Renga Nathan</span></Link>
    <div className="navigation" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false) }}
      onKeyDown={event => { if (event.key === 'Escape' && expanded) { setExpanded(false); toggle.current?.focus() } }}>
      <button ref={toggle} type="button" className="nav-toggle" aria-expanded={expanded} aria-controls="primary-menu" onClick={() => setExpanded(!expanded)}>
        Menu {expanded ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
      </button>
      <nav id="primary-menu" aria-label="Main navigation" data-expanded={expanded}>
        {pages.map(([to, label]) => <Link key={to} className={label === 'Contact' ? 'nav-contact' : undefined}
          aria-current={current === to ? 'location' : undefined} to={to} onClick={() => setExpanded(false)}>
          {label}{label === 'Contact' && <ArrowUpRight size={14} aria-hidden="true" />}
        </Link>)}
      </nav>
    </div>
    <Theme />
  </div></header>
}

function Home() {
  return <>
    <section className="hero" aria-labelledby="home-title"><div className="wrap hero-layout">
      <div className="hero-copy">
        <div className="hero-byline"><img src="/media/renga-nathan.webp" width="44" height="44" alt="Portrait of Renga Nathan" /><div><strong>Frontend lead at Vivant360</strong><span>Tamil Nadu, India</span></div></div>
        <h1 id="home-title">I build business<br />websites and<br /><em>React applications.</em></h1>
        <p className="hero-intro">I’m Renga Nathan, a frontend lead. I help small teams launch a website, improve an existing React app, or build a tool around a workflow they’ve outgrown.</p>
        <div className="actions">
          <Link className="button primary" to="#contact">Discuss your project <ArrowUpRight size={18} aria-hidden="true" /></Link>
          <Link className="text-link hero-link" to="#work">See selected work <ArrowDown size={16} aria-hidden="true" /></Link>
        </div>
      </div>
      <HeroArt />
    </div></section>

    <Work />
    <EngineeringCase />

    <section className="services wrap" id="services">
      <div className="section-heading dock-heading"><div><p className="eyebrow">Services</p><h2 tabIndex={-1}>How I can help</h2></div><JourneyDock name="services" /></div>
      <div className="service-list">{services.map(service =>
        <article key={service.project}>
          <div><h3>{service.title}</h3><p className="service-audience">{service.audience}</p></div>
          <p>{service.deliverable}</p>
          <Link className="text-link" to={caseUrl(service.project)}>{service.example} <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </article>
      )}</div>
    </section>

    <section className="about" id="about"><div className="wrap">
      <div className="about-layout">
        <figure className="portrait">
          <img src="/media/renga-nathan.webp" alt="Renga Nathan" width="400" height="400" loading="lazy" />
          <figcaption>Renga Nathan · Tamil Nadu, India</figcaption>
        </figure>
        <div className="about-copy">
          <p className="eyebrow accent-text">About</p><h2 tabIndex={-1}>Work directly with me.</h2>
          <p className="section-lead">I lead a team of 10 frontend engineers at Vivant360 Software Services.</p>
          <p>My role spans code review, mentoring and production support. On a client engagement in Dubai, I supported a live product onsite and worked with stakeholders to prioritize fixes.</p>
          <p>I received Vivant360’s Rising Star Award and am pursuing an MBA in Product Management at Alagappa University.</p><Link className="text-link" to="/experience">More about my experience <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="process">
        <div className="dock-heading"><h3>How we work together</h3><JourneyDock name="handover" /></div>
        <ol>
          <li><strong>Agree on scope</strong><p>We pick the problem to solve and decide what a useful first version includes.</p></li>
          <li><strong>Review it early</strong><p>You try a working preview before we finalize the details.</p></li>
          <li><strong>Hand it over</strong><p>You get the source code and the setup notes your team needs to keep it running.</p></li>
        </ol>
      </div>
    </div></section>
    <Writing />
    <Contact />
  </>
}

function Missing() {
  return <section className="wrap case-study">
    <RouteHeader back="/" backLabel="Back to home" label="404" title="Page not found" pose="guide" intro="Explore the project index to find the work you’re looking for." />
    <Link className="button primary" to="/#work">See selected work <ArrowUpRight size={16} aria-hidden="true" /></Link>
  </section>
}

function CaseStudy() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <Missing />
  return <article className="case-study wrap">
    <RouteHeader
      back={featuredProjects.includes(project) ? '/#project-' + project.slug : '/#work'}
      backLabel="Selected work"
      label={project.category + ' · ' + project.status}
      title={project.title}
      intro={project.summary}
      pose={project.avatar ?? 'build'}
    />
    <div className={'case-layout' + (project.media ? ' has-preview' : '')}>
      {project.media && <ProjectPreview project={project} />}
      <div>
        <ProjectFacts project={project} />
        <div className="project-links">
          <ProjectLink project={project} />
          {project.slug === 'formx' && <a className="text-link" href="https://github.com/Renganathan21/formex/tree/main/tools/perf-bench/results" target="_blank" rel="noreferrer">See benchmark artifacts <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
        </div>
      </div>
    </div>
    <Link className="button primary" to={'/?project=' + project.slug + '#contact'}>{project.inquiryLabel} <ArrowUpRight size={16} aria-hidden="true" /></Link>
  </article>
}

function App() {
  const { pathname, hash, search } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/$/, '') || '/'
    const title = detailTitles.get(path) ?? projects.find(item => caseUrl(item.slug) === path)?.title
    document.title = path === '/' ? pageTitle : (title ?? 'Page not found') + ' | Renga Nathan'
    if (hash) {
      const previousSelection = hash === '#work' ? new URLSearchParams(search).get('project') : null
      const targetId = hash === '#inquiry' ? 'contact' : hash.slice(1)
      const projectTarget = previousSelection && document.getElementById('project-' + previousSelection)
      const target = projectTarget || document.getElementById(targetId)
      target?.scrollIntoView()
      const heading = target?.querySelector<HTMLElement>('h2, h3')
      if (heading) heading.focus({ preventScroll: true })
    } else {
      window.scrollTo(0, 0)
      if (pathname !== '/') document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [pathname, hash, search])

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1}><Routes><Route path="/" element={<Home />} /><Route path="/product" element={<ProductPage />} /><Route path="/experience" element={<ExperiencePage />} /><Route path="/writing" element={<WritingPage />} /><Route path="/work/:slug" element={<CaseStudy />} /><Route path="*" element={<Missing />} /></Routes></main>
    <footer className="site-footer"><div className="wrap"><Link to="/">Renga Nathan</Link><Link to="/experience">Experience <ArrowUpRight size={15} aria-hidden="true" /></Link></div></footer>
  </>
}

export default App
