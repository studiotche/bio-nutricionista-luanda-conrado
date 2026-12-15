// Fontes dos dados (consultadas em dez/2026):
// - Perfil no Google ("Nutricionista Luanda Conrado"): endereço no Bom Fim, telefone, horários
//   (seg a sex 8h–20h, sáb 8h–15h), nota 5,0 com 26 avaliações, entrada acessível, banheiro de
//   gênero neutro, espaço acolhedor para a comunidade LGBTQ+, cartões de crédito e débito,
//   estacionamento no local e na rua, atendimento com hora marcada. Depoimentos copiados das avaliações.
// - Instagram @nutriluandaconrado: "Luanda Conrado | Nutrição Esportiva e Saúde Intestinal",
//   "Nutricionista e Mestre - UFRGS - CRN2 17653", "Transformo o seu corpo de dentro para fora",
//   "Atendimento Presencial POA/BSB e Online". Cores dos destaques: salmão e verde-água.
// - Linktree (linktr.ee/nutriluandaconrado): botão "Marque sua Consulta" com o WhatsApp (51) 99871-9949.

const googleProfile =
  "https://www.google.com/maps/place/Nutricionista+Luanda+Conrado/@-30.0319709,-51.2168437,17z/data=!4m6!3m5!1s0x951979d671925d4d:0xf4e78845a33384e0!8m2!3d-30.0319709!4d-51.2168437!16s%2Fg%2F11zxs2ghnb";

export const site = {
  name: "Luanda Conrado",
  shortName: "Lu",
  role: "Nutricionista",
  fullRole: "Nutricionista e mestre pela UFRGS",
  clinic: "",
  city: "Porto Alegre",
  state: "RS",
  region: "Porto Alegre · Bom Fim",
  neighborhood: "Bom\u00a0Fim",
  crn: "CRN2 17653",
  phoneDisplay: "(51) 99871-9949",
  phoneLink: "5551998719949",
  telLink: "tel:+5551998719949",
  // TODO: confirmar um e-mail de contato com a profissional (fica de fora enquanto vazio).
  email: "",
  instagram: "https://www.instagram.com/nutriluandaconrado/",
  facebook: "",
  doctoralia: "",
  hours: [
    { days: "Segunda a sexta", time: "Das 8h às 20h" },
    { days: "Sábado", time: "Das 8h às 15h" },
  ],
  googleProfile,
  googleRating: {
    score: "5,0",
    count: 26,
  },
  geo: {
    latitude: -30.0319709,
    longitude: -51.2168437,
  },
  streetAddress: "R. Antão de Farias, 35",
  postalCode: "90035-210",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-30.0319709,-51.2168437&z=17&hl=pt-BR&output=embed",
  mapsUrl: googleProfile,
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=-30.0319709,-51.2168437",
  seo: {
    title: "Luanda Conrado | Nutricionista em Porto Alegre · Nutrição esportiva e saúde intestinal",
    description:
      "Links da nutricionista Luanda Conrado (CRN2 17653), mestre pela UFRGS: nutrição esportiva e saúde intestinal no Bom Fim, em Porto Alegre, em Brasília e online. Agende pelo WhatsApp.",
    url: "https://studiotche.github.io/bio-nutricionista-luanda-conrado/",
    ogImage: "/assets/images/og-luanda-conrado.webp",
  },
  hero: {
    tagline: "Nutrição esportiva e saúde intestinal para transformar o seu corpo de dentro para fora.",
    location: "Consultório no Bom Fim, em Porto Alegre/RS",
  },
  about: {
    eyebrow: "Muito prazer, sou a Luanda!",
    title: "Transformo o seu corpo de dentro para fora",
    titleHighlight: "de dentro para fora",
    paragraphs: [
      "Sou nutricionista e mestre pela UFRGS, com foco em nutrição esportiva e saúde intestinal. Atendo no meu consultório no Bom Fim, em Porto Alegre, presencialmente em Brasília e online.",
      "Cada plano parte da sua rotina, dos seus treinos e dos seus exames: realista, sem restrição exagerada e com materiais de apoio. Entre uma consulta e outra, acompanho de perto pelo WhatsApp para ajustar o que for preciso.",
    ],
    monogram: "LC",
  },
  // Texto alternativo da foto do topo.
  alts: {
    hero: "Nutricionista Luanda Conrado, de vestido vermelho, sorrindo com um tablet nas mãos",
  },
  assets: {
    // Foto do topo (960×845, em .webp), a foto de perfil do Google.
    // Se ficar vazio, a página mostra o monograma "LC" no lugar.
    hero: "/assets/images/hero-luanda-conrado.webp",
    favicon: "/assets/images/favicon-luanda-conrado.webp",
    whatsapp: "/assets/images/whatsapp.webp",
  },
} as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Oi, Lu! Tudo bem? Gostaria de mais informações sobre o seu atendimento.")}`;

export const whatsappOnlineUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Oi, Lu! Tudo bem? Gostaria de saber como funciona a consulta online.")}`;

// Botões principais da bio, na ordem em que aparecem. Links com `href` vazio ficam de fora.
// `tone` é a cor do botão: salmão (ação principal), verde-água escuro, verde-água claro ou pêssego.
export const links: {
  icon: "whatsapp" | "pin" | "instagram" | "google" | "facebook" | "online";
  label: string;
  href: string;
  tone: "terracotta" | "olive" | "mint" | "sand";
}[] = [
  { icon: "whatsapp", label: "Agendar consulta", href: whatsappUrl, tone: "terracotta" },
  { icon: "online", label: "Consulta online", href: whatsappOnlineUrl, tone: "olive" },
  { icon: "pin", label: "Como chegar", href: site.directionsUrl, tone: "mint" },
  { icon: "instagram", label: "Instagram", href: site.instagram, tone: "mint" },
  { icon: "google", label: "Avaliações no Google", href: site.googleProfile, tone: "mint" },
  { icon: "facebook", label: "Facebook", href: site.facebook, tone: "mint" },
];

export const specialties = [
  {
    number: "01",
    icon: "/assets/images/alvo.svg",
    title: "Nutrição esportiva",
    titleHighlight: "e performance",
    text: "Alimentação para treinar, competir e se recuperar melhor, ajustada à sua modalidade, aos seus treinos e aos seus exames.",
    cta: "Agendar",
  },
  {
    number: "02",
    icon: "/assets/images/folha.svg",
    title: "Saúde intestinal",
    titleHighlight: "e bem-estar",
    text: "Cuidado com o intestino, a digestão e a inflamação, olhando para a sua saúde de dentro para fora.",
    cta: "Quero cuidar",
  },
  {
    number: "03",
    icon: "/assets/images/maca.svg",
    title: "Emagrecimento",
    titleHighlight: "sem restrição",
    text: "Reeducação alimentar com espaço para a refeição livre e o docinho, e resultados que se mantêm.",
    cta: "Quero começar",
  },
] as const;

// Depoimentos copiados das avaliações do perfil no Google (a maioria em trecho, sem alterar o texto).
export const testimonials = [
  {
    name: "Raquel Nogueira",
    text: "Ela leva muito em consideração o nosso dia a dia, a nossa rotina. Monta tudo de acordo com o que a gente consegue fazer, é tudo muito realista.",
    excerpt: true,
  },
  {
    name: "Natalia Machado",
    text: "Ela consegue mostrar a importância de uma boa alimentação e hidratação, mas sem impor aquela restrição. Ainda consigo ter refeição livre ou comer aquele docinho, sem estragar a dieta.",
    excerpt: true,
  },
  {
    name: "Ricardo Luiz Scherer Junior",
    text: "Amei o atendimento da Luanda! É um atendimento humanizado, individualizado, acolhedor e com escuta ativa. Modificou positivamente minha relação com a comida e com o ato de me alimentar.",
    excerpt: true,
  },
  {
    name: "Inaiá Sodré",
    text: "Tem uma escuta ativa, respeita e considera cada particularidade dos pacientes, é empática e acolhedora. Além disso, oferece materiais de apoio de ótima qualidade, que fazem toda a diferença no acompanhamento.",
    excerpt: true,
  },
  {
    name: "Rafaela Zukier",
    text: "A Luanda é o tipo de nutricionista que jamais vai te fazer querer correr de nutri de novo; ela te ouve, te entende e monta um plano pra você alinhado com suas necessidades e possibilidades. Tudo se torna fácil.",
    excerpt: false,
  },
  {
    name: "Julia Cordeiro Zanotelli",
    text: "É uma profissional extremamente ética, que respeita as necessidades individuais de cada paciente, sendo sincera sobre quando há ou não necessidade de uma nova consulta.",
    excerpt: true,
  },
] as const;

export const locations = [
  {
    city: "Porto Alegre",
    address: "R. Antão de Farias, 35",
    district: "Bom Fim · Porto Alegre/RS · CEP 90035‑210",
    note: "Entrada acessível para cadeira de rodas · Estacionamento no local e na rua",
    type: "Presencial · Hora marcada",
  },
] as const;

// Outras formas de atendimento (Instagram: "Atendimento Presencial POA/BSB e Online").
export const otherServices = [
  { title: "Online", text: "Consultas por vídeo, de qualquer lugar." },
  { title: "Brasília/DF", text: "Atendimento presencial: consulte datas e local pelo WhatsApp." },
] as const;

export const faqs = [
  [
    "Onde fica o consultório?",
    "Na R. Antão de Farias, 35, no Bom Fim, em Porto Alegre/RS. A entrada é acessível para cadeira de rodas e há estacionamento no local e vagas na rua.",
  ],
  [
    "Como faço para agendar?",
    `É só chamar no WhatsApp ${site.phoneDisplay} e escolher o melhor horário para a sua consulta.`,
  ],
  [
    "A Luanda atende online?",
    "Sim. Além do consultório em Porto Alegre, há consultas online e atendimento presencial em Brasília. Chame no WhatsApp para saber como funciona.",
  ],
  [
    "Quais são os horários de atendimento?",
    "De segunda a sexta, das 8h às 20h, e aos sábados, das 8h às 15h, sempre com hora marcada.",
  ],
  [
    "Quais formas de pagamento são aceitas?",
    "No consultório, cartão de crédito e de débito.",
  ],
] as const;
