import { Github, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="shell flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-3xl tracking-tight">Anamika Prajapati</p>
          <p className="mt-2 text-sm tracking-[0.14em] text-paper/55">&lt;AP/&gt;</p>
          <p className="mt-5 text-sm text-paper/70">Designed & Built with passion</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href="https://github.com/AnamikaPrajapati01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-paper/75 transition-colors hover:text-paper"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/anamika-prajapati-989007321/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-paper/75 transition-colors hover:text-paper"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=subiprajapati5@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-paper/75 transition-colors hover:text-paper"
            aria-label="Email"
            title="Send Email"
          >
            <Mail className="h-4 w-4" />
            Email
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell py-5 text-sm text-paper/55">
          © {new Date().getFullYear()} Anamika Prajapati
        </div>
      </div>
    </footer>
  )
}
