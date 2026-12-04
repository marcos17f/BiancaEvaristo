// Só fatos da bio do Instagram. TODO: história dela, aguardando a cliente.
const FATOS = [
  { k: "Onde", v: "Goiânia, GO" },
  { k: "Atuação", v: "Negócios imobiliários" },
  { k: "Valores", v: "Fé e confiança" },
]

export default function Sobre() {
  return (
    <section id="sobre" className="sobre">
      <figure className="sobre-foto" data-reveal>
        <img src="/media/bianca.jpg" alt="Retrato de Bianca Evaristo" width={480} height={854} />
        <figcaption>Bianca Evaristo</figcaption>
      </figure>
      <div className="sobre-txt">
        <span className="kicker" data-reveal>Quem sou</span>
        <h2 data-words>Sou Bianca Evaristo, empresária movida pela fé e especialista em negócios imobiliários, conectando pessoas a grandes oportunidades</h2>
        <dl className="fatos" data-reveal>
          {FATOS.map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
