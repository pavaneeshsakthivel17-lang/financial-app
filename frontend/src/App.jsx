import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import TransactionManager from './components/TransactionManager';
import SmartAssistant from './components/SmartAssistant';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({ balance: 0, income: 0, expense: 0 });

  const fetchData = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/transactions');
      const data = await res.json();
      setTransactions(data);
      
      const statRes = await fetch('http://localhost:8000/api/dashboard_stats');
      const statData = await statRes.json();
      setStats(statData);
    } catch (e) {
      console.error("Failed to fetch data", e);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="app-container">
      <header>
        <h1>SmartFinance.io</h1>
        <div className="tabs">
          <button 
            className={`btn ${activeTab === 'dashboard' ? 'btn-primary' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`btn ${activeTab === 'assistant' ? 'btn-primary' : ''}`}
            onClick={() => setActiveTab('assistant')}
          >
            AI Assistant ✨
          </button>
        </div>
      </header>

      <main>
        {activeTab === 'dashboard' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 2fr)', gap: '2rem' }}>
            <TransactionManager onTransactionAdded={fetchData} />
            <Dashboard transactions={transactions} stats={stats} onUpdate={fetchData} />
          </div>
        ) : (
          <SmartAssistant />
        )}
      </main>
    </div>
  );
}

export default App;
