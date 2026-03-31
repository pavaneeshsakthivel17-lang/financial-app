import React, { useState } from 'react';

function TransactionManager({ onTransactionAdded }) {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: 'expense',
    category: 'Food',
    date: new Date().toISOString().split('T')[0]
  });

  const categories = {
    income: ['Salary', 'Freelance', 'Investment', 'Other'],
    expense: ['Food', 'Housing', 'Transportation', 'Utilities', 'Entertainment', 'Shopping', 'Other']
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:8000/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          amount: parseFloat(formData.amount)
        })
      });
      setFormData(prev => ({ ...prev, description: '', amount: '' }));
      onTransactionAdded();
    } catch (e) {
      console.error("Failed to add transaction", e);
    }
  };

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: 'fit-content' }}>
      <h2 className="heading-sm">Add Transaction</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
        <input 
          type="text" 
          placeholder="Description (e.g., Target Run)" 
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          required 
        />
        
        <input 
          type="number" 
          step="0.01" 
          placeholder="Amount" 
          value={formData.amount}
          onChange={(e) => setFormData({...formData, amount: e.target.value})}
          required 
        />
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <select 
            value={formData.type}
            onChange={(e) => setFormData({...formData, type: e.target.value, category: categories[e.target.value][0]})}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          
          <select 
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
          >
            {categories[formData.type].map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        
        <input 
          type="date" 
          value={formData.date}
          onChange={(e) => setFormData({...formData, date: e.target.value})}
          required
        />
        
        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          + Add Transaction
        </button>
      </form>
    </div>
  );
}

export default TransactionManager;
