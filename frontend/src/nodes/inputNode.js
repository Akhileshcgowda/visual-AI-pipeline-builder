import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data, selected }) => {
  const labelText = data?.inputName || id.replace('customInput-', 'input_');

  return (
    <BaseNode
      id={id}
      title={labelText}
      accentColor="#10b981"
      icon="📥"
      selected={selected}
      outputs={[{ id: `${id}-value`, label: 'Value' }]}
    />
  );
};
