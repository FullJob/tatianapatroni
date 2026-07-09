import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, CtaBand } from "../components/site/PageShell.tsx";
import salaClinica from "@/assets/sala-clinica.png.asset.json";

export const Route = createFileRoute("/jornada-da-paciente")({
  head: () => ({
    meta: [
      { title: "Jornada da Paciente | Dra. Tatiana Patruni" },
      {
        name: "description",
        content:
          "Da primeira conversa ao acompanhamento pós-operatório: conheça cada etapa da jornada da paciente na clínica da Dra. Tatiana Patruni.",
      },
      { property: "og:title", content: "Jornada da Paciente | Dra. Tatiana Patruni" },
      {
        property: "og:description",
        content: "Cada etapa importa. Do primeiro contato ao acompanhamento pós-operatório.",
      },
      { property: "og:url", content: "/jornada-da-paciente" },
    ],
    links: [{ rel: "canonical", href: "/jornada-da-paciente" }],
  }),
  component: Page,
});

type Step = { title: string; desc: string };

const STEPS: Step[] = [
  {
    title: "Primeiro contato",
    desc: "Um contato acolhedor para entender suas dúvidas iniciais e explicar como funciona a avaliação.",
  },
  {
    title: "Agendamento",
    desc: "Definimos uma data que respeite seu tempo. Sem pressa, sem pressão.",
  },
  {
    title: "Consulta de avaliação",
    desc: "Conversa aberta sobre suas expectativas, sua história e seu rosto. Escuta antes de indicação.",
  },
  {
    title: "Análise individual",
    desc: "Avaliação facial e funcional criteriosa — anatomia, respiração e proporções.",
  },
  {
    title: "Planejamento",
    desc: "Definição da técnica, orientações claras e alinhamento de expectativas realistas.",
  },
  {
    title: "Orientações pré-operatórias",
    desc: "Cuidados, exames e informações detalhadas para você chegar preparada.",
  },
  {
    title: "Procedimento",
    desc: "Um momento planejado com atenção à segurança e ao seu conforto.",
  },
  {
    title: "Acompanhamento pós-operatório",
    desc: "Retornos programados e presença próxima em cada etapa da recuperação.",
  },
  {
    title: "Evolução",
    desc: "O resultado se revela com o tempo. Estamos com você até a evolução final.",
  },
];

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Jornada da paciente"
        title="Da primeira conversa ao acompanhamento, cada etapa importa."
        subtitle="Um caminho construído com clareza, escuta e presença — no seu tempo."
      />

      <section
        className="relative py-24 md:py-32 bg-[#0d0a0c] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(13,10,12,0.82), rgba(13,10,12,0.92)), url(${salaClinica.url})`,
        }}
      >
        <div className="container-editorial relative">
          <div className="max-w-2xl mb-14 md:mb-20">
            <p className="text-[0.7rem] tracking-[0.32em] uppercase text-[#c9a86a] mb-5">
              As etapas
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-white leading-[1.1]">
              Um caminho pensado para você, do primeiro contato à evolução final.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {STEPS.map((step, i) => (
              <article
                key={step.title}
                className="group relative overflow-hidden rounded-lg bg-gradient-to-b from-[#1a1216]/85 to-[#0f0a0d]/90 backdrop-blur-sm border border-white/10 min-h-[240px] md:min-h-[280px] p-6 md:p-7 flex flex-col justify-between transition-all duration-500 hover:border-[#54264a]/60 hover:from-[#241820]/90"
              >
                {/* soft plum glow */}
                <div
                  aria-hidden
                  className="absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl"
                  style={{ background: "radial-gradient(circle, #54264a 0%, transparent 70%)" }}
                />

                {/* giant numeral */}
                <div className="relative">
                  <span
                    className="font-serif text-[3.5rem] md:text-[4rem] leading-none text-white/[0.05] select-none block"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="h-px w-8 bg-[#c9a86a]" />
                    <span className="text-[0.65rem] tracking-[0.32em] uppercase text-[#c9a86a] font-medium">
                      Etapa {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl md:text-[1.7rem] text-white leading-tight mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm md:text-[0.92rem] text-white/60 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}
