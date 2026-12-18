import { useEffect, useRef } from 'react'
import { projects } from '../../data/projects'
import ProjectVisual from './ProjectVisual'
import ActionArrow from './ActionArrow'
import './Works.css'

export default function Works() {
  const section_ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = section_ref.current
    if (!section) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const projects = Array.from(section.querySelectorAll<HTMLElement>('.works_project'))
    let frame = 0
    let displayed_card = -1
    let entrance_animation: Animation | null = null

    function update() {
      frame = 0
      const viewport = window.innerHeight
      const distance = viewport * 1.25
      section!.style.setProperty('--works_track_height', `${viewport + projects.length * distance}px`)
      const bounds = section!.getBoundingClientRect()
      const entered = bounds.top <= viewport * 0.05 && bounds.bottom > 0
      const position = Math.max(0, -bounds.top) / distance
      const active = Math.min(projects.length - 1, Math.floor(position))

      projects.forEach((project, index) => {
        const article = project.querySelector<HTMLElement>('article')!
        // Fit the entire card without creating a second scroll container.
        const scale = Math.min(1, project.clientHeight / Math.max(1, article.offsetHeight))
        article.style.setProperty('--card_scale', String(scale))
        const selected = entered && index === active
        project.inert = !selected
        project.setAttribute('aria-hidden', String(!selected))
        project.style.visibility = selected ? 'visible' : 'hidden'
        project.dataset.active = String(selected)
      })

      const next_card = entered ? active : -1
      if (next_card !== displayed_card) {
        entrance_animation?.cancel()
        entrance_animation = null
        displayed_card = next_card
        if (next_card >= 0 && !motion.matches) {
          const card = projects[next_card]
          const list_top = card.parentElement!.getBoundingClientRect().top
          const offset = Math.max(0, viewport * 0.2 - list_top)
          entrance_animation = card.animate([
            { transform: `translateY(${offset}px)`, opacity: 0 },
            { transform: 'translateY(0)', opacity: 1 },
          ], { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' })
        }
      }
      if (motion.matches) entrance_animation?.cancel()
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    const observer = new ResizeObserver(schedule)
    projects.forEach((project) => observer.observe(project.querySelector('article')!))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', schedule)
    return () => {
      entrance_animation?.cancel()
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', schedule)
    }
  }, [])
  return (
    <section ref={section_ref} id="works" className="works_section" aria-labelledby="works_title">
      <div className="works_stage">
      <div className="works_heading_column">
        <h2 id="works_title" className="works_heading">WORK</h2>
      </div>
      <ol className="works_list">
        {[...projects].sort((a, b) => a.order - b.order).map((project) => (
          <li className="works_project" key={project.id}>
            <article aria-labelledby={`works_${project.id}_title`}>
              <div className="works_project_overview">
                <header className="works_project_intro">
                  <h3 id={`works_${project.id}_title`}>{project.name}</h3>
                  <p className="works_project_subtitle">{project.subtitle}</p>
                  <p className="works_project_description">{project.summary ?? project.description ?? '프로젝트 소개 준비 중입니다.'}</p>
                </header>
                <div className="works_media_reveal">
                <div className="works_project_media">
                  <ProjectVisual image={project.image ?? project.thumbnail} title={project.name} />
                  {project.id !== 'ad' && <div className="works_image_actions">
                    {[
                      { label: 'VIEW PROCESS', url: project.process_url },
                      { label: project.id === 'tot' ? 'VIEW PROTOTYPE' : 'VIEW LIVE', url: project.prototype_url ?? project.live_url ?? project.external_url },
                    ].map(({ label, url }) => url ? (
                      <a key={label} className={label === 'VIEW PROCESS' ? 'works_process_link' : 'works_live_link'} href={url} target="_blank" rel="noopener noreferrer"
                        aria-label={`${project.name} ${label}${project.prototype_url && label === 'VIEW LIVE' ? ' 프로토타입' : ''} (새 탭)`}>
                        {label}<ActionArrow />
                      </a>
                    ) : (
                      <button key={label} type="button" disabled>{label}<span className="works_action_pending">준비 중</span></button>
                    ))}
                  </div>}
                </div>
                {project.id === 'ad' && <div className="works_external_actions">
                  {[
                    { label: '72초 유튜브', url: project.external_url },
                    { label: '브랜딩 인스타그램', url: project.branding_url },
                  ].map(({ label, url }) => url ? (
                    <a key={label} href={url} target="_blank" rel="noopener noreferrer">
                      {label}<ActionArrow /><span className="visually_hidden"> (새 탭)</span>
                    </a>
                  ) : (
                    <button key={label} type="button" disabled aria-label={`${label} (링크 준비 중)`}>
                      {label}<span className="works_action_pending">준비 중</span>
                    </button>
                  ))}
                </div>}
                </div>
              </div>
              {project.id !== 'ad' && <div className="works_project_details">
                <section aria-labelledby={`works_${project.id}_role`}>
                  <h4 id={`works_${project.id}_role`}>ROLE</h4>
                  <p>{project.my_role ?? '담당 역할 준비 중입니다.'}</p>
                </section>
                <section aria-labelledby={`works_${project.id}_contribution`}>
                  <h4 id={`works_${project.id}_contribution`}>CONTRIBUTION</h4>
                  <dl className="works_contribution">
                    {(['planning', 'design', 'development'] as const).map((key) => (
                      <div key={key}>
                        <dt>{key.charAt(0).toUpperCase() + key.slice(1)}</dt>
                        <dd>{project.contribution?.[key] == null ? '확인 중' : `${project.contribution[key]}%`}</dd>
                        <span className="works_contribution_track" aria-hidden="true">
                          <span style={{ width: `${project.contribution?.[key] ?? 0}%` }} />
                        </span>
                      </div>
                    ))}
                  </dl>
                </section>
              </div>}
            </article>
          </li>
        ))}
      </ol>
      </div>
    </section>
  )
}
