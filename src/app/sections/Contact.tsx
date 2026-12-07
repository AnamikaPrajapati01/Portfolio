"use client"

import { useState } from "react"
import { Send } from "lucide-react"
import RevealOnScroll from "../components/RevealOnScroll"
import SectionLabel from "../components/SectionLabel"

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("sending")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setStatus("success")
        setFormData({ name: "", email: "", subject: "", message: "" })
      } else {
        setStatus("error")
      }
    } catch (error) {
      console.error(error)
      setStatus("error")
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" className="bg-sand py-24 md:py-32">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
        <RevealOnScroll className="lg:col-span-5">
          <SectionLabel index="08" label="Get In Touch" />
          <h2 className="font-serif text-4xl font-medium leading-[1.05] tracking-tight text-ink md:text-5xl lg:text-6xl">
            Let&apos;s Work Together
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Have a project in mind or want to collaborate? I&apos;m always open to discussing new opportunities.
          </p>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-sm uppercase tracking-[0.16em] text-muted">Email</dt>
              <dd className="mt-1">
                <a
                  href="mailto:subiprajapati5@gmail.com"
                  className="text-lg text-ink transition-colors hover:text-accent"
                >
                  subiprajapati5@gmail.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-[0.16em] text-muted">LinkedIn</dt>
              <dd className="mt-1">
                <a
                  href="https://www.linkedin.com/in/anamika-prajapati-989007321/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg text-ink transition-colors hover:text-accent"
                >
                  linkedin.com/in/anamika-prajapati-989007321
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-[0.16em] text-muted">Location</dt>
              <dd className="mt-1 text-lg text-ink">Kathmandu, Nepal</dd>
            </div>
          </dl>
        </RevealOnScroll>

        <RevealOnScroll className="lg:col-span-6 lg:col-start-7" delay={0.08}>
          <form onSubmit={handleSubmit} className="space-y-7">
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm text-muted">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className="mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-base text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-accent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-muted">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className="mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-base text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-accent"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm text-muted">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-base text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-accent"
                placeholder="Project inquiry"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm text-muted">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                required
                className="mt-2 w-full resize-y border-b border-ink/25 bg-transparent py-3 text-base text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-accent"
                placeholder="Tell me about your project..."
              />
            </div>

            {status === "success" && (
              <div
                role="status"
                className="border border-emerald-700/30 bg-emerald-700/10 px-4 py-3 text-sm text-emerald-900"
              >
                Message sent successfully! I will get back to you soon.
              </div>
            )}
            {status === "error" && (
              <div role="alert" className="border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent-dark">
                Something went wrong. Please try again or email me directly.
              </div>
            )}

            <button type="submit" disabled={status === "sending"} className="btn-fill disabled:cursor-not-allowed disabled:opacity-60">
              {status === "sending" ? (
                <>Sending...</>
              ) : (
                <>
                  Send Message <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </RevealOnScroll>
      </div>
    </section>
  )
}
