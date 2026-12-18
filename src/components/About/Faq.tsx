import { useEffect, useRef, useState } from 'react'
import './About.css'
import AboutSlideshow from './AboutSlideshow'
import { faq_items, faq_pending_answer } from '../../data/about'

export default function Faq() {
  const [open_id, set_open_id] = useState<string | null>(faq_items[0]?.id ?? null)
  const track_ref = useRef<HTMLDivElement>(null)
  const content_ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = track_ref.current!
    const content = content_ref.current!
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animation: Animation | null = null
    let entered = false
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        entered = false
        animation?.cancel()
        return
      }
      if (entered) return
      entered = true
      if (motion.matches) return
      animation?.cancel()
      animation = content.animate([
        { opacity: 0, transform: 'translateY(80px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ], { duration: 550, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' })
    }, { rootMargin: '0px 0px -15% 0px', threshold: 0 })
    function update_motion() {
      if (motion.matches) animation?.cancel()
    }
    observer.observe(track)
    motion.addEventListener('change', update_motion)
    return () => {
      observer.disconnect()
      animation?.cancel()
      motion.removeEventListener('change', update_motion)
    }
  }, [])

  return (
    <div className="about_faq_entry" ref={track_ref}>
    <div className="about_faq" ref={content_ref}>
      <AboutSlideshow />
      <div className="about_faq_shell">
      <section className="about_faq_content" aria-labelledby="about_faq_title">
        <h3 id="about_faq_title">FAQ</h3>
        <div className="about_faq_items">
          {faq_items.map((item) => {
            const is_open = open_id === item.id
            const button_id = `faq_button_${item.id}`
            const panel_id = `faq_panel_${item.id}`
            return (
              <div className="about_faq_item" key={item.id}>
                <h4>
                  <button id={button_id} type="button" aria-expanded={is_open} aria-controls={panel_id}
                    onClick={() => set_open_id(is_open ? null : item.id)}>
                    <span>{item.question}</span>
                    <span className="about_faq_indicator" aria-hidden="true">{is_open ? '−' : '+'}</span>
                  </button>
                </h4>
                <div id={panel_id} role="region" aria-labelledby={button_id} hidden={!is_open} className="about_faq_panel">
                  <p>{item.answer ?? faq_pending_answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>
      </div>
    </div>
    </div>
  )
}
