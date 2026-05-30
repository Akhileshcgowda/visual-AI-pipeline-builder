import { Handle, Position } from 'reactflow';
import './BaseNode.css';

export const BaseNode = ({
  id,
  title,
  inputs = [],
  outputs = [],
  accentColor = '#ff6d5a', // n8n orange
  icon = '⚙️',
  selected,
  style = {},
  children
}) => {
  return (
    <div
      className={`n8n-node ${selected ? 'node-selected' : ''}`}
      style={{
        ...style
      }}
    >
      {/* Icon Area (Left side) */}
      <div className="n8n-node-icon-wrapper" style={{ backgroundColor: accentColor }}>
        <span className="n8n-node-icon">{icon}</span>
      </div>

      {/* Details Area (Right side) */}
      <div className="n8n-node-details">
        <div className="n8n-node-title">{title}</div>
        <div className="n8n-node-id">{id}</div>
        {children}
      </div>

      {/* Target Sockets (Left Edge) */}
      {inputs.map((input, idx) => (
        <div key={input.id || `in-${idx}`} className="n8n-socket-wrapper left-socket" style={{ top: input.style?.top || '50%' }}>
          <Handle
            type="target"
            position={input.position || Position.Left}
            id={input.id}
            style={{
              borderColor: selected ? '#ff6d5a' : '#94a3b8',
              ...input.style,
              top: 'auto' // override react-flow inline styles
            }}
          />
          {input.label && <span className="n8n-socket-label left-label">{input.label}</span>}
        </div>
      ))}

      {/* Source Sockets (Right Edge) */}
      {outputs.map((output, idx) => (
        <div key={output.id || `out-${idx}`} className="n8n-socket-wrapper right-socket" style={{ top: output.style?.top || '50%' }}>
          {output.label && <span className="n8n-socket-label right-label">{output.label}</span>}
          <Handle
            type="source"
            position={output.position || Position.Right}
            id={output.id}
            style={{
              borderColor: selected ? '#ff6d5a' : '#94a3b8',
              ...output.style,
              top: 'auto'
            }}
          />
        </div>
      ))}
    </div>
  );
};
