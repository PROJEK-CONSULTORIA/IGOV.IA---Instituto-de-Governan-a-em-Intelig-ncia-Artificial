import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { Reveal } from "@/components/motion/Reveal";
import { EnrollButton } from "@/components/EnrollButton";
import { cursos } from "@/content/cursos";
import { CATALOGO_MODALIDADE, cursosCatalogo, trilhas } from "@/content/catalogo-cursos";

export const Route = createFileRoute("/cursos/")({
  head: () => ({
    meta: [
      { title: "Cursos em Governança de Inteligência Artificial | IGOV.IA" },
      {
        name: "description",
        content:
          "Formação executiva em Governança de Inteligência Artificial. Conheça os cursos do IGOV.IA para executivos, gestores e líderes.",
      },
      { property: "og:title", content: "Cursos em Governança de Inteligência Artificial | IGOV.IA" },
      {
        property: "og:description",
        content:
          "Formação executiva em Governança de Inteligência Artificial. Conheça os cursos do IGOV.IA para executivos, gestores e líderes.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://igovia.com.br/cursos" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://igovia.com.br/cursos" }],
  }),
  component: CursosPage,
});

function CursosPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="IGOV.IA Education — Formação Executiva"
        title="Formação para quem precisa liderar a IA."
        description="Conhecimento aplicado para executivos, gestores e profissionais responsáveis pelas decisões estratégicas relacionadas à Inteligência Artificial."
      />

      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <Reveal>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            Os programas educacionais do IGOV.IA conectam estratégia, tecnologia, riscos, ética,
            governança e aplicação prática para preparar líderes para os desafios da nova economia
            orientada por Inteligência Artificial.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Cursos</h2>
            <p className="mt-3 text-muted-foreground">
              Formação executiva em Governança de Inteligência Artificial.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          {cursos.map((c, i) => (
            <Reveal key={c.slug} delay={i * 90}>
              <article className="relative overflow-hidden rounded-3xl border border-border bg-card/50 p-8 transition-colors duration-500 hover:border-primary/50 sm:p-12">
                <div className="relative">
                  <span className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary">
                    {c.badge}
                  </span>

                  <h3 className="mt-6 max-w-3xl text-2xl font-bold leading-tight text-foreground sm:text-4xl">
                    {c.titulo}
                    {c.complemento && (
                      <span className="block text-lg font-medium text-muted-foreground sm:text-2xl">
                        {c.complemento}
                      </span>
                    )}
                  </h3>

                  <p className="mt-4 max-w-2xl text-base text-muted-foreground">{c.frase}</p>

                  {/* Informações rápidas */}
                  <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
                    {c.quickFacts.map((f) => (
                      <div key={f.label} className="bg-background/70 px-5 py-4">
                        <dt className="text-sm font-semibold uppercase tracking-wide text-primary">{f.value}</dt>
                        <dd className="mt-1 text-xs text-muted-foreground">{f.label}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-8 max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground">
                    {c.descricao.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <EnrollButton className="w-full sm:w-auto" />
                    <Link
                      to={c.to}
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card/40 px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card sm:w-auto"
                    >
                      Veja mais
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section id="catalogo" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Catálogo de Cursos Executivos
            </span>
            <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
              Governança em Inteligência Artificial
            </h2>
            <p className="mt-3 text-muted-foreground">
              39 cursos livres de 16 h e 20 h, organizados em sete trilhas que podem ser cursadas de
              forma independente ou combinadas em formações completas. Público: conselheiros, C-level,
              diretores, gerentes e líderes de negócio, jurídico, riscos, compliance, tecnologia e dados.
            </p>
          </div>
        </Reveal>

        <dl className="mb-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {[
            { v: "39", l: "Cursos" },
            { v: "7", l: "Trilhas" },
            { v: "676 h", l: "De conteúdo" },
            { v: CATALOGO_MODALIDADE, l: "Modalidade" },
          ].map((f) => (
            <div key={f.l} className="bg-background px-5 py-4">
              <dt className="text-lg font-semibold text-primary">{f.v}</dt>
              <dd className="mt-1 text-xs text-muted-foreground">{f.l}</dd>
            </div>
          ))}
        </dl>

        <Reveal>
          <div className="mb-12 grid gap-4 rounded-2xl border border-border bg-card/50 p-6 text-sm text-muted-foreground sm:grid-cols-2 sm:p-8">
            <p><strong className="text-foreground">Modalidade:</strong> todos os cursos são presenciais.</p>
            <p><strong className="text-foreground">Carga horária:</strong> 16 h (4 módulos de 4 h) ou 20 h (5 módulos de 4 h).</p>
            <p><strong className="text-foreground">Investimento:</strong> € 35,00 por hora-aula — cursos de 16 h: € 560,00; cursos de 20 h: € 700,00.</p>
            <p><strong className="text-foreground">Metodologia:</strong> aulas expositivas, leituras dirigidas, estudos de caso, atividades práticas e um entregável aplicado à organização do participante.</p>
            <p><strong className="text-foreground">Avaliação:</strong> questionários por módulo (40%) e entregável prático (60%); aprovação com nota mínima 7,0.</p>
            <p><strong className="text-foreground">Certificação:</strong> certificado de conclusão emitido pelo IGOV.IA, com carga horária e conteúdo programático.</p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-10">
          {trilhas.map((t) => {
            const lista = cursosCatalogo.filter((c) => c.trilha === t.letra);
            return (
              <Reveal key={t.letra}>
                <div>
                  <div className="mb-4 border-b border-border pb-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                      Trilha {t.letra} · {lista.length} cursos
                    </span>
                    <h3 className="mt-1 text-2xl font-bold text-foreground">{t.nome}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      <strong className="text-foreground">Público-alvo:</strong> {t.publico}
                    </p>
                  </div>
                  <div className="grid gap-3">
                    {lista.map((c) => (
                      <details key={c.codigo} className="group rounded-xl border border-border bg-card/40 px-5 py-4 open:border-primary/50">
                        <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                          <span className="min-w-0">
                            <span className="block text-xs font-semibold text-primary">{c.codigo}</span>
                            <span className="block font-semibold text-foreground">{c.titulo}</span>
                          </span>
                          <span className="shrink-0 text-right text-xs text-muted-foreground">
                            {c.cargaHoraria}
                            <span className="block font-semibold text-foreground">{c.investimento}</span>
                          </span>
                        </summary>
                        <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                          <p>{c.ementa}</p>
                          <p className="text-xs">
                            Nível: {c.nivel} · Pré-requisitos: {c.preRequisitos} · Modalidade: {CATALOGO_MODALIDADE}
                          </p>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <EnrollButton>Quero me inscrever</EnrollButton>
        </div>
      </section>
    </PageShell>
  );
}
