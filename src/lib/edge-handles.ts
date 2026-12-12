import type { LessonEdge, LessonNode, NodeVariant } from "@/types/lesson";

export const DEFAULT_SIZE: Record<NodeVariant, { w: number; h: number }> = {
  card: { w: 200, h: 80 },
  group: { w: 420, h: 280 },
  thesis: { w: 260, h: 100 },
  pill: { w: 120, h: 36 },
};

function center(node: LessonNode): { x: number; y: number } {
  const def = DEFAULT_SIZE[node.data.variant];
  const w = node.data.width ?? def.w;
  const h = node.data.height ?? def.h;
  return { x: node.position.x + w / 2, y: node.position.y + h / 2 };
}

/**
 * Picks the sides an arrow leaves and enters by, from where the two nodes sit,
 * so arrows run between facing sides instead of looping out of both tops.
 * Handles a lesson sets itself are kept.
 */
export function withFacingHandles(edge: LessonEdge, nodes: Map<string, LessonNode>): LessonEdge {
  if (edge.sourceHandle && edge.targetHandle) return edge;
  const source = nodes.get(edge.source);
  const target = nodes.get(edge.target);
  if (!source || !target) return edge;

  const a = center(source);
  const b = center(target);
  const dx = b.x - a.x;
  const dy = b.y - a.y;

  let sourceHandle: string;
  let targetHandle: string;
  if (Math.abs(dx) >= Math.abs(dy) * 0.8) {
    sourceHandle = dx >= 0 ? "right" : "left";
    targetHandle = dx >= 0 ? "left" : "right";
  } else {
    sourceHandle = dy >= 0 ? "bottom" : "top";
    targetHandle = dy >= 0 ? "top" : "bottom";
  }

  return {
    ...edge,
    sourceHandle: edge.sourceHandle ?? sourceHandle,
    targetHandle: edge.targetHandle ?? targetHandle,
  };
}
