import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const TextNode = ({ id, data, selected }) => {
  const text = data?.text || '';
  const updateNodeField = useStore((state) => state.updateNodeField);

  // Extract variables enclosed in double curly brackets: {{ variable_name }}
  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const matches = [];
  let match;
  while ((match = regex.exec(text)) !== null) {
    matches.push(match[1]);
  }
  const uniqueVars = Array.from(new Set(matches));

  // Dynamic target handles on the left for variables
  const inputs = uniqueVars.map((variable, idx) => {
    const topPercentage = uniqueVars.length === 1
      ? 50
      : (idx + 1) * (100 / (uniqueVars.length + 1));
    return {
      id: `${id}-${variable}`,
      position: Position.Left,
      style: { top: `${topPercentage}%` },
      label: variable
    };
  });

  // --- Part 3: Dynamic resize ---
  // Width: driven by longest line of text (chars × ~7.5px), clamped between 180–420px
  const lines = text.split('\n');
  const longestLineChars = Math.max(...lines.map((l) => l.length), 15);
  const nodeWidth = Math.min(Math.max(200, longestLineChars * 8), 450);

  // Height: driven by number of lines + extra rows for variable handles, clamped 80–350px
  const baseHeight = Math.max(lines.length, 1) * 18 + 70;
  const varHeight = uniqueVars.length > 1 ? uniqueVars.length * 22 : 0;
  const nodeHeight = Math.min(Math.max(90, baseHeight, varHeight + 70), 350);

  const handleTextChange = (e) => {
    updateNodeField(id, 'text', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Text"
      accentColor="#3b82f6"
      icon="📝"
      selected={selected}
      inputs={inputs}
      outputs={[{ id: `${id}-output`, label: 'Output' }]}
      style={{ width: `${nodeWidth}px`, height: `${nodeHeight}px`, minHeight: '90px' }}
    >
      <div style={{ marginTop: '4px', flex: 1, display: 'flex', flexDirection: 'column' }} className="nodrag">
        <label style={{ fontSize: '9px', color: '#64748b', fontWeight: '600', marginBottom: '2px' }}>
          Text:
        </label>
        <textarea
          value={text}
          onChange={handleTextChange}
          placeholder="Enter text..."
          className="n8n-node-textarea"
          style={{
            width: '100%',
            flex: 1,
            minHeight: '40px',
            border: '1px solid #cbd5e1',
            borderRadius: '4px',
            padding: '4px',
            fontSize: '11px',
            resize: 'none',
            outline: 'none',
            boxSizing: 'border-box',
            fontFamily: 'inherit',
            color: '#334155',
          }}
        />
      </div>
    </BaseNode>
  );
};
