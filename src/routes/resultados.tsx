import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, CtaBand } from "../components/site/PageShell.tsx";
import resultado1 from "@/assets/tati_antes_e_depois_1.png.asset.json";
import resultado2 from "@/assets/tati_antes_e_depois_2.png.asset.json";
import resultado3 from "@/assets/tati_antes_e_depois_3.png.asset.json";
import resultado4 from "@/assets/tati_antes_e_depois_4.png.asset.json";
import resultado5 from "@/assets/tati_antes_e_depois_5.png.asset.json";
import resultado6 from "@/assets/tati_antes_e_depois_6.png.asset.json";

const RESULTADOS = [resultado1, resultado2, resultado3, resultado4, resultado5, resultado6];

export const Route = createFileRoute("/resultados")({
  head: () => ({
    meta: [
      { title: "Resultados | Dra. Tatiana Patruni" },
      {
        name: "description",
        content:
          "Galeria educativa de antes e depois autorizados. Resultados individuais que ilustram planejamentos únicos.",
      },
      { property: "og:title", content: "Resultados | Dra. Tatiana Patruni" },
      {
        property: "og:description",
        content: "Galeria educativa de resultados, com aviso ético e informação clara.",
      },
      { property: "og:url", content: "/resultados" },
    ],
    links: [{ rel: "canonical", href: "/resultados" }],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Resultados"
        title="Resultados reais devem ser analisados com responsabilidade."
        subtitle="Uma galeria educativa de casos autorizados. Cada rosto é único, cada resultado é individual."
      />
      <section className="container-editorial py-20">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {RESULTADOS.map((asset, i) => (
            <figure
              key={i}
              className="aspect-[4/5] overflow-hidden rounded-sm shadow-editorial bg-secondary/40"
            >
              <img
                src={asset.url}
                alt={`Antes e depois · Caso ${i + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </figure>
          ))}
        </div>
        <div className="mt-10 border border-border/60 bg-secondary/40 p-6 md:p-8 rounded-sm max-w-3xl">
          <p className="eyebrow mb-3">Aviso ético</p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            As imagens têm finalidade educativa e não representam promessa de resultado. Cada caso
            depende de anatomia, indicação médica, técnica utilizada, cicatrização, recuperação e
            características individuais.
          </p>
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}
