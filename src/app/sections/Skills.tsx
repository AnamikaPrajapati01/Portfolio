import { Brain, Database, Monitor, Server, Smartphone, Wrench } from "lucide-react"
import RevealOnScroll from "../components/RevealOnScroll"
import SectionLabel from "../components/SectionLabel"

const categories = [
  {
    icon: Monitor,
    title: "Frontend",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "Tailwind CSS", "React.js", "Next.js"],
  },
  {
    icon: Server,
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST API", "JWT Auth"],
  },
  {
    icon: Database,
    title: "Database & Cloud",
    skills: ["MongoDB", "Firebase", "SQL", "Render", "Cloudinary"],
  },
  {
    icon: Smartphone,
    title: "Mobile Dev",
    skills: ["React Native", "Expo Go"],
  },
  {
    icon: Brain,
    title: "AI Integration",
    skills: ["Google Gemini API", "Prompt Engineering", "PDF Parsing"],
  },
  {
    icon: Wrench,
    title: "Dev Tools",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Packet Tracer"],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="bg-sand py-24 md:py-32">
      <div className="shell">
        <RevealOnScroll>
          <SectionLabel index="02" label="Technical tools" />
          <h2 className="max-w-3xl font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-6xl">
            Skills & Tech tools
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Always open to integrating new tools and collaborating on high-impact
            projects that challenge my technical boundaries.
          </p>
        </RevealOnScroll>

        <div className="mt-14 border-t border-ink/15 md:mt-16">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <RevealOnScroll key={category.title} delay={index * 0.04}>
                <div className="grid gap-5 border-b border-ink/15 py-8 md:grid-cols-12 md:items-start md:gap-8 md:py-10">
                  <div className="flex items-center gap-4 md:col-span-4">
                    <span className="font-serif text-lg text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon className="h-5 w-5 text-ink/70" aria-hidden="true" />
                    <h3 className="font-serif text-2xl text-ink md:text-3xl">{category.title}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-x-3 gap-y-2 md:col-span-8 md:pt-2">
                    {category.skills.map((skill, skillIndex) => (
                      <li key={skill} className="text-base text-ink/85">
                        <span className="transition-colors hover:text-accent">{skill}</span>
                        {skillIndex < category.skills.length - 1 && (
                          <span className="ml-3 text-ink/30" aria-hidden="true">
                            /
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            )
          })}
        </div>
      </div>
    </section>
  )
}
