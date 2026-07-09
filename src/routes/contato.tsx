import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageHero } from "../components/site/PageShell.tsx";
import { SITE, whatsappUrl } from "@/lib/site";
import { MapPin, Phone, Instagram, Facebook, Check } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato | Dra. Tatiana Patruni em Curitiba" },
      {
        name: "description",
        content:
          "Agende sua avaliação com a Dra. Tatiana Patruni em Curitiba. Formulário, WhatsApp, endereço e mapa da clínica.",
      },
      { property: "og:title", content: "Contato | Dra. Tatiana Patruni" },
      {
        property: "og:description",
        content:
          "Fale conosco pelo WhatsApp ou pelo formulário. Clínica em Curitiba, bairro Seminário.",
      },
      { property: "og:url", content: "/contato" },
    ],
    links: [{ rel: "canonical", href: "/contato" }],
  }),
  component: Page,
});

function Page() {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    toast.success("Mensagem recebida. Entraremos em contato em breve.");
  };
  return (
    <PageShell>
      <PageHero
        eyebrow="Contato"
        title="Vamos conversar. No seu tempo."
        subtitle="Envie sua mensagem pelo formulário abaixo ou fale diretamente pelo WhatsApp. Retornaremos com atenção e discrição."
      />
      <section className="container-editorial py-20 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <form
          onSubmit={submit}
          className="bg-background border border-border/60 p-8 md:p-10 rounded-sm space-y-6"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="eyebrow text-[0.65rem] block mb-2">Nome</span>
              <input
                required
                className="w-full border-b border-border bg-transparent py-3 focus:outline-none focus:border-cocoa transition-colors"
              />
            </label>
            <label className="block">
              <span className="eyebrow text-[0.65rem] block mb-2">WhatsApp</span>
              <input
                required
                className="w-full border-b border-border bg-transparent py-3 focus:outline-none focus:border-cocoa transition-colors"
              />
            </label>
          </div>
          <label className="block">
            <span className="eyebrow text-[0.65rem] block mb-2">E-mail</span>
            <input
              type="email"
              required
              className="w-full border-b border-border bg-transparent py-3 focus:outline-none focus:border-cocoa transition-colors"
            />
          </label>
          <label className="block">
            <span className="eyebrow text-[0.65rem] block mb-2">Assunto</span>
            <select className="w-full border-b border-border bg-transparent py-3 focus:outline-none focus:border-cocoa">
              <option>Agendamento de avaliação</option>
              <option>Rinoplastia</option>
              <option>Rinoplastia estético-funcional</option>
              <option>Harmonia facial</option>
              <option>Outros</option>
            </select>
          </label>
          <label className="block">
            <span className="eyebrow text-[0.65rem] block mb-2">Mensagem</span>
            <textarea
              rows={5}
              className="w-full border border-border bg-transparent p-4 focus:outline-none focus:border-cocoa transition-colors rounded-sm"
            />
          </label>
          <button
            type="submit"
            disabled={sent}
            className="w-full sm:w-auto px-8 py-4 text-xs tracking-widest uppercase bg-ink text-background hover:bg-cocoa transition-colors rounded-sm disabled:opacity-60"
          >
            {sent ? (
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4" /> Enviado
              </span>
            ) : (
              "Enviar mensagem"
            )}
          </button>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Ao enviar, você concorda em ser contatada pela equipe da Dra. Tatiana Patruni. Suas
            informações são tratadas com discrição.
          </p>
        </form>

        <aside className="space-y-6">
          <div className="border border-border/60 bg-secondary/40 p-8 rounded-sm space-y-4 text-ink/85 text-sm">
            <p className="eyebrow mb-2">Clínica</p>
            <p className="flex gap-3">
              <MapPin className="h-5 w-5 mt-0.5 text-cocoa shrink-0" /> {SITE.address}
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 hover:text-cocoa"
            >
              <Phone className="h-5 w-5 mt-0.5 text-cocoa shrink-0" /> WhatsApp{" "}
              {SITE.whatsappDisplay}
            </a>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 hover:text-cocoa"
            >
              <Instagram className="h-5 w-5 mt-0.5 text-cocoa shrink-0" /> {SITE.instagramHandle}
            </a>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 hover:text-cocoa"
            >
              <Facebook className="h-5 w-5 mt-0.5 text-cocoa shrink-0" /> Dra. Tatiana Patruni
            </a>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-sm border border-border/60">
            <iframe
              title="Mapa"
              src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&output=embed`}
              className="w-full h-full"
              loading="lazy"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 text-xs tracking-widest uppercase border border-cocoa/30 text-cocoa rounded-sm hover:bg-cocoa hover:text-background transition-colors"
            >
              Traçar rota
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 text-xs tracking-widest uppercase bg-ink text-background rounded-sm hover:bg-cocoa transition-colors"
            >
              Chamar no WhatsApp
            </a>
          </div>
        </aside>
      </section>
    </PageShell>
  );
}
