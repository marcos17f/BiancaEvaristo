import type { Metadata } from "next"
import Link from "next/link"
import BuscaImovel from "@/components/BuscaImovel/BuscaImovel"
import { filtrarImoveis } from "@/lib/imoveis"
import { waLink } from "@/lib/contact"

export const metadata: Metadata = { title: "Imóveis de alto padrão · Bianca Evaristo" }

// Parâmetro repetido na URL (?q=a&q=b) chega como array: vale o primeiro.
type Params = Record<string, string | string[] | undefined>
const um = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v)

export default async function Imoveis({ searchParams }: { searchParams: Promise<Params> }) {
  const raw = await searchParams
  const lista = filtrarImoveis({ pretensao: um(raw.pretensao), tipo: um(raw.tipo), q: um(raw.q), quartos: um(raw.quartos) })

  return (
    <main className="projetos" style={{ minHeight: "100svh" }}>
      <p><Link href="/">← Voltar ao início</Link></p>
      <h2 style={{ margin: "24px 0 32px" }}>Imóveis de alto padrão</h2>
      <BuscaImovel />
      <p className="sub">
        {lista.length ? `${lista.length} imóve${lista.length > 1 ? "is" : "l"} encontrado${lista.length > 1 ? "s" : ""}` : "Nenhum imóvel encontrado com esses filtros."}
      </p>
      <div className="grid">
        {lista.map((i) => (
          <a key={i.id} className="card" target="_blank" rel="noreferrer"
            href={waLink(`Olá, Bianca! Tenho interesse em: ${i.titulo}.`)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/media/${i.id}.jpg`} alt={i.alt} loading="lazy" />
            <div className="card-meta"><span>{i.titulo}</span><small>{i.detalhe}</small></div>
          </a>
        ))}
      </div>
      {!lista.length && (
        <p className="sub"><a href={waLink("Olá, Bianca! Não encontrei o imóvel que procuro no site.")} target="_blank" rel="noreferrer">Falar com a Bianca</a></p>
      )}
    </main>
  )
}
