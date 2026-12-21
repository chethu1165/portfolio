import { useId } from 'react'
import {
  Menu,
  ShoppingBag,
  ArrowRight,
  Navigation,
  MapPin,
  ChevronLeft,
  Coffee,
  ShoppingCart,
  CodeXml,
  Play,
  CheckCircle2,
} from 'lucide-react'
import '../styles/mockups.css'

function Headphones() {
  const id = useId()
  const metal = 'url(#' + id + ')'
  return (
    <svg viewBox="0 0 220 210">
      <defs>
        <linearGradient id={id}>
          <stop stopColor="#252934" />
          <stop offset=".26" stopColor="#9b9fa7" />
          <stop offset=".49" stopColor="#4f5562" />
          <stop offset=".86" stopColor="#171a24" />
          <stop offset="1" stopColor="#080912" />
        </linearGradient>
      </defs>
      <g transform="rotate(22 110 107)">
        <path d="M34 130V90C34 -4 186 -4 186 90V133" fill="none" stroke="#0e1119" strokeWidth="18" />
        <path d="M32 126V86C32 -8 188 -8 188 86V133" fill="none" stroke={metal} strokeWidth="9" />
        {[0, 1].map((side) => (
          <g key={side} transform={side ? 'translate(220 0) scale(-1 1)' : ''}>
            <g transform="rotate(-12 52 146)">
              <rect x="40" y="98" width="43" height="91" rx="21" fill="#171923" />
              <rect x="21" y="98" width="42" height="88" rx="18" fill={metal} />
              <rect x="25" y="103" width="32" height="78" rx="16" fill="#333845" />
              <rect x="29" y="85" width="12" height="60" rx="6" fill={metal} />
            </g>
          </g>
        ))}
      </g>
    </svg>
  )
}

function Store({ name }) {
  return (
    <div className="window shop">
      <div className="mockbar">
        <b>
          <ShoppingBag />
          {name}
        </b>
        Shop　 Collections　 About <Menu />
      </div>
      <div className="product">
        <div>
          <small>NEW ARRIVAL</small>
          <b>
            Studio
            <br />
            Wireless
          </b>
          <span>
            Shop now <ArrowRight />
          </span>
        </div>
        <Headphones />
      </div>
    </div>
  )
}

function Ride({ name }) {
  return (
    <div className="phone">
      <div className="mockbar">
        <Menu />
        <b>{name}</b>
        <Navigation />
      </div>
      <svg viewBox="0 0 200 187" className="map">
        <rect width="200" height="187" fill="#ebeeec" />
        <path fill="#c6e8d1" d="M0 60L55 39 82 83 0 119M160 115l40 -10v72l-30 -5Z" />
        <path
          d="M-5 164L205 87M-5 54L205 -17M-15 100L210 15M70 0L129 187M39 0L102 187M98 0L165 187M-5 120L207 41M33 190L13 110M140 0L200 148M63 192L201 143"
          stroke="#fff"
          strokeWidth="6"
        />
        <path
          d="M49 143L106 122L88 67L157 41"
          fill="none"
          stroke="#141a24"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <circle cx="49" cy="143" r="7" fill="#14ae84" stroke="white" strokeWidth="3" />
        <circle cx="157" cy="41" r="7" fill="black" stroke="white" strokeWidth="3" />
      </svg>
      <b>Where to?</b>
      <span>
        <MapPin />
        Choose destination
      </span>
    </div>
  )
}

function Finance({ name }) {
  return (
    <div className="phone">
      <div className="mockbar">
        <ChevronLeft />
        <b>{name}</b>
        <Menu />
      </div>
      <div className="balance">
        <small>Total expenses</small>
        <b>₹12,480</b>
        <div>
          {[20, 52, 38, 73, 51, 93, 63, 75, 40, 67, 86, 50].map((n, i) => (
            <i key={i} style={{ height: n + '%' }} />
          ))}
        </div>
      </div>
      <b>Recent activity</b>
      <span>
        <ShoppingCart />
        Groceries <b>₹840</b>
      </span>
      <span>
        <Coffee />
        Coffee <b>₹180</b>
      </span>
    </div>
  )
}

function Editor({ name }) {
  return (
    <div className="window editor">
      <div className="mockbar">
        <b>
          <CodeXml />
          {name}
        </b>
        Courses　Practice　 <Menu />
      </div>
      <div className="lesson">
        <div>
          <small>JAVASCRIPT</small>
          <b>Fundamentals</b>
          {['Introduction', 'Variables', 'Functions', 'Arrays', 'Objects'].map((t) => (
            <span key={t}>
              <CheckCircle2 />
              {t}
            </span>
          ))}
        </div>
        <div>
          <b>Writing functions</b>
          <pre>
            <em>function</em> greet(name) {'{'}
            <br /> <em>return</em> <i>"Hello "</i> + name
            <br />
            {'}'}
            <br />
            <br />
            greet(<i>"World"</i>)
          </pre>
          <span>
            <Play /> Run code
          </span>
        </div>
      </div>
    </div>
  )
}

const renderers = { nexus: Store, ride: Ride, expense: Finance, learn: Editor }
export default function Mockup({ project }) {
  const View = renderers[project.id] || Editor
  return (
    <div
      className={'preview ' + project.id}
      role="img"
      aria-label={project.name + ' illustrative interface concept'}
    >
      <View name={project.name} />
    </div>
  )
}
