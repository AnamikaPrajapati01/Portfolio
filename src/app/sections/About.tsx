import { Code, FlaskConical, Smartphone, Zap } from "lucide-react"
import RevealOnScroll from "../components/RevealOnScroll"
import SectionLabel from "../components/SectionLabel"

const specialties = [
  {
    icon: Code,
    title: "Full Stack Development",
    desc: "MERN Stack & Next.js",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    desc: "React Native & Expo",
  },
  {
    icon: Zap,
    title: "AI Integration",
    desc: "Gemini API & AI Applications",
  },
  {
    icon: FlaskConical,
    title: "IoT Systems",
    desc: "Networking & Hardware",
  },
]

const stats = [
  { value: "05", label: "Projects", suffix: "+" },
  { value: "04", label: "Months Experience", suffix: "" },
  { value: "03", label: "Certificates", suffix: "+" },
]

export default function About() {
  return (
    <section id="about" className="border-t border-line bg-paper py-24 md:py-32">
      <div className="shell">
        <RevealOnScroll>
          <SectionLabel index="01" label="About" />
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-6xl">
                <span className="mb-4 block font-sans text-sm font-normal uppercase tracking-[0.18em] text-muted">
                  About Me
                </span>
                Building digital experiences that matter.
              </h2>

              <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
                <p>
                  I&apos;m Anamika — a Full Stack Developer and final-year BSc. IT
                  student passionate about building practical, user-focused web
                  applications.
                </p>
                <p>
                  I recently completed a four-month internship at Arvion
                  Technologies Pvt. Ltd., where I contributed to front-end
                  development and software testing, including user-facing
                  features, functional testing, defect identification, and
                  quality verification.
                </p>
                <p>
                  I enjoy turning ideas into clean, responsive, and interactive
                  digital experiences while continuously learning new
                  technologies and improving my development skills.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t border-line pt-8 lg:col-span-4 lg:col-start-9 lg:grid-cols-1 lg:gap-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-2">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-4xl text-ink md:text-5xl">
                    {stat.value}
                    <span className="text-accent">{stat.suffix}</span>
                  </p>
                  <p className="mt-2 text-sm text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        <div className="mt-16 border-t border-line pt-10 md:mt-20">
          <p className="text-sm uppercase tracking-[0.18em] text-muted">Specialties</p>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {specialties.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title}>
                  <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-2xl text-ink">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
