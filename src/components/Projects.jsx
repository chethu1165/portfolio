import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ExternalLink, Github, ArrowUpRight, X } from 'lucide-react'
import { portfolioData as data } from '../data/portfolio'
import { Heading, Reveal, Button, TiltCard } from './ui'
import Mockup from './Mockup'

function ProjectInfo({ project, open }) {
  const p = project
  const detail = !open
  const [notice, setNotice] = useState('')
  const [broken, setBroken] = useState(false)
  const Title = detail ? 'h2' : 'h3'
  const number = String(data.projects.indexOf(p) + 1).padStart(2, '0')
  function action(key, label, Icon) {
    const missing = p[key + 'Placeholder'] || !p[key]
    const message = label + ' is not available for ' + p.name + ' yet.'
    if (missing && detail)
      return (
        <button onClick={() => setNotice(message)}>
          <Icon size={16} />
          {label}
        </button>
      )
    return (
      <Button className="project-link" href={p[key]} missing={missing && message}>
        <Icon size={16} />
        {label}
      </Button>
    )
  }
  return (
    <>
      {p.image && !broken ? (
        <img
          className="preview"
          loading="lazy"
          src={p.image}
          alt={p.name + ' screenshot'}
          onError={() => setBroken(true)}
        />
      ) : (
        <Mockup project={p} />
      )}
      <div className="project-copy">
        <div className="label">Project {number}</div>
        <Title id={detail ? 'dialog-title' : undefined}>{p.name}</Title>
        <strong>{p.title}</strong>
        <p>{p.description}</p>
        {detail && <p>{p.details}</p>}
        <ul className="tags">
          {p.tech.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="project-actions">
          {action('source', 'GitHub', Github)}
          {action('demo', 'Live demo', ExternalLink)}
          {open && (
            <Button className="detail" onClick={open}>
              View details <ArrowUpRight size={16} />
            </Button>
          )}
        </div>
        {detail && <p role="status">{notice}</p>}
      </div>
    </>
  )
}

function ProjectModal({ project, close }) {
  const dialog = useRef(null)
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      el.close()
      document.body.style.overflow = ''
    }
  }, [])
  return (
    <motion.dialog
      ref={dialog}
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
    >
      <div>
        <button autoFocus className="round close" aria-label="Close details" onClick={close}>
          <X size={18} />
        </button>
        <ProjectInfo project={project} />
      </div>
    </motion.dialog>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const projects = data.projects.filter((p) => filter === 'All' || p.categories.includes(filter))
  return (
    <section id="projects">
      <div className="wrap">
        <Heading index="03">Featured projects</Heading>
        <div className="filters" role="group" aria-label="Filter projects">
          {data.filters.map((name) => (
            <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="cards">
          <AnimatePresence mode="popLayout">
            {projects.map((project) => (
              <motion.div
                layout="position"
                key={project.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 }}
              >
                <Reveal className="h-full">
                  <TiltCard className="project">
                    <ProjectInfo project={project} open={() => setSelected(project)} />
                  </TiltCard>
                </Reveal>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <AnimatePresence>
          {selected && <ProjectModal project={selected} close={() => setSelected(null)} />}
        </AnimatePresence>
      </div>
    </section>
  )
}
