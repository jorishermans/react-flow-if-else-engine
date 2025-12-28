
import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

type MathNodeData = {
  value: number;
};

export function MathNode({ data }: NodeProps<MathNodeData>) {
  return (
    <div style={{ padding: 12, border: '1px solid #ccc', borderRadius: 8 }}>
      <strong>Math</strong>
      <div style={{ fontSize: 12 }}>({data.value})</div>

      <Handle type="target" position={Position.Top} />

      <Handle
        type="source"
        id="value"
        position={Position.Bottom}
      />
    </div>
  );
}
