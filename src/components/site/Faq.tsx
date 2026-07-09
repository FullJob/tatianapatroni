import { useState } from "react";
import { ChevronDown } from "lucide-react";

const DEFAULT_ITEMS = [
  {
    q: "Como saber se a rinoplastia é indicada para mim?",
    a: "A indicação da rinoplastia é sempre individual e depende de avaliação médica. Analisamos anatomia, história clínica, questões estéticas e função respiratória antes de qualquer decisão.",
  },
  {
    q: "Como funciona a primeira consulta?",
    a: "É um momento de escuta. Conversamos sobre suas expectativas, avaliamos seu rosto e sua respiração e explicamos possibilidades, técnicas e limites — sem pressa.",
  },
  {
    q: "A rinoplastia melhora a respiração?",
    a: "Quando existe indicação funcional, sim. A rinoplastia estético-funcional é planejada justamente para tratar estética e função respiratória em conjunto.",
  },
  {
    q: "É possível manter minha identidade no resultado?",
    a: "Sim, esse é um dos pilares do nosso trabalho. O planejamento respeita seus traços, sua história e sua identidade facial.",
  },
  {
    q: "O resultado é sempre igual ao esperado?",
    a: "Não existe garantia de resultado. Cada caso depende de anatomia, cicatrização e resposta individual. Trabalhamos com expectativas realistas e informação clara.",
  },
  {
    q: "Posso trazer referências de nariz?",
    a: "Sim. Referências ajudam a entender seu desejo, mas o planejamento sempre parte da sua anatomia, não do rosto de outra pessoa.",
  },
  {
    q: "Como é o pós-operatório?",
    a: "Você recebe orientações detalhadas antes e após o procedimento, com acompanhamento próximo em cada etapa da recuperação.",
  },
  {
    q: "Onde fica a clínica?",
    a: "Em Curitiba, na Rua Prof. João Argemiro Loyola, 152, Seminário. Recebemos pacientes de toda a região.",
  },
  {
    q: "Como faço para agendar uma avaliação?",
    a: "Você pode agendar pelo WhatsApp (41) 99510-9035 ou pelo formulário na página de contato.",
  },
  {
    q: "Preciso decidir tudo na primeira consulta?",
    a: "Não. A avaliação é um espaço de informação, não de venda. Você decide no seu tempo, com clareza.",
  },
];

export function Faq({ items = DEFAULT_ITEMS }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="container-editorial py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="eyebrow mb-4">Perguntas frequentes</p>
          <h2 className="font-serif text-3xl md:text-5xl text-ink leading-[1.08]">
            Respostas para decidir com mais clareza.
          </h2>
        </div>
        <div className="divide-y divide-border/60 border-t border-b border-border/60">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg md:text-xl text-ink">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-cocoa shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="text-muted-foreground leading-relaxed max-w-2xl">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
