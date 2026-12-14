import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import './Theme.css'

export function Theme() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  function toggle() {
    const next = !dark
    setDark(next)
    document.documentElement.dataset.theme = next ? 'dark' : 'light'
    try { localStorage.setItem('portfolio-theme', next ? 'dark' : 'light') } catch { /* Optional storage. */ }
  }
  return <button className="theme-toggle" onClick={toggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>{dark ? <Sun size={19} /> : <Moon size={19} />}</button>
}
