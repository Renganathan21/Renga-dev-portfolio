import { ArrowUpRight } from 'lucide-react'
import { JourneyDock } from './HeroArt'

import { Link } from 'react-router-dom'

export function Writing() {
  return <section className="writing" id="writing" aria-labelledby="writing-title">
    <div className="wrap writing-layout">
      <div className="writing-copy">
        <p className="eyebrow">Writing</p>
        <h2 id="writing-title" tabIndex={-1}>Away from the screen,<br /><em>I write fiction.</em></h2>
        <h3><cite>When We Meet Again</cite></h3>
        <p>My contemporary Indian romance follows two people who choose to part under family and financial pressure, then meet again at a wedding with unfinished conversations between them.</p>
        <Link className="text-link" to="/writing">Read about the book <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
      <BookCover />
      <JourneyDock name="writing" />
    </div>
  </section>
}

export function BookCover() {
  return <figure className="book-scene">
        <div className="book-stage"><img src="/media/when-we-meet-again.webp" alt="Cover of When We Meet Again by Renga Nathan" width="337" height="477" loading="lazy" /></div>
        <figcaption>When We Meet Again · English paperback</figcaption>
      </figure>
}
