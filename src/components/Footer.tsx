import { CRECI, INSTAGRAM, waLink } from "@/lib/contact"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <strong>Bianca Evaristo</strong>
          <p>Imóveis em Goiânia: comprar, vender e investir com atendimento próximo.</p>
        </div>
        <div className="footer-cols">
          <div>
            <h4>Site</h4>
            <a href="#sobre">Sobre</a>
            <a href="#imoveis">Imóveis</a>
            <a href="#atuacao">Atuação</a>
            <a href="#agendar">Agendar conversa</a>
          </div>
          <div>
            <h4>Contato</h4>
            <a href={waLink("Olá, Bianca! Vim pelo site.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </div>
      <div className="footer-line">
        <span>© {new Date().getFullYear()} Bianca Evaristo · {CRECI}</span>
        <span>Goiânia, GO</span>
        <span style={{ opacity: 0.6 }}>Desenvolvido por <b>MarcosLab</b></span>
      </div>
      <div className="footer-word" aria-hidden="true">bianca</div>
    </footer>
  )
}
