import React from 'react';
import { useState } from 'react';
import ReactFlow from 'reactflow';
import 'reactflow/dist/style.css';

import { nodes as initialNodes, edges } from './initialFlow';
import { IfNode } from './nodes/IfNode';
import { runFlowVisual } from './flow/engine';
import { MathNode } from './nodes/MathNode';

const nodeTypes = {
  if: IfNode,
  math: MathNode
};

export default function App() {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);

  const nodes = initialNodes.map(node => ({
    ...node,
    style:
      node.id === activeNodeId
        ? { border: '2px solid #007aff' }
        : undefined,
  }));

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <button
        style={{ position: 'absolute', zIndex: 10, margin: 10 }}
        onClick={() =>
          runFlowVisual(
            'start',
            initialNodes,
            edges,
            { value: 15 },
            setActiveNodeId
          )
        }
      >
        Run Flow
      </button>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
      />
    </div>
  );
}
