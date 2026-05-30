import { BaseNode } from './BaseNode';

export const FileReaderNode = ({ id, data, selected }) => {
  const labelText = data?.fileType ? `${data.fileType} Reader` : 'File Reader';

  return (
    <BaseNode
      id={id}
      title={labelText}
      accentColor="#eab308"
      icon="📁"
      selected={selected}
      inputs={[]}
      outputs={[{ id: `${id}-content`, label: 'Content' }]}
    />
  );
};
