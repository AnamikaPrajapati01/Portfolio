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

function splitTag(tag: string) {
  const divider = tag.indexOf(":")
  if (divider === -1) return { label: tag, value: "" }
  return {
    label: tag.slice(0, divider).trim(),
    value: tag.slice(divider + 1).trim(),
  }
}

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

        <div className="relative mt-12 md:mt-16">
          <div className="absolute bottom-8 left-[7px] top-8 w-px bg-accent/35" aria-hidden="true" />

          <div className="space-y-5">
            {education.map((item, index) => (
              <RevealOnScroll key={item.title} delay={index * 0.06}>
                <article className="relative pl-8 sm:pl-12">
                  <span
                    className="absolute left-0 top-8 grid h-4 w-4 place-items-center rounded-full border-2 border-accent bg-sand"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>

                  <div className="border border-ink/10 bg-paper px-5 py-6 sm:px-7 sm:py-7 md:grid md:grid-cols-12 md:gap-8">
                    <div className="md:col-span-4">
                      <p className="text-sm uppercase tracking-[0.16em] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <p className="mt-2 font-serif text-3xl leading-none text-ink">{item.year}</p>
                    </div>

                    <div className="mt-5 md:col-span-8 md:mt-0 md:border-l md:border-line md:pl-8">
                      <h3 className="font-serif text-2xl leading-tight text-ink md:text-3xl">{item.title}</h3>
                      <p className="mt-2 text-base text-muted md:text-lg">{item.school}</p>

                      <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-4">
                        {item.tags.map((tag) => {
                          const detail = splitTag(tag)
                          return (
                            <li key={tag}>
                              {detail.value ? (
                                <>
                                  <p className="font-serif text-2xl text-accent">{detail.value}</p>
                                  <p className="mt-1 text-sm text-ink/75">{detail.label}</p>
                                </>
                              ) : (
                                <p className="border-b border-accent/40 pb-1 text-sm text-ink">{detail.label}</p>
                              )}
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
