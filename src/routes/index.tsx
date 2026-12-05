import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Compass,
  Shield,
  BarChart3,
  Cog,
  Bot,
  Sparkles,
  BookOpen,
  Calendar,
  Gauge,
  Users,
  Server,
  Wallet,
  Database,
  UserCheck,
  Scale,
  Lock,
  Network,
  Activity,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { HeroStatsPanel } from "@/components/HeroStatsPanel";
import { Testimonials } from "@/components/Testimonials";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IGOV.IA — O futuro da IA começa pela Governança" },
      { name: "description", content: "O IGOV.IA ajuda organizações públicas e privadas a implementar Inteligência Artificial com estratégia, confiança e responsabilidade." },
      { property: "og:title", content: "IGOV.IA — O futuro da IA começa pela Governança" },
      { property: "og:description", content: "Diagnóstico de maturidade, framework de governança e implementação responsável de IA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const pillars = [
  { icon: Compass, title: "Estratégia", text: "Alinhamento da IA à estratégia institucional." },
  { icon: Shield, title: "Governança", text: "Riscos, ética, compliance e segurança jurídica." },
  { icon: BarChart3, title: "Maturidade", text: "Diagnóstico, métricas e evolução contínua." },
  { icon: Cog, title: "Projetos", text: "Metodologia própria para projetos de IA." },
  { icon: Bot, title: "Agentes", text: "Desenvolvimento de agentes inteligentes." },
  { icon: Sparkles, title: "Capacitação", text: "Formação de lideranças e times técnicos." },
];

const audiences = [
  { title: "Setor Público", text: "Adoção responsável de IA, governança institucional e melhoria de serviços públicos." },
  { title: "Indústria", text: "Estruturação de projetos, automações e inteligência aplicada à eficiência operacional." },
  { title: "Comércio", text: "Análise de mercado, produtividade e uso estratégico da IA em processos comerciais." },
  { title: "Serviços", text: "Soluções inteligentes para atendimento, gestão e tomada de decisão." },
];

const dimensoes = [
  { icon: Compass, t: "Estratégia e Governança", d: "Alinhamento estratégico e políticas corporativas claras." },
  { icon: Users, t: "Cultura, Pessoas e Comunicação", d: "Capacitação de times e gestão de mudanças organizacionais." },
  { icon: Server, t: "Estrutura Tecnológica", d: "Infraestrutura robusta para suportar modelos de IA." },
  { icon: Wallet, t: "Investimentos, Custos e Despesas", d: "Gestão financeira eficiente de projetos de IA." },
  { icon: Database, t: "Qualidade de Dados", d: "Governança de dados para garantir inputs confiáveis." },
  { icon: UserCheck, t: "Impacto no Usuário Final", d: "Experiência do usuário e transparência nas interações." },
  { icon: Scale, t: "Compliance, Riscos e Ética", d: "Conformidade legal e princípios éticos aplicados." },
  { icon: Lock, t: "Segurança da Informação", d: "Proteção contra vulnerabilidades e ataques adversariais." },
  { icon: Network, t: "Fornecedores e Integrações", d: "Gestão de riscos em ecossistemas de terceiros." },
  { icon: Activity, t: "Monitoramento e Melhoria Contínua", d: "Métricas de performance e reavaliação constante." },
];

const valores = [
  { t: "Transparência", d: "Acreditamos que a transparência é a base da confiança e da governança eficaz da Inteligência Artificial." },
  { t: "Ética", d: "A ética deve orientar todas as decisões no desenvolvimento e na aplicação de sistemas de IA." },
  { t: "Inclusão", d: "A governança de IA deve considerar e proteger os interesses de todos os segmentos da sociedade." },
  { t: "Rigor Técnico", d: "Nossas análises e recomendações são fundamentadas em evidências científicas e melhores práticas." },
  { t: "Independência", d: "Mantemos independência institucional para garantir imparcialidade em avaliações e posicionamentos." },
  { t: "Responsabilidade", d: "Atuamos com responsabilidade social, ambiental e institucional em todas as nossas iniciativas." },
];

const explore = [
  { icon: Cog, t: "Soluções", d: "Diagnóstico, consultoria, educação e agentes inteligentes.", to: "/solucoes" as const },
  { icon: BookOpen, t: "Publicações", d: "Artigos, pesquisas e análises sobre IA responsável.", to: "/knowledge-hub" as const },
  { icon: Calendar, t: "AI Governance Forum", d: "Encontros e debates sobre o futuro da governança.", to: "/forum" as const },
];

const news = [
  {
    title: "Governança de Inteligência Artificial: o desafio de inovar com responsabilidade em um mundo em transformação",
    date: "25 Nov 2026",
    category: "Artigos",
    url: "https://tibahia.com/artigos/governanca-de-inteligencia-artificial-o-desafio-de-inovar-com-responsabilidade-em-um-mundo-em-transformacao/",
    image: "https://tibahia.com/wp-content/uploads/2026/11/fabio-martins-ceo-da-igovia-artigo-guia-tibahia.jpg",
  },
  {
    title: "AI Governance Forum fecha primeira edição em Salvador com painéis de RH, dados, startups e mídia, com segunda edição já confirmada para 2027",
    date: "17 Nov 2026",
    category: "Eventos",
    url: "https://tibahia.com/eventos/ai-governance-forum-fecha-primeira-edicao-em-salvador-com-paineis-de-rh-dados-startups-e-midia-com-segunda-edicao-ja-confirmada-para-2027/",
    image: "https://tibahia.com/wp-content/uploads/2026/11/ai-governance-forum-2026-tarde-fabio-entrevista-tibahia.jpg",
  },
  {
    title: "Primeiro fórum de governança de IA da Bahia reúne tribunais, governo, indústria e empresas de tecnologia em Salvador",
    date: "14 Nov 2026",
    category: "Eventos",
    url: "https://tibahia.com/eventos/primeiro-forum-de-governanca-de-ia-da-bahia-reune-tribunais-governo-industria-e-empresas-de-tecnologia-em-salvador/",
    image: "https://tibahia.com/wp-content/uploads/2026/11/ai-governance-forum-2026-publico.jpg",
  },
  {
    title: "IGOV.IA e Semantix firmam parceria comercial para expandir soluções corporativas de Inteligência Artificial",
    date: "29 Jul 2026",
    category: "Negócios",
    url: "https://tibahia.com/negocios/igov-ia-e-semantix-firmam-parceria-comercial-para-expandir-solucoes-corporativas-de-inteligencia-artificial/",
    image: "https://tibahia.com/wp-content/uploads/2026/07/parceria_empresas_ia_inteligencia-artificial_copilot.jpg",
  },
  {
    title: "AI Governance Forum reunirá líderes para discutir o futuro da Governança em Inteligência Artificial",
    date: "08 Jul 2026",
    category: "Eventos",
    url: "https://tibahia.com/eventos/ai-governance-forum-reunira-lideres-para-discutir-o-futuro-da-governanca-em-inteligencia-artificial/",
    image: "https://tibahia.com/wp-content/uploads/2026/07/ai-governance-forum-770.jpg",
  },
  {
    title: "IGOV.IA é selecionado para integrar o Minex Hub e contribuir com a inovação no setor de mineração baiano",
    date: "16 Jun 2026",
    category: "Negócios",
    url: "https://tibahia.com/negocios/igov-ia-e-selecionado-para-integrar-o-minex-hub-e-contribuir-com-a-inovacao-no-setor-de-mineracao-baiano/",
    image: "https://tibahia.com/wp-content/uploads/2026/06/igovia-e-selecionado-para-integrar-o-minex-hub.jpg",
  },
  {
    title: "CHIP reúne CIOs baianos para debater inteligência orientada por dados e anuncia parceria com a IGOVIA",
    date: "27 Mai 2026",
    category: "Eventos",
    url: "https://tibahia.com/eventos/chip-reune-cios-baianos-para-debater-inteligencia-orientada-por-dados-e-anuncia-parceria-com-a-igovia/",
    image: "https://tibahia.com/wp-content/uploads/2026/05/chip_bulk_evento_salvador_2026_destaque.jpg",
  },
  {
    title: "TRE-BA Realiza Avaliação de Maturidade em Inteligência Artificial com Framework IGOVIA",
    date: "26 Mai 2026",
    category: "Governo",
    url: "https://tibahia.com/govorg/tre-ba-realiza-avaliacao-de-maturidade-em-inteligencia-artificial-com-framework-igovia/",
    image: "https://tibahia.com/wp-content/uploads/2026/05/tre-bahia.jpg",
  },
  {
    title: "IGOVIA: Plataforma Brasileira de IA Impulsiona a Governança e a Maturidade Digital nas Organizações",
    date: "03 Mar 2026",
    category: "Startups",
    url: "https://tibahia.com/startups/igovia-plataforma-brasileira-de-ia-impulsiona-a-governanca-e-a-maturidade-digital-nas-organizacoes/",
    image: "https://tibahia.com/wp-content/uploads/2026/03/igovia-fabio-martins-770.jpg",
  },
  {
    title: "FIEB promove workshop sobre Governança em IA para gestores e executivos",
    date: "10 Fev 2026",
    category: "Eventos",
    url: "https://tibahia.com/eventos/fieb-promove-workshop-sobre-governanca-em-ia-para-gestores-e-executivos/",
    image: "https://tibahia.com/wp-content/uploads/2026/02/fabio-martins-e-marcone-delano-fieb.jpg",
  },
  {
    title: "Fábio Martins lança segundo livro para líderes, gestores e executivos que buscam implementar governança sólida em soluções de IA nas organizações",
    date: "06 Dez 2025",
    category: "Mídia",
    url: "https://tibahia.com/midia/fabio-martins-lanca-segundo-livro-para-lideres-gestores-e-executivos-que-buscam-implementar-governanca-solida-em-solucoes-de-ia-nas-organizacoes/",
    image: "https://tibahia.com/wp-content/uploads/2025/12/fabio-martins-novo-livro-governanca-em-ia-4-770.jpg",
  },
];

const cardClass =
  "group rounded-2xl border border-border bg-card/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-card hover:shadow-[0_20px_50px_-30px_var(--color-primary)]";

function Index() {
  return (
    <PageShell transparentHeader>
      {/* Hero */}
      <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-border/60">
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-4 pb-24 pt-36 sm:px-6 lg:grid-cols-[1.4fr_0.6fr] lg:px-8 lg:pb-32 lg:pt-40">
          <div>
            <Reveal>
              <p className="mb-8 inline-flex items-center gap-2 border-l-2 border-brand pl-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary">
                IGOV.IA — INSTITUTO DE GOVERNANÇA EM INTELIGÊNCIA ARTIFICIAL
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
                O futuro da IA começa pela Governança.
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                O IGOV.IA ajuda organizações públicas e privadas a implementar Inteligência
                Artificial com estratégia, confiança e responsabilidade.
              </p>
            </Reveal>
            <Reveal delay={270}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  to="/contato"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_16px_40px_-16px_var(--color-primary)]"
                >
                  Solicitar Diagnóstico
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <a
                  href="#framework"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card"
                >
                  Conhecer o Framework
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={320} y={32}>
            <Parallax speed={0.08}>
              <HeroStatsPanel />
            </Parallax>
          </Reveal>
        </div>
      </section>

      {/* Instituto */}
      <section id="instituto" className="border-t border-border/60">
        <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-14 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Instituto</p>
              <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-5xl">
                Governança que transforma a IA em valor para a sociedade.
              </h2>
              <p className="mt-5 text-muted-foreground">
                O IGOV.IA promove a adoção ética, segura, responsável e estratégica da Inteligência
                Artificial em organizações públicas e privadas.
              </p>
            </div>
          </Reveal>

          <div className="max-w-4xl space-y-6 text-lg leading-relaxed text-muted-foreground">
            <Reveal>
              <p>
                O <strong className="text-foreground">IGOV.IA — Instituto de Governança em Inteligência Artificial</strong> tem
                como propósito promover a adoção ética, segura, responsável e estratégica da Inteligência
                Artificial nas organizações públicas e privadas, contribuindo para que a tecnologia seja
                utilizada como instrumento de desenvolvimento humano, inovação, eficiência e geração de
                valor para a sociedade.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <p>
                O Instituto atua como agente de transformação e disseminação de conhecimento, apoiando
                instituições na construção de modelos de governança capazes de equilibrar inovação,
                gestão de riscos, conformidade regulatória, transparência, segurança da informação e
                respeito aos direitos fundamentais.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p>
                Por meio de pesquisa, educação, desenvolvimento de metodologias, diagnósticos de
                maturidade, capacitação de lideranças e apoio à implementação de boas práticas, o
                IGOV.IA busca fortalecer a confiança nas soluções de Inteligência Artificial e contribuir
                para a formação de organizações mais preparadas para os desafios da economia digital.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="rounded-3xl border border-primary/30 bg-primary/5 p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Nossa missão</p>
                <p className="mt-4 text-lg font-semibold text-foreground">
                  Promover a governança responsável da Inteligência Artificial por meio de pesquisa,
                  educação, metodologias e advocacy, contribuindo para que a IA seja desenvolvida e
                  utilizada de forma ética, transparente e benéfica para toda a sociedade.
                </p>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="rounded-3xl border border-border bg-card/60 p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Nossa visão</p>
                <p className="mt-4 text-lg font-semibold text-foreground">
                  Ser referência em governança da Inteligência Artificial no Brasil e na América Latina,
                  reconhecida pela qualidade de seus padrões, relevância no debate regulatório e
                  excelência de seus programas educacionais.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="mt-10 rounded-3xl border border-primary/30 bg-primary/5 p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Nossa razão de existir</p>
              <p className="mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
                Construir um futuro em que a Inteligência Artificial seja governada com responsabilidade,
                utilizada com propósito e aplicada para gerar benefícios sustentáveis para organizações e
                para a sociedade.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Valores */}
      <section className="border-t border-border/60 bg-card/30">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Nossos valores</p>
              <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
                Os princípios que orientam todas as nossas ações e decisões.
              </h2>
            </div>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {valores.map((p, i) => (
              <Reveal key={p.t} delay={i * 60}>
                <div className="rounded-2xl border border-border bg-background p-6">
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm font-semibold text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="text-lg font-semibold text-foreground">{p.t}</h3>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pilares */}
      <section className="flex min-h-screen items-center border-t border-border/60">
        <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-14 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">O que oferecemos</p>
              <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-5xl">
                Um ecossistema estruturado para adoção, gestão e evolução da IA.
              </h2>
              <p className="mt-5 text-muted-foreground">
                Mais do que implementar ferramentas, o IGOV.IA orienta a construção de uma base
                estratégica para que a IA seja aplicada com segurança, eficiência e impacto real.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 70}>
                <div className={cardClass}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Framework */}
      <section id="framework" className="relative flex min-h-screen items-center overflow-hidden border-t border-border/60 bg-card/20">
        <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-14 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Framework</p>
              <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-5xl">
                As 10 dimensões que sustentam a maturidade institucional em IA.
              </h2>
              <p className="mt-5 text-muted-foreground">
                Nossa metodologia avalia e orienta a adoção da IA a partir de dimensões estratégicas,
                técnicas, jurídicas e operacionais — mais de 100 questões e 9 níveis de maturidade que
                revelam onde sua organização está e o caminho para onde precisa chegar.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {dimensoes.map(({ icon: Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 45}>
                <article className="group flex h-full flex-col rounded-2xl border border-border bg-background/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-card">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-foreground">{t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Como funciona */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              { n: "01", t: "Avaliação", d: "Mapeamento institucional das 10 dimensões com instrumentos próprios." },
              { n: "02", t: "Pontuação", d: "Classificação de maturidade por dimensão e visão consolidada." },
              { n: "03", t: "Plano", d: "Recomendações priorizadas e jornada de evolução personalizada." },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="rounded-2xl border border-border bg-background p-6">
                  <span className="font-mono text-sm text-primary">{s.n}</span>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <Link
              to="/contato"
              className="group mt-12 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
            >
              Solicitar diagnóstico
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Públicos */}
      <section className="flex min-h-screen items-center border-t border-border/60">
        <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-14 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Para quem é o IGOV.IA</p>
              <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-5xl">
                Soluções adaptáveis ao contexto de cada organização.
              </h2>
            </div>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={i * 80}>
                <div className={cardClass}>
                  <h3 className="text-lg font-semibold text-foreground">{a.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Parceiros Estratégicos */}
      <Testimonials />

      <section className="border-t border-border/60 bg-background">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Parceiros Estratégicos</p>
              <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
                Parcerias que ampliam nossa capacidade de entrega.
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid items-center justify-items-center gap-12 sm:grid-cols-3">
            <Reveal>
              <div className="flex h-56 w-full max-w-[560px] items-center justify-center sm:h-64">
                <img
                  src={"/parceiro-semantix.png"}
                  alt="Semantix — parceiro estratégico do IGOV.IA"
                  loading="lazy"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="flex h-28 w-full max-w-[280px] items-center justify-center sm:h-32">
                <img
                  src={"/parceiro-jex.png"}
                  alt="J.Ex — parceiro estratégico do IGOV.IA"
                  loading="lazy"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="flex h-28 w-full max-w-[280px] items-center justify-center sm:h-32">
                <img
                  src={"/parceiro-anhanguera.png"}
                  alt="Anhanguera — parceiro estratégico do IGOV.IA"
                  loading="lazy"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* IGOV.IA na mídia */}
      <section className="border-t border-border/60 bg-background">
        <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-14 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">IGOV.IA na mídia</p>
              <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-5xl">
                O impacto do IGOV.IA repercutido na imprensa.
              </h2>
              <p className="mt-5 text-muted-foreground">
                Reportagens, entrevistas e coberturas que destacam a atuação do Instituto na governança de IA.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((n, i) => (
              <Reveal key={n.url} delay={i * 70}>
                <a
                  href={n.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-muted"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={n.image}
                      alt={n.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-background/95 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-primary backdrop-blur">
                      {n.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between">
                      <time className="text-xs font-medium text-muted-foreground">{n.date}</time>
                    </div>
                    <h3 className="mt-3 text-base font-semibold leading-snug text-foreground">{n.title}</h3>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Ler matéria
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Explore + CTA */}
      <section className="flex min-h-screen items-center border-t border-border/60">
        <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-14 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Explore o IGOV.IA</p>
              <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-5xl">
                Conteúdo, metodologia e comunidade em um só lugar.
              </h2>
            </div>
          </Reveal>
          <div className="mb-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {explore.map(({ icon: Icon, t, d, to }, i) => (
              <Reveal key={t} delay={i * 80}>
                <Link to={to} className={`flex h-full flex-col ${cardClass}`}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{t}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{d}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Saiba mais
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="overflow-hidden rounded-3xl border border-primary/30 bg-background p-10 transition-colors duration-500 hover:border-primary/60 sm:p-14">
              <h2 className="max-w-3xl text-3xl font-bold text-foreground sm:text-4xl">
                Construir um futuro em que a IA seja governada com responsabilidade.
              </h2>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                Conheça nossa proposta institucional, metodologia e como podemos apoiar sua organização.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contato"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  Solicitar Diagnóstico
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <a
                  href="#instituto"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card"
                >
                  Conhecer o Instituto
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
