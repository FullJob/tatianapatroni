import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SITE, whatsappUrl } from "@/lib/site";
import logo from "@/assets/logo-tatiana-patruni.png";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/rinoplastia-curitiba", label: "Rinoplastia" },
  { to: "/dra-tatiana-patruni", label: "Dra. Tatiana" },
  { to: "/a-clinica", label: "Clínica" },
  { to: "/jornada-da-paciente", label: "Jornada" },
  { to: "/contato", label: "Contato" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border/60"
          : "bg-white/85 backdrop-blur-sm"
      }`}
    >
      <div className="container-editorial grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-1 lg:py-1.5">
        <Link to="/" className="min-w-0 flex items-center" aria-label={SITE.doctor}>
          <img
            src={logo}
            alt={`${SITE.doctor} — ${SITE.tagline}`}
            className="h-14 md:h-16 lg:h-20 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-7 text-[0.82rem] tracking-wide text-ink/80 whitespace-nowrap">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-cocoa font-medium" }}
              className="hover:text-cocoa transition-colors whitespace-nowrap"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="lg:hidden p-2 text-ink"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-background transition-transform duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="container-editorial pt-8 pb-12 flex flex-col h-full overflow-y-auto">
          <nav className="flex flex-col divide-y divide-border/70">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-4 text-lg font-serif text-ink"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <Link
              to="/contato"
              onClick={() => setOpen(false)}
              className="w-full text-center px-5 py-4 text-xs tracking-widest uppercase bg-ink text-background rounded-sm"
            >
              Agendar avaliação
            </Link>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-5 py-4 text-xs tracking-widest uppercase border border-cocoa/40 text-cocoa rounded-sm"
            >
              Falar no WhatsApp
            </a>
          </div>
          <p className="mt-auto pt-8 text-xs text-muted-foreground">
            {SITE.crm} · {SITE.rqe} · {SITE.specialty}
          </p>
        </div>
      </div>
    </header>
  );
}
