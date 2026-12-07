import Image from "next/image"
import { ExternalLink, Github } from "lucide-react"
import RevealOnScroll from "../components/RevealOnScroll"
import SectionLabel from "../components/SectionLabel"

const projects = [
  {
    image: "/eccomerce.webp",
    title: "Hekto",
    category: "E-Commerce",
    description:
      "Full-stack e-commerce platform with React.js, Node.js/Express REST API, JWT authentication, and Cloudinary integration.",
    tags: ["React", "Node.js", "MongoDB"],
    liveDemo: "https://hekto-ecommerce-nepal.onrender.com/",
    github: "https://github.com/AnamikaPrajapati01/hekto-ecommerce-Nepal",
  },
  {
    image: "/linkmate.jpg",
    title: "LinkMates",
    category: "Real-Time",
    description:
      "Real-time chat application using Socket.io with separate message rooms, live status updates, and delivery tracking.",
    tags: ["Socket.io", "Node.js", "Express"],
    liveDemo: "https://realtime-chatapplication-gn97.onrender.com/login",
    github: "https://github.com/AnamikaPrajapati01/RealTime_Chat_Application",
  },
  {
    image: "/interview.jpg",
    title: "Interview AI",
    category: "AI-Powered",
    description:
      "AI-powered career prep platform using Google Gemini. Features CV improvement, ATS scoring, and interview preparation.",
    tags: ["Gemini API", "React", "PDF Parse"],
    liveDemo: "",
    github: "https://github.com/AnamikaPrajapati01/Interview_AI",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="bg-paper py-24 md:py-32">
      <div className="shell">
        <RevealOnScroll>
          <SectionLabel index="03" label="My Work" />
          <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-6xl">
            Projects
          </h2>
        </RevealOnScroll>

        <div className="mt-12 md:mt-16">
          {projects.map((project, index) => {
            const imageFirst = index % 2 === 0
            return (
              <RevealOnScroll key={project.title}>
                <article className="grid items-center gap-8 border-t border-line py-12 md:py-16 lg:grid-cols-12 lg:gap-14">
                  <div className={`lg:col-span-7 ${imageFirst ? "" : "lg:order-2"}`}>
                    <div className="group relative aspect-[16/10] overflow-hidden bg-sand">
                      <Image
                        src={project.image}
                        alt={`${project.title} — ${project.category} project by Anamika Prajapati`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-5 ${imageFirst ? "" : "lg:order-1"}`}>
                    <p className="text-sm uppercase tracking-[0.16em] text-accent">
                      {String(index + 1).padStart(2, "0")} — {project.category}
                    </p>
                    <h3 className="mt-3 font-serif text-4xl text-ink md:text-5xl">{project.title}</h3>
                    <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
                      {project.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                      {project.tags.map((tag) => (
                        <li key={tag} className="text-sm text-ink/75">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                      {project.liveDemo ? (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border-b border-accent/40 pb-0.5 text-sm font-medium text-accent transition-colors hover:border-accent"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </a>
                      ) : (
                        <span className="text-sm text-muted">Coming Soon</span>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border-b border-ink/20 pb-0.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        <Github className="h-4 w-4" />
                        Source
                      </a>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            )
          })}
        </div>
      </div>
    </section>
  )
}
