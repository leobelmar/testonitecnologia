import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { Solutions } from '@/components/Solutions';
import { DevCTA } from '@/components/DevCTA';
import { Plans } from '@/components/Plans';
import { Differentials } from '@/components/Differentials';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { ABPopup } from '@/components/ABPopup';
import { Seo } from '@/components/Seo';

const Tecnologia = () => {
  return (
    <div className="min-h-screen">
      <Seo
        title="Suporte de TI e Tecnologia para Empresas em Balneário Camboriú | Testoni Tecnologia"
        description="Suporte de TI, terceirização, redes, segurança eletrônica e telefonia VoIP para empresas em Balneário Camboriú e região. Atendimento direto com o responsável técnico desde 2011."
        path="/tecnologia"
      />
      <ABPopup />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Solutions />
        <DevCTA />
        <Plans />
        <Differentials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Tecnologia;
