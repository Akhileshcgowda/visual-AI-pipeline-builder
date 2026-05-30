import React, { useState } from 'react';
import { DraggableNode } from './draggableNode';
import './toolbar.css';

export const PipelineToolbar = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const nodeCategories = [
    {
      title: 'Inputs & Outputs',
      nodes: [
        { type: 'customInput', label: 'Input', icon: '📥' },
        { type: 'customOutput', label: 'Output', icon: '📤' },
        { type: 'fileReader', label: 'File Reader', icon: '📁' },
      ],
    },
    {
      title: 'Core Logic',
      nodes: [
        { type: 'llm', label: 'LLM', icon: '🤖' },
        { type: 'text', label: 'Text', icon: '📝' },
        { type: 'promptTemplate', label: 'Prompt', icon: '✍️' },
      ],
    },
    {
      title: 'Integrations & Utilities',
      nodes: [
        { type: 'api', label: 'API Request', icon: '🌐' },
        { type: 'database', label: 'Database', icon: '🗄️' },
        { type: 'note', label: 'Sticky Note', icon: '📌' },
      ],
    },
  ];

  // Filter nodes based on search query
  const filteredCategories = nodeCategories
    .map((category) => {
      const matchedNodes = category.nodes.filter((node) =>
        node.label.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return {
        ...category,
        nodes: matchedNodes,
      };
    })
    .filter((category) => category.nodes.length > 0);

  return (
    <div className="n8n-toolbar-sidebar">
      <div className="toolbar-header">
        <h2 className="toolbar-logo">🧡 VectorShift</h2>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search nodes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="node-search-input"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} className="search-clear-btn">
            ✕
          </button>
        )}
      </div>

      <div className="nodes-scroll-body">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category, idx) => (
            <div key={idx} className="toolbar-category-section">
              <span className="category-header-title">{category.title}</span>
              <div className="category-nodes-list">
                {category.nodes.map((node) => (
                  <DraggableNode
                    key={node.type}
                    type={node.type}
                    label={node.label}
                    icon={node.icon}
                  />
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="no-nodes-found">No nodes match your search.</div>
        )}
      </div>
    </div>
  );
};
