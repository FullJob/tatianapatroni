import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageHero, CtaBand } from "../components/site/PageShell.tsx";
import { Star, ChevronRight } from "lucide-react";

const ITEMS = [
  {
    name: "Paciente A.",
    city: "Curitiba, PR",
    text: "Fui recebida com muita atenção. A Dra. Tatiana me explicou cada detalhe e nunca me senti pressionada a decidir. A avaliação foi honesta e humana.",
  },
  {
    name: "Paciente M.",
    city: "Curitiba, PR",
    text: "Além da parte estética, minha respiração melhorou. Sinto que fui vista como pessoa, não apenas como um caso cirúrgico.",
  },
  {
    name: "Paciente L.",
    city: "São José dos Pinhais, PR",
    text: "O acompanhamento pós-operatório foi cuidadoso do início ao fim. A clínica é acolhedora e a equipe muito atenciosa.",
  },
  {
    name: "Paciente R.",
    city: "Curitiba, PR",
    text: "Procurei uma médica que respeitasse minha identidade. Encontrei planejamento sério, escuta e naturalidade no resultado.",
  },
  {
    name: "Paciente C.",
    city: "Pinhais, PR",
    text: "A conversa antes de qualquer decisão fez toda a diferença. Fui esclarecida sobre limites, riscos e possibilidades reais.",
  },
  {
    name: "Paciente F.",
    city: "Curitiba, PR",
    text: "O ambiente da clínica é acolhedor e a experiência foi realmente premium. Recomendo com carinho.",
  },
];

export const Route = createFileRoute("/depoimentos")({
  head: () => ({
    meta: [
      { title: "Depoimentos | Dra. Tatiana Patruni" },
      {
        name: "description",
        content:
          "Relatos de pacientes que confiaram sua jornada à equipe da Dra. Tatiana Patruni. Cada caso é único.",
      },
      { property: "og:title", content: "Depoimentos | Dra. Tatiana Patruni" },
      { property: "og:description", content: "Relatos reais de pacientes atendidas em Curitiba." },
      { property: "og:url", content: "/depoimentos" },
    ],
    links: [{ rel: "canonical", href: "/depoimentos" }],
  }),
  component: Page,
});

function Page() {
  const [idx, setIdx] = useState(0);
  const go = (d: number) => setIdx((v) => (v + d + ITEMS.length) % ITEMS.length);
  return (
    <PageShell>
      <PageHero
        eyebrow="Depoimentos"
        title="Relatos de quem confiou sua jornada à equipe."
        subtitle="Histórias individuais que refletem escuta, cuidado e naturalidade."
      />
      <section className="container-editorial py-20">
        <div className="bg-champagne/40 border border-border/60 p-8 md:p-14 rounded-sm min-h-[280px]">
          <Star className="h-5 w-5 text-gold mb-4" />
          <p className="font-serif text-2xl md:text-3xl text-ink leading-snug italic">
            "{ITEMS[idx].text}"
          </p>
          <p className="mt-6 text-sm text-cocoa tracking-widest uppercase">
            {ITEMS[idx].name} · {ITEMS[idx].city}
          </p>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            {ITEMS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-1 ${i === idx ? "w-8 bg-cocoa" : "w-4 bg-cocoa/30"}`}
                aria-label={`Ir para ${i + 1}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => go(-1)}
              className="p-3 border border-cocoa/30 rounded-sm"
              aria-label="Anterior"
            >
              <ChevronRight className="h-4 w-4 rotate-180" />
            </button>
            <button
              onClick={() => go(1)}
              className="p-3 border border-cocoa/30 rounded-sm"
              aria-label="Próximo"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <p className="mt-8 text-sm text-muted-foreground leading-relaxed max-w-3xl">
          Os relatos refletem experiências individuais e não representam promessa de resultado. Cada
          caso deve ser avaliado de forma personalizada.
        </p>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((t) => (
            <div key={t.name} className="border border-border/60 bg-background p-6 rounded-sm">
              <Star className="h-4 w-4 text-gold mb-3" />
              <p className="text-ink/85 leading-relaxed text-[0.95rem]">"{t.text}"</p>
              <p className="mt-4 eyebrow text-[0.65rem] text-cocoa/70">
                {t.name} · {t.city}
              </p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}
