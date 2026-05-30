import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, selected }) => {
  const inputs = [
    { id: `${id}-system`, style: { top: '33.33%' }, label: 'System' },
    { id: `${id}-prompt`, style: { top: '66.67%' }, label: 'Prompt' }
  ];

  const outputs = [
    { id: `${id}-response`, label: 'Response' }
  ];

  return (
    <BaseNode
      id={id}
      title="LLM"
      accentColor="#8b5cf6"
      icon="🤖"
      selected={selected}
      inputs={inputs}
      outputs={outputs}
    />
  );
};
