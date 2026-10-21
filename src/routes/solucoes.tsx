import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Bot, ChartNoAxesCombined, ClipboardCheck, Compass, GraduationCap, Layers, ListChecks, RefreshCw, Rocket, Route as RouteIcon, Search, Settings, Target, TrendingUp } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { executiveWorkshop } from "@/content/solutions-workshop";

export const Route = createFileRoute("/solucoes")({
  head: () => ({
    meta: [
      { title: "Soluções de Governança e Adoção de IA — IGOV.IA" },
      { name: "description", content: "Consultoria, plataforma, capacitação, preparação para ISO/IEC 42001, agentes e gestão de projetos para a adoção responsável da IA." },
      { property: "og:title", content: "Soluções de Governança e Adoção de IA — IGOV.IA" },
      { property: "og:description", content: "Um portfólio integrado de sete soluções para transformar a adoção da IA em resultados, da estratégia à execução." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SolucoesPage,
});

const workshop = executiveWorkshop.days.map((day, index) => ({
  title: `Dia ${index + 1} — ${day.topic}`,
  description: day.topic === "Roadmap"
    ? `${day.description} para ${executiveWorkshop.roadmapMonths.slice(0, -1).join(", ")} e ${executiveWorkshop.roadmapMonths.at(-1)} meses.`
    : day.description,
}));

const solucoes = [
  {
    icon: Compass,
    title: "Consultoria em Adoção e Governança de IA",
    description: "Estruturamos a jornada de adoção de Inteligência Artificial, desde o diagnóstico de maturidade até o planejamento, a implementação e a melhoria contínua.",
    detailLabel: "Entregas",
    details: "Diagnóstico, estratégia, governança, gestão de riscos e roadmap de evolução.",
    cta: "Solicitar Proposta",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Plataforma de Governança de IA",
    description: "Uma plataforma para avaliar a maturidade institucional, identificar lacunas, organizar planos de ação e acompanhar a evolução da governança de Inteligência Artificial.",
    detailLabel: "Entregas",
    details: "Diagnósticos, avaliação por dimensões, acompanhamento de ações e monitoramento da maturidade, conforme as funcionalidades disponíveis no produto.",
    cta: "Falar com Especialista",
  },
  {
    icon: GraduationCap,
    title: "Capacitação em Inteligência Artificial",
    description: "Workshop executivo de quatro dias para desenvolver competências e transformar conhecimento em um plano de ação institucional.",
    detailLabel: "Resultado",
    details: "Equipes mais preparadas e um plano estruturado para a evolução da organização.",
    schedule: workshop,
    cta: "Solicitar Proposta",
  },
  {
    icon: BadgeCheck,
    title: "Preparação para Certificação ISO/IEC 42001",
    description: "Apoiamos organizações na estruturação de um Sistema de Gestão de Inteligência Artificial (SGIA), conforme os requisitos da ISO/IEC 42001.",
    detailLabel: "Entregas",
    details: "Diagnóstico de lacunas, planejamento, políticas, processos, gestão de riscos, implementação assistida e preparação para auditorias.",
    note: "A certificação depende da avaliação e da decisão de um organismo certificador independente.",
    cta: "Falar com Especialista",
  },
  {
    icon: Bot,
    title: "Desenvolvimento de Agentes de IA",
    description: "Desenvolvemos agentes inteligentes para apoiar atividades corporativas, automatizar processos e ampliar a capacidade de análise e produção de informações.",
    detailLabel: "Aplicações",
    details: "Elaboração e revisão de documentos, análise de informações, apoio ao conhecimento institucional e automação de fluxos de trabalho.",
    note: "Os projetos consideram requisitos de segurança, controle de acesso, supervisão humana e governança.",
    cta: "Solicitar Proposta",
  },
  {
    icon: Layers,
    title: "Gestão de Projetos de IA",
    description: "Planejamos, coordenamos e acompanhamos iniciativas de Inteligência Artificial para transformar oportunidades em projetos executáveis e resultados mensuráveis.",
    detailLabel: "Entregas",
    details: "Definição de escopo, cronograma, gestão de equipes e fornecedores, acompanhamento de riscos, controle de entregas e indicadores de resultados.",
    cta: "Falar com Especialista",
  },
  {
    icon: RouteIcon,
    title: "Jornada Integrada de Transformação com IA",
    description: "Integramos consultoria, plataforma, capacitação, preparação para certificação, desenvolvimento de agentes e gestão de projetos em uma jornada adaptada aos objetivos da organização.",
    detailLabel: "Resultado",
    details: "Uma abordagem coordenada para evoluir a maturidade e ampliar a adoção responsável da IA.",
    cta: "Conhecer Serviço",
    integrated: true,
  },
];

const jornada = [
  { icon: Search, title: "Diagnosticar", description: "Avaliar maturidade, riscos, oportunidades e lacunas." },
  { icon: Target, title: "Planejar", description: "Definir objetivos, prioridades e roadmap." },
  { icon: Settings, title: "Estruturar", description: "Organizar políticas, responsabilidades e controles." },
  { icon: GraduationCap, title: "Capacitar", description: "Desenvolver competências em IA e governança." },
  { icon: Rocket, title: "Implementar", description: "Executar iniciativas e projetos prioritários." },
  { icon: ListChecks, title: "Monitorar", description: "Acompanhar indicadores, riscos e resultados." },
  { icon: RefreshCw, title: "Reavaliar", description: "Medir a evolução da maturidade e identificar novas lacunas." },
  { icon: TrendingUp, title: "Evoluir", description: "Atualizar prioridades e promover melhoria contínua." },
];

function SolucoesPage() {
  return (
    <PageShell>
      <section aria-labelledby="portfolio-title" className="border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-xs font-semibold uppercase text-primary">IGOV.IA · Soluções</p>
          <h1 id="portfolio-title" className="mt-5 max-w-5xl text-4xl font-bold tracking-normal text-foreground sm:text-5xl lg:text-6xl">
            Governança e soluções para transformar a adoção da IA em resultados.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Apoiamos organizações públicas e privadas da estratégia à execução, combinando governança, capacitação, tecnologia e gestão para adotar Inteligência Artificial com segurança, responsabilidade e geração de valor.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-6"><Link to="/contato">Solicitar Diagnóstico <ArrowRight aria-hidden="true" /></Link></Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-6"><a href="#nossas-solucoes">Conhecer Soluções <Layers aria-hidden="true" /></a></Button>
          </div>
        </div>
      </section>

      <section id="nossas-solucoes" aria-labelledby="solucoes-title" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-semibold uppercase text-primary">Nossas soluções</p>
            <h2 id="solucoes-title" className="mt-3 text-3xl font-bold tracking-normal text-foreground sm:text-4xl">Um portfólio integrado para a adoção responsável da IA</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Oferecemos soluções que podem ser contratadas individualmente ou combinadas conforme a maturidade, os objetivos e as necessidades da sua organização.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {solucoes.map(({ icon: Icon, title, description, detailLabel, details, schedule, note, cta, integrated }) => (
              <article key={title} className={`group flex min-w-0 flex-col rounded-lg border bg-card/60 p-6 transition-colors duration-300 hover:border-primary/50 ${integrated ? "border-primary/30 md:col-span-2 lg:col-span-3" : "border-border"}`}>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></div>
                  {integrated && <p className="text-xs font-semibold uppercase text-primary">Uma jornada, soluções conectadas</p>}
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-normal text-foreground">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
                {schedule && <ol className="mt-5 space-y-3 border-l border-primary/30 pl-4">{schedule.map((day) => <li key={day.title}><h4 className="text-sm font-medium tracking-normal text-foreground">{day.title}</h4><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{day.description}</p></li>)}</ol>}
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">{detailLabel}: </span>{details}</p>
                {note && <p className="mt-5 border-t border-border/60 pt-4 text-xs leading-relaxed text-muted-foreground">{note}</p>}
                <div className="mt-auto pt-6">
                  <Button asChild variant="link" className="h-auto whitespace-normal p-0 text-left">
                    {integrated ? <a href="#jornada-adocao">{cta}<ArrowRight aria-hidden="true" /></a> : cta === "Falar com Especialista" ? <a href="https://wa.me/5571988419093" target="_blank" rel="noopener noreferrer">{cta}<ArrowRight aria-hidden="true" /></a> : <Link to="/contato">{cta}<ArrowRight aria-hidden="true" /></Link>}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="jornada-adocao" aria-labelledby="jornada-title" className="scroll-mt-24 border-y border-border/60 bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase text-primary">Jornada de Adoção de IA</p>
            <h2 id="jornada-title" className="mt-3 text-3xl font-bold tracking-normal text-foreground sm:text-4xl">Da maturidade atual à evolução contínua</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">A adoção responsável da Inteligência Artificial exige mais do que tecnologia. É necessário alinhar estratégia, pessoas, processos, dados, governança e execução.</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">A metodologia do IGOV.IA conecta esses elementos em um ciclo estruturado de oito etapas.</p>
          </div>
          <ol className="my-10 grid grid-cols-1 gap-y-8 md:grid-cols-4 xl:grid-cols-8">
            {jornada.map(({ icon: Icon, title, description }, index) => (
              <li key={title} className="relative flex gap-4 md:block md:pr-5">
                {index < jornada.length - 1 && <span aria-hidden="true" className="absolute left-5 top-10 h-[calc(100%+2rem)] w-px bg-border md:left-10 md:top-5 md:h-px md:w-[calc(100%-2.5rem)]" />}
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background text-primary"><Icon className="h-4 w-4" aria-hidden="true" /></div>
                <div className="min-w-0 md:mt-4">
                  <p className="text-xs font-medium text-primary">Etapa {index + 1}</p>
                  <h3 className="mt-1 text-base font-semibold tracking-normal text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="max-w-3xl border-t border-border/60 pt-6 leading-relaxed text-muted-foreground">Cada organização possui necessidades e níveis de maturidade diferentes. Por isso, a jornada pode combinar as soluções do IGOV.IA de acordo com o contexto, os objetivos e os recursos disponíveis.</p>
        </div>
      </section>

      <section aria-labelledby="contato-title">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <ClipboardCheck className="h-8 w-8 text-primary" aria-hidden="true" />
          <h2 id="contato-title" className="mt-5 max-w-3xl text-3xl font-bold tracking-normal text-foreground sm:text-4xl">Sua organização está preparada para adotar IA com governança?</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Identifique seu nível de maturidade, descubra oportunidades e construa um plano de evolução alinhado à estratégia da sua organização.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-6"><Link to="/contato">Solicitar Diagnóstico <ArrowRight aria-hidden="true" /></Link></Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-6"><a href="https://wa.me/5571988419093" target="_blank" rel="noopener noreferrer">Falar com Nossa Equipe <ArrowRight aria-hidden="true" /></a></Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
