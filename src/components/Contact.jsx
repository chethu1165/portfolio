import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Mail, MapPin, Copy, Check, Phone } from 'lucide-react'
import { portfolioData as data } from '../data/portfolio'
import { SocialLinks, Logo, Button, Reveal } from './ui'

function ContactForm() {
  const [attempted, setAttempted] = useState(false)
  function submit(e) {
    e.preventDefault()
    const message = e.currentTarget.elements.message
    if (!message.value.trim()) {
      message.setCustomValidity('Enter a message.')
      message.reportValidity()
      return
    }
    setAttempted(true)
  }
  return (
    <form
      onSubmit={submit}
      className="panel"
      onInput={(e) => {
        e.target.setCustomValidity('')
        setAttempted(false)
      }}
    >
      <label>
        Name
        <input name="name" autoComplete="name" required pattern=".*\S.*" placeholder="Your name" />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
      </label>
      <label>
        Message
        <textarea name="message" required rows="4" placeholder="Tell me about your idea…" />
      </label>
      <Button type="submit" className="btn primary">
        Send Message <ArrowUpRight size={18} />
      </Button>
      <p role="status" className={attempted ? 'warning' : ''}>
        {attempted
          ? 'Message not sent. No delivery service is connected. Your draft is still here.'
          : 'Preview only. Message delivery is not configured.'}
      </p>
    </form>
  )
}

export function Contact() {
  const [copy, setCopy] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(data.email)
      setCopy('Copied')
    } catch {
      setCopy('Select the address to copy it manually.')
    }
    setTimeout(() => setCopy(''), 3000)
  }
  return (
    <section id="contact">
      <div className="wrap split">
        <Reveal>
          <div className="label">06 / Contact</div>
          <h2>{data.contactTitle}</h2>
          <p className="prose">{data.contactText}</p>
          <div className="contact-links">
            <div>
              <Mail size={19} />
              <Button
                className="address"
                href={'mailto:' + data.email}
                missing={data.placeholders.email && 'This email address is a placeholder.'}
              >
                {data.email}
              </Button>
              <button className="round" aria-label="Copy email" onClick={copyEmail}>
                {copy === 'Copied' ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
            <small role="status">{copy || (data.placeholders.email && 'Example email address')}</small>
            {data.phone && (
              <div>
                <Phone size={19} />
                <a href={'tel:' + data.phone}>{data.phone}</a>
              </div>
            )}
            <div>
              <MapPin size={19} />
              {data.location}
            </div>
            <SocialLinks labels omitMail />
          </div>
        </Reveal>
        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Logo />
        <small>
          © {new Date().getFullYear()} · Designed &amp; Built by {data.name}
        </small>
        <SocialLinks />
        <a className="round" href="#home" aria-label="Back to top">
          <ArrowUp size={19} />
        </a>
      </div>
    </footer>
  )
}
