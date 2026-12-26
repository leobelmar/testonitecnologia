import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, Code2, Smartphone, Globe, Brain, Rocket, Monitor,
  CheckCircle, Phone, Sparkles, Clock, CalendarDays, FileSpreadsheet, UserCheck, Users, Wallet,
  MessageSquare, PencilRuler, Hammer, LifeBuoy,
} from 'lucide-react';
import { Footer } from '@/components/Footer';
import { Seo } from '@/components/Seo';
import logoBranco from '@/assets/logo-branco.png';
import { gruposProjetos, type Projeto } from '@/data/projetos';

const WHATSAPP = 'https://wa.me/5547992858578';

const numeros = [
  { valor: '+200', texto: 'projetos de tecnologia conduzidos' },
  { valor: '16 anos', texto: 'de experiência com empresas' },
  { valor: 'IA', texto: 'no desenvolvimento, para entregar mais rápido' },
];

const oQueFazemos = [
  { icon: Monitor, title: 'Sistemas de gestão', desc: 'Financeiro, operação, estoque, compras, tarefas e relatórios desenhados em cima da rotina da sua empresa.' },
  { icon: Smartphone, title: 'Aplicativos e plataformas', desc: 'Aplicativos para equipes e clientes, portais, marketplaces e sistemas por assinatura.' },
  { icon: Globe, title: 'Sites', desc: 'Sites institucionais e páginas de venda com identidade própria, prontos para aparecer nas buscas.' },
];

const rh = [
  { icon: Clock, label: 'Ponto e correções' },
  { icon: CalendarDays, label: 'Escalas e jornadas' },
  { icon: FileSpreadsheet, label: 'Folha e horas extras' },
  { icon: Wallet, label: 'Rescisões e acertos' },
  { icon: UserCheck, label: 'Presença e ocorrências' },
  { icon: Users, label: 'Banco de talentos' },
];

const etapas = [
  { icon: MessageSquare, title: 'Entendimento', desc: 'Conversamos sobre a operação e o problema real que o sistema precisa resolver.' },
  { icon: PencilRuler, title: 'Desenho', desc: 'Definimos telas, regras e prioridades antes de escrever a primeira linha.' },
  { icon: Hammer, title: 'Construção', desc: 'Entregas em etapas, que você acompanha e testa enquanto o sistema toma forma.' },
  { icon: LifeBuoy, title: 'Operação', desc: 'Publicamos, treinamos a equipe e seguimos evoluindo o sistema com você.' },
];

function ProjetoCard({ projeto, destaque }: { projeto: Projeto; destaque?: boolean }) {
  const Icone = projeto.icone;
  return (
    <article className={`card-premium overflow-hidden flex flex-col ${destaque ? 'lg:col-span-2 lg:grid lg:grid-cols-2' : ''}`}>
      {projeto.imagem ? (
        <div className={`bg-secondary border-b border-border flex flex-col ${destaque ? 'lg:border-b-0 lg:border-r' : ''}`}>
          <div className="flex items-center gap-1.5 px-4 py-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/30" />
            <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/30" />
            <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/30" />
          </div>
          <img
            src={projeto.imagem}
            alt={`Tela do projeto ${projeto.nome}`}
            loading="lazy"
            width={1200}
            height={750}
            className={`w-full aspect-[16/10] object-cover object-top ${destaque ? 'lg:flex-1 lg:aspect-auto lg:min-h-0' : ''}`}
          />
        </div>
      ) : (
        <div
          className="aspect-[16/6] flex items-center gap-5 px-8 text-white"
          style={{ background: 'var(--gradient-hero)' }}
        >
          {Icone && (
            <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <Icone className="h-7 w-7" />
            </div>
          )}
          <span className="text-2xl sm:text-3xl font-bold tracking-tight">{projeto.nome}</span>
        </div>
      )}

      <div className={`p-6 sm:p-8 flex flex-col flex-1 ${destaque ? 'lg:p-10 lg:justify-center' : ''}`}>
        <span className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">{projeto.segmento}</span>
        <h3 className="text-2xl font-bold text-foreground mb-3">{projeto.nome}</h3>
        <p className="text-muted-foreground mb-5 leading-relaxed">{projeto.resumo}</p>

        <p className="text-sm font-semibold text-foreground mb-3">O que entregamos</p>
        <ul className="space-y-2.5 mb-6">
          {projeto.entregas.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/80">
              <CheckCircle className="h-4 w-4 text-accent mt-0.5 shrink-0" />
              {item}
            </li>
          ))}
        </ul>

        {projeto.link && (
          <a
            href={projeto.link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${destaque ? '' : 'mt-auto '}inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors self-start`}
          >
            {projeto.link.label}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Desenvolvimento() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Desenvolvimento de Sistemas, Aplicativos e Sites sob Medida | Testoni Tecnologia"
        description="Sistemas de gestão, aplicativos e sites desenvolvidos do zero. Conheça projetos entregues como SC Poker, FastChef, Rumo, Six Hub e EDI Serviços Temporários."
        path="/desenvolvimento"
      />

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

        <div className="container-width relative z-10 px-4 sm:px-6 lg:px-8 pt-6 pb-20 sm:pb-28">
          <div className="flex items-center justify-between gap-4 mb-16 sm:mb-20">
            <Link to="/" aria-label="Testoni Tecnologia — início">
              <img src={logoBranco} alt="Testoni Tecnologia" className="h-8 sm:h-10 w-auto" />
            </Link>
            <div className="flex items-center gap-3">
              <Link to="/tecnologia" className="hidden sm:inline-flex text-sm font-medium text-white/80 hover:text-white transition-colors">
                Serviços de TI
              </Link>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-white text-navy-deep rounded-lg hover:bg-white/90 transition-colors"
              >
                <Phone className="h-4 w-4" />
                Fale Conosco
              </a>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <Code2 className="h-4 w-4 text-white/90" />
            <span className="text-sm font-medium text-white/90">Desenvolvimento de sistemas, aplicativos e sites</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 max-w-4xl animate-slide-up">
            Da ideia ao sistema em operação.
            <br />
            <span className="text-white/75">E nós mostramos o que já entregamos.</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mb-10">
            Criamos sistemas de gestão, aplicativos e sites do zero, em cima da rotina real de cada empresa. Abaixo estão projetos que saíram do papel e estão em uso.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <a
              href="#projetos"
              className="inline-flex items-center justify-center gap-2 bg-white text-navy-deep px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-all shadow-lg"
            >
              Ver projetos entregues
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/20 px-8 py-4 rounded-lg font-medium hover:bg-white/20 transition-all"
            >
              Quero falar sobre o meu projeto
            </a>
          </div>

          <dl className="grid sm:grid-cols-3 gap-6 max-w-3xl border-t border-white/15 pt-8">
            {numeros.map((n) => (
              <div key={n.valor}>
                <dt className="text-3xl font-bold text-white">{n.valor}</dt>
                <dd className="text-sm text-white/70 mt-1">{n.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* O que fazemos */}
      <section className="section-padding bg-background">
        <div className="container-width">
          <div className="max-w-3xl mb-12">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">O que desenvolvemos</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Tecnologia feita para o seu negócio, não adaptada de outro.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {oQueFazemos.map((item) => (
              <div key={item.title} className="card-premium p-7">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lançamento RH */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 bg-background">
        <div className="container-width">
          <div className="rounded-3xl overflow-hidden text-white p-8 sm:p-12 lg:p-14" style={{ background: 'var(--gradient-hero)' }}>
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-white text-navy-deep rounded-full px-4 py-1.5 mb-6 text-sm font-semibold">
                  <Sparkles className="h-4 w-4" />
                  Lançamento
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
                  Sistema de RH completo
                </h2>
                <p className="text-white/80 text-lg leading-relaxed mb-4">
                  Nasceu como o módulo de RH do SC Poker, rodando na operação diária dos clubes. Cresceu tanto que virou um sistema novo e completo, pronto para qualquer empresa.
                </p>
                <p className="text-white/70 leading-relaxed mb-8">
                  Do registro de ponto à folha, tudo no mesmo lugar e com as regras da sua empresa.
                </p>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-navy-deep px-7 py-3.5 rounded-lg font-semibold hover:bg-white/90 transition-all"
                >
                  Consulte
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
              <ul className="grid grid-cols-2 gap-3">
                {rh.map((item) => (
                  <li key={item.label} className="flex items-center gap-3 rounded-xl bg-white/10 border border-white/10 px-4 py-4">
                    <item.icon className="h-5 w-5 text-white/90 shrink-0" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projetos */}
      <section id="projetos" className="section-padding bg-silver scroll-mt-4">
        <div className="container-width">
          <div className="max-w-3xl mb-14">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Projetos entregues</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-5">
              O que já fizemos pelos nossos clientes
            </h2>
            <p className="text-lg text-muted-foreground">
              Sistemas completos, soluções sob medida e sites. Cada um resolve um problema real de operação.
            </p>
          </div>

          <div className="space-y-20">
            {gruposProjetos.map((grupo) => (
              <div key={grupo.id}>
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-8 pb-4 border-b border-border">
                  <h3 className="text-2xl font-bold text-foreground">{grupo.titulo}</h3>
                  <p className="text-muted-foreground">{grupo.descricao}</p>
                </div>
                <div className="grid lg:grid-cols-2 gap-8">
                  {grupo.projetos.map((projeto, i) => (
                    <ProjetoCard
                      key={projeto.nome}
                      projeto={projeto}
                      destaque={i === 0 && grupo.projetos.length % 2 === 1 && !!projeto.imagem}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como trabalhamos */}
      <section className="section-padding bg-background">
        <div className="container-width">
          <div className="max-w-3xl mb-12">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Como trabalhamos</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Método de quem entrega, do primeiro papo ao sistema no ar.
            </h2>
          </div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {etapas.map((etapa, i) => (
              <li key={etapa.title} className="relative card-premium p-7">
                <span className="absolute top-6 right-6 text-4xl font-bold text-muted">{i + 1}</span>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-5">
                  <etapa.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{etapa.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{etapa.desc}</p>
              </li>
            ))}
          </ol>

          <div className="grid sm:grid-cols-2 gap-6 mt-8">
            <div className="flex items-start gap-4 p-6 rounded-xl bg-secondary border border-border">
              <Brain className="h-6 w-6 text-accent shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Inteligência artificial no desenvolvimento.</strong> Usamos IA para acelerar as entregas e reduzir custos, sem abrir mão de revisão humana.
              </p>
            </div>
            <div className="flex items-start gap-4 p-6 rounded-xl bg-secondary border border-border">
              <Rocket className="h-6 w-6 text-accent shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Gestão profissional de projeto.</strong> Cada sistema é conduzido com método, experiência e visão de negócio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="section-padding" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container-width text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 max-w-3xl mx-auto leading-tight">
            Tem um sistema, aplicativo ou site em mente?
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Conte o que a sua empresa precisa. Avaliamos o projeto e passamos prazo e valores sob consulta.
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white text-navy-deep px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-all shadow-lg"
          >
            Consulte pelo WhatsApp
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
