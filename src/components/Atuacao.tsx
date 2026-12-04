// TODO: textos genéricos, validar com a Bianca (serviços, bairros, diferenciais).
const ITENS = [
  { n: "01", t: "Comprar", d: "Te ajudo a encontrar o imóvel certo para morar, com segurança em cada etapa." },
  { n: "02", t: "Vender", d: "Avaliação, divulgação e negociação para vender bem e sem dor de cabeça." },
  { n: "03", t: "Investir", d: "Oportunidades no mercado imobiliário de Goiânia para fazer o dinheiro render." },
]

export default function Atuacao() {
  return (
    <section id="atuacao" className="processo">
      <h2 data-words>Conectando pessoas a grandes oportunidades</h2>
      <div className="passos">
        {ITENS.map((p) => (
          <div key={p.n} className="passo" data-reveal>
            <span>{p.n}</span>
            <strong>{p.t}</strong>
            <p>{p.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
