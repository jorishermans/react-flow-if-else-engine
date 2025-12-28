
import React from 'react';
import { Edge, Node } from 'reactflow';

export function evaluateCondition(condition: string, context: any) {
  return Function('context', `return ${condition}`)(context);
}

export async function runFlowVisual(
  startNodeId: string,
  nodes: Node[],
  edges: Edge[],
  context: any,
  onStep: (id: string | null) => void
) {
  let currentNodeId: string | undefined = startNodeId;

  while (currentNodeId) {
    onStep(currentNodeId);
    await new Promise(r => setTimeout(r, 600));

    const node = nodes.find(n => n.id === currentNodeId);

    if ( node?.type === 'math' ) {
      context.value += node.data.value;
    }

    if (node?.type === 'if') {
      const result = evaluateCondition(node.data.condition, context);
      const edge = edges.find(
        e =>
          e.source === node.id &&
          e.sourceHandle === (result ? 'true' : 'false')
      );
      currentNodeId = edge?.target;
    } else {
      const edge = edges.find(e => e.source === node.id);
      currentNodeId = edge?.target;
    }
  }

  onStep(null);
}
