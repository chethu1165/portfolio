import { GraduationCap } from 'lucide-react'
import { portfolioData as data } from '../data/portfolio'
import { Heading, Reveal } from './ui'

export function Experience() {
  return (
    <section id="experience">
      <div className="wrap split">
        <Heading index="04">Experience</Heading>
        <ol className="timeline">
          {data.experience.map((job) => (
            <li key={job.company}>
              <Reveal className="panel job">
                <p className="label">{job.dates}</p>
                <h3>{job.role}</h3>
                <strong>{job.company}</strong>
                <ul>
                  {job.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <Heading index="05">Education</Heading>
        <div className="cards">
          {data.education.map(({ degree, school, dates, cgpa, percentage }, i) => (
            <Reveal key={degree} className="panel degree" delay={0.1 * i}>
              <GraduationCap size={28} />
              <h3>{degree}</h3>
              <p>{school}</p>
              <div className="label">
                {percentage || 'CGPA ' + cgpa}
                {dates && '   ·   ' + dates}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
