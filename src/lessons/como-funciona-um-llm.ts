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
  // Passo 1 — texto vira tokens
  node("frase", 0, 150, {
    label: "“O gato subiu no…”",
    subtitle: "O texto que o modelo recebe",
    category: "chatbot",
    variant: "card",
    step: 1,
    width: 260,
    height: 100,
  }),
  node("tokens", 360, 150, {
    label: "Tokens",
    subtitle: "O · gato · sub · iu · no",
    badge: "pedaços de palavra",
    category: "tag",
    variant: "card",
    step: 1,
    width: 260,
    height: 110,
  }),

  // Passo 2 — tokens viram números
  node("vetores", 720, 150, {
    label: "Números (vetores)",
    subtitle: "“gato” fica perto de “cachorro” e longe de “carro”",
    badge: "embeddings",
    category: "provider",
    variant: "card",
    step: 2,
    width: 280,
    height: 120,
  }),

  // Passo 3 — atenção
  node("transformer", 1100, 140, {
    label: "Transformer",
    subtitle: "Camadas que misturam o sentido dos tokens",
    category: "brain",
    variant: "thesis",
    step: 3,
    width: 300,
    height: 140,
  }),
  node("atencao", 1100, -120, {
    label: "Atenção",
    subtitle: "“banco” perto de “praça” é assento; perto de “conta” é dinheiro",
    category: "provider",
    variant: "card",
    step: 3,
    width: 300,
    height: 120,
  }),

  // Passo 4 — probabilidades do próximo token
  node("p-telhado", 1500, 40, {
    label: "telhado · 41%",
    category: "chatbot",
    variant: "pill",
    step: 4,
    width: 230,
    height: 50,
  }),
  node("p-muro", 1500, 120, {
    label: "muro · 23%",
    category: "tag",
    variant: "pill",
    step: 4,
    width: 230,
    height: 50,
  }),
  node("p-sofa", 1500, 200, {
    label: "sofá · 12%",
    category: "tag",
    variant: "pill",
    step: 4,
    width: 230,
    height: 50,
  }),
  node("p-carro", 1500, 280, {
    label: "carro · 0,1%",
    category: "tag",
    variant: "pill",
    step: 4,
    width: 230,
    height: 50,
  }),

  // Passo 5 — escolhe e repete
  node("escolhe", 1840, 140, {
    label: "Escolhe “telhado”",
    subtitle: "Temperatura alta: arrisca palavras menos prováveis",
    category: "assistant",
    variant: "card",
    step: 5,
    width: 280,
    height: 120,
  }),

  node("novo-texto", 1840, 330, {
    label: "“O gato subiu no telhado…”",
    subtitle: "Volta ao início com um token a mais",
    category: "chatbot",
    variant: "card",
    step: 5,
    width: 280,
    height: 110,
  }),

  // Passo 6 — treino
  node("pretreino", 360, 620, {
    label: "Pré-treino",
    subtitle: "Adivinhar a próxima palavra em trilhões de textos",
    category: "tool",
    variant: "card",
    step: 6,
    width: 280,
    height: 110,
  }),
  node("ajuste", 720, 620, {
    label: "Ajuste com exemplos",
    subtitle: "Perguntas com boas respostas escritas por pessoas",
    category: "tool",
    variant: "card",
    step: 6,
    width: 280,
    height: 110,
  }),
  node("feedback", 1100, 620, {
    label: "Avaliação humana",
    subtitle: "Pessoas comparam respostas; o modelo aprende a preferida",
    category: "tool",
    variant: "card",
    step: 6,
    width: 300,
    height: 110,
  }),

  // Passo 7 — limites
  node("limite", 1840, 560, {
    label: "Ele prevê, não sabe",
    subtitle: "Soa confiante mesmo quando erra",
    category: "thesis",
    variant: "thesis",
    step: 7,
    width: 300,
    height: 130,
  }),
  node("alucinacao", 2220, 500, {
    label: "Inventa fatos",
    category: "thesis",
    variant: "pill",
    step: 7,
    width: 230,
    height: 50,
  }),
  node("janela", 2220, 600, {
    label: "Memória limitada",
    category: "thesis",
    variant: "pill",
    step: 7,
    width: 230,
    height: 50,
  }),
  node("corte", 2220, 700, {
    label: "Data de corte",
    category: "thesis",
    variant: "pill",
    step: 7,
    width: 230,
    height: 50,
  }),
];

const edges: LessonEdge[] = [
  edge("e-frase-tokens", "frase", "tokens", 1, "corta"),
  edge("e-tokens-vetores", "tokens", "vetores", 2, "converte"),
  edge("e-vetores-transformer", "vetores", "transformer", 3, "processa"),
  edge("e-transformer-atencao", "transformer", "atencao", 3, "usa"),
  edge("e-transformer-telhado", "transformer", "p-telhado", 4, "calcula"),
  edge("e-transformer-muro", "transformer", "p-muro", 4),
  edge("e-transformer-sofa", "transformer", "p-sofa", 4),
  edge("e-transformer-carro", "transformer", "p-carro", 4),
  edge("e-telhado-escolhe", "p-telhado", "escolhe", 5, "sorteia"),
  edge("e-escolhe-novo", "escolhe", "novo-texto", 5, "junta ao texto"),
  edge("e-pretreino-ajuste", "pretreino", "ajuste", 6, "depois"),
  edge("e-ajuste-feedback", "ajuste", "feedback", 6, "depois"),
  edge("e-feedback-transformer", "feedback", "transformer", 6, "ajusta os pesos", true),
  edge("e-novo-limite", "novo-texto", "limite", 7, "cuidado"),
  edge("e-limite-alucinacao", "limite", "alucinacao", 7),
  edge("e-limite-janela", "limite", "janela", 7),
  edge("e-limite-corte", "limite", "corte", 7),
];

export const comoFuncionaUmLlm: Lesson = {
  slug: "como-funciona-um-llm",
  title: "Como funciona um LLM",
  description: "Do texto aos tokens, da atenção à próxima palavra, e de onde vem o que ele sabe.",
  nodes,
  edges,
  steps: [
    {
      step: 1,
      label: "Texto vira tokens",
      focusNodeIds: ["frase", "tokens"],
      note: "O modelo não lê letras nem palavras inteiras: ele corta o texto em tokens, pedaços de palavra. Cerca de 100 tokens dão umas 75 palavras.",
    },
    {
      step: 2,
      label: "Tokens viram números",
      focusNodeIds: ["tokens", "vetores"],
      note: "Cada token vira uma lista de números. Palavras de sentido parecido ganham números parecidos, então o modelo \"sente\" que gato e cachorro são próximos.",
    },
    {
      step: 3,
      label: "Atenção: o contexto",
      focusNodeIds: ["vetores", "transformer", "atencao"],
      note: "Nas camadas do Transformer, cada token olha para os outros e ajusta seu sentido. É assim que “banco” vira assento ou instituição, conforme a frase.",
    },
    {
      step: 4,
      label: "Chances da próxima palavra",
      focusNodeIds: ["transformer", "p-telhado", "p-muro", "p-sofa", "p-carro"],
      note: "No fim, o modelo dá uma chance para cada token possível de vir a seguir. Os números aqui são ilustrativos.",
    },
    {
      step: 5,
      label: "Escolhe e repete",
      focusNodeIds: ["p-telhado", "escolhe", "novo-texto"],
      note: "Ele sorteia um token pelas chances, junta ao texto e recomeça. Uma resposta inteira é esse ciclo repetido, um token por vez.",
    },
    {
      step: 6,
      label: "De onde vem o que ele sabe",
      focusNodeIds: ["pretreino", "ajuste", "feedback", "transformer"],
      note: "Primeiro ele treina adivinhando a próxima palavra em trilhões de textos. Depois aprende a conversar com exemplos e com avaliações de pessoas.",
    },
    {
      step: 7,
      label: "Limites",
      focusNodeIds: ["limite", "alucinacao", "janela", "corte"],
      note: "Como ele prevê texto provável, pode inventar fatos com confiança, esquece o que não cabe na conversa e não conhece nada depois do treino.",
    },
  ],
};
