"use client"

import { useState } from "react"
import BuscaImovel from "@/components/BuscaImovel/BuscaImovel"

type Tipo = "Todos" | "Interiores" | "Exteriores"

// Fotos tiradas dos reels da Bianca. TODO: confirmar com ela quais imóveis seguem disponíveis e trocar por fotos originais.
const IMOVEIS: { key: string; titulo: string; tipo: Exclude<Tipo, "Todos">; alt: string }[] = [
  { key: "foto1", titulo: "Vista panorâmica", tipo: "Interiores", alt: "Sala com janela ampla e vista da cidade" },
  { key: "foto2", titulo: "Sala ampla", tipo: "Interiores", alt: "Sala de estar ampla com TV e iluminação em LED" },
  { key: "foto3", titulo: "Sala de jantar integrada", tipo: "Interiores", alt: "Sala de jantar integrada com painel de madeira" },
  { key: "foto4", titulo: "Suíte", tipo: "Interiores", alt: "Suíte decorada com iluminação indireta" },
  { key: "foto5", titulo: "Casa com piscina", tipo: "Exteriores", alt: "Quintal com piscina e gramado" },
  { key: "foto6", titulo: "Torre residencial", tipo: "Exteriores", alt: "Fachada de edifício residencial" },
]
const ABAS: Tipo[] = ["Todos", "Interiores", "Exteriores"]

export default function Imoveis() {
  const [aba, setAba] = useState<Tipo>("Todos")
  const lista = IMOVEIS.filter((p) => aba === "Todos" || p.tipo === aba)

  return (
    <section id="imoveis" className="projetos">
      <h2 data-reveal>Imóveis em destaque</h2>
      <p className="sub" data-reveal>Ambientes de imóveis que apresento em Goiânia.</p>
      <div style={{ margin: "0 0 32px" }}><BuscaImovel /></div>
      <div className="abas" role="tablist" data-reveal>
        {ABAS.map((a) => (
          <button key={a} role="tab" aria-selected={aba === a} className={aba === a ? "on" : ""} onClick={() => setAba(a)}>{a}</button>
        ))}
      </div>
      <div className="grid">
        {lista.map((p) => (
          <article key={p.key} className="card">
            <img src={`/media/${p.key}.jpg`} alt={p.alt} loading="lazy" />
            <div className="card-meta">
              <span>{p.titulo}</span>
              <small>Goiânia</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
