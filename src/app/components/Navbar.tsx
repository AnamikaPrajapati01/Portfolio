"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#certificates", label: "Certificates" },
  { href: "#experience", label: "Experience" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false)
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [mobileOpen])

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        mobileOpen ? "border-line bg-paper" : scrolled ? "border-line bg-paper/95" : "border-transparent bg-paper/90"
      }`}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <a
          href="#home"
          onClick={(event) => handleClick(event, "#home")}
          className="font-serif text-xl tracking-tight text-ink"
        >
          Anamika Prajapati
        </a>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => handleClick(event, link.href)}
              className="text-sm text-ink/80 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(event) => handleClick(event, "#contact")}
            className="btn-fill px-5 py-2.5"
          >
            Contact Me
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center text-ink xl:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
    </header>

    <div
      id="mobile-menu"
      className={`fixed inset-0 z-40 bg-paper pt-[4.5rem] xl:hidden ${mobileOpen ? "block" : "hidden"}`}
    >
      <nav className="shell flex h-full flex-col gap-1 overflow-y-auto py-6" aria-label="Mobile">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(event) => handleClick(event, link.href)}
            className="border-b border-line py-4 font-serif text-3xl text-ink"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={(event) => handleClick(event, "#contact")}
          className="btn-fill mt-8 w-full"
        >
          Contact Me
        </a>
      </nav>
    </div>
    </>
  )
}
