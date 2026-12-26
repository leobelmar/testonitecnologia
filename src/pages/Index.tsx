import { Link } from 'react-router-dom';
import { ArrowRight, Code2, MonitorCog, Phone, User, Check } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { Seo } from '@/components/Seo';
import logoBranco from '@/assets/logo-branco.png';

const caminhos = [
  {
    to: '/tecnologia',
    icon: MonitorCog,
    eyebrow: 'Informática e Tecnologia',
    title: 'Serviços de TI para a minha empresa',
    desc: 'Suporte, redes, segurança e telefonia para o dia a dia da operação.',
    itens: [
      'Suporte de TI e terceirização',
      'Redes, Wi-Fi e infraestrutura',
      'Câmeras, controle de acesso e VoIP',
      'Gestão especializada por segmento',
    ],
    cta: 'Ver serviços de tecnologia',
  },
  {
    to: '/desenvolvimento',
    icon: Code2,
    eyebrow: 'Desenvolvimento',
    title: 'Um sistema, aplicativo ou site sob medida',
    desc: 'Do zero até o sistema em operação, com projetos reais já entregues.',
    itens: [
      'Sistemas de gestão completos',
      'Aplicativos e plataformas online',
      'Sites institucionais e de vendas',
      'Conheça os projetos entregues',
    ],
    cta: 'Ver desenvolvimento e projetos',
  },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      <Seo
        title="Testoni Tecnologia — TI para Empresas e Desenvolvimento de Sistemas | Balneário Camboriú SC"
        description="Serviços de informática e tecnologia para empresas e desenvolvimento de sistemas, aplicativos e sites sob medida. Testoni Tecnologia, Balneário Camboriú – SC, desde 2011."
        path="/"
      />

      <main
        className="relative min-h-screen flex flex-col overflow-hidden"
        style={{ background: 'var(--gradient-hero)' }}
      >
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

        {/* Barra superior */}
        <header className="relative z-10 container-width w-full px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between gap-4">
          <img src={logoBranco} alt="Testoni Tecnologia" className="h-7 sm:h-10 w-auto" />
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 whitespace-nowrap text-sm font-medium text-white/90 hover:text-white border border-white/20 rounded-lg hover:bg-white/10 transition-colors"
            >
              <User className="h-4 w-4 shrink-0" />
              <span className="sm:hidden">Portal</span>
              <span className="hidden sm:inline">Portal do Cliente</span>
            </Link>
            <a
              href="https://wa.me/5547992858578"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-white text-navy-deep rounded-lg hover:bg-white/90 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>Fale Conosco</span>
            </a>
          </div>
        </header>

        {/* Escolha */}
        <div className="relative z-10 flex-1 flex items-center">
          <div className="container-width w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            <div className="max-w-3xl mb-10 sm:mb-12 animate-slide-up">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60 mb-4">
                Testoni Tecnologia · Balneário Camboriú – SC
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5">
                O que a sua empresa procura hoje?
              </h1>
              <p className="text-lg sm:text-xl text-white/80">
                Escolha um caminho e vá direto ao que interessa.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5 lg:gap-8">
              {caminhos.map((c) => (
                <Link
                  key={c.to}
                  to={c.to}
                  className="group relative flex flex-col rounded-2xl bg-white/[0.07] hover:bg-white backdrop-blur-sm border border-white/15 hover:border-white p-7 sm:p-9 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <div className="w-14 h-14 rounded-xl bg-white/10 group-hover:bg-primary/10 flex items-center justify-center mb-6 transition-colors">
                    <c.icon className="h-7 w-7 text-white group-hover:text-primary transition-colors" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 group-hover:text-accent transition-colors mb-2">
                    {c.eyebrow}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-foreground transition-colors leading-snug mb-3">
                    {c.title}
                  </h2>
                  <p className="text-white/75 group-hover:text-muted-foreground transition-colors mb-6">
                    {c.desc}
                  </p>
                  <ul className="space-y-2.5 mb-8">
                    {c.itens.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-white/85 group-hover:text-foreground/80 transition-colors">
                        <Check className="h-4 w-4 shrink-0 text-white/60 group-hover:text-accent transition-colors" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-2 font-semibold text-white group-hover:text-primary transition-colors">
                    {c.cta}
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>

            <p className="mt-8 text-sm text-white/60">
              Não sabe por onde começar?{' '}
              <a
                href="https://wa.me/5547992858578"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-white/80"
              >
                Fale com a gente pelo WhatsApp
              </a>
              .
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
