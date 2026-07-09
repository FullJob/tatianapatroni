import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, CtaBand } from "../components/site/PageShell.tsx";
import { Wind, Sparkles, ShieldCheck, Heart } from "lucide-react";

export const Route = createFileRoute("/rinoplastia-estetico-funcional")({
  head: () => ({
    meta: [
      { title: "Rinoplastia Estético-Funcional | Dra. Tatiana Patruni" },
      {
        name: "description",
        content:
          "Rinoplastia estético-funcional em Curitiba: estética, respiração e naturalidade em um só planejamento cirúrgico.",
      },
      { property: "og:title", content: "Rinoplastia Estético-Funcional | Dra. Tatiana Patruni" },
      {
        property: "og:description",
        content: "Estética, respiração e naturalidade em um só planejamento.",
      },
      { property: "og:url", content: "/rinoplastia-estetico-funcional" },
    ],
    links: [{ rel: "canonical", href: "/rinoplastia-estetico-funcional" }],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Rinoplastia estético-funcional"
        title="Estética, respiração e naturalidade em um só planejamento."
        subtitle="Quando estética e função respiratória caminham juntas, o resultado passa a fazer sentido no espelho e no dia a dia."
      />
      <section className="container-editorial py-20 grid gap-12 lg:grid-cols-2">
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            Muitas pacientes convivem com um incômodo estético no nariz e, ao mesmo tempo, sentem
            dificuldade para respirar. A rinoplastia estético-funcional foi desenhada exatamente
            para esse encontro: cuidar da forma sem esquecer da função.
          </p>
          <p>
            Como otorrinolaringologista, a Dra. Tatiana Patruni avalia estrutura interna e externa
            do nariz, cornetos, septo e proporções faciais. A partir dessa leitura completa, é
            possível construir um plano cirúrgico integrado.
          </p>
          <p>
            O objetivo não é criar um nariz genérico, mas devolver equilíbrio ao seu rosto e
            liberdade à sua respiração.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              i: Sparkles,
              t: "Harmonia estética",
              d: "Traços em equilíbrio com o restante do rosto.",
            },
            {
              i: Wind,
              t: "Respiração livre",
              d: "Avaliação funcional criteriosa antes do procedimento.",
            },
            { i: Heart, t: "Naturalidade", d: "Um resultado que não denuncia a cirurgia." },
            { i: ShieldCheck, t: "Cuidado médico", d: "Acompanhamento em cada etapa do processo." },
          ].map(({ i: Icon, t, d }) => (
            <div key={t} className="border border-border/60 bg-background p-6 rounded-sm">
              <Icon className="h-5 w-5 text-gold" strokeWidth={1.4} />
              <p className="mt-3 font-serif text-lg text-ink">{t}</p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}
