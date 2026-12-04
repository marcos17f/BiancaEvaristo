"use client"

import { useEffect, useState } from "react"

// Seção em tela cheia com abas de ambiente, como o "Sala e jantar" do Vistal. Fotos tiradas dos reels da Bianca.
const AMBIENTES = [
  { key: "foto1", aba: "Vista", titulo: "Vista panorâmica", alt: "Sala com janela ampla e vista da cidade" },
  { key: "foto2", aba: "Sala", titulo: "Sala ampla", alt: "Sala de estar ampla com TV e iluminação em LED" },
  { key: "foto3", aba: "Jantar", titulo: "Sala de jantar", alt: "Sala de jantar integrada com painel de madeira" },
  { key: "foto4", aba: "Suíte", titulo: "Suíte", alt: "Suíte decorada com iluminação indireta" },
]

export default function Ambientes() {
  const [i, setI] = useState(0)

  // Troca sozinho a cada 5s; clicar numa aba reinicia a contagem.
  useEffect(() => {
    const id = window.setInterval(() => setI((a) => (a + 1) % AMBIENTES.length), 5000)
    return () => window.clearInterval(id)
  }, [i])

  return (
    <section id="ambientes" className="ambientes-sec">
      {AMBIENTES.map((a, n) => (
        <img key={a.key} src={`/media/${a.key}.jpg`} alt={n === i ? a.alt : ""} aria-hidden={n !== i} className={n === i ? "amb-img on" : "amb-img"} loading="lazy" />
      ))}
      <div className="amb-shade" />
      <div className="amb-top" role="tablist" aria-label="Ambientes">
        {AMBIENTES.map((a, n) => (
          <button key={a.key} role="tab" aria-selected={n === i} className={n === i ? "on" : ""} onClick={() => setI(n)}>{a.aba}</button>
        ))}
      </div>
      <div className="amb-cap" data-reveal>
        <span className="kicker">Ambientes</span>
        <h2>{AMBIENTES[i].titulo}</h2>
      </div>
    </section>
  )
}
