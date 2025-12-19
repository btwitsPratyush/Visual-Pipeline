import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1A202C 0%, #2D3748 100%)'
    }}>
      {/* Header */}
      <div style={{
        padding: '20px',
        textAlign: 'center',
        backgroundColor: '#1A202C',
        borderBottom: '2px solid #4A5568'
      }}>
        <h1 style={{
          color: '#fff',
          fontSize: '28px',
          fontWeight: 'bold',
          margin: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px'
        }}>
          <span>⚡</span>
          <span>Visual Pipeline Builder</span>
        </h1>
        <p style={{
          color: '#A0AEC0',
          fontSize: '14px',
          marginTop: '8px'
        }}>
          Drag and drop nodes to create your workflow
        </p>
      </div>

      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </div>
  );
}

export default App;
