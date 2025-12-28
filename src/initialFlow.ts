
import { Node, Edge } from 'reactflow';

export const nodes: Node[] = [
  {
    id: 'start',
    type: 'input',
    data: { label: 'Start' },
    position: { x: 250, y: 0 },
  },
  {
    id: 'minus',
    type: 'math',
    data: { value: -8 },
    position: { x: 250, y: 120 },
  },
  {
    id: 'if',
    type: 'if',
    data: { condition: 'context.value > 10' },
    position: { x: 250, y: 240 },
  },
  {
    id: 'true',
    data: { label: 'True path' },
    position: { x: 100, y: 360 },
  },
  {
    id: 'false',
    data: { label: 'False path' },
    position: { x: 400, y: 360 },
  },
];

export const edges: Edge[] = [
  { id: 'e1', source: 'start', target: 'minus' },
  { id: 'e2', source: 'minus', target: 'if' },
  { id: 'e3', source: 'if', sourceHandle: 'true', target: 'true' },
  { id: 'e4', source: 'if', sourceHandle: 'false', target: 'false' },
];
