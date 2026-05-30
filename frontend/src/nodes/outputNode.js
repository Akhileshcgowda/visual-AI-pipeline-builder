import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data, selected }) => {
  const labelText = data?.outputName || id.replace('customOutput-', 'output_');

  return (
    <BaseNode
      id={id}
      title={labelText}
      accentColor="#f97316"
      icon="📤"
      selected={selected}
      inputs={[{ id: `${id}-value`, label: 'Value' }]}
    />
  );
};
