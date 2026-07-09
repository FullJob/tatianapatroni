export const SITE = {
  doctor: "Dra. Tatiana Patruni",
  tagline: "Rinoplastia e Harmonia Facial",
  crm: "CRM 25960",
  rqe: "RQE 1855",
  specialty: "Otorrinolaringologista",
  city: "Curitiba, PR",
  address: "Rua Prof. João Argemiro Loyola, 152 — Seminário, Curitiba, PR",
  whatsappNumber: "5541995109035",
  whatsappDisplay: "(41) 99510-9035",
  instagram: "https://instagram.com/dratatianapatruni",
  instagramHandle: "@dratatianapatruni",
  facebook: "https://facebook.com/dratatianapatruni",
  mapsQuery: "Rua Prof. João Argemiro Loyola, 152, Seminário, Curitiba PR",
};

export const WHATSAPP_MESSAGE =
  "Olá, vim pelo site da Dra. Tatiana Patruni e gostaria de saber mais sobre agendamento de avaliação para rinoplastia.";

export const whatsappUrl = (msg: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
