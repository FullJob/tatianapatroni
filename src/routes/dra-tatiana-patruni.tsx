import { createFileRoute } from "@tanstack/react-router";
import { PageShell, CtaBand } from "../components/site/PageShell.tsx";
import { SITE } from "@/lib/site";
import heroDoctor from "@/assets/dra-tatiana-portrait.jpg";

export const Route = createFileRoute("/dra-tatiana-patruni")({
  head: () => ({
    meta: [
      { title: "Dra. Tatiana Patruni | Otorrinolaringologista em Curitiba" },
      {
        name: "description",
        content:
          "Conheça a Dra. Tatiana Patruni: otorrinolaringologista em Curitiba, com mais de 14 anos de experiência em rinoplastia, harmonia facial e cirurgias estético-funcionais.",
      },
      { property: "og:title", content: "Dra. Tatiana Patruni | Otorrinolaringologista" },
      {
        property: "og:description",
        content: "Trajetória, formação e visão médica da Dra. Tatiana Patruni.",
      },
      { property: "og:url", content: "/dra-tatiana-patruni" },
    ],
    links: [{ rel: "canonical", href: "/dra-tatiana-patruni" }],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <section className="bg-secondary/40 border-b border-border/60">
        <div className="container-editorial py-20 md:py-24 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="eyebrow mb-5">Dra. Tatiana Patruni</p>
            <h1 className="font-serif text-4xl md:text-6xl text-ink leading-[1.05]">
              Uma médica dedicada ao equilíbrio entre estética e função.
            </h1>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Otorrinolaringologista, com atuação em rinoplastia, harmonia facial e cirurgias
              estético-funcionais em Curitiba.
            </p>
          </div>
          <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-editorial">
            <img
              src={heroDoctor}
              alt="Dra. Tatiana Patruni"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container-editorial py-20 grid gap-12 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-5 text-muted-foreground leading-relaxed">
          <p>
            Graduada em Medicina pela Universidade Federal do Paraná (UFPR), a Dra. Tatiana Patruni
            concluiu sua residência médica em Otorrinolaringologia pela PUC PR, consolidando uma
            base sólida em cirurgia do nariz e da face.
          </p>
          <p>
            Ao longo de mais de 14 anos de atuação, dedicou-se especialmente à rinoplastia estética
            e funcional, à harmonia facial e às cirurgias estético-funcionais — sempre com um olhar
            integrado entre técnica, anatomia e sensibilidade humana.
          </p>
          <p>
            Sua visão médica parte de um princípio simples: cada rosto é único e merece um plano
            único. Não trabalha com modelos ideais ou tendências passageiras, mas com pessoas reais,
            expectativas reais e cuidado real.
          </p>
          <p>
            Além da estética, valoriza profundamente a função respiratória — porque um nariz bonito
            também precisa respirar bem.
          </p>
          <blockquote className="border-l-2 border-gold pl-6 font-serif text-2xl text-ink italic leading-snug">
            "Não é apenas sobre mudar seu rosto. É sobre revelar sua beleza com equilíbrio, cuidado
            e naturalidade."
          </blockquote>
        </div>
        <aside className="border border-border/60 bg-background p-8 rounded-sm h-fit space-y-3 text-sm">
          <p className="eyebrow mb-4">Autoridade médica</p>
          <p>
            <span className="text-cocoa/70">Registro:</span> {SITE.crm}
          </p>
          <p>
            <span className="text-cocoa/70">Especialista:</span> {SITE.rqe}
          </p>
          <p>
            <span className="text-cocoa/70">Especialidade:</span> {SITE.specialty}
          </p>
          <p>
            <span className="text-cocoa/70">Formação:</span> Medicina — UFPR
          </p>
          <p>
            <span className="text-cocoa/70">Residência:</span> Otorrinolaringologia — PUC PR
          </p>
          <p>
            <span className="text-cocoa/70">Experiência:</span> +14 anos
          </p>
          <p>
            <span className="text-cocoa/70">Cidade:</span> {SITE.city}
          </p>
        </aside>
      </section>
      <CtaBand />
    </PageShell>
  );
}
