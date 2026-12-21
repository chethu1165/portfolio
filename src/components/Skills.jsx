import {
  Cloud,
  Network,
  Database,
  Waypoints,
  Plug,
  CodeXml,
  Server,
  PanelsTopLeft,
  Wrench,
  Library,
} from 'lucide-react'
import { FaJava, FaAws } from 'react-icons/fa'
import { VscVscode } from 'react-icons/vsc'
import {
  SiJavascript,
  SiSpringboot,
  SiSpring,
  SiSpringsecurity,
  SiHibernate,
  SiReact,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiMysql,
  SiMongodb,
  SiFirebase,
  SiRedis,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiApachemaven,
  SiIntellijidea,
  SiKubernetes,
  SiApachekafka,
} from 'react-icons/si'
import { portfolioData as data } from '../data/portfolio'
import { Heading, Reveal, TiltCard } from './ui'

const groups = [CodeXml, Server, PanelsTopLeft, Database, Wrench, Library]
const icons = {
  Java: FaJava,
  JavaScript: SiJavascript,
  SQL: Database,
  'Spring Boot': SiSpringboot,
  'Spring Security': SiSpringsecurity,
  'Spring Data JPA': SiSpring,
  Hibernate: SiHibernate,
  'REST APIs': Plug,
  Microservices: Network,
  'Spring Cloud': Cloud,
  React: SiReact,
  'React Native': SiReact,
  HTML: SiHtml5,
  CSS: SiCss,
  'Tailwind CSS': SiTailwindcss,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  'Firebase Firestore': SiFirebase,
  Redis: SiRedis,
  Git: SiGit,
  GitHub: SiGithub,
  Docker: SiDocker,
  Postman: SiPostman,
  Maven: SiApachemaven,
  'IntelliJ IDEA': SiIntellijidea,
  'VS Code': VscVscode,
  AWS: FaAws,
  Kubernetes: SiKubernetes,
  Kafka: SiApachekafka,
  'System Design': Waypoints,
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Heading index="02">Technical skills</Heading>
        <div className="skill-grid">
          {data.skills.map(({ title, items }, i) => {
            const Icon = groups[i] || CodeXml
            return (
              <Reveal key={title} delay={(i % 2) * 0.09}>
                <TiltCard className="skill">
                  <h3>
                    <Icon size={21} />
                    {title}
                  </h3>
                  <ul className="tags">
                    {items.map((item) => {
                      const Mark = icons[item] || CodeXml
                      return (
                        <li key={item}>
                          <Mark size={16} aria-hidden="true" />
                          {item}
                        </li>
                      )
                    })}
                  </ul>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
