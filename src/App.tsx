import { SystemBuilderProvider } from './context/SystemBuilderContext';
import { Builder } from './components/Builder';
import { ReviewPanel } from './components/ReviewPanel';

function App() {
  return (
    <SystemBuilderProvider>
      <div className="app">
        <h1 className="app__title">Let&apos;s get started!</h1>
        <main className="app__builder">
          <Builder />
        </main>
        <ReviewPanel />
      </div>
    </SystemBuilderProvider>
  );
}

export default App;
