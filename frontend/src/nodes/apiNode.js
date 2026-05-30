import { BaseNode } from './BaseNode';

export const ApiNode = ({ id, data, selected }) => {
  const labelText = data?.method && data?.url 
    ? `${data.method}: ${data.url.substring(0, 15)}${data.url.length > 15 ? '...' : ''}`
    : 'API Request';

  const outputs = [
    { id: `${id}-response`, style: { top: '33.33%' }, label: 'Response' },
    { id: `${id}-status`, style: { top: '66.67%' }, label: 'Status' }
  ];

  return (
    <BaseNode
      id={id}
      title={labelText}
      accentColor="#ef4444"
      icon="🌐"
      selected={selected}
      inputs={[{ id: `${id}-params`, label: 'Params' }]}
      outputs={outputs}
    />
  );
};
