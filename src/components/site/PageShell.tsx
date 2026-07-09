import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";

export function PageShell({ children, flush = false }: { children: ReactNode; flush?: boolean }) {
  return (
    <>
      <Header />
      <main className={flush ? "" : "pt-20"}>{children}</main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-secondary/40 border-b border-border/60">
      <div className="container-editorial py-20 md:py-28 max-w-4xl">
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <h1 className="font-serif text-4xl md:text-6xl leading-[1.05] text-ink">{title}</h1>
        {subtitle && (
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-ink text-background">
      <div className="container-editorial py-20 md:py-24 text-center max-w-3xl">
        <p className="eyebrow text-gold mb-5">Próximo passo</p>
        <h2 className="font-serif text-3xl md:text-5xl leading-tight">
          Antes de qualquer decisão, existe uma conversa.
        </h2>
        <p className="mt-6 text-background/80 leading-relaxed">
          A avaliação é o primeiro passo para entender suas possibilidades com segurança. O objetivo
          não é apressar uma decisão. É construir um caminho claro, responsável e coerente com você.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="/contato"
            className="px-7 py-4 text-xs tracking-widest uppercase bg-background text-ink hover:bg-champagne transition-colors rounded-sm"
          >
            Agendar minha avaliação
          </a>
          <a
            href={`https://wa.me/5541995109035?text=${encodeURIComponent(
              "Olá, vim pelo site da Dra. Tatiana Patruni e gostaria de saber mais sobre agendamento de avaliação para rinoplastia.",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-4 text-xs tracking-widest uppercase border border-background/40 text-background hover:bg-background/10 transition-colors rounded-sm"
          >
            Falar pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
