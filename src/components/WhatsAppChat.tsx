"use client"

import { useEffect, useState } from "react"
import { waLink } from "@/lib/contact"

// Botão fixo na lateral que abre uma janelinha de chat; ao enviar, a conversa continua no WhatsApp.
export default function WhatsAppChat() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")

  // Abre sozinho uma vez por visita, alguns segundos depois de o site carregar.
  useEffect(() => {
    try {
      if (sessionStorage.getItem("wa-seen")) return
    } catch {}
    const id = window.setTimeout(() => {
      setOpen(true)
      try {
        sessionStorage.setItem("wa-seen", "1")
      } catch {}
    }, 5000)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", esc)
    return () => window.removeEventListener("keydown", esc)
  }, [open])

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = text.trim() || "Olá, Bianca! Vi o seu site e quero conversar sobre imóveis."
    window.open(waLink(msg), "_blank", "noopener,noreferrer")
    setText("")
    setOpen(false)
  }

  return (
    <div className="wa">
      {open && (
        <form className="wa-box" onSubmit={send} role="dialog" aria-label="Conversar no WhatsApp">
          <header>
            <span className="wa-av"><img src="/media/bianca.jpg" alt="" width={40} height={40} /></span>
            <div>
              <strong>Bianca Evaristo</strong>
              <small>Imóveis · Goiânia</small>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Fechar">×</button>
          </header>
          <div className="wa-body">
            <p className="wa-msg">Olá! 👋<br />Conte o que você procura: comprar, vender ou investir. A conversa continua pelo WhatsApp.</p>
          </div>
          <div className="wa-in">
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={1} placeholder="Escreva sua mensagem..." onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) send(e) }} />
            <button type="submit" aria-label="Enviar no WhatsApp">➤</button>
          </div>
        </form>
      )}
      <button type="button" className="wa-fab" onClick={() => { setOpen(!open); try { sessionStorage.setItem("wa-seen", "1") } catch {} }} aria-label="Abrir conversa no WhatsApp" aria-expanded={open}>
        {open ? "×" : <img src="/whatsapp.svg" alt="" width={28} height={28} />}
      </button>
    </div>
  )
}
