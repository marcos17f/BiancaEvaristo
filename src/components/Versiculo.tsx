"use client"

import { useEffect, useState } from "react"

// Almeida Revista e Corrigida. TODO: a Bianca pode trocar/acrescentar versículos de preferência dela.
const VERSICULOS = [
  { t: "Se o Senhor não edificar a casa, em vão trabalham os que a edificam.", r: "Salmos 127:1" },
  { t: "Com sabedoria se edifica a casa, e com a inteligência ela se firma.", r: "Provérbios 24:3" },
  { t: "Eu e a minha casa serviremos ao Senhor.", r: "Josué 24:15" },
  { t: "Entrega o teu caminho ao Senhor; confia nele, e ele o fará.", r: "Salmos 37:5" },
  { t: "Confia ao Senhor as tuas obras, e os teus pensamentos serão estabelecidos.", r: "Provérbios 16:3" },
]

// Troca de versículo a cada 8s, com fade; começa por um aleatório para não repetir sempre o primeiro.
export default function Versiculo() {
  const [i, setI] = useState(0)
  const [on, setOn] = useState(false)

  useEffect(() => {
    setI(Math.floor(Math.random() * VERSICULOS.length))
    setOn(true)
    let swap: number
    const id = window.setInterval(() => {
      setOn(false)
      swap = window.setTimeout(() => {
        setI((a) => (a + 1) % VERSICULOS.length)
        setOn(true)
      }, 500)
    }, 8000)
    return () => {
      window.clearInterval(id)
      window.clearTimeout(swap)
    }
  }, [])

  return (
    <blockquote className={on ? "versiculo on" : "versiculo"}>
      <p>“{VERSICULOS[i].t}”</p>
      <cite>{VERSICULOS[i].r}</cite>
    </blockquote>
  )
}
