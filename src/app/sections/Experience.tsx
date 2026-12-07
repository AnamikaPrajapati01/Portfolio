import { ExternalLink, FileBadge, FileText } from "lucide-react"
import RevealOnScroll from "../components/RevealOnScroll"
import SectionLabel from "../components/SectionLabel"

const experience = {
  role: "Front-End Development & Software Testing Intern",
  company: "Arvion Technologies Pvt. Ltd.",
  location: "Kathmandu, Nepal · Hybrid",
  period: "May 4, 2026 — September 4, 2026",
  duration: "4 Months",
  summary:
    "Successfully completed a four-month internship at Arvion Technologies Pvt. Ltd., contributing to front-end development and software testing while working in a professional hybrid environment.",
  highlights: [
    "Contributed to the development and refinement of user-facing features.",
    "Supported the implementation of front-end features and improvements.",
    "Performed functional testing to verify application features and user workflows.",
    "Identified defects and supported quality verification during development.",
    "Collaborated effectively with team members in a professional work environment.",
    "Demonstrated adaptability, professionalism, attention to detail, and willingness to learn.",
  ],
  skills: [
    "Front-End Development",
    "Software Testing",
    "Functional Testing",
    "Bug Identification",
    "Quality Verification",
    "Team Collaboration",
  ],
  certificateUrl: "/certificates/Anamika_Prajapati_Internship_Certificate.pdf",
  experiencePdfUrl: "/certificates/Anamika_Prajapati_Experience.pdf",
}

export default function Experience() {
  return (
    <section id="experience" className="bg-sand py-24 md:py-32">
      <div className="shell">
        <RevealOnScroll>
          <SectionLabel index="06" label="Professional" />
          <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-6xl">
            Work Experience
          </h2>
        </RevealOnScroll>

        <div className="mt-12 grid gap-12 border-t border-ink/15 pt-12 md:mt-16 lg:grid-cols-12 lg:gap-16 lg:pt-16">
          <RevealOnScroll className="lg:col-span-5">
            <p className="text-sm uppercase tracking-[0.16em] text-accent">{experience.duration}</p>
            <h3 className="mt-4 font-serif text-3xl leading-tight text-ink md:text-4xl">
              {experience.role}
            </h3>
            <p className="mt-4 text-lg text-ink">{experience.company}</p>

            <dl className="mt-8 space-y-3 text-base text-muted">
              <div>
                <dt className="text-sm uppercase tracking-[0.14em] text-ink/50">Company</dt>
                <dd className="mt-1">{experience.company}</dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-[0.14em] text-ink/50">Location</dt>
                <dd className="mt-1">{experience.location}</dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-[0.14em] text-ink/50">Dates</dt>
                <dd className="mt-1">{experience.period}</dd>
              </div>
            </dl>

            <p className="mt-8 border-l-2 border-accent pl-5 text-base leading-relaxed text-ink/85 md:text-lg">
              {experience.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={experience.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fill"
              >
                <FileBadge className="h-4 w-4" />
                View Certificate
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={experience.experiencePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-line"
              >
                <FileText className="h-4 w-4" />
                Experience Letter
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="lg:col-span-6 lg:col-start-7" delay={0.08}>
            <h4 className="font-serif text-2xl text-ink">Key Contributions</h4>
            <ol className="mt-6 space-y-4">
              {experience.highlights.map((point, index) => (
                <li key={point} className="grid grid-cols-[2.5rem_1fr] gap-3 text-base leading-relaxed text-muted">
                  <span className="font-serif text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>

            <h4 className="mt-12 font-serif text-2xl text-ink">Areas of Experience</h4>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {experience.skills.map((skill) => (
                <li key={skill} className="border-t border-ink/15 pt-3 text-base text-ink/85">
                  {skill}
                </li>
              ))}
            </ul>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  )
}
