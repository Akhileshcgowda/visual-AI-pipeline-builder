import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { NodeSettingsSidebar } from './NodeSettingsSidebar';
import { SubmitButton } from './submit';

function App() {
  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {/* Left Sidebar Node Toolbox */}
      <PipelineToolbar />
      
      {/* Center/Right Workflow Builder Canvas Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', height: '100%' }}>
        <div style={{ flex: 1, display: 'flex', height: '100%', position: 'relative' }}>
          <PipelineUI />
          <NodeSettingsSidebar />
        </div>
        
        {/* Floating Execute Panel */}
        <SubmitButton />
      </div>
    </div>
  );
}

export default App;
