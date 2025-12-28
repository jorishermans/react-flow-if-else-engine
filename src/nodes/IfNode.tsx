
import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

type IfNodeData = {
  condition: string;
};

export function IfNode({ data }: NodeProps<IfNodeData>) {
  return (
    <div style={{ padding: 12, border: '1px solid #ccc', borderRadius: 8 }}>
      <strong>If</strong>
      <div style={{ fontSize: 12 }}>({data.condition})</div>

      <Handle type="target" position={Position.Top} />

      <Handle
        type="source"
        id="true"
        position={Position.Left}
        style={{ background: 'green' }}
      />
      <Handle
        type="source"
        id="false"
        position={Position.Right}
        style={{ background: 'red' }}
      />
    </div>
  );
}
