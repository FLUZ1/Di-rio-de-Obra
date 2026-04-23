import { DailyReportProvider } from './context/DailyReportContext';
import DailyReportForm from './components/DailyReportForm';
import './index.css';

function App() {
  return (
    <DailyReportProvider>
      <div className="min-h-screen bg-gray-50 py-8">
        <DailyReportForm />
      </div>
    </DailyReportProvider>
  );
}

export default App;
