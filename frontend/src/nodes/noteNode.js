import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data, selected }) => {
  const noteColor = data?.noteColor || '#fef08a';
  const noteText = data?.note || 'Sticky Note';

  const truncatedTitle = noteText.length > 18 
    ? `${noteText.substring(0, 15)}...` 
    : noteText;

  return (
    <BaseNode
      id={id}
      title={truncatedTitle}
      accentColor={noteColor}
      icon="📌"
      selected={selected}
      inputs={[]}
      outputs={[]}
      style={{
        boxShadow: `0 4px 10px 0 ${noteColor}30`
      }}
    />
  );
};
