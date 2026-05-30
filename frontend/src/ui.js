// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { PromptTemplateNode } from './nodes/promptTemplateNode';
import { ApiNode } from './nodes/apiNode';
import { FileReaderNode } from './nodes/fileReaderNode';
import { DatabaseNode } from './nodes/databaseNode';
import { NoteNode } from './nodes/noteNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  promptTemplate: PromptTemplateNode,
  api: ApiNode,
  fileReader: FileReaderNode,
  database: DatabaseNode,
  note: NoteNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const {
      nodes,
      edges,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect
    } = useStore(selector, shallow);

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      if (type === 'customInput') {
        nodeData.inputName = nodeID.replace('customInput-', 'input_');
        nodeData.inputType = 'Text';
      } else if (type === 'customOutput') {
        nodeData.outputName = nodeID.replace('customOutput-', 'output_');
        nodeData.outputType = 'Text';
      } else if (type === 'text') {
        nodeData.text = '{{input}}';
      } else if (type === 'promptTemplate') {
        nodeData.templateName = 'Prompt Template';
        nodeData.templateText = '';
      } else if (type === 'api') {
        nodeData.method = 'POST';
        nodeData.url = 'https://api.example.com/v1';
      } else if (type === 'fileReader') {
        nodeData.fileType = 'TXT';
        nodeData.encoding = 'UTF-8';
      } else if (type === 'database') {
        nodeData.dbType = 'PostgreSQL';
        nodeData.query = 'SELECT * FROM users LIMIT 10;';
      } else if (type === 'note') {
        nodeData.noteColor = '#fef08a';
        nodeData.note = 'Double click to add notes...';
      }
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance, getNodeID, addNode]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <div className="react-flow-wrapper" style={{ flex: 1, height: '100%' }}>
            <div ref={reactFlowWrapper} style={{ width: '100%', height: '100%' }}>
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    onDrop={onDrop}
                    onDragOver={onDragOver}
                    onInit={setReactFlowInstance}
                    nodeTypes={nodeTypes}
                    proOptions={proOptions}
                    snapGrid={[gridSize, gridSize]}
                    connectionLineType='smoothstep'
                    deleteKeyCode={['Backspace', 'Delete']}
                >
                    <Background color="#cbd5e1" gap={gridSize} size={1} />
                    <Controls />
                    <MiniMap />
                </ReactFlow>
            </div>
        </div>
    )
}
