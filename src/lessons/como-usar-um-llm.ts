import type { Lesson, LessonEdge, LessonNode, LessonNodeData } from "@/types/lesson";

function node(id: string, x: number, y: number, data: LessonNodeData): LessonNode {
  return { id, type: "roughNode", position: { x, y }, data };
}

function edge(
  id: string,
  source: string,
  target: string,
  step: number,
  label?: string,
  dashed = false,
): LessonEdge {
  return { id, source, target, type: "roughEdge", data: { step, label, dashed, animatedDraw: true } };
}

const nodes: LessonNode[] = [
  // Passo 1 — o contexto é tudo que ele vê
  node("instrucoes", 0, 0, {
    label: "Instruções do app",
    subtitle: "Regras que você não vê",
    category: "tag",
    variant: "card",
    step: 1,
    width: 260,
    height: 100,
  }),
  node("historico", 0, 140, {
    label: "Histórico da conversa",
    subtitle: "Tudo o que já foi dito",
    category: "tag",
    variant: "card",
    step: 1,
    width: 260,
    height: 100,
  }),
  node("mensagem", 0, 280, {
    label: "Sua mensagem",
    subtitle: "O pedido de agora",
    category: "chatbot",
    variant: "card",
    step: 1,
    width: 260,
    height: 100,
  }),
  node("contexto", 380, 130, {
    label: "Contexto",
    subtitle: "É só isso que o modelo enxerga",
    category: "brain",
    variant: "thesis",
    step: 1,
    width: 280,
    height: 130,
  }),

  // Passo 2 — ingredientes de um bom pedido
  node("papel", 800, -60, {
    label: "Papel",
    subtitle: "“Você é um revisor de contratos”",
    category: "assistant",
    variant: "card",
    step: 2,
    width: 300,
    height: 90,
  }),
  node("situacao", 800, 50, {
    label: "Situação",
    subtitle: "Quem lê, para quê, o que já existe",
    category: "assistant",
    variant: "card",
    step: 2,
    width: 300,
    height: 90,
  }),
  node("tarefa", 800, 160, {
    label: "Tarefa",
    subtitle: "Um verbo claro: resuma, compare, corrija",
    category: "assistant",
    variant: "card",
    step: 2,
    width: 300,
    height: 90,
  }),
  node("formato", 800, 270, {
    label: "Formato",
    subtitle: "Tamanho, tom, lista ou tabela",
    category: "assistant",
    variant: "card",
    step: 2,
    width: 300,
    height: 90,
  }),
  node("exemplo", 800, 380, {
    label: "Exemplo",
    subtitle: "Mostre um modelo do que quer",
    category: "assistant",
    variant: "card",
    step: 2,
    width: 300,
    height: 90,
  }),

  // Passo 3 — ruim x bom
  node("ruim", 1240, 0, {
    label: "Vago",
    subtitle: "“Escreve um e-mail pro cliente.”",
    category: "thesis",
    variant: "card",
    step: 3,
    width: 340,
    height: 100,
  }),
  node("bom", 1240, 160, {
    label: "Claro",
    subtitle: "“E-mail de 5 linhas, tom cordial, adiando a reunião de quinta para segunda e propondo 10h.”",
    category: "chatbot",
    variant: "card",
    step: 3,
    width: 340,
    height: 150,
  }),

  // Passo 4 — iterar
  node("iterar", 1700, 160, {
    label: "Converse e ajuste",
    subtitle: "“Mais curto”, “sem jargão”, “agora em inglês”",
    category: "provider",
    variant: "card",
    step: 4,
    width: 300,
    height: 110,
  }),
  node("dividir", 1700, 330, {
    label: "Divida o grande",
    subtitle: "Primeiro o roteiro, depois cada parte",
    category: "provider",
    variant: "card",
    step: 4,
    width: 300,
    height: 100,
  }),

  // Passo 5 — dê as fontes
  node("fontes", 380, 520, {
    label: "Dê as fontes",
    subtitle: "Cole o documento, a planilha ou o trecho da lei",
    category: "tool",
    variant: "card",
    step: 5,
    width: 300,
    height: 110,
  }),

  // Passo 6 — verifique
  node("verificar", 1240, 520, {
    label: "Confira antes de usar",
    subtitle: "Números, nomes, datas, citações e código",
    category: "thesis",
    variant: "thesis",
    step: 6,
    width: 340,
    height: 130,
  }),

  // Passo 7 — privacidade
  node("privacidade", 1700, 520, {
    label: "Não cole segredos",
    subtitle: "Senhas, dados de clientes, documentos sigilosos",
    category: "thesis",
    variant: "card",
    step: 7,
    width: 300,
    height: 110,
  }),
];

const edges: LessonEdge[] = [
  edge("e-instrucoes-contexto", "instrucoes", "contexto", 1),
  edge("e-historico-contexto", "historico", "contexto", 1),
  edge("e-mensagem-contexto", "mensagem", "contexto", 1, "entra"),
  edge("e-contexto-papel", "contexto", "papel", 2),
  edge("e-contexto-situacao", "contexto", "situacao", 2),
  edge("e-contexto-tarefa", "contexto", "tarefa", 2, "monte com"),
  edge("e-contexto-formato", "contexto", "formato", 2),
  edge("e-contexto-exemplo", "contexto", "exemplo", 2),
  edge("e-tarefa-bom", "tarefa", "bom", 3, "fica assim"),
  edge("e-ruim-bom", "ruim", "bom", 3, "melhore", true),
  edge("e-bom-iterar", "bom", "iterar", 4, "resposta"),
  edge("e-iterar-dividir", "iterar", "dividir", 4),
  edge("e-fontes-contexto", "fontes", "contexto", 5, "entra no"),
  edge("e-iterar-verificar", "iterar", "verificar", 6, "antes de usar"),
  edge("e-verificar-privacidade", "verificar", "privacidade", 7, "e sempre"),
];

export const comoUsarUmLlm: Lesson = {
  slug: "como-usar-um-llm",
  title: "Como usar bem um LLM",
  description: "Como pedir, conversar, dar fontes e conferir o que o modelo devolve.",
  nodes,
  edges,
  steps: [
    {
      step: 1,
      label: "O modelo só vê o contexto",
      focusNodeIds: ["instrucoes", "historico", "mensagem", "contexto"],
      note: "A cada mensagem, o modelo lê de novo as instruções do app, a conversa e o seu pedido. O que não está ali, ele não sabe sobre você.",
    },
    {
      step: 2,
      label: "Ingredientes de um bom pedido",
      focusNodeIds: ["contexto", "papel", "situacao", "tarefa", "formato", "exemplo"],
      note: "Não precisa usar todos. Mas cada um que você inclui tira uma dúvida que o modelo teria de adivinhar.",
    },
    {
      step: 3,
      label: "Vago × claro",
      focusNodeIds: ["ruim", "bom"],
      note: "O pedido vago obriga o modelo a inventar o assunto, o tom e o tamanho. O claro diz o que importa e cabe numa frase.",
    },
    {
      step: 4,
      label: "Converse e ajuste",
      focusNodeIds: ["bom", "iterar", "dividir"],
      note: "A primeira resposta é um rascunho. Peça mudanças pontuais e quebre tarefas grandes em partes menores.",
    },
    {
      step: 5,
      label: "Dê as fontes",
      focusNodeIds: ["fontes", "contexto"],
      note: "Se a resposta depende de um documento, cole o documento. Ler o texto que você deu é bem mais seguro do que lembrar do treino.",
    },
    {
      step: 6,
      label: "Confira antes de usar",
      focusNodeIds: ["iterar", "verificar"],
      note: "O modelo pode errar com toda a confiança. Confira números, nomes, datas, citações e rode o código antes de usar.",
    },
    {
      step: 7,
      label: "Não cole segredos",
      focusNodeIds: ["verificar", "privacidade"],
      note: "O que você cola sai do seu computador. Não envie senhas nem dados de clientes, a não ser em um serviço aprovado para isso.",
    },
  ],
};
