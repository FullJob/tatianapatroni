import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHero, CtaBand } from "../components/site/PageShell.tsx";
import { Faq } from "../components/site/Faq.tsx";
import { Wind, Sparkles, Heart, ShieldCheck, ChevronRight } from "lucide-react";
import { Placeholder } from "../components/site/Placeholder.tsx";

export const Route = createFileRoute("/rinoplastia-curitiba")({
  head: () => ({
    meta: [
      { title: "Rinoplastia em Curitiba | Dra. Tatiana Patruni" },
      {
        name: "description",
        content:
          "Rinoplastia em Curitiba com a Dra. Tatiana Patruni. Planejamento individualizado, naturalidade e cuidado com a função respiratória.",
      },
      { property: "og:title", content: "Rinoplastia em Curitiba | Dra. Tatiana Patruni" },
      {
        property: "og:description",
        content:
          "Cirurgia do nariz em Curitiba com planejamento individualizado, naturalidade e segurança.",
      },
      { property: "og:url", content: "/rinoplastia-curitiba" },
    ],
    links: [{ rel: "canonical", href: "/rinoplastia-curitiba" }],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Rinoplastia em Curitiba"
        title="Rinoplastia com naturalidade, técnica e escuta."
        subtitle="Uma abordagem individualizada, que respeita traços, proporções e função respiratória. O nariz certo é aquele que combina com o seu rosto."
      />
      <section className="container-editorial py-20 grid gap-12 lg:grid-cols-2 items-start">
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            A rinoplastia é uma cirurgia delicada, com impacto estético e funcional. Em Curitiba, a
            Dra. Tatiana Patruni conduz cada avaliação com escuta, análise anatômica completa e
            explicação clara sobre possibilidades, limites e cuidados.
          </p>
          <p>
            O nosso trabalho não parte de padrões prontos. Parte de você: do seu rosto, da sua
            história e do seu desejo. A decisão nunca é apressada.
          </p>
          <p>
            A rinoplastia pode ser puramente estética, funcional ou estético-funcional. A indicação
            depende de avaliação médica individual.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              i: Sparkles,
              t: "Estética individualizada",
              d: "Traços respeitados, sem transformar sua identidade.",
            },
            {
              i: Wind,
              t: "Função respiratória",
              d: "A respiração é parte essencial do planejamento.",
            },
            { i: Heart, t: "Escuta e naturalidade", d: "Um resultado que soa como você." },
            {
              i: ShieldCheck,
              t: "Segurança médica",
              d: "Avaliação, preparo e acompanhamento em cada etapa.",
            },
          ].map(({ i: Icon, t, d }) => (
            <div key={t} className="border border-border/60 bg-background p-6 rounded-sm">
              <Icon className="h-5 w-5 text-gold" strokeWidth={1.4} />
              <p className="mt-3 font-serif text-lg text-ink">{t}</p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/40 border-y border-border/60">
        <div className="container-editorial py-20">
          <p className="eyebrow mb-4">Como é o processo</p>
          <h2 className="font-serif text-3xl md:text-4xl text-ink max-w-3xl leading-tight">
            Um caminho claro, do primeiro contato à evolução do resultado.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              [
                "Avaliação",
                "Escuta, análise facial e funcional e conversa sobre expectativas realistas.",
              ],
              [
                "Planejamento",
                "Definição da técnica, preparo pré-operatório e orientações completas.",
              ],
              [
                "Acompanhamento",
                "Retornos programados durante a cicatrização e a evolução do resultado.",
              ],
            ].map(([t, d], i) => (
              <div key={t} className="border border-border/60 bg-background p-6 rounded-sm">
                <span className="font-serif text-3xl text-gold">0{i + 1}</span>
                <p className="mt-3 font-serif text-xl text-ink">{t}</p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-editorial py-20">
        <p className="eyebrow mb-4">Educativo</p>
        <h2 className="font-serif text-3xl md:text-4xl text-ink max-w-3xl leading-tight">
          Imagens educativas
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Placeholder key={i} label={`Referência ${i + 1}`} ratio="aspect-[4/5]" />
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground max-w-3xl leading-relaxed">
          As imagens têm finalidade educativa e não representam promessa de resultado. Cada caso
          depende de anatomia, indicação médica, técnica utilizada, cicatrização, recuperação e
          características individuais.
        </p>
        <Link
          to="/rinoplastia-estetico-funcional"
          className="mt-8 inline-flex items-center gap-2 text-xs tracking-widest uppercase text-cocoa"
        >
          Ver rinoplastia estético-funcional <ChevronRight className="h-4 w-4" />
        </Link>
      </section>

      <Faq />
      <CtaBand />
    </PageShell>
  );
}
