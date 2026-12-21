import { lazy, Suspense, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform, useSpring } from 'motion/react'
import { ArrowDown, Download, MapPin, Mouse } from 'lucide-react'
import { portfolioData as data } from '../data/portfolio'
import { Resume, SocialLinks, Button, Boundary, ease } from './ui'
import Orbit from './three/Orbit'

const Scene = lazy(() => import('./three/HeroScene'))
function Portrait({ theme }) {
  const container = useRef(null)
  const pointer = useRef([0, 0])
  const reduced = useReducedMotion()
  const visible = useInView(container)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 850], [0, reduced ? 0 : 38])
  const xMove = useSpring(0),
    yMove = useSpring(0)
  function move(x, y) {
    pointer.current = [x, y]
    xMove.set(x * 8)
    yMove.set(y * 8)
  }
  return (
    <motion.div
      className="portrait"
      ref={container}
      style={{ y }}
      onPointerLeave={() => move(0, 0)}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== 'mouse') return
        const r = container.current.getBoundingClientRect()
        move((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5)
      }}
    >
      <div className="art" aria-hidden="true">
        <div className="orbit-line" />
        <div className="orbit-line second" />
        <i className="spark s1" />
        <i className="spark s2" />
        <i className="spark s3" />
        {!ready && <Orbit />}
        <Boundary fallback={null}>
          <Suspense fallback={null}>
            <Scene
              theme={theme}
              pointer={pointer}
              active={visible}
              reduced={reduced}
              onReady={setReady}
            />
          </Suspense>
        </Boundary>
      </div>
      <motion.div className="photo" style={{ x: xMove, y: yMove }}>
        {failed ? (
          data.initials
        ) : (
          <img
            fetchPriority="high"
            width="800"
            height="800"
            src={data.profileImage}
            alt={data.name}
            onError={() => setFailed(true)}
          />
        )}
      </motion.div>
    </motion.div>
  )
}

export default function Hero({ theme }) {
  const reduced = useReducedMotion()
  const words = data.heroHeadline.split(' ')
  const last = words.pop()
  const reveal = (i) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay: i * 0.075, ease },
        }
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="intro">
          {data.availableForWork && (
            <motion.div {...reveal(0)} className="available">
              <i />
              {data.availability}
            </motion.div>
          )}
          <motion.p {...reveal(1)} className="greeting">
            Hi, I'm {data.name}.
          </motion.p>
          <motion.h1 {...reveal(2)}>
            {words.join(' ')} <span>{last}.</span>
          </motion.h1>
          <motion.p {...reveal(3)} className="summary">
            {data.intro}
          </motion.p>
          <motion.div {...reveal(4)} className="hero-actions">
            <Button href="#projects" className="btn primary">
              View My Work <ArrowDown size={18} />
            </Button>
            <Resume>
              <Download size={18} />
              Download Resume
            </Resume>
          </motion.div>
          <motion.div {...reveal(5)} className="hero-social">
            <SocialLinks />
            <span>
              <MapPin size={16} />
              {data.shortLocation}
            </span>
          </motion.div>
        </div>
        <Portrait theme={theme} />
      </div>
      <a href="#about" className="scroll">
        <Mouse size={19} /> Scroll down
      </a>
    </section>
  )
}
