"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"
import { motion } from "framer-motion"

const phrases = ["Full Stack Developer", "Mern Stack Developer", "IoT Enthusiast"]

function Typewriter() {
  const [text, setText] = useState("")
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const apply = () => setReduced(media.matches)
    apply()
    media.addEventListener("change", apply)
    return () => media.removeEventListener("change", apply)
  }, [])

  useEffect(() => {
    if (reduced) {
      setText(phrases[0])
      return
    }

    const current = phrases[phraseIndex]
    const timeout = setTimeout(
      () => {
        if (isDeleting) {
          setText(current.substring(0, text.length - 1))
          if (text.length === 1) {
            setIsDeleting(false)
            setPhraseIndex((index) => (index + 1) % phrases.length)
          }
        } else {
          setText(current.substring(0, text.length + 1))
          if (text.length === current.length - 1) setIsDeleting(true)
        }
      },
      isDeleting ? 50 : text.length === current.length - 1 ? 2000 : 100,
    )

    return () => clearTimeout(timeout)
  }, [text, isDeleting, phraseIndex, reduced])

  return (
    <p className="min-h-8 max-w-xl font-serif text-2xl italic leading-snug text-accent" aria-live="polite">
      {text}
      <span className="ml-1 inline-block h-[0.85em] w-px translate-y-[2px] bg-accent align-middle motion-safe:animate-pulse" />
    </p>
  )
}

export default function Hero() {
  return (
    <section id="home" className="bg-paper pb-20 pt-28 md:pb-28 md:pt-32 lg:min-h-screen lg:pb-16">
      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <p className="inline-flex items-center gap-2.5 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Available for opportunities
          </p>

          <h1 className="mt-6 font-serif text-[2.75rem] font-medium leading-[0.95] tracking-[-0.03em] text-ink sm:text-6xl lg:text-7xl xl:text-[5.15rem]">
            <span className="mb-3 block font-sans text-lg font-normal tracking-normal text-muted md:text-xl">
              Hi, I&apos;m
            </span>
            <span className="block">Anamika</span>
            <span className="block">Prajapati</span>
          </h1>

          <div className="mt-6">
            <Typewriter />
          </div>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Crafting digital experiences with code and creativity. Full Stack
            Developer specializing in modern web technologies, and IoT systems.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-fill">
              View My Work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-line">
              Contact Me
            </a>
            <a
              href="/Anamika_Prajapati.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-line"
            >
              View CV
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <a
              href="https://github.com/AnamikaPrajapati01"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-ink/75 transition-colors hover:text-accent"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/anamika-prajapati-989007321/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-ink/75 transition-colors hover:text-accent"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="mailto:subiprajapati5@gmail.com"
              className="inline-flex items-center gap-2 text-sm text-ink/75 transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto w-full max-w-md lg:ml-auto lg:max-w-none">
            <div
              className="absolute -right-2 -top-3 h-[86%] w-[78%] bg-accent md:-right-4 md:-top-5"
              aria-hidden="true"
            />
            <div className="relative aspect-[3/4] overflow-hidden bg-sand">
              <Image
                src="/anamika.jpeg"
                alt="Anamika Prajapati — Full Stack Developer based in Kathmandu, Nepal"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 38vw"
                className="object-cover object-[center_18%]"
              />
            </div>
            <p className="mt-4 text-right text-sm uppercase tracking-[0.16em] text-muted">
              Kathmandu, Nepal
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
