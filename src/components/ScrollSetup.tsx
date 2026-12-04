"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Animações globais de scroll: [data-reveal] sobe e aparece; [data-words] acende palavra por palavra.
export default function ScrollSetup() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 40, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        const text = el.textContent ?? ""
        el.setAttribute("aria-label", text)
        el.innerHTML = text.split(" ").map((w) => `<span aria-hidden="true" class="w">${w}</span>`).join(" ")
        gsap.fromTo(el.querySelectorAll(".w"), { opacity: 0.15 }, {
          opacity: 1, stagger: 0.1, ease: "none",
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        })
      })
    })
    return () => ctx.revert()
  }, [])

  return null
}
