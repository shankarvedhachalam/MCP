import Sidebar from './components/Sidebar';
import Header from './components/Header';
import PipelineVisualizer from './components/PipelineVisualizer';
import Terminal from './components/Terminal';
import DetailsSidebar from './components/DetailsSidebar';

function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display w-full">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-background-dark p-8">
          <PipelineVisualizer />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Terminal />
            </div>
            <div className="lg:col-span-1">
              <DetailsSidebar />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
