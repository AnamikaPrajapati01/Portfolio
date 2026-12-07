import Image from "next/image"
import RevealOnScroll from "../components/RevealOnScroll"
import SectionLabel from "../components/SectionLabel"

const certificates = [
  {
    image: "/aws.png",
    year: "2024",
    title: "AWS Academy Graduate",
    desc: "AWS Academy Cloud Web Application Builder from Amazon Web Services",
  },
  {
    image: "/hp.png",
    year: "2024",
    title: "HP LIFE Inventory Management",
    desc: "Professional inventory management course by HP Foundation",
  },
  {
    image: "/ai.png",
    year: "2024",
    title: "Career Essentials in Generative AI",
    desc: "By Microsoft and LinkedIn - AI fundamentals and applications",
  },
]

export default function Certificates() {
  return (
    <section id="certificates" className="bg-paper py-24 md:py-32">
      <div className="shell">
        <RevealOnScroll>
          <SectionLabel index="05" label="Achievements" />
          <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-6xl">
            Certifications
          </h2>
        </RevealOnScroll>

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-8">
          {certificates.map((cert, index) => (
            <RevealOnScroll key={cert.title} delay={index * 0.06}>
              <figure>
                <div className="flex h-56 items-center justify-center bg-sand p-4 md:h-64">
                  <Image
                    src={cert.image}
                    alt={`${cert.title} certificate — ${cert.desc}`}
                    width={720}
                    height={520}
                    className="max-h-full w-auto object-contain"
                  />
                </div>
                <figcaption className="mt-5">
                  <p className="text-sm uppercase tracking-[0.16em] text-accent">{cert.year}</p>
                  <h3 className="mt-2 font-serif text-2xl text-ink">{cert.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">{cert.desc}</p>
                </figcaption>
              </figure>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
