export const FAQ = [
  {
    q: "O que encontro na loja?",
    a: "Produtos Cia Cap e opções de lojas parceiras, incluindo dermocosméticos, tônicos, shampoos para o couro cabeludo e suplementos. Alguns links são de afiliados: podemos receber uma comissão, sem custo extra para você. Consulte o rótulo e as precauções de uso, especialmente para suplementos.",
  },
  {
    q: "Como os produtos chegam até mim?",
    a: "Os produtos Cia Cap são comprados pelo carrinho e enviados para o endereço informado no pedido. O prazo é mostrado na compra; você acompanha o status, a previsão de entrega e o rastreio, quando disponível, na sua conta. Nos links de afiliados, a compra e a entrega são feitas pela loja parceira.",
  },
  {
    q: "Posso cancelar a assinatura quando quiser?",
    a: "Sim. Os planos não têm fidelidade. Você pode solicitar o cancelamento pela sua conta para interromper as próximas cobranças. Confira as condições da assinatura antes de contratar.",
    source: "/termos" as const,
    sourceLabel: "Termos de Uso",
  },
  {
    q: "Preciso de receita médica para comprar?",
    a: "Os produtos da Cia Cap são dermocosméticos, tônicos, shampoos para o couro cabeludo e suplementos sem exigência de receita médica. Não oferecemos consultas por telemedicina nem emissão de receitas. Confira sempre a composição, a indicação e as restrições de cada produto.",
  },
  {
    q: "Os produtos garantem o fim da queda ou o crescimento do cabelo?",
    a: "Não. Os efeitos dependem do produto e de características individuais; não prometemos cura, crescimento ou resultados garantidos. O questionário oferece sugestões de cuidados, não diagnóstico. Queda repentina, falhas, dor ou irritação persistente precisam de avaliação por um profissional de saúde.",
  },
];

export const FAQ_GROUPS = [
  { title: "Compra e entrega", questions: FAQ.slice(0, 2) },
  { title: "Pagamento e assinatura", questions: FAQ.slice(2, 3) },
  {
    title: "Trocas e devoluções",
    questions: [
      {
        q: "Posso devolver um produto?",
        a: "Sim. Em compras pelo site, você pode desistir em até 7 dias corridos após o recebimento, com devolução do valor pago. Os detalhes estão em",
        source: "/trocas" as const,
        sourceLabel: "Trocas e devoluções",
      },
    ],
  },
  { title: "Produtos e questionário", questions: FAQ.slice(3) },
];
