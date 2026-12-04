"use client"

import { useMemo, useState } from "react"
import { waLink } from "@/lib/contact"

const TIPOS = ["Comprar", "Vender", "Investir"]
const HORAS = ["9h", "10h30", "14h", "16h"]
const DIAS_SEMANA = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"]

export default function Agendar() {
  const dias = useMemo(() => {
    const out: Date[] = []
    const d = new Date()
    while (out.length < 6) {
      d.setDate(d.getDate() + 1)
      if (d.getDay() !== 0) out.push(new Date(d))
    }
    return out
  }, [])
  const [tipo, setTipo] = useState(TIPOS[0])
  const [dia, setDia] = useState(0)
  const [hora, setHora] = useState(HORAS[0])
  const [nome, setNome] = useState("")

  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    const d = dias[dia]
    const msg = `Olá! Sou ${nome.trim() || "um cliente"} e quero agendar uma conversa para ${tipo.toLowerCase()} um imóvel, ${DIAS_SEMANA[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1} às ${hora}.`
    window.open(waLink(msg), "_blank", "noopener,noreferrer")
  }

  return (
    <section id="agendar" className="agendar">
      <img className="agendar-bg" src="/media/hero.jpg" alt="" />
      <div className="agendar-shade" />
      <div className="agendar-in">
        <div data-reveal>
          <h2>Marque a conversa</h2>
          <p>Escolha o objetivo, o dia e o horário. A confirmação vem pelo WhatsApp.</p>
        </div>
        <form className="agendar-form" onSubmit={enviar} data-reveal>
          <label>Objetivo
            <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
              {TIPOS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <div className="chips" role="group" aria-label="Dia">
            {dias.map((d, i) => (
              <button type="button" key={i} className={dia === i ? "on" : ""} onClick={() => setDia(i)}>
                <small>{DIAS_SEMANA[d.getDay()]}</small>{d.getDate()}
              </button>
            ))}
          </div>
          <div className="chips" role="group" aria-label="Horário">
            {HORAS.map((h) => (
              <button type="button" key={h} className={hora === h ? "on" : ""} onClick={() => setHora(h)}>{h}</button>
            ))}
          </div>
          <label>Seu nome
            <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como podemos te chamar?" autoComplete="name" />
          </label>
          <button type="submit" className="btn-light">Confirmar pelo WhatsApp</button>
        </form>
      </div>
    </section>
  )
}
