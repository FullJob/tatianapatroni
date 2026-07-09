import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MapPin, MessageCircle } from "lucide-react";
import { SITE, whatsappUrl } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-secondary/40">
      <div className="container-editorial py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-2xl text-ink">{SITE.doctor}</p>
          <p className="eyebrow mt-2">{SITE.tagline}</p>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
            Rinoplastia, harmonia facial e cirurgias estético-funcionais em Curitiba, com
            planejamento individualizado e cuidado médico em cada etapa.
          </p>
        </div>

        <div>
          <p className="eyebrow mb-4">Navegação</p>
          <ul className="space-y-2 text-sm">
            {[
              ["/", "Início"],
              ["/rinoplastia-curitiba", "Rinoplastia"],
              ["/dra-tatiana-patruni", "Dra. Tatiana"],
              ["/a-clinica", "Clínica"],
              ["/jornada-da-paciente", "Jornada da paciente"],
              ["/depoimentos", "Depoimentos"],
              ["/resultados", "Resultados"],

              ["/contato", "Contato"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-ink/80 hover:text-cocoa transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Contato</p>
          <ul className="space-y-3 text-sm text-ink/80">
            <li className="flex gap-2">
              <MapPin className="h-4 w-4 mt-0.5 text-cocoa shrink-0" />
              <span>{SITE.address}</span>
            </li>
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-cocoa"
              >
                <MessageCircle className="h-4 w-4 text-cocoa" />
                {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-cocoa"
              >
                <Instagram className="h-4 w-4 text-cocoa" />
                {SITE.instagramHandle}
              </a>
            </li>
            <li>
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-cocoa"
              >
                <Facebook className="h-4 w-4 text-cocoa" />
                Dra. Tatiana Patruni
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Registro</p>
          <ul className="space-y-1 text-sm text-ink/80">
            <li>{SITE.crm}</li>
            <li>{SITE.rqe}</li>
            <li>{SITE.specialty}</li>
            <li>Curitiba, Paraná</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="container-editorial py-8 grid gap-4 md:grid-cols-[1fr_auto] text-xs text-muted-foreground leading-relaxed">
          <p>
            As informações deste site têm finalidade educativa e não substituem consulta médica.
            Cada caso deve ser avaliado individualmente. Resultados variam conforme anatomia,
            indicação, técnica, cuidados, cicatrização e resposta individual de cada paciente.
          </p>
          <p className="md:text-right">
            © {new Date().getFullYear()} {SITE.doctor}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
