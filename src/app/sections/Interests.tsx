import { ArrowRight } from "lucide-react"
import RevealOnScroll from "../components/RevealOnScroll"
import SectionLabel from "../components/SectionLabel"

const interests = [
  {
    label: "Full Stack Development",
    description: "Building scalable web applications with React, Node.js, and MongoDB.",
    note: "5+ Projects",
  },
  {
    label: "Mobile Development",
    description: "Cross-platform apps with React Native that feel native on every device.",
  },
  {
    label: "IoT Systems",
    description: "Connecting hardware to software through embedded systems and networking.",
  },
  {
    label: "AI Integration",
    description: "Leveraging Gemini API and prompt engineering for intelligent applications.",
  },
]

export default function Interests() {
  return (
    <section id="focus" className="bg-paper py-24 md:py-32">
      <div className="shell">
        <RevealOnScroll>
          <SectionLabel index="07" label="Focus Areas" />
          <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-6xl">
            What I Work On
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            The technologies and domains I spend my time exploring and building with
          </p>
        </RevealOnScroll>

        <div className="mt-14 grid gap-x-10 gap-y-12 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
          {interests.map((item, index) => (
            <RevealOnScroll key={item.label} delay={index * 0.05}>
              <p className="font-serif text-lg text-accent">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 font-serif text-2xl text-ink">{item.label}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted">{item.description}</p>
              {item.note ? <p className="mt-4 text-sm text-ink/70">{item.note}</p> : null}
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-12">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 text-base text-ink transition-colors hover:text-accent"
          >
            <span>See my work</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
