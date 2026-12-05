import type { TipoImovel } from "@/components/BuscaImovel/types"

export interface Imovel {
  id: string // foto em /media (ex.: "foto1")
  titulo: string
  bairro: string
  cidade: "Goiânia"
  tipo: TipoImovel
  quartos?: number
  detalhe: string
  alt: string
}

// Fotos tiradas dos reels da Bianca, as mesmas da home. Pretensão: todos à venda.
// shortcut: bairro, quartos, banheiros e mobiliado não existem nos dados, e o tipo das fotos de interior (apartamento) é suposto; confirmar com ela e preencher a ficha de cada imóvel.
export const IMOVEIS: Imovel[] = [
  { id: "foto1", titulo: "Vista panorâmica", bairro: "", cidade: "Goiânia", tipo: "apartamento", detalhe: "Alto padrão · Goiânia", alt: "Sala com janela ampla e vista da cidade" },
  { id: "foto2", titulo: "Sala ampla", bairro: "", cidade: "Goiânia", tipo: "apartamento", detalhe: "Alto padrão · Goiânia", alt: "Sala de estar ampla com TV e iluminação em LED" },
  { id: "foto3", titulo: "Sala de jantar integrada", bairro: "", cidade: "Goiânia", tipo: "apartamento", detalhe: "Alto padrão · Goiânia", alt: "Sala de jantar integrada com painel de madeira" },
  { id: "foto4", titulo: "Suíte", bairro: "", cidade: "Goiânia", tipo: "apartamento", detalhe: "Alto padrão · Goiânia", alt: "Suíte decorada com iluminação indireta" },
  { id: "foto5", titulo: "Casa com piscina", bairro: "", cidade: "Goiânia", tipo: "casa", detalhe: "Alto padrão · Goiânia", alt: "Quintal com piscina e gramado" },
  { id: "foto6", titulo: "Torre residencial", bairro: "", cidade: "Goiânia", tipo: "empreendimento", detalhe: "Alto padrão · Goiânia", alt: "Fachada de edifício residencial" },
]

// Sugestões do campo de busca: a cidade e bairros nobres de Goiânia.
export const LOCALIDADES: string[] = [
  ...new Set([
    "Goiânia", "Alphaville Flamboyant", "Jardim América", "Jardim Goiás", "Jardins Mônaco", "Jardins Paris", "Parque Amazônia",
    "Setor Bela Vista", "Setor Bueno", "Setor Marista", "Setor Nova Suíça", "Setor Oeste", "Setor Pedro Ludovico", "Setor Universitário",
  ]),
].sort((a, b) => a.localeCompare(b, "pt-BR"))

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()

export function filtrarImoveis(p: { pretensao?: string; tipo?: string; q?: string; quartos?: string }): Imovel[] {
  const q = norm(p.q ?? "")
  const min = Number(p.quartos) || 0
  return IMOVEIS.filter(
    (i) =>
      p.pretensao !== "alugar" &&
      (!p.tipo || i.tipo === p.tipo) &&
      (!min || i.quartos === undefined || i.quartos >= min) &&
      (!q || norm(`${i.titulo} ${i.bairro} ${i.cidade} ${i.detalhe} alto padrao`).includes(q)),
  )
}
