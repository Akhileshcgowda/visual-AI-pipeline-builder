import { BaseNode } from './BaseNode';

export const PromptTemplateNode = ({ id, data, selected }) => {
  const labelText = data?.templateName || 'Prompt Template';

  return (
    <BaseNode
      id={id}
      title={labelText}
      accentColor="#ec4899"
      icon="✍️"
      selected={selected}
      inputs={[{ id: `${id}-template`, label: 'Template' }]}
      outputs={[{ id: `${id}-prompt`, label: 'Prompt' }]}
    />
  );
};
