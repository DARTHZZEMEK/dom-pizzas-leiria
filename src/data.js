// Demonstração não oficial. Preços indicativos, a confirmar com o estabelecimento.
export const BUSINESS = {
  "slug": "dom-pizzas-leiria",
  "storageKey": "dom-pizzas-leiria_cart_v1",
  "name": "Dom Pizzas e Esfirras",
  "shortName": "Dom Pizzas",
  "neighborhood": "Leiria, Portugal",
  "tagline": "Pizzaria brasileira: esfirras, pastéis, pizzas e açaí num só pedido.",
  "heroImage": "/images/hero-loja.webp",
  "heroAlt": "Dom Pizzas e Esfirras",
  "address": "R. Rodrigues Cordeiro 24, Leiria",
  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dom%20Pizzas%20e%20Esfirras%20Leiria",
  "hoursText": "Horário a confirmar",
  "openLabel": "Demonstração",
  "closedLabel": "Demonstração",
  "ratingLabel": "Ver no Google Maps",
  "whatsapp": "5511977044976",
  "orderTypes": [
    {
      "id": "retirada",
      "label": "Para levar"
    },
    {
      "id": "mesa",
      "label": "Na mesa"
    },
    {
      "id": "delivery",
      "label": "Entrega"
    }
  ],
  "payments": [
    "MB Way",
    "Multibanco",
    "Dinheiro"
  ],
  "paymentSummary": "MB Way, Multibanco e dinheiro (a confirmar)",
  "highlights": [
    "Esfirras, pastéis e pizzas",
    "Sabores brasileiros em Leiria",
    "Pedido organizado direto no WhatsApp"
  ],
  "upgradeOffer": null,
  "primaryCta": {
    "categoryId": "esfirras",
    "label": "Esfirras"
  },
  "secondaryCta": {
    "categoryId": "pasteis",
    "label": "Pastéis"
  },
  "searchPlaceholder": "Pesquisar na ementa...",
  "footerSubtext": "Proposta de ementa digital, ainda não ativada.",
  "tutorialSteps": [
    {
      "id": "0",
      "iconName": "smartphone",
      "badge": "1 · Um link só",
      "title": "A ementa abre no telemóvel",
      "desc": "Sem descarregar aplicações: o cliente abre o link ou o código QR e vê fotos e preços.",
      "tip": "Funciona no Google Maps, Instagram e WhatsApp."
    },
    {
      "id": "1",
      "iconName": "trending",
      "badge": "2 · Sugestões no pedido",
      "title": "Bebida sugerida antes de enviar",
      "desc": "Ao rever o pedido, o cliente pode juntar uma bebida com um toque.",
      "tip": "Menos perguntas por mensagem."
    },
    {
      "id": "2",
      "iconName": "message",
      "badge": "3 · Pedido no WhatsApp",
      "title": "Chega tudo organizado",
      "desc": "Artigos, quantidades, modalidade e forma de pagamento numa só mensagem."
    },
    {
      "id": "3",
      "iconName": "zap",
      "badge": "4 · Sem comissões",
      "title": "Os pedidos são vossos",
      "desc": "A Dom Pizzas recebe os pedidos diretamente, sem comissão por pedido.",
      "tip": "Experimente montar um pedido."
    }
  ]
}

export const CATEGORIES = [
  {
    "id": "esfirras",
    "name": "Esfirras",
    "subtitle": "À unidade"
  },
  {
    "id": "pasteis",
    "name": "Pastéis",
    "subtitle": "Fritos na hora"
  },
  {
    "id": "pizzas",
    "name": "Pizzas",
    "subtitle": "Sabores da casa"
  },
  {
    "id": "final",
    "name": "Açaí e Bebidas",
    "subtitle": "Para refrescar"
  }
]

export const FEATURED_IDS = [
  "esf-carne",
  "pastel-carne",
  "quatro",
  "acai"
]
export const CROSS_SELL_DRINK_IDS = [
  "cola",
  "agua"
]

export const ITEMS = [
  {
    "id": "esf-carne",
    "category": "esfirras",
    "name": "Esfirra de Carne",
    "price": 2.5,
    "image": "/images/esf-carne.webp",
    "desc": "Carne temperada.",
    "options": [],
    "tag": "Clássica"
  },
  {
    "id": "esf-queijo",
    "category": "esfirras",
    "name": "Esfirra de Queijo",
    "price": 2.5,
    "image": "/images/esf-queijo.webp",
    "desc": "Recheio de queijo.",
    "options": []
  },
  {
    "id": "pastel-carne",
    "category": "pasteis",
    "name": "Pastel de Carne",
    "price": 4.5,
    "image": "/images/pastel-carne.webp",
    "desc": "Massa estaladiça e carne temperada.",
    "options": []
  },
  {
    "id": "pastel-queijo",
    "category": "pasteis",
    "name": "Pastel de Queijo",
    "price": 4.5,
    "image": "/images/pastel-queijo.webp",
    "desc": "Massa estaladiça e queijo.",
    "options": []
  },
  {
    "id": "quatro",
    "category": "pizzas",
    "name": "4 Queijos",
    "price": 13.0,
    "image": "/images/quatro.webp",
    "desc": "Quatro queijos.",
    "options": []
  },
  {
    "id": "pepperoni",
    "category": "pizzas",
    "name": "Chouriço",
    "price": 12.5,
    "image": "/images/pepperoni.webp",
    "desc": "Mozzarella e chouriço.",
    "options": []
  },
  {
    "id": "capricciosa",
    "category": "pizzas",
    "name": "Capricciosa",
    "price": 13.0,
    "image": "/images/capricciosa.webp",
    "desc": "Cogumelos, alcachofra e azeitonas.",
    "options": []
  },
  {
    "id": "acai",
    "category": "final",
    "name": "Açaí",
    "price": 6.5,
    "image": "/images/acai.webp",
    "desc": "Açaí com banana.",
    "options": []
  },
  {
    "id": "cola",
    "category": "final",
    "name": "Refrigerante de cola",
    "price": 2.0,
    "image": "/images/cola.webp",
    "desc": "Servido fresco.",
    "options": []
  },
  {
    "id": "agua",
    "category": "final",
    "name": "Água",
    "price": 1.2,
    "image": "/images/agua.webp",
    "desc": "Fresca ou natural.",
    "options": []
  }
]

const eur = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' })
export function formatEUR(v) {
  return eur.format(v)
}

export function isOpenNow() {
  return true
}
