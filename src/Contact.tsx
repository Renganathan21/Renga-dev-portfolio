import { ArrowUpRight, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { JourneyDock } from './HeroArt'
import { email, projects } from './projects'

export function Contact() {
  const { search } = useLocation()
  const slug = new URLSearchParams(search).get('project')
  const project = projects.find(item => item.slug === slug)
  const [goal, setGoal] = useState('')
  const [timing, setTiming] = useState('')
  const [site, setSite] = useState('')
  const [feedback, setFeedback] = useState('')
  const [manualCopy, setManualCopy] = useState(false)
  const subject = project ? 'Project inquiry inspired by ' + project.title : 'Project inquiry'
  const brief = [
    'Hi Renga,', '',
    ...(project ? ['I saw your ' + project.title + ' work and would like to discuss a similar project.', ''] : []),
    'Project goal: ' + goal.trim(), 'Rough timing: ' + timing.trim(),
    ...(site.trim() ? ['Existing site or app: ' + site.trim()] : []),
  ].join('\n')
  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief)
      setFeedback('Brief copied.')
      setManualCopy(false)
    } catch {
      setManualCopy(true)
      setFeedback('Select and copy your brief below.')
    }
  }
  return <section className="contact" id="contact"><div className="wrap contact-layout">
    <div><p className="eyebrow">Contact</p><h2 tabIndex={-1}>What are you<br /><em>building next?</em></h2>
      <a className="contact-address" href={'mailto:' + email}>{email}</a>
    </div>
    <div className="contact-copy">
      {project && <p className="contact-context">Project reference · <strong>{project.title}</strong></p>}
      <div className="brief-fields" onChange={() => setFeedback('')}>
        <label>What would you like to build?<textarea rows={2} value={goal} maxLength={1000} onChange={e => setGoal(e.target.value)} /></label>
        <label>Rough timing<input value={timing} maxLength={120} onChange={e => setTiming(e.target.value)} /></label>
        <label>Existing site <span>(optional)</span><input type="url" value={site} maxLength={400} onChange={e => setSite(e.target.value)} /></label>
      </div>
      <div className="contact-actions"><a className="button primary" href={'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(brief)}><Mail size={16} aria-hidden="true" /> Open email draft <ArrowUpRight size={16} aria-hidden="true" /></a>
        <button className="text-link" type="button" onClick={copyBrief}><Copy size={15} aria-hidden="true" /> Copy brief</button></div>
      <p className="copy-feedback" role="status">{feedback}</p>
      {manualCopy && <textarea aria-label="Your project brief" readOnly value={brief} onFocus={e => e.currentTarget.select()} />}
    </div>
    <JourneyDock name="contact" />
  </div></section>
}
