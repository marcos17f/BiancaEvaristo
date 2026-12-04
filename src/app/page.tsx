import Nav from "@/components/Nav"
import Hero from "@/components/Hero"
import Sobre from "@/components/Sobre"
import Imoveis from "@/components/Imoveis"
import Ambientes from "@/components/Ambientes"
import Atuacao from "@/components/Atuacao"
import Agendar from "@/components/Agendar"
import Footer from "@/components/Footer"
import WhatsAppChat from "@/components/WhatsAppChat"
import ScrollSetup from "@/components/ScrollSetup"

export default function Home() {
  return (
    <>
      <ScrollSetup />
      <Nav />
      <main>
        <Hero />
        <Sobre />
        <Imoveis />
        <Ambientes />
        <Atuacao />
        <Agendar />
      </main>
      <Footer />
      <WhatsAppChat />
    </>
  )
}
