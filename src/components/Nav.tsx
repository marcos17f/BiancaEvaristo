"use client"

import { useEffect, useState } from "react"
import { waLink } from "@/lib/contact"

const LINKS = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "imoveis", label: "Imóveis" },
  { id: "atuacao", label: "Atuação" },
  { id: "agendar", label: "Contato" },
]

export default function Nav() {
  const [active, setActive] = useState("inicio")

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    )
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <header className="nav">
      <a href="#inicio" className="nav-logo" aria-label="Bianca Evaristo">
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 2h14v3H5v2h8v3H5v4H1z" fill="currentColor" /></svg>
        Bianca
      </a>
      <nav className="nav-pill" aria-label="Principal">
        {LINKS.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={active === l.id ? "on" : ""}>{l.label}</a>
        ))}
      </nav>
      <a className="btn-pill" href={waLink("Olá, Bianca! Vim pelo site e quero agendar uma conversa.")} target="_blank" rel="noopener noreferrer">
        Agendar conversa <i aria-hidden="true">↗</i>
      </a>
    </header>
  )
}
