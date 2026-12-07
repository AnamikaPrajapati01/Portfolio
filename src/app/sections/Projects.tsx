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

        <div className="mt-10 border-t border-line md:mt-14">
          {projects.map((project, index) => (
            <RevealOnScroll key={project.title}>
              <article className="grid items-center gap-5 border-b border-line py-7 sm:grid-cols-12 sm:gap-8 md:py-8">
                <div className="sm:col-span-5">
                  <div className="group relative aspect-[16/10] overflow-hidden bg-sand">
                    <Image
                      src={project.image}
                      alt={`${project.title} — ${project.category} project by Anamika Prajapati`}
                      fill
                      sizes="(max-width: 640px) 100vw, 40vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className="sm:col-span-7">
                  <p className="text-sm uppercase tracking-[0.16em] text-accent">
                    {String(index + 1).padStart(2, "0")} — {project.category}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl text-ink">{project.title}</h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                    {project.tags.map((tag, tagIndex) => (
                      <li key={tag} className="text-sm text-ink/70">
                        {tag}
                        {tagIndex < project.tags.length - 1 && (
                          <span className="ml-3 text-ink/30" aria-hidden="true">
                            /
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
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
          ))}
        </div>
      </div>
    </section>
  )
}
