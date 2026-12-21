import { GraduationCap, MapPin, CodeXml, BookOpen } from 'lucide-react'
import { portfolioData as data } from '../data/portfolio'
import { Heading, Reveal } from './ui'

export default function About() {
  const school = data.education[0]
  const facts = [
    [GraduationCap, 'Education', school.degree, school.school + ' · CGPA ' + school.cgpa],
    [MapPin, 'Location', data.location],
    [CodeXml, 'Specialisation', data.role],
    [BookOpen, 'Exploring', data.interests],
  ]
  return (
    <section id="about">
      <div className="wrap split">
        <div>
          <Heading index="01">About me</Heading>
          <Reveal>
            <p className="prose">{data.bio}</p>
          </Reveal>
        </div>
        <div className="facts">
          {facts.map(([Icon, label, value, detail], i) => (
            <Reveal key={label} delay={0.065 * i} className="panel fact">
              <Icon size={22} />
              <p className="label">{label}</p>
              <h3>{value}</h3>
              {detail && <small>{detail}</small>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
