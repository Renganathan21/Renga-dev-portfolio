import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import './RouteScene.css'

export type AvatarPose = 'guide' | 'build' | 'read' | 'order' | 'mentor' | 'design'

type RouteHeaderProps = {
  back: string
  backLabel?: string
  label: string
  title: string
  intro: string
  pose: AvatarPose
}

export function RouteHeader({ back, backLabel = 'Back to overview', label, title, intro, pose }: RouteHeaderProps) {
  return <header className={'route-heading route-heading--' + pose}>
    <Link className="text-link route-back" to={back}><ArrowLeft size={16} aria-hidden="true" />{backLabel}</Link>
    <p className="eyebrow route-kicker">{label}</p>
    <h1>{title}</h1>
    <p className="section-lead route-intro">{intro}</p>
    <div className="route-illustration" aria-hidden="true">
      <img key={title} src={'/avatar/' + pose + '.webp'} alt="" />
    </div>
  </header>
}
