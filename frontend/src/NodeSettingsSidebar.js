import React from 'react';
import { useStore } from './store';
import './NodeSettingsSidebar.css';

export const NodeSettingsSidebar = () => {
  const { nodes, updateNodeField, onNodesChange } = useStore((state) => ({
    nodes: state.nodes,
    updateNodeField: state.updateNodeField,
    onNodesChange: state.onNodesChange,
  }));

  const selectedNode = nodes.find((node) => node.selected);

  if (!selectedNode) {
    return null;
  }

  const handleClose = () => {
    // Deselect the current node to close the sidebar
    onNodesChange([{ id: selectedNode.id, type: 'select', selected: false }]);
  };

  const handleChange = (fieldName, value) => {
    updateNodeField(selectedNode.id, fieldName, value);
  };

  const renderFormFields = () => {
    const { type, data } = selectedNode;

    switch (type) {
      case 'customInput':
        return (
          <>
            <div className="sidebar-group">
              <label>Input Name</label>
              <input
                type="text"
                value={data?.inputName || ''}
                onChange={(e) => handleChange('inputName', e.target.value)}
                className="sidebar-input"
                placeholder="e.g. input_1"
              />
            </div>
            <div className="sidebar-group">
              <label>Type</label>
              <select
                value={data?.inputType || 'Text'}
                onChange={(e) => handleChange('inputType', e.target.value)}
                className="sidebar-select"
              >
                <option value="Text">Text</option>
                <option value="File">File</option>
              </select>
            </div>
          </>
        );

      case 'customOutput':
        return (
          <>
            <div className="sidebar-group">
              <label>Output Name</label>
              <input
                type="text"
                value={data?.outputName || ''}
                onChange={(e) => handleChange('outputName', e.target.value)}
                className="sidebar-input"
                placeholder="e.g. output_1"
              />
            </div>
            <div className="sidebar-group">
              <label>Type</label>
              <select
                value={data?.outputType || 'Text'}
                onChange={(e) => handleChange('outputType', e.target.value)}
                className="sidebar-select"
              >
                <option value="Text">Text</option>
                <option value="File">Image</option>
              </select>
            </div>
          </>
        );

      case 'text':
        return (
          <div className="sidebar-group">
            <label>Text Content</label>
            <textarea
              value={data?.text || ''}
              onChange={(e) => handleChange('text', e.target.value)}
              className="sidebar-textarea"
              rows={8}
              placeholder="Enter text here. Use {{variable}} to add input sockets on the left."
            />
            <p className="sidebar-tip">
              💡 <strong>Tip:</strong> Variables defined in double curly brackets (like <code>{"{{input}}"}</code>) automatically generate input ports on the node.
            </p>
          </div>
        );

      case 'promptTemplate':
        return (
          <>
            <div className="sidebar-group">
              <label>Template Name</label>
              <input
                type="text"
                value={data?.templateName || ''}
                onChange={(e) => handleChange('templateName', e.target.value)}
                className="sidebar-input"
                placeholder="My Template"
              />
            </div>
            <div className="sidebar-group">
              <label>Template Content</label>
              <textarea
                value={data?.templateText || ''}
                onChange={(e) => handleChange('templateText', e.target.value)}
                className="sidebar-textarea"
                rows={6}
                placeholder="System instructions and template..."
              />
            </div>
          </>
        );

      case 'api':
        return (
          <>
            <div className="sidebar-group">
              <label>HTTP Method</label>
              <select
                value={data?.method || 'POST'}
                onChange={(e) => handleChange('method', e.target.value)}
                className="sidebar-select"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>
            </div>
            <div className="sidebar-group">
              <label>Request URL</label>
              <input
                type="text"
                value={data?.url || ''}
                onChange={(e) => handleChange('url', e.target.value)}
                className="sidebar-input"
                placeholder="https://api.example.com/v1"
              />
            </div>
          </>
        );

      case 'fileReader':
        return (
          <>
            <div className="sidebar-group">
              <label>File Format</label>
              <select
                value={data?.fileType || 'TXT'}
                onChange={(e) => handleChange('fileType', e.target.value)}
                className="sidebar-select"
              >
                <option value="TXT">TXT</option>
                <option value="CSV">CSV</option>
                <option value="JSON">JSON</option>
                <option value="PDF">PDF</option>
              </select>
            </div>
            <div className="sidebar-group">
              <label>Encoding</label>
              <select
                value={data?.encoding || 'UTF-8'}
                onChange={(e) => handleChange('encoding', e.target.value)}
                className="sidebar-select"
              >
                <option value="UTF-8">UTF-8</option>
                <option value="Binary">Binary</option>
                <option value="Base64">Base64</option>
              </select>
            </div>
          </>
        );

      case 'database':
        return (
          <>
            <div className="sidebar-group">
              <label>Database Engine</label>
              <select
                value={data?.dbType || 'PostgreSQL'}
                onChange={(e) => handleChange('dbType', e.target.value)}
                className="sidebar-select"
              >
                <option value="PostgreSQL">PostgreSQL</option>
                <option value="MySQL">MySQL</option>
                <option value="SQLite">SQLite</option>
                <option value="MongoDB">MongoDB</option>
              </select>
            </div>
            <div className="sidebar-group">
              <label>SQL / Query Command</label>
              <textarea
                value={data?.query || ''}
                onChange={(e) => handleChange('query', e.target.value)}
                className="sidebar-textarea"
                rows={5}
                placeholder="SELECT * FROM table..."
              />
            </div>
          </>
        );

      case 'note':
        return (
          <>
            <div className="sidebar-group">
              <label>Color Theme</label>
              <select
                value={data?.noteColor || '#fef08a'}
                onChange={(e) => handleChange('noteColor', e.target.value)}
                className="sidebar-select"
              >
                <option value="#fef08a">Warm Yellow</option>
                <option value="#bbf7d0">Soft Green</option>
                <option value="#fbcfe8">Soft Pink</option>
                <option value="#bfdbfe">Soft Blue</option>
              </select>
            </div>
            <div className="sidebar-group">
              <label>Note Text</label>
              <textarea
                value={data?.note || ''}
                onChange={(e) => handleChange('note', e.target.value)}
                className="sidebar-textarea"
                rows={6}
                placeholder="Sticky note contents..."
              />
            </div>
          </>
        );

      case 'llm':
        return (
          <div className="sidebar-desc">
            <p>🤖 <strong>LLM Node</strong></p>
            <p>Processes natural language system instructions and user prompt values to output responses.</p>
            <p className="sidebar-tip">No extra parameters required. Connect <code>System</code> and <code>Prompt</code> inputs to begin.</p>
          </div>
        );

      default:
        return <p>Select a node to edit its parameters.</p>;
    }
  };

  const getFriendlyName = (type) => {
    switch (type) {
      case 'customInput': return 'Input Node';
      case 'customOutput': return 'Output Node';
      case 'text': return 'Text Node';
      case 'promptTemplate': return 'Prompt Template';
      case 'api': return 'API Request';
      case 'fileReader': return 'File Reader';
      case 'database': return 'Database Query';
      case 'note': return 'Sticky Note';
      case 'llm': return 'LLM Engine';
      default: return 'Node Settings';
    }
  };

  return (
    <div className="node-settings-sidebar">
      <div className="sidebar-header">
        <div className="sidebar-title-container">
          <span className="sidebar-title-icon">⚙️</span>
          <h3>{getFriendlyName(selectedNode.type)}</h3>
        </div>
        <button onClick={handleClose} className="sidebar-close-btn" aria-label="Close settings">
          ✕
        </button>
      </div>
      <div className="sidebar-node-id-badge">ID: {selectedNode.id}</div>
      <div className="sidebar-body">
        {renderFormFields()}
      </div>
    </div>
  );
};
