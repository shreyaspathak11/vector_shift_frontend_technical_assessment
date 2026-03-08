import { PipelineToolbar } from "./components/pipeline/pipelineToolbar";
import { PipelineUI } from "./components/pipeline/pipelineUI";
import { Notification } from "./ui/Notification";

function App() {
  return (
    <div className="app-container">
      <Notification />
      <header className="app-header">
        <h1>VectorShift Pipeline Editor</h1>
        <p>Design and analyze your AI workflows with ease.</p>
      </header>
      <main>
        <PipelineToolbar />
        <PipelineUI />
      </main>
    </div>
  );
}

export default App;
