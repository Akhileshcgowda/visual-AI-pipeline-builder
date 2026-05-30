// submit.js

import { useState } from 'react';
import { useStore } from './store';
import './submit.css';

export const SubmitButton = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    const nodes = useStore.getState().nodes;
    const edges = useStore.getState().edges;

    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error('Network error parsing pipeline');
      }

      const data = await response.json();
      
      // Friendly alert to represent findings
      const statusMessage = `🚀 Pipeline Analysis Complete!

• Total Nodes: ${data.num_nodes}
• Total Edges: ${data.num_edges}
• Directed Acyclic Graph (DAG): ${data.is_dag ? '✅ Yes (No Cycles)' : '❌ No (Contains Cycles)'}`;
      
      alert(statusMessage);
    } catch (err) {
      console.error(err);
      alert('⚠️ Connection Error: Could not connect to the backend server. Please verify uvicorn main:app is running on localhost:8000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="submit-container">
      <button 
        type="button" 
        onClick={handleSubmit} 
        disabled={loading}
        className="submit-btn"
      >
        {loading ? 'Executing...' : '⚡ Execute Workflow'}
      </button>
    </div>
  );
};
