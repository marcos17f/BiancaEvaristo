"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { waLink } from "@/lib/contact"
import Versiculo from "@/components/Versiculo"

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const word = useRef<HTMLHeadingElement>(null)
  // Desktop (tela deitada) usa o vídeo horizontal; celular em pé usa o vertical.
  const [land, setLand] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia("(max-aspect-ratio: 1/1)")
    const set = () => setLand(!mq.matches)
    set()
    mq.addEventListener("change", set)
    return () => mq.removeEventListener("change", set)
  }, [])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const ctx = gsap.context(() => {
      const letters = word.current?.querySelectorAll(".l")
      if (!letters || reduce) return
      gsap.from(letters, { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.07, delay: 0.2 })
      gsap.to(word.current, { yPercent: -18, scale: 0.92, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
      gsap.to(".hero-shade", { opacity: 0.85, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="inicio" className="hero" ref={root}>
      <div className="hero-bg" />
      <video key={land ? "land" : "port"} className="hero-video" src={land ? "/media/hero-land.mp4" : "/media/hero-v2.mp4"} poster={land ? "/media/hero-land.jpg" : "/media/hero-v2.jpg"} autoPlay muted loop playsInline preload="auto" />
      <div className="hero-shade" />

      <h1 className="wordmark" ref={word} aria-label="bianca">
        {"bianca".split("").map((c, i) => (
          <span key={i} className="mask"><span className="l" aria-hidden="true">{c}</span></span>
        ))}
      </h1>

      <nav className="hero-chips" aria-label="O que você procura">
        <a href="#atuacao">Comprar</a>
        <a href="#atuacao">Vender</a>
        <a href="#atuacao">Investir</a>
      </nav>

      <div className="hero-copy" data-reveal>
        <p>Imóveis em Goiânia com atendimento próximo: comprar, vender e investir com segurança.</p>
        <a href="#atuacao">Ver como posso ajudar →</a>
      </div>

      <aside className="hero-card" data-reveal>
        <span className="kicker">Imóveis · Goiânia</span>
        <strong>Bianca Evaristo</strong>
        <small>Especialista em negócios imobiliários</small>
        <Versiculo />
        <a className="btn-pill dark" href={waLink("Olá, Bianca! Vi o seu site e quero encontrar um imóvel.")} target="_blank" rel="noopener noreferrer">
          Falar no WhatsApp <i aria-hidden="true">↗</i>
        </a>
      </aside>
    </section>
  )
}
