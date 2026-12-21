import { Component, createContext, useContext, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useSpring } from 'motion/react'
import { Github, Linkedin, Mail, Info } from 'lucide-react'
import { portfolioData as data } from '../data/portfolio'

export class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

const Notice = createContext(null)
export function NoticeProvider({ children }) {
  const [message, setMessage] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  function notify(text) {
    clearTimeout(timer.current)
    setMessage(text)
    timer.current = setTimeout(() => setMessage(''), 3500)
  }
  return (
    <Notice.Provider value={notify}>
      {children}
      <div className="toast" role="status">
        {message && (
          <>
            <Info size={18} />
            {message}
          </>
        )}
      </div>
    </Notice.Provider>
  )
}

const spring = { stiffness: 260, damping: 22 }
function usePointer(amount) {
  const x = useSpring(0, spring),
    y = useSpring(0, spring)
  const reduced = useReducedMotion()
  function onPointerMove(e) {
    if (reduced || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    x.set(((e.clientX - rect.left) / rect.width - 0.5) * amount)
    y.set((0.5 - (e.clientY - rect.top) / rect.height) * amount)
  }
  return {
    x,
    y,
    events: {
      onPointerMove,
      onPointerLeave() {
        x.set(0)
        y.set(0)
      },
    },
  }
}

export function Button({ href, missing, children, className = 'btn', onClick, ...props }) {
  const notify = useContext(Notice)
  const { x, y, events } = usePointer(6)
  const enabled = href && !missing
  const Tag = enabled ? motion.a : motion.button
  const link = enabled
    ? { href, ...(href.startsWith('https:') && { target: '_blank', rel: 'noopener noreferrer' }) }
    : { type: 'button' }
  return (
    <Tag
      {...link}
      {...events}
      {...props}
      className={className}
      style={{ x, y }}
      onClick={missing ? () => notify(missing) : onClick}
    >
      {children}
    </Tag>
  )
}

export function Resume({ children, className }) {
  return (
    <Button
      href={data.resume}
      download={data.placeholders.resume ? undefined : true}
      missing={data.placeholders.resume && 'Resume download is not available yet.'}
      className={className}
    >
      {children}
    </Button>
  )
}

export function Logo() {
  return (
    <a href="#home" className="logo" aria-label={data.name + ' home'}>
      {data.logo}
      <span>.</span>
    </a>
  )
}

export function SocialLinks({ labels = false, omitMail = false }) {
  return (
    <div className="socials">
      {[
        [Github, 'GitHub', 'github'],
        [Linkedin, 'LinkedIn', 'linkedin'],
        [Mail, 'Email', 'email'],
      ].map(
        ([Icon, label, key]) =>
          !(omitMail && key === 'email') && (
            <Button
              key={key}
              className="social"
              aria-label={label}
              href={key === 'email' ? 'mailto:' + data.email : data[key]}
              missing={data.placeholders[key] && label + ' is not connected yet.'}
            >
              <Icon size={21} />
              {labels ? label : <span className="tip">{label}</span>}
            </Button>
          ),
      )}
    </div>
  )
}

export const ease = [0.21, 0.8, 0.28, 1]
export function Reveal({ children, className, delay = 0 }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -5% 0px' }}
      transition={{ duration: 0.55, delay, ease }}
    >
      {children}
    </motion.div>
  )
}
export function Heading({ index, children }) {
  return (
    <Reveal>
      <h2>
        <span className="number">{index} /</span>
        {children}
      </h2>
    </Reveal>
  )
}

export function TiltCard({ children, className = '' }) {
  const { x, y, events } = usePointer(5)
  return (
    <motion.article
      {...events}
      whileHover={{ y: -4 }}
      style={{ rotateX: y, rotateY: x, transformPerspective: 1100 }}
      className={'panel tilt ' + className}
    >
      {children}
    </motion.article>
  )
}
