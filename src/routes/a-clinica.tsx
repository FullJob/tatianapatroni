import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, CtaBand } from "../components/site/PageShell.tsx";
import { Placeholder } from "../components/site/Placeholder.tsx";
import clinic1 from "@/assets/clinic-1.jpg";
import clinic2 from "@/assets/clinic-2.jpg";

export const Route = createFileRoute("/a-clinica")({
  head: () => ({
    meta: [
      { title: "A Clínica | Dra. Tatiana Patruni em Curitiba" },
      {
        name: "description",
        content:
          "Uma clínica em Curitiba pensada para acolher decisões importantes: privacidade, conforto e cuidado médico em cada detalhe.",
      },
      { property: "og:title", content: "A Clínica | Dra. Tatiana Patruni" },
      {
        property: "og:description",
        content:
          "Ambiente acolhedor, discreto e preparado para uma experiência premium em Curitiba.",
      },
      { property: "og:url", content: "/a-clinica" },
    ],
    links: [{ rel: "canonical", href: "/a-clinica" }],
  }),
  component: Page,
});

function Page() {
  const items = [
    ["Atendimento personalizado", "Cada paciente é única. Cada consulta também."],
    ["Ambiente acolhedor", "Um espaço projetado para acolher decisões importantes."],
    ["Privacidade na consulta", "Um momento seu, sem interrupções."],
    ["Equipe preparada", "Uma equipe treinada para cuidar de cada detalhe."],
    ["Localização em Curitiba", "No bairro Seminário, com fácil acesso."],
    ["Experiência premium", "Do primeiro contato ao acompanhamento pós-operatório."],
    ["Cuidado em cada etapa", "Escuta antes, presença durante, acompanhamento depois."],
  ];
  return (
    <PageShell>
      <PageHero
        eyebrow="A Clínica"
        title="Uma clínica pensada para acolher decisões importantes."
        subtitle="Cada detalhe do ambiente é pensado para transmitir clareza, conforto e discrição — do primeiro contato ao pós-operatório."
      />
      <section className="container-editorial py-20 grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2 aspect-[16/10] overflow-hidden rounded-sm">
          <img src={clinic1} alt="Recepção" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div className="aspect-[16/10] md:aspect-auto overflow-hidden rounded-sm">
          <img
            src={clinic2}
            alt="Sala de consulta"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <Placeholder label="Fachada" ratio="aspect-[4/3]" />
        <Placeholder label="Detalhes" ratio="aspect-[4/3]" />
        <Placeholder label="Sala de procedimentos" ratio="aspect-[4/3]" />
      </section>
      <section className="bg-secondary/40 border-y border-border/60">
        <div className="container-editorial py-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map(([t, d]) => (
            <div key={t} className="border border-border/60 bg-background p-6 rounded-sm">
              <p className="font-serif text-xl text-ink">{t}</p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}
