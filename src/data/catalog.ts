export type ProductCategory = 'Coffee break' | 'Pastelaria' | 'Bolos';
export type CoffeeBreakSubcategory = 'Mesas & Eventos' | 'Bolos de Partilha';

export interface CatalogItem {
  id: string;
  title: string;
  category: ProductCategory;
  subcategory?: CoffeeBreakSubcategory;
  priceLabel: string;
  description: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  servesHint: string;
  leadTimeHint: string;
}

export const WHATSAPP_NUMBER = '244934526253';

export const CONTACT_INFO = {
  brandName: 'Sabores da SIEVA',
  city: 'Luanda, Angola',
  instagramUrl: 'https://www.instagram.com/sabores_da_sieva/',
  instagramHandle: '@sabores_da_sieva',
  phones: [{ label: '+244 934 526 253', href: 'tel:+244934526253' }],
  heroImage: '/assets/aistudio/Retrato_festivo_com_fa_scas_douradas_00a0f6b3.png',
  heroImageAlt: 'Mulher sorridente segurando faíscas de celebração',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'bolas-de-berlim',
    title: 'Bolas de Berlim',
    category: 'Pastelaria',
    priceLabel: 'Sob consulta',
    description:
      'Bolas de Berlim fofas e douradas, polvilhadas com açúcar fino e preparadas frescas para encomenda.',
    longDescription:
      'Massa macia e bem dourada, polvilhada com açúcar fino e preparada no dia para garantir leveza e sabor. Disponível por caixa para cafés, lanches em equipa e partilha em Luanda.',
    image: '/assets/aistudio/snapinsta-1796224377703_0a04c8ad.jpg',
    imageAlt: 'Caixa de Bolas de Berlim douradas polvilhadas com açúcar fino da Sabores da SIEVA',
    servesHint: 'Caixas a partir de 6 unidades',
    leadTimeHint: 'Encomenda com 24h de antecedência',
  },
  {
    id: 'coffee-break-mesa',
    title: 'Coffee break completo',
    category: 'Coffee break',
    subcategory: 'Mesas & Eventos',
    priceLabel: 'Sob consulta',
    description:
      'Mesa completa para reuniões, formações e receções em Luanda, preparada à medida do seu evento.',
    longDescription:
      'Seleção equilibrada de bolos artesanais fatiados, mini pastelaria e doces de assinatura para acolher equipas e convidados com apresentação cuidada.',
    image: '/src/assets/images/product_coffee_break_1796156902200.jpg',
    imageAlt: 'Mesa de coffee break com bolo glaceado dourado, pastelaria fina e café',
    servesHint: '15 a 80+ convidados',
    leadTimeHint: 'Reserva com 48h de antecedência',
  },
  {
    id: 'coffee-break-dourado',
    title: 'Bolo dourado & chocolate',
    category: 'Coffee break',
    subcategory: 'Bolos de Partilha',
    priceLabel: 'Sob consulta',
    description:
      'Massa fofa com cobertura dourada brilhante e base intensa de chocolate para servir em pausa de café.',
    longDescription:
      'Um dos favoritos das nossas mesas de coffee break: contraste suave entre a cobertura caramelizada e a camada húmida de chocolate, pronto a fatiar e partilhar.',
    image: '/assets/aistudio/bolo-partilhar_a6472492.jpg',
    imageAlt: 'Bolo artesanal com cobertura dourada e camada de chocolate para coffee break',
    servesHint: '12 a 18 fatias',
    leadTimeHint: 'Encomenda com 24h a 48h',
  },
  {
    id: 'coffee-break-coco-morangos',
    title: 'Bolo de coco com morangos',
    category: 'Coffee break',
    subcategory: 'Bolos de Partilha',
    priceLabel: 'Sob consulta',
    description:
      'Bolo delicado envolvido em coco ralado fresco, morangos fatiados e docinhos de coco.',
    longDescription:
      'Leve e aromático, decorado com morangos frescos e docinhos de coco ao centro, ideal para pausas da manhã, receções corporativas e tardes de partilha.',
    image: '/assets/aistudio/snapinsta-1796149815262_80d83799.jpg',
    imageAlt: 'Bolo branco de coco ralado decorado com morangos frescos e docinhos de coco',
    servesHint: '12 a 20 fatias',
    leadTimeHint: 'Encomenda com 48h de antecedência',
  },
  {
    id: 'bolos-celebracao',
    title: 'Bolos de celebração',
    category: 'Bolos',
    priceLabel: 'Sob consulta',
    description:
      'Bolo festivo com crocante de castanha, rosetas de doce de leite, morangos frescos e docinhos ao centro.',
    longDescription:
      'Criação artesanal da Sabores da SIEVA envolvida em crocante dourado, acabamentos em doce de leite, morangos frescos e docinhos, pensada para aniversários e ocasiões especiais em Luanda.',
    image: '/assets/aistudio/snapinsta-1796225114502_25f44c7c.jpg',
    imageAlt: 'Bolo artesanal com crocante, rosetas de doce de leite, morangos e docinhos da Sabores da SIEVA',
    servesHint: '15 a 25 fatias',
    leadTimeHint: 'Reserva com 48h a 72h de antecedência',
  },
  {
    id: 'bolo-frutas-frescas',
    title: 'Bolo de creme com frutas frescas',
    category: 'Bolos',
    priceLabel: 'Sob consulta',
    description:
      'Massa fofa com calda cremosa suave e decoração generosa de morangos, kiwi, laranja e mirtilos.',
    longDescription:
      'Bolo artesanal de forma decorada banhado em creme suave, finalizado com frutas frescas da época — morango, kiwi, laranja e mirtilo — para celebrações, pequenos-almoços especiais e partilha.',
    image: '/assets/aistudio/Screenshot_2026-12-02_at_16-22-49__1__Instagram_ba5bd81a.png',
    imageAlt: 'Bolo artesanal com cobertura cremosa e frutas frescas da Sabores da SIEVA',
    servesHint: '12 a 18 fatias',
    leadTimeHint: 'Encomenda com 24h a 48h',
  },
  {
    id: 'edicao-natal',
    title: 'Edição de Natal',
    category: 'Bolos',
    priceLabel: 'Sob consulta',
    description:
      'Bolo festivo em formato de árvore de Natal com cobertura texturizada, laço vermelho e brilho dourado.',
    longDescription:
      'Edição especial de época natalícia em formato de árvore de Natal verde, decorada com presentes modelados, laços vermelhos e topo dourado Feliz Natal.',
    image: '/assets/aistudio/bolo-arvore-natal_645d640f.jpg',
    imageAlt: 'Bolo verde em formato de árvore de Natal com placa dourada Feliz Natal e laço vermelho',
    servesHint: '15 a 25 fatias',
    leadTimeHint: 'Encomenda sazonal com 72h',
  },
  {
    id: 'bolo-tematico-aldjay',
    title: 'Bolo temático Aldjay',
    category: 'Bolos',
    priceLabel: 'Sob consulta',
    description:
      'Bolo infantil personalizado com arco-íris, apontamentos coloridos e topo exclusivo com nome.',
    longDescription:
      'Bolo comemorativo para aniversários e mesversários, com cobertura lisa branca, detalhes coloridos e topper personalizado com arco-íris, nome e idade.',
    image: '/assets/aistudio/snapinsta-1796149779815_743aecb4.jpg',
    imageAlt: 'Bolo infantil branco decorado com arco-íris e nome AldJay 4 meses',
    servesHint: '15 a 25 fatias',
    leadTimeHint: 'Encomenda com 72h de antecedência',
  },
  {
    id: 'bolo-mesversario-walmer',
    title: 'Bolo de mesversário Walmer',
    category: 'Bolos',
    priceLabel: 'Sob consulta',
    description:
      'Bolo temático infantil em tons azul e amarelo, personalizado com nome e idade para mesversário.',
    longDescription:
      'Bolo artesanal de duas cores com acabamento texturizado e decoração lúdica personalizada, ideal para celebrar mesversários e festas infantis.',
    image: '/assets/aistudio/snapinsta-1796149874486_f8d8604c.jpg',
    imageAlt: 'Bolo temático azul e amarelo personalizado para Walmer 4 meses',
    servesHint: '15 a 25 fatias',
    leadTimeHint: 'Encomenda com 72h de antecedência',
  },
];

export const COFFEE_BREAK_PILLARS = [
  {
    index: '01.',
    title: 'Curadoria para equipas e eventos',
    detail:
      'Opções pensadas para pausas de manhã, formações executivas, lançamentos e receções privadas em Luanda.',
  },
  {
    index: '02.',
    title: 'Porções ajustadas ao número de convidados',
    detail:
      'Montamos propostas desde pequenos encontros de 15 pessoas até mesas completas para mais de 80 participantes.',
  },
  {
    index: '03.',
    title: 'Atendimento direto e orçamento rápido',
    detail:
      'Escolha os itens ou envie os detalhes do evento e receba a disponibilidade e proposta diretamente pelo WhatsApp.',
  },
];
