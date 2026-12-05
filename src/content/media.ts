export type MediaItem = {
  title: string;
  category: string;
  url: string;
  image: string;
  date?: string;
  source?: string;
  videoId?: string;
};

export const mediaItems: MediaItem[] = [
  {
    title: "A Governança de IA já chegou à agenda de executivos baianos, mas faltava um espaço para discuti-la",
    category: "Vídeo",
    url: "https://www.youtube.com/watch?v=wwK7_xw5VJc",
    image: "https://i.ytimg.com/vi/wwK7_xw5VJc/maxresdefault.jpg",
    date: "12 Nov 2026",
    source: "TI Bahia",
    videoId: "wwK7_xw5VJc",
  },
  {
    title: "Se a manhã do AI Governance Forum foi de conceitos, a tarde foi de casos reais com Fábio Martins",
    category: "Vídeo",
    url: "https://www.youtube.com/watch?v=zDUUJub4B_g",
    image: "https://i.ytimg.com/vi/zDUUJub4B_g/maxresdefault.jpg",
    date: "15 Nov 2026",
    source: "TI Bahia",
    videoId: "zDUUJub4B_g",
  },
  {
    title: "Governança de Inteligência Artificial: o desafio de inovar com responsabilidade em um mundo em transformação",
    date: "25 Nov 2026",
    category: "Artigos",
    url: "https://tibahia.com/artigos/governanca-de-inteligencia-artificial-o-desafio-de-inovar-com-responsabilidade-em-um-mundo-em-transformacao/",
    image: "https://tibahia.com/wp-content/uploads/2026/11/fabio-martins-ceo-da-igovia-artigo-guia-tibahia.jpg",
  },
  {
    title: "AI Governance Forum fecha primeira edição em Salvador com painéis de RH, dados, startups e mídia, com segunda edição já confirmada para 2027",
    date: "17 Nov 2026",
    category: "Eventos",
    url: "https://tibahia.com/eventos/ai-governance-forum-fecha-primeira-edicao-em-salvador-com-paineis-de-rh-dados-startups-e-midia-com-segunda-edicao-ja-confirmada-para-2027/",
    image: "https://tibahia.com/wp-content/uploads/2026/11/ai-governance-forum-2026-tarde-fabio-entrevista-tibahia.jpg",
  },
  {
    title: "Primeiro fórum de governança de IA da Bahia reúne tribunais, governo, indústria e empresas de tecnologia em Salvador",
    date: "14 Nov 2026",
    category: "Eventos",
    url: "https://tibahia.com/eventos/primeiro-forum-de-governanca-de-ia-da-bahia-reune-tribunais-governo-industria-e-empresas-de-tecnologia-em-salvador/",
    image: "https://tibahia.com/wp-content/uploads/2026/11/ai-governance-forum-2026-publico.jpg",
  },
  {
    title: "IGOV.IA e Semantix firmam parceria comercial para expandir soluções corporativas de Inteligência Artificial",
    date: "29 Jul 2026",
    category: "Negócios",
    url: "https://tibahia.com/negocios/igov-ia-e-semantix-firmam-parceria-comercial-para-expandir-solucoes-corporativas-de-inteligencia-artificial/",
    image: "https://tibahia.com/wp-content/uploads/2026/07/parceria_empresas_ia_inteligencia-artificial_copilot.jpg",
  },
  {
    title: "AI Governance Forum reunirá líderes para discutir o futuro da Governança em Inteligência Artificial",
    date: "08 Jul 2026",
    category: "Eventos",
    url: "https://tibahia.com/eventos/ai-governance-forum-reunira-lideres-para-discutir-o-futuro-da-governanca-em-inteligencia-artificial/",
    image: "https://tibahia.com/wp-content/uploads/2026/07/ai-governance-forum-770.jpg",
  },
  {
    title: "IGOV.IA é selecionado para integrar o Minex Hub e contribuir com a inovação no setor de mineração baiano",
    date: "16 Jun 2026",
    category: "Negócios",
    url: "https://tibahia.com/negocios/igov-ia-e-selecionado-para-integrar-o-minex-hub-e-contribuir-com-a-inovacao-no-setor-de-mineracao-baiano/",
    image: "https://tibahia.com/wp-content/uploads/2026/06/igovia-e-selecionado-para-integrar-o-minex-hub.jpg",
  },
  {
    title: "CHIP reúne CIOs baianos para debater inteligência orientada por dados e anuncia parceria com a IGOVIA",
    date: "27 Mai 2026",
    category: "Eventos",
    url: "https://tibahia.com/eventos/chip-reune-cios-baianos-para-debater-inteligencia-orientada-por-dados-e-anuncia-parceria-com-a-igovia/",
    image: "https://tibahia.com/wp-content/uploads/2026/05/chip_bulk_evento_salvador_2026_destaque.jpg",
  },
  {
    title: "TRE-BA Realiza Avaliação de Maturidade em Inteligência Artificial com Framework IGOVIA",
    date: "26 Mai 2026",
    category: "Governo",
    url: "https://tibahia.com/govorg/tre-ba-realiza-avaliacao-de-maturidade-em-inteligencia-artificial-com-framework-igovia/",
    image: "https://tibahia.com/wp-content/uploads/2026/05/tre-bahia.jpg",
  },
  {
    title: "IGOVIA: Plataforma Brasileira de IA Impulsiona a Governança e a Maturidade Digital nas Organizações",
    date: "03 Mar 2026",
    category: "Startups",
    url: "https://tibahia.com/startups/igovia-plataforma-brasileira-de-ia-impulsiona-a-governanca-e-a-maturidade-digital-nas-organizacoes/",
    image: "https://tibahia.com/wp-content/uploads/2026/03/igovia-fabio-martins-770.jpg",
  },
  {
    title: "FIEB promove workshop sobre Governança em IA para gestores e executivos",
    date: "10 Fev 2026",
    category: "Eventos",
    url: "https://tibahia.com/eventos/fieb-promove-workshop-sobre-governanca-em-ia-para-gestores-e-executivos/",
    image: "https://tibahia.com/wp-content/uploads/2026/02/fabio-martins-e-marcone-delano-fieb.jpg",
  },
  {
    title: "Fábio Martins lança segundo livro para líderes, gestores e executivos que buscam implementar governança sólida em soluções de IA nas organizações",
    date: "06 Dez 2025",
    category: "Mídia",
    url: "https://tibahia.com/midia/fabio-martins-lanca-segundo-livro-para-lideres-gestores-e-executivos-que-buscam-implementar-governanca-solida-em-solucoes-de-ia-nas-organizacoes/",
    image: "https://tibahia.com/wp-content/uploads/2025/12/fabio-martins-novo-livro-governanca-em-ia-4-770.jpg",
  },
];
