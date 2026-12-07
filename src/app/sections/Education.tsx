import RevealOnScroll from "../components/RevealOnScroll"
import SectionLabel from "../components/SectionLabel"

const education = [
  {
    year: "2023 – 2027",
    title: "Bachelor's in Information Technology",
    school: "Presidential Graduate School, Kathmandu",
    tags: ["Web Prog I: 91%", "Web Prog II: 94%"],
  },
  {
    year: "2020 – 2022",
    title: "Higher Secondary Education",
    school: "Hetauda School of Management",
    tags: ["Management Stream"],
  },
  {
    year: "2020",
    title: "Secondary Education (SEE)",
    school: "Jaycees Secondary Boarding School, Sarlahi",
    tags: ["Completed"],
  },
]

export default function Education() {
  return (
    <section id="education" className="bg-sand py-24 md:py-32">
      <div className="shell">
        <RevealOnScroll>
          <SectionLabel index="04" label="Academic Journey" />
          <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-6xl">
            Education
          </h2>
        </RevealOnScroll>

        <div className="mt-12 md:mt-16">
          {education.map((item, index) => (
            <RevealOnScroll key={item.title} delay={index * 0.05}>
              <article className="grid gap-3 border-t border-ink/15 py-8 md:grid-cols-[12rem_1fr] md:gap-12 md:py-10">
                <p className="font-serif text-xl text-accent md:pt-1">{item.year}</p>
                <div>
                  <h3 className="font-serif text-2xl text-ink md:text-3xl">{item.title}</h3>
                  <p className="mt-2 text-base text-muted md:text-lg">{item.school}</p>
                  <p className="mt-3 text-sm text-ink/80">{item.tags.join("  ·  ")}</p>
                </div>
              </article>
            </RevealOnScroll>
          ))}
          <div className="border-t border-ink/15" />
        </div>
      </div>
    </section>
  )
}
