import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { whatsappUrl } from "@/lib/site";
import heroDoctor from "@/assets/hero-doctor.jpg";
import heroConsult from "@/assets/hero-consult.jpg";
import heroProfile from "@/assets/hero-profile.jpg";
import clinic1 from "@/assets/clinic-1.jpg";

type Slide = {
  image: string;
  alt: string;
  eyebrow: string;
  headline: React.ReactNode;
  sub: string;
  support: string;
  ctaPrimary: { label: string; to?: string; href?: string };
  ctaSecondary: { label: string; to?: string; href?: string };
  proof: string;
};

const SLIDES: Slide[] = [
  {
    image: heroDoctor,
    alt: "Dra. Tatiana Patruni em ambiente clínico sofisticado",
    eyebrow: "Rinoplastia e Harmonia Facial em Curitiba",
    headline: (
      <>
        Beleza natural, <span className="italic text-champagne">planejada</span> com precisão.
      </>
    ),
    sub: "Rinoplastia com foco em naturalidade, função respiratória, segurança e cuidado individualizado.",
    support:
      "Cada rosto tem uma história. Cada decisão estética deve começar com escuta, informação e planejamento responsável.",
    ctaPrimary: { label: "Agendar minha avaliação", to: "/contato" },
    ctaSecondary: { label: "Conhecer a rinoplastia", to: "/rinoplastia-curitiba" },
    proof: "CRM 25960 · RQE 1855",
  },
  {
    image: heroConsult,
    alt: "Consulta médica estética facial em ambiente acolhedor",
    eyebrow: "Estética, função e identidade",
    headline: (
      <>
        O nariz deve harmonizar com o rosto,{" "}
        <span className="italic text-champagne">não apagar</span> quem você é.
      </>
    ),
    sub: "Uma abordagem estético-funcional que considera proporção facial, respiração e individualidade.",
    support:
      "A rinoplastia não deve seguir padrões prontos. O planejamento precisa respeitar sua anatomia, suas expectativas e sua identidade facial.",
    ctaPrimary: { label: "Quero entender meu caso", to: "/contato" },
    ctaSecondary: { label: "Saiba mais sobre a abordagem", to: "/dra-tatiana-patruni" },
    proof: "Atendimento individualizado em Curitiba, PR",
  },
  {
    image: heroProfile,
    alt: "Perfil facial feminino em luz natural",
    eyebrow: "Rinoplastia estético-funcional",
    headline: (
      <>
        Respirar melhor também faz parte do <span className="italic text-champagne">cuidado</span>{" "}
        com o rosto.
      </>
    ),
    sub: "Quando há indicação, a avaliação considera estética nasal e função respiratória no mesmo planejamento.",
    support:
      "Como otorrinolaringologista, a Dra. Tatiana avalia o nariz de forma ampla, considerando beleza, estrutura, função e segurança.",
    ctaPrimary: { label: "Avaliar minha respiração", to: "/contato" },
    ctaSecondary: {
      label: "Conhecer rinoplastia estético-funcional",
      to: "/rinoplastia-estetico-funcional",
    },
    proof: "Otorrinolaringologista · CRM 25960",
  },
  {
    image: clinic1,
    alt: "Ambiente da clínica da Dra. Tatiana Patruni",
    eyebrow: "Uma jornada de cuidado",
    headline: (
      <>
        Antes de qualquer decisão, <span className="italic text-champagne">existe</span> uma
        conversa.
      </>
    ),
    sub: "A avaliação é o primeiro passo para entender possibilidades reais com segurança.",
    support:
      "Na clínica da Dra. Tatiana Patruni, cada paciente é orientada com clareza, acolhimento e responsabilidade médica em todas as etapas.",
    ctaPrimary: { label: "Agendar avaliação", to: "/contato" },
    ctaSecondary: { label: "Falar pelo WhatsApp", href: whatsappUrl() },
    proof: "Rua Prof. João Argemiro Loyola, 152 · Seminário, Curitiba, PR",
  },
];

const DURATION = 6000;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const progressKey = useRef(0);

  const go = useCallback(
    (n: number) => setIndex(((n % SLIDES.length) + SLIDES.length) % SLIDES.length),
    [],
  );
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), DURATION);
    return () => window.clearTimeout(id);
  }, [index, paused]);

  useEffect(() => {
    progressKey.current += 1;
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
    setPaused(true);
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    touchX.current = null;
  };

  return (
    <section
      aria-label="Destaques"
      className="relative w-full overflow-hidden bg-ink text-background"
      style={{ height: "clamp(560px, 88vh, 900px)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {SLIDES.map((slide, i) => {
        const active = i === index;
        return (
          <div
            key={i}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
              active ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className={`absolute inset-0 w-full h-full object-cover transition-transform ease-out ${
                active ? "scale-[1.08]" : "scale-100"
              }`}
              style={{ transitionDuration: "8000ms" }}
              loading={i === 0 ? "eager" : "lazy"}
              width={1920}
              height={1280}
            />
            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/10 hidden md:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/10 md:hidden" />
            <div className="absolute inset-0 bg-ink/15" />

            {/* Content */}
            <div className="relative z-10 h-full">
              <div className="container-editorial h-full flex items-end md:items-center pb-24 md:pb-0 pt-28 md:pt-24">
                <div
                  key={active ? `on-${i}` : `off-${i}`}
                  className={`max-w-[560px] md:max-w-[640px] ${
                    active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  } transition-all duration-1000 ease-out`}
                >
                  <p className="text-[0.68rem] md:text-[0.72rem] tracking-[0.32em] uppercase text-champagne/90 mb-5">
                    {slide.eyebrow}
                  </p>
                  <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] leading-[1.03] text-background">
                    {slide.headline}
                  </h1>
                  <p className="mt-6 text-base md:text-lg text-background/90 leading-relaxed max-w-xl">
                    {slide.sub}
                  </p>
                  <p
                    className={`mt-4 text-sm text-background/70 leading-relaxed max-w-lg transition-all delay-150 duration-1000 ${
                      active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                    }`}
                  >
                    {slide.support}
                  </p>
                  <div
                    className={`mt-8 flex flex-col sm:flex-row gap-3 transition-all delay-300 duration-1000 ${
                      active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                    }`}
                  >
                    <CtaButton cta={slide.ctaPrimary} variant="primary" />
                    <CtaButton cta={slide.ctaSecondary} variant="secondary" />
                  </div>
                  <p className="mt-6 text-[0.7rem] tracking-[0.28em] uppercase text-background/60">
                    {slide.proof}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Slide anterior"
        className="hidden md:grid place-items-center absolute left-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full border border-background/30 text-background/80 hover:bg-background/10 backdrop-blur-sm transition"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        aria-label="Próximo slide"
        className="hidden md:grid place-items-center absolute right-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full border border-background/30 text-background/80 hover:bg-background/10 backdrop-blur-sm transition"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots + progress */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
        {SLIDES.map((_, i) => {
          const active = i === index;
          return (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Ir para slide ${i + 1}`}
              className="group relative h-2 flex items-center"
            >
              <span
                className={`block h-[2px] transition-all duration-500 ${
                  active ? "w-14 bg-background/30" : "w-6 bg-background/30"
                }`}
              >
                {active && !paused && (
                  <span
                    key={progressKey.current}
                    className="block h-full bg-champagne origin-left"
                    style={{
                      animation: `hero-progress ${DURATION}ms linear forwards`,
                    }}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <style>{`
        @keyframes hero-progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
}

function CtaButton({
  cta,
  variant,
}: {
  cta: { label: string; to?: string; href?: string };
  variant: "primary" | "secondary";
}) {
  const classes =
    variant === "primary"
      ? "px-7 py-4 text-[0.72rem] tracking-[0.24em] uppercase bg-[color:var(--sage)] text-ink hover:bg-champagne hover:-translate-y-0.5 transition-all rounded-sm text-center shadow-editorial"
      : "px-7 py-4 text-[0.72rem] tracking-[0.24em] uppercase border border-background/50 text-background bg-background/5 backdrop-blur-sm hover:bg-background/15 hover:-translate-y-0.5 transition-all rounded-sm text-center";
  if (cta.href) {
    return (
      <a href={cta.href} target="_blank" rel="noopener noreferrer" className={classes}>
        {cta.label}
      </a>
    );
  }
  return (
    <Link to={cta.to!} className={classes}>
      {cta.label}
    </Link>
  );
}
