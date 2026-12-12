import type { Lesson, LessonEdge, LessonNode, LessonNodeData } from "@/types/lesson";

function node(id: string, x: number, y: number, data: LessonNodeData, zIndex = 0): LessonNode {
  return { id, type: "roughNode", position: { x, y }, zIndex, data };
}

function edge(id: string, source: string, target: string, step: number, label?: string): LessonEdge {
  return { id, source, target, type: "roughEdge", data: { step, label, animatedDraw: true } };
}

// Each field sits inside the one before it: a band of 90 px per level.
const nodes: LessonNode[] = [
  node("ia", 0, 0, {
    label: "Inteligência Artificial",
    subtitle: "Máquinas fazendo tarefas que pediriam inteligência humana",
    category: "group-personal",
    variant: "group",
    step: 1,
    width: 1260,
    height: 780,
    fillStyle: "none",
  }),
  node("ex-ia", 760, 22, {
    label: "Ex.: xadrez por regras, rota no GPS",
    category: "assistant",
    variant: "pill",
    step: 1,
    width: 420,
    height: 48,
  }, 5),

  node("ml", 40, 95, {
    label: "Aprendizado de máquina",
    subtitle: "Aprende com exemplos em vez de regras escritas à mão",
    category: "provider",
    variant: "group",
    step: 2,
    width: 1180,
    height: 645,
    fillStyle: "none",
  }, 1),
  node("ex-ml", 760, 117, {
    label: "Ex.: filtro de spam treinado com e-mails",
    category: "provider",
    variant: "pill",
    step: 2,
    width: 420,
    height: 48,
  }, 5),

  node("dl", 80, 190, {
    label: "Redes neurais profundas",
    subtitle: "Muitas camadas que descobrem padrões sozinhas",
    category: "chatbot",
    variant: "group",
    step: 3,
    width: 1100,
    height: 510,
    fillStyle: "none",
  }, 2),
  node("ex-dl", 760, 212, {
    label: "Ex.: reconhecer rostos e transcrever voz",
    category: "chatbot",
    variant: "pill",
    step: 3,
    width: 420,
    height: 48,
  }, 5),

  node("gen", 120, 285, {
    label: "IA generativa",
    subtitle: "Cria conteúdo novo: texto, imagem, áudio, código",
    category: "group-code",
    variant: "group",
    step: 4,
    width: 1020,
    height: 375,
    fillStyle: "none",
  }, 3),
  node("ex-gen", 720, 307, {
    label: "Ex.: gerar imagem a partir de uma frase",
    category: "group-code",
    variant: "pill",
    step: 4,
    width: 400,
    height: 48,
  }, 5),

  node("llm", 170, 400, {
    label: "LLM",
    subtitle: "Modelo de linguagem grande: lê e escreve texto",
    category: "thesis",
    variant: "thesis",
    step: 5,
    width: 380,
    height: 150,
  }, 4),
  node("ex-llm", 640, 400, {
    label: "Claude, GPT, Gemini, Llama",
    subtitle: "Conversam, resumem, traduzem, programam",
    category: "assistant",
    variant: "card",
    step: 5,
    width: 420,
    height: 100,
  }, 4),
  node("treino-llm", 640, 530, {
    label: "Aprendeu lendo trilhões de palavras",
    subtitle: "Livros, sites e código, antes de você usar",
    category: "tool",
    variant: "card",
    step: 5,
    width: 420,
    height: 100,
  }, 4),
];

const edges: LessonEdge[] = [
  edge("e-llm-ex", "llm", "ex-llm", 5, "exemplos"),
  edge("e-llm-treino", "llm", "treino-llm", 5, "como"),
];

export const oQueEIa: Lesson = {
  slug: "o-que-e-ia",
  title: "O que é IA",
  description: "De IA em geral até os LLMs, um campo dentro do outro.",
  nodes,
  edges,
  steps: [
    {
      step: 1,
      label: "Inteligência Artificial",
      focusNodeIds: ["ia"],
      note: "IA é o campo inteiro: qualquer sistema que faz algo que pediria inteligência, como jogar xadrez ou achar o melhor caminho.",
    },
    {
      step: 2,
      label: "Aprendizado de máquina",
      focusNodeIds: ["ml"],
      note: "Em vez de alguém escrever todas as regras, o sistema aprende olhando muitos exemplos: milhões de e-mails marcados como spam ou não.",
    },
    {
      step: 3,
      label: "Redes neurais profundas",
      focusNodeIds: ["dl"],
      note: "Uma rede neural tem camadas de \"neurônios\" matemáticos. Com muitas camadas, ela acha sozinha os padrões que importam, como bordas, formas e rostos.",
    },
    {
      step: 4,
      label: "IA generativa",
      focusNodeIds: ["gen"],
      note: "Algumas redes não só reconhecem: elas criam. Geram texto, imagem, áudio ou código novos parecidos com o que viram no treino.",
    },
    {
      step: 5,
      label: "LLM",
      focusNodeIds: ["llm", "ex-llm", "treino-llm"],
      note: "Um LLM é uma IA generativa de texto. Ele está dentro de todos esses campos: é IA, aprende com exemplos, é uma rede profunda e gera conteúdo.",
    },
  ],
};
