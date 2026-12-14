import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { caseUrl, projects, featuredProjects, type Project } from './projects'
import { JourneyDock } from './HeroArt'

const featured = featuredProjects

export function ProjectPreview({ project }: { project: Project }) {
  if (!project.media) return null
  return <figure className={'project-preview project-preview--' + project.slug}>
    <div className="preview-screen"><img src={project.media.src} alt={project.media.alt} width={project.media.width} height={project.media.height} loading="lazy" /></div>
    <figcaption>{project.media.caption}</figcaption>
  </figure>
}

export function ProjectFacts({ project }: { project: Project }) {
  return <dl className="project-facts">
    <div><dt>Problem</dt><dd>{project.problem}</dd></div>
    <div><dt>My role</dt><dd>{project.built}</dd></div>
    <div><dt>What you can see</dt><dd>{project.proof}</dd></div>
    <div><dt>Project status</dt><dd>{project.limits}</dd></div>
  </dl>
}

export function ProjectLink({ project }: { project: Project }) {
  if (!project.link) return null
  return <a className="text-link" href={project.link.url} target="_blank" rel="noreferrer">{project.link.label} <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
}

function ProjectIndex({ initial }: { initial: Project }) {
  const [project, setProject] = useState(initial)
  const tablist = useRef<HTMLDivElement>(null)
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowLeft: index - 1, ArrowRight: index + 1,
      Home: 0, End: featured.length - 1,
    }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = (keys[event.key] + featured.length) % featured.length
    setProject(featured[next])
    tablist.current?.querySelectorAll('button')[next].focus()
  }
  return <>
    <div ref={tablist} className="project-tabs" role="tablist" aria-label="Choose a project">
      {featured.map((item, index) => <button type="button" role="tab" key={item.slug}
        id={'tab-' + item.slug} aria-selected={item === project} aria-controls={'project-' + item.slug}
        tabIndex={item === project ? 0 : -1} onClick={() => setProject(item)} onKeyDown={event => navigate(event, index)}>
        {item.title} <ArrowRight size={16} aria-hidden="true" />
      </button>)}
    </div>
    {featured.map(item => <article key={item.slug} id={'project-' + item.slug} role="tabpanel"
      aria-labelledby={'tab-' + item.slug} hidden={item !== project} className="selected-project">
      <ProjectPreview project={item} />
      <div className="project-detail">
        <p className="eyebrow">{item.category}</p><h3 tabIndex={-1}>{item.title}</h3>
        <p className="project-summary">{item.summary}</p>
        <p className="project-status">{item.status}</p>
        <Link className="text-link" aria-label={'Read the ' + item.title + ' case study'} to={caseUrl(item.slug)}>Read case study <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </article>)}
  </>
}

export function Work() {
  const { hash, search } = useLocation()
  const slug = hash.startsWith('#project-') ? hash.slice(9) : new URLSearchParams(search).get('project')
  const initial = featured.find(item => item.slug === slug) ?? featured[0]
  return <section className="work wrap" id="work">
    <div className="work-heading dock-heading"><div><p className="eyebrow">Independent projects</p><h2 tabIndex={-1}>Selected <em>work.</em></h2></div><JourneyDock name="work" /></div>
    <ProjectIndex key={initial.slug} initial={initial} />
    <div className="more-work"><div className="dock-heading"><h3>More work</h3><JourneyDock name="archive" /></div>
      <ul>{projects.filter(item => !featured.includes(item)).map(item => <li key={item.slug}><Link to={caseUrl(item.slug)}><strong>{item.title}</strong><span>{item.status}</span><ArrowUpRight size={18} aria-hidden="true" /></Link></li>)}</ul>
    </div>
  </section>
}
