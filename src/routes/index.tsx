import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ShieldCheck,
  Stethoscope,
  GraduationCap,
  Award,
  Sparkles,
  Wind,
  Heart,
  UserCheck,
  MapPin,
  Star,
  Clock,
  ChevronRight,
  Phone,
  Instagram,
  Facebook,
} from "lucide-react";
import { PageShell, CtaBand } from "../components/site/PageShell.tsx";
import heroDoctor from "@/assets/dra-tatiana-portrait.jpg";
import { HeroCarousel } from "../components/site/HeroCarousel.tsx";
import { VideoBand } from "../components/site/VideoBand.tsx";
import { Placeholder } from "../components/site/Placeholder.tsx";
import { Faq } from "../components/site/Faq.tsx";
import { SITE, whatsappUrl } from "@/lib/site";
import clinic1 from "@/assets/clinic-1.jpg";
import salaClinica from "@/assets/sala-clinica.png.asset.json";
import clinic2 from "@/assets/clinic-2.jpg";
import profileArt from "@/assets/escuta-antes-decisao.png";
import benefitHarmonia from "@/assets/benefit-harmonia.jpg";
import benefitRespiracao from "@/assets/benefit-respiracao.jpg";
import benefitNaturalidade from "@/assets/benefit-naturalidade.jpg";
import benefitSeguranca from "@/assets/benefit-seguranca.jpg";
import benefitAutoestima from "@/assets/benefit-autoestima.jpg";
import resultado1 from "@/assets/tati_antes_e_depois_1.png.asset.json";
import resultado2 from "@/assets/tati_antes_e_depois_2.png.asset.json";
import resultado3 from "@/assets/tati_antes_e_depois_3.png.asset.json";
import resultado4 from "@/assets/tati_antes_e_depois_4.png.asset.json";
import resultado5 from "@/assets/tati_antes_e_depois_5.png.asset.json";
import resultado6 from "@/assets/tati_antes_e_depois_6.png.asset.json";
const RESULTADOS = [resultado1, resultado2, resultado3, resultado4, resultado5, resultado6];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dra. Tatiana Patruni | Rinoplastia e Harmonia Facial em Curitiba" },
      {
        name: "description",
        content:
          "Rinoplastia e harmonia facial em Curitiba com a Dra. Tatiana Patruni. Atendimento com planejamento individualizado, naturalidade, função respiratória e segurança médica.",
      },
      {
        property: "og:title",
        content: "Dra. Tatiana Patruni | Rinoplastia e Harmonia Facial em Curitiba",
      },
      {
        property: "og:description",
        content:
          "Rinoplastia e harmonia facial em Curitiba com a Dra. Tatiana Patruni. Atendimento com planejamento individualizado, naturalidade, função respiratória e segurança médica.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <PageShell flush>
      <HeroCarousel />
      <AuthorityBand />
      <EmotionalIdentity />
      <VideoBand />
      <RinoplastiaFeature />
      <Benefits />
      <ClinicSection />
      <DoctorSection />
      <Manifesto />
      <Procedures />
      <PatientJourney />
      <Safety />
      <Testimonials />
      <Results />

      <Faq />
      <Location />
      <CtaBand />
    </PageShell>
  );
}

/* 2. AUTHORITY */
function AuthorityBand() {
  const items = [
    {
      icon: ShieldCheck,
      title: "CRM 25960 · RQE 1855",
      text: "Registro médico ativo com título de especialista.",
    },
    {
      icon: Stethoscope,
      title: "Otorrinolaringologia",
      text: "Formação completa em cirurgia do nariz e face.",
    },
    {
      icon: Sparkles,
      title: "Rinoplastia estético-funcional",
      text: "Estética e função respiratória em um só planejamento.",
    },
    {
      icon: GraduationCap,
      title: "Formação UFPR",
      text: "Medicina pela Universidade Federal do Paraná.",
    },
    { icon: Award, title: "Residência PUC PR", text: "Especialização em otorrinolaringologia." },
    {
      icon: Clock,
      title: "+14 anos de experiência",
      text: "Cirurgias faciais e acompanhamento individualizado.",
    },
  ];
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = items.length;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIdx((i) => (i + 1) % total), 5000);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const Active = items[idx];
  const Icon = Active.icon;

  return (
    <section className="bg-secondary/50 border-y border-border/60">
      <div className="container-editorial py-20 md:py-24 text-center">
        <p className="eyebrow mb-4">Autoridade médica</p>
        <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight max-w-3xl mx-auto">
          Confiança construída com técnica, experiência e cuidado.
        </h2>

        <div
          className="mt-14 max-w-2xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-roledescription="carousel"
        >
          <div className="min-h-[200px] md:min-h-[180px] flex flex-col items-center justify-center px-6">
            <Icon className="h-7 w-7 text-gold mb-5" strokeWidth={1.4} />
            <p
              key={`t-${idx}`}
              className="font-serif text-2xl md:text-3xl text-ink animate-fade-up"
            >
              {Active.title}
            </p>
            <p
              key={`d-${idx}`}
              className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed animate-fade-up max-w-lg"
            >
              {Active.text}
            </p>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Ir para item ${i + 1}`}
                className={`h-[2px] transition-all duration-500 ${
                  i === idx ? "w-10 bg-gold" : "w-5 bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 3. EMOTIONAL */
function EmotionalIdentity() {
  return (
    <section className="container-editorial py-24 md:py-32 grid gap-12 lg:grid-cols-2 items-center">
      <div className="relative">
        <div className="aspect-[4/5] overflow-hidden rounded-sm">
          <img src={profileArt} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
      </div>
      <div>
        <p className="eyebrow mb-5">Escuta antes de decisão</p>
        <h2 className="font-serif text-3xl md:text-5xl text-ink leading-[1.1]">
          A decisão de mudar algo no rosto também merece acolhimento.
        </h2>
        <div className="mt-6 space-y-4 text-[0.98rem] text-muted-foreground leading-relaxed">
          <p>
            Talvez você conviva há anos com um incômodo em relação ao formato do seu nariz. Talvez a
            proporção facial não pareça equilibrada quando você se olha no espelho. Talvez a
            respiração seja um desafio silencioso, todos os dias.
          </p>
          <p>
            Talvez exista uma história de trauma, ou simplesmente um desejo legítimo de se olhar com
            mais leveza — sem se transformar em outra pessoa.
          </p>
          <p className="text-ink">
            Antes de qualquer decisão cirúrgica, existe uma conversa. Uma avaliação individualizada,
            honesta, feita por uma médica que escuta antes de indicar.
          </p>
        </div>
        <Link
          to="/contato"
          className="mt-8 inline-flex items-center gap-2 text-sm tracking-widest uppercase text-cocoa hover:text-ink transition-colors"
        >
          Quero entender minhas possibilidades <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

/* 4. RINOPLASTIA */
function RinoplastiaFeature() {
  const cards = [
    {
      icon: Sparkles,
      title: "Harmonia facial",
      text: "Análise das proporções e traços que compõem sua identidade.",
    },
    {
      icon: Wind,
      title: "Melhora respiratória",
      text: "Avaliação funcional do nariz para uma respiração livre.",
    },
    { icon: Heart, title: "Autoestima", text: "Um caminho de reencontro com a própria imagem." },
    {
      icon: UserCheck,
      title: "Planejamento individual",
      text: "Nenhum caso é igual. Cada rinoplastia é um projeto único.",
    },
  ];
  return (
    <section className="bg-champagne/40 border-y border-border/60">
      <div className="container-editorial py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] items-start">
          <div>
            <p className="eyebrow mb-5">Especialidade principal</p>
            <h2 className="font-serif text-3xl md:text-5xl text-ink leading-[1.08]">
              Rinoplastia: a arte de <em className="text-cocoa">harmonizar</em> o rosto com
              naturalidade.
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                A rinoplastia é uma cirurgia delicada, que envolve estética e função. Não se trata
                de moldar um nariz padronizado, e sim de compreender a anatomia, o traço e o desejo
                de cada paciente — sempre com respeito à sua identidade.
              </p>
              <p>
                Quando indicada, pode contribuir para a harmonia facial e, em muitos casos, para
                melhorar a função respiratória através da rinoplastia estético-funcional.
              </p>
            </div>
            <Link
              to="/rinoplastia-curitiba"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-xs tracking-widest uppercase bg-ink text-background rounded-sm hover:bg-cocoa transition-colors"
            >
              Saiba mais sobre rinoplastia
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {cards.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="bg-background border border-border/60 p-6 rounded-sm hover:shadow-soft transition-shadow"
              >
                <Icon className="h-5 w-5 text-gold" strokeWidth={1.4} />
                <p className="mt-4 font-serif text-xl text-ink">{title}</p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5. BENEFITS */
function Benefits() {
  const items = [
    { t: "Harmonia facial", d: "Traços em equilíbrio com sua identidade.", img: benefitHarmonia },
    {
      t: "Função respiratória",
      d: "Respirar bem é parte da qualidade de vida.",
      img: benefitRespiracao,
    },
    { t: "Naturalidade", d: "Um resultado que não denuncia a cirurgia.", img: benefitNaturalidade },
    {
      t: "Segurança na decisão",
      d: "Informação clara e expectativas realistas.",
      img: benefitSeguranca,
    },
    { t: "Autoestima", d: "Olhar-se no espelho com mais leveza.", img: benefitAutoestima },
  ];
  return (
    <section className="container-editorial py-24 md:py-32">
      <div className="max-w-3xl mx-auto mb-14 text-center">
        <p className="eyebrow mb-4">Benefícios responsáveis</p>
        <h2 className="font-serif text-3xl md:text-5xl text-ink leading-tight">
          Mais do que estética, uma decisão sobre equilíbrio e qualidade de vida.
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((i) => (
          <article
            key={i.t}
            className="group relative overflow-hidden rounded-sm border border-border/60 aspect-[3/4] p-6 flex flex-col justify-end items-center text-center cursor-default transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-editorial hover:border-gold/40"
          >
            <img
              src={i.img}
              alt=""
              aria-hidden
              loading="lazy"
              width={768}
              height={1024}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
            />
            {/* readability overlay */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/45 to-ink/20 transition-opacity duration-700 group-hover:from-ink/90 group-hover:via-ink/55"
            />
            {/* animated shape */}
            <span
              aria-hidden
              className="pointer-events-none absolute top-5 right-5 h-10 w-10 border border-background/40 rotate-45 transition-all duration-700 ease-out group-hover:rotate-[135deg] group-hover:border-gold/80 group-hover:scale-110"
            />

            <div className="relative z-10 flex flex-col items-center">
              <span className="block h-px w-8 bg-gold mb-4 transition-all duration-500 group-hover:w-16" />
              <h3 className="font-serif text-2xl md:text-[1.6rem] leading-tight text-background transition-transform duration-500 group-hover:-translate-y-0.5">
                {i.t}
              </h3>
              <p className="mt-3 text-sm text-background/85 leading-relaxed max-h-0 opacity-0 overflow-hidden transition-all duration-700 ease-out group-hover:max-h-40 group-hover:opacity-100">
                {i.d}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* 6. CLINIC */
function ClinicSection() {
  const cards = [
    "Atendimento personalizado",
    "Ambiente acolhedor",
    "Privacidade na consulta",
    "Equipe preparada",
    "Localização em Curitiba",
    "Experiência premium",
    "Cuidado em cada etapa",
  ];
  return (
    <section className="bg-secondary/40 border-y border-border/60">
      <div className="container-editorial py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 items-end mb-14">
          <div>
            <p className="eyebrow mb-4">A Clínica</p>
            <h2 className="font-serif text-3xl md:text-5xl text-ink leading-[1.08]">
              Uma clínica pensada para <em className="text-cocoa">acolher</em> decisões importantes.
            </h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Cada detalhe do ambiente é pensado para transmitir clareza, conforto e discrição. Da
            recepção à sala de consulta, cada etapa foi desenhada para que você se sinta segura,
            ouvida e respeitada.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3 mb-12">
          <div className="md:row-span-2 aspect-[3/4] overflow-hidden rounded-sm">
            <img
              src={clinic1}
              alt="Recepção da clínica"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-sm">
            <img
              src={clinic2}
              alt="Sala de consulta"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <Placeholder label="Fachada" ratio="aspect-[4/3]" />
          <Placeholder label="Detalhes da clínica" ratio="aspect-[4/3]" />
          <Placeholder label="Sala de procedimentos" ratio="aspect-[4/3]" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div
              key={c}
              className="border border-border/60 bg-background p-5 rounded-sm text-sm text-ink flex items-center gap-3"
            >
              <span className="w-1.5 h-1.5 bg-gold rounded-full" />
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7. DOCTOR */
function DoctorSection() {
  return (
    <section className="container-editorial py-24 md:py-32 grid gap-12 lg:grid-cols-[1fr_1.1fr] items-center">
      <div className="order-2 lg:order-1">
        <p className="eyebrow mb-5">Dra. Tatiana Patruni</p>
        <h2 className="font-serif text-3xl md:text-5xl text-ink leading-[1.08]">
          Uma médica dedicada ao equilíbrio entre estética e função.
        </h2>
        <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
          <p>
            Graduada em Medicina pela Universidade Federal do Paraná (UFPR), com residência médica
            em Otorrinolaringologia pela PUC PR. Registrada sob {SITE.crm} e título de especialista{" "}
            {SITE.rqe}.
          </p>
          <p>
            São mais de 14 anos de experiência clínica e cirúrgica, com atuação dedicada a
            rinoplastia, harmonia facial e cirurgias estético-funcionais. Uma trajetória construída
            no cuidado real com cada paciente — do primeiro contato à evolução do resultado.
          </p>
        </div>
        <blockquote className="mt-8 border-l-2 border-gold pl-6 font-serif text-xl md:text-2xl text-ink italic leading-snug">
          "Não é apenas sobre mudar seu rosto. É sobre revelar sua beleza com equilíbrio, cuidado e
          naturalidade."
        </blockquote>
        <Link
          to="/contato"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-xs tracking-widest uppercase bg-ink text-background rounded-sm hover:bg-cocoa transition-colors"
        >
          Agendar avaliação com a Dra. Tatiana
        </Link>
      </div>
      <div className="order-1 lg:order-2 relative">
        <div className="absolute -top-4 -right-4 w-32 h-32 border border-gold/50 hidden md:block" />
        <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-editorial">
          <img
            src={heroDoctor}
            alt="Retrato da Dra. Tatiana Patruni"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/* 8. MANIFESTO */
function Manifesto() {
  return (
    <section className="bg-ink text-background">
      <div className="container-editorial py-24 md:py-32 max-w-4xl text-center">
        <p className="eyebrow text-gold mb-6">Manifesto</p>
        <h2 className="font-serif text-3xl md:text-5xl leading-[1.1]">
          Beleza não deve apagar identidade.
          <br />
          <em className="text-champagne">Deve revelar equilíbrio.</em>
        </h2>
        <p className="mt-8 text-background/80 leading-relaxed text-lg">
          Não trabalhamos com padrões prontos, tendências passageiras ou modelos ideais. Trabalhamos
          com pessoas reais, análise individual, planejamento cuidadoso, técnica médica atualizada e
          sensibilidade humana. Estética e função caminham juntas — e cada decisão parte da sua
          história, do seu rosto e das suas expectativas.
        </p>
      </div>
    </section>
  );
}

/* 9. PROCEDURES */
function Procedures() {
  const list = [
    {
      t: "Rinoplastia",
      d: "Cirurgia do nariz para harmonizar traços e proporções faciais.",
      i: "Incômodo estético com o formato ou tamanho do nariz.",
      o: "Naturalidade, equilíbrio facial e resultado individualizado.",
    },
    {
      t: "Rinoplastia estético-funcional",
      d: "Une o cuidado estético à melhora da função respiratória.",
      i: "Alterações estéticas somadas a dificuldades respiratórias.",
      o: "Um nariz mais harmônico e uma respiração mais livre.",
    },
    {
      t: "Cirurgias estético-funcionais",
      d: "Procedimentos que combinam objetivos estéticos e funcionais no nariz e face.",
      i: "Situações em que estética e função precisam ser tratadas em conjunto.",
      o: "Planejamento integrado, com foco em segurança e resultado equilibrado.",
    },
    {
      t: "Harmonia facial",
      d: "Análise integrada dos traços faciais em busca de proporção e equilíbrio.",
      i: "Desejo de harmonizar o rosto respeitando a identidade.",
      o: "Uma leitura completa do rosto antes de qualquer indicação.",
    },
  ];
  return (
    <section className="container-editorial py-24 md:py-32">
      <div className="max-w-3xl mb-14">
        <p className="eyebrow mb-4">Procedimentos</p>
        <h2 className="font-serif text-3xl md:text-5xl text-ink leading-tight">
          Procedimentos com foco em nariz, face e harmonia.
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {list.map((p) => (
          <article
            key={p.t}
            className="group border border-border/60 bg-background p-8 md:p-10 rounded-sm hover:shadow-editorial transition-shadow"
          >
            <p className="font-serif text-2xl md:text-3xl text-ink">{p.t}</p>
            <p className="mt-3 text-muted-foreground leading-relaxed">{p.d}</p>
            <dl className="mt-6 space-y-3 text-sm">
              <div>
                <dt className="eyebrow text-cocoa/70 mb-1">Indicação</dt>
                <dd className="text-ink/80">{p.i}</dd>
              </div>
              <div>
                <dt className="eyebrow text-cocoa/70 mb-1">Objetivos</dt>
                <dd className="text-ink/80">{p.o}</dd>
              </div>
            </dl>
            <Link
              to="/contato"
              className="mt-8 inline-flex items-center gap-2 text-xs tracking-widest uppercase text-cocoa group-hover:text-ink transition-colors"
            >
              Avaliar meu caso <ChevronRight className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

/* 10. JOURNEY */
function PatientJourney() {
  const steps: [string, string][] = [
    ["Primeiro contato", "Um contato acolhedor para entender suas dúvidas iniciais."],
    ["Agendamento", "Uma data que respeite seu tempo. Sem pressa, sem pressão."],
    ["Consulta de avaliação", "Conversa aberta sobre expectativas, história e rosto."],
    ["Análise individual", "Avaliação facial e funcional criteriosa e detalhada."],
    ["Planejamento", "Definição da técnica e alinhamento de expectativas reais."],
    ["Orientações pré-operatórias", "Cuidados, exames e informações para chegar preparada."],
    ["Procedimento", "Um momento planejado com segurança e conforto."],
    ["Acompanhamento pós-operatório", "Retornos programados e presença próxima."],
    ["Evolução", "O resultado se revela com o tempo — estamos com você."],
  ];
  return (
    <section
      className="relative py-24 md:py-32 bg-[#0d0a0c] bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(13,10,12,0.82), rgba(13,10,12,0.92)), url(${salaClinica.url})`,
      }}
    >
      <div className="container-editorial relative">
        <div className="max-w-2xl mb-14 md:mb-20">
          <p className="text-[0.7rem] tracking-[0.32em] uppercase text-[#c9a86a] mb-5">
            Jornada da paciente
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-white leading-[1.1]">
            Da primeira conversa ao acompanhamento, cada etapa importa.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {steps.map(([title, desc], i) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-lg bg-gradient-to-b from-[#1a1216]/85 to-[#0f0a0d]/90 backdrop-blur-sm border border-white/10 min-h-[220px] md:min-h-[250px] p-6 md:p-7 flex flex-col justify-between transition-all duration-500 hover:border-[#54264a]/60 hover:from-[#241820]/90"
            >
              <div
                aria-hidden
                className="absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl"
                style={{ background: "radial-gradient(circle, #54264a 0%, transparent 70%)" }}
              />
              <span
                aria-hidden
                className="relative font-serif text-[3.25rem] md:text-[3.75rem] leading-none text-white/[0.05] select-none"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-px w-8 bg-[#c9a86a]" />
                  <span className="text-[0.65rem] tracking-[0.32em] uppercase text-[#c9a86a] font-medium">
                    Etapa {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-white leading-tight mb-2">{title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 11. SAFETY */
function Safety() {
  return (
    <section className="container-editorial py-24 md:py-32 grid gap-12 lg:grid-cols-2 items-start">
      <div>
        <p className="eyebrow mb-5">Segurança e responsabilidade</p>
        <h2 className="font-serif text-3xl md:text-5xl text-ink leading-[1.1]">
          Cirurgia facial é uma decisão médica, individualizada e responsável.
        </h2>
      </div>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        <p>
          Cada rinoplastia começa com avaliação médica completa: análise da anatomia, história
          clínica, expectativas e indicação criteriosa. Nenhum procedimento é indicado sem esta
          etapa.
        </p>
        <p>
          O planejamento envolve preparo pré-operatório, escolha da técnica adequada e orientações
          claras sobre o pós-operatório. Também conversamos abertamente sobre limites, riscos, tempo
          de recuperação e expectativas realistas — porque decisões conscientes são decisões mais
          seguras.
        </p>
        <p className="text-ink">
          Nenhum resultado é garantido. O que garantimos é o cuidado médico em cada etapa.
        </p>
      </div>
    </section>
  );
}

/* 12. TESTIMONIALS carousel */
function Testimonials() {
  const items = [
    {
      name: "Paciente A.",
      city: "Curitiba, PR",
      text: "Fui recebida com muita atenção. A Dra. Tatiana me explicou cada detalhe e nunca me senti pressionada a decidir. A avaliação foi honesta.",
    },
    {
      name: "Paciente M.",
      city: "Curitiba, PR",
      text: "Além da parte estética, minha respiração melhorou. Sinto que fui vista como pessoa, não apenas como um caso cirúrgico.",
    },
    {
      name: "Paciente L.",
      city: "São José dos Pinhais, PR",
      text: "O acompanhamento pós-operatório foi cuidadoso do início ao fim. A clínica é acolhedora e a equipe muito atenciosa.",
    },
    {
      name: "Paciente R.",
      city: "Curitiba, PR",
      text: "Procurei uma médica que respeitasse minha identidade. Encontrei planejamento sério, escuta e naturalidade no resultado.",
    },
  ];
  const [idx, setIdx] = useState(0);
  const go = (d: number) => setIdx((v) => (v + d + items.length) % items.length);
  const YT_ID = "rjit5Den9mg";
  return (
    <section className="bg-champagne/40 border-y border-border/60">
      <div className="container-editorial py-24 md:py-32">
        <div className="grid gap-10 md:gap-14 lg:grid-cols-2 items-center">
          {/* Vídeo vertical 9:16 */}
          <div className="relative w-full max-w-[420px] mx-auto lg:mx-0">
            <div className="relative aspect-[9/16] overflow-hidden rounded-sm shadow-editorial bg-ink">
              <iframe
                title="Vídeo Dra. Tatiana Patruni"
                src={`https://www.youtube-nocookie.com/embed/${YT_ID}?autoplay=1&mute=1&loop=1&playlist=${YT_ID}&controls=0&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3&disablekb=1&fs=0&showinfo=0&cc_load_policy=0`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen={false}
                frameBorder={0}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] h-[180%] pointer-events-none"
              />
              {/* Overlay bloqueando qualquer interação/controle */}
              <div className="absolute inset-0 z-10" aria-hidden="true" />
            </div>
          </div>

          {/* Coluna direita - conteúdo */}
          <div>
            <p className="eyebrow mb-4">Depoimentos</p>
            <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight mb-8">
              Relatos de quem confiou <br className="hidden md:block" />
              sua jornada à equipe.
            </h2>
            <div className="relative">
              <div className="bg-background border border-border/60 p-8 md:p-10 rounded-sm min-h-[240px] shadow-soft">
                <Star className="h-5 w-5 text-gold mb-4" />
                <p className="font-serif text-xl md:text-2xl text-ink leading-snug italic">
                  "{items[idx].text}"
                </p>
                <p className="mt-6 text-sm text-cocoa tracking-widest uppercase">
                  {items[idx].name} · {items[idx].city}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <div className="flex gap-2">
                  {items.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIdx(i)}
                      aria-label={`Depoimento ${i + 1}`}
                      className={`h-1 transition-all ${i === idx ? "w-8 bg-cocoa" : "w-4 bg-cocoa/30"}`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => go(-1)}
                    className="p-3 border border-cocoa/30 hover:bg-cocoa hover:text-background transition-colors rounded-sm"
                    aria-label="Anterior"
                  >
                    <ChevronRight className="h-4 w-4 rotate-180" />
                  </button>
                  <button
                    onClick={() => go(1)}
                    className="p-3 border border-cocoa/30 hover:bg-cocoa hover:text-background transition-colors rounded-sm"
                    aria-label="Próximo"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="mt-6 text-xs text-muted-foreground leading-relaxed">
                Os relatos refletem experiências individuais e não representam promessa de
                resultado. Cada caso deve ser avaliado de forma personalizada.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 13. RESULTS */
function Results() {
  return (
    <section className="container-editorial py-24 md:py-32">
      <div className="max-w-3xl mb-12">
        <p className="eyebrow mb-4">Resultados</p>
        <h2 className="font-serif text-3xl md:text-5xl text-ink leading-tight">
          Resultados reais devem ser analisados com responsabilidade.
        </h2>
      </div>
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
      <p className="mt-8 text-sm text-muted-foreground leading-relaxed max-w-3xl">
        As imagens têm finalidade educativa e não representam promessa de resultado. Cada caso
        depende de anatomia, indicação médica, técnica utilizada, cicatrização, recuperação e
        características individuais.
      </p>
    </section>
  );
}

/* 15. FAQ — see components/site/Faq.tsx */

/* 16. LOCATION */
function Location() {
  return (
    <section className="bg-secondary/40 border-y border-border/60">
      <div className="container-editorial py-24 md:py-32 grid gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-4">Localização</p>
          <h2 className="font-serif text-3xl md:text-5xl text-ink leading-tight">
            Uma clínica no coração de Curitiba.
          </h2>
          <div className="mt-8 space-y-4 text-ink/85">
            <p className="flex gap-3">
              <MapPin className="h-5 w-5 mt-0.5 text-cocoa shrink-0" /> {SITE.address}
            </p>
            <p className="flex gap-3">
              <Phone className="h-5 w-5 mt-0.5 text-cocoa shrink-0" /> WhatsApp{" "}
              {SITE.whatsappDisplay}
            </p>
            <p className="flex gap-3">
              <Instagram className="h-5 w-5 mt-0.5 text-cocoa shrink-0" /> {SITE.instagramHandle}
            </p>
            <p className="flex gap-3">
              <Facebook className="h-5 w-5 mt-0.5 text-cocoa shrink-0" /> Dra. Tatiana Patruni
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapsQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 text-xs tracking-widest uppercase border border-cocoa/30 text-cocoa hover:bg-cocoa hover:text-background rounded-sm transition-colors"
            >
              Traçar rota
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 text-xs tracking-widest uppercase border border-cocoa/30 text-cocoa hover:bg-cocoa hover:text-background rounded-sm transition-colors"
            >
              Chamar no WhatsApp
            </a>
            <Link
              to="/contato"
              className="px-6 py-3 text-xs tracking-widest uppercase bg-ink text-background rounded-sm hover:bg-cocoa transition-colors"
            >
              Agendar avaliação
            </Link>
          </div>
        </div>
        <div className="aspect-[4/3] lg:aspect-auto lg:min-h-[420px] rounded-sm overflow-hidden border border-border/60">
          <iframe
            title="Mapa da clínica"
            src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&output=embed`}
            className="w-full h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
