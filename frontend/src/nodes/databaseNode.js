import { BaseNode } from './BaseNode';

export const DatabaseNode = ({ id, data, selected }) => {
  const labelText = data?.dbType ? `${data.dbType} Query` : 'Database Query';

  return (
    <BaseNode
      id={id}
      title={labelText}
      accentColor="#06b6d4"
      icon="🗄️"
      selected={selected}
      inputs={[{ id: `${id}-connection`, label: 'Conn' }]}
      outputs={[{ id: `${id}-results`, label: 'Results' }]}
    />
  );
};
