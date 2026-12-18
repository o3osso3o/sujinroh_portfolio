import { useLayoutEffect, useRef } from 'react'
import Hero from '../Hero/Hero'
import About from '../About/About'
import { create_card_timeline, get_card_index } from './scroll_timeline'
import './HeroAbout.css'

export default function HeroAbout() {
  const sequence_ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const sequence = sequence_ref.current!
    const visual = sequence.querySelector<HTMLElement>('.hero_visual')!
    const intro = sequence.querySelector<HTMLElement>('.about_intro_hold')!
    const profile = sequence.querySelector<HTMLElement>('.about_profile_grid')!
    const columns = Array.from(profile.querySelectorAll<HTMLElement>('.about_column'))
    const all_cards = [intro, profile, ...columns]
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const narrow = window.matchMedia('(max-width: 64rem)')
    let cards: HTMLElement[] = []
    let current_card = -2
    let animation: Animation | null = null
    let frame = 0
    let needs_measure = true
    let enabled = false
    let timeline = create_card_timeline(window.innerHeight, 2)

    function reset_cards() {
      animation?.cancel()
      animation = null
      current_card = -2
      all_cards.forEach((card) => {
        card.inert = false
        card.removeAttribute('aria-hidden')
        card.classList.remove('about_scroll_card', 'about_card_active')
        card.style.removeProperty('--about_card_scale')
      })
    }

    function measure() {
      reset_cards()
      const height = window.innerHeight
      enabled = !motion.matches && height >= 500
      sequence.dataset.scrollEnabled = String(enabled)
      if (!enabled) return
      cards = narrow.matches ? [intro, ...columns] : [intro, profile]
      cards.forEach((card) => card.classList.add('about_scroll_card'))
      timeline = create_card_timeline(height, cards.length)
      sequence.style.setProperty('--track_height', `${timeline.track_height}px`)
      sequence.style.setProperty('--about_start', `${timeline.intro_start}px`)
      // Keep the full-size Hero for the introduction; shrink only for profile cards.
      const scale = Math.min(0.55, height * 0.25 / Math.max(1, visual.offsetHeight))
      const pinned_top = Math.max(24, height * 0.05)
      const initial_top = (height - visual.offsetHeight) / 2
      sequence.style.setProperty('--hero_pinned_y', `${pinned_top - initial_top}px`)
      sequence.style.setProperty('--hero_pinned_scale', String(scale))
      const intro_top = pinned_top + visual.offsetHeight + 32
      const profile_top = pinned_top + visual.offsetHeight * scale + 32
      sequence.style.setProperty('--intro_card_top', `${intro_top}px`)
      sequence.style.setProperty('--profile_card_top', `${profile_top}px`)
      cards.forEach((card, index) => {
        const available_height = height - (index === 0 ? intro_top : profile_top) - 48
        const fit = Math.max(0.1, Math.min(1, available_height / Math.max(1, card.offsetHeight)))
        card.style.setProperty('--about_card_scale', String(fit))
      })
    }

    function update() {
      frame = 0
      if (needs_measure) {
        measure()
        needs_measure = false
      }
      if (!enabled) return
      const distance = -sequence.getBoundingClientRect().top
      const next_card = get_card_index(timeline, distance)
      sequence.dataset.heroPinned = String(distance >= timeline.pin_start)
      sequence.dataset.heroCompact = String(next_card >= 1)
      if (next_card === current_card) return
      animation?.cancel()
      current_card = next_card
      cards.forEach((card, index) => {
        const active = index === next_card
        card.inert = !active
        card.setAttribute('aria-hidden', String(!active))
        card.classList.toggle('about_card_active', active)
      })
      if (next_card >= 0) {
        animation = cards[next_card].animate([
          { opacity: 0, translate: '0 80px' },
          { opacity: 1, translate: '0 0' },
        ], { duration: 550, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' })
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    function schedule_measure() {
      needs_measure = true
      schedule()
    }
    const observer = new ResizeObserver(schedule_measure)
    observer.observe(visual)
    observer.observe(intro)
    observer.observe(profile)
    columns.forEach((column) => observer.observe(column))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule_measure)
    motion.addEventListener('change', schedule_measure)
    narrow.addEventListener('change', schedule_measure)
    update()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      reset_cards()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule_measure)
      motion.removeEventListener('change', schedule_measure)
      narrow.removeEventListener('change', schedule_measure)
    }
  }, [])

  return (
    <div id="home" className="hero_about_sequence" ref={sequence_ref}>
      <span id="about" className="hero_about_anchor" aria-hidden="true" />
      <div className="hero_about_stage">
        <div className="hero_viewport"><Hero /></div>
        <About />
      </div>
    </div>
  )
}
