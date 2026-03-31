import React, { useState } from 'react';

function Dashboard({ transactions, stats, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ balance: '', income: '', expense: '' });

  // Update formatCur to Indian Currency (INR)
  const formatCur = (num) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(num);

  const handleEditOpen = () => {
    setEditForm({
      balance: stats.balance,
      income: stats.income,
      expense: stats.expense
    });
    setIsEditing(true);
  };

  const handleEditSave = async () => {
    try {
      await fetch('http://localhost:8000/api/dashboard_stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });
      setIsEditing(false);
      onUpdate();
    } catch (e) {
      console.error("Failed to update stats overrides", e);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8000/api/transactions/${id}`, { method: 'DELETE' });
      onUpdate();
    } catch (e) {
      console.error("Failed to delete transaction", e);
    }
  };

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 className="heading-sm" style={{ marginBottom: 0 }}>Financial Overview</h2>
        {isEditing ? (
          <div>
            <button onClick={handleEditSave} className="btn btn-primary" style={{ marginRight: '0.5rem', padding: '0.5rem 1rem' }}>Save</button>
            <button onClick={() => setIsEditing(false)} className="btn" style={{ padding: '0.5rem 1rem' }}>Cancel</button>
          </div>
        ) : (
          <button onClick={handleEditOpen} className="btn" style={{ padding: '0.5rem 1rem' }}>Edit Overrides</button>
        )}
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
          <p className="text-muted">Total Balance</p>
          {isEditing ? (
            <input type="number" value={editForm.balance} onChange={e => setEditForm({...editForm, balance: e.target.value})} style={{ marginTop: '0.5rem', fontSize: '1.2rem', padding: '0.5rem' }} />
          ) : (
            <h3 style={{ fontSize: '1.8rem', fontWeight: 700 }}>{formatCur(stats.balance)}</h3>
          )}
        </div>
        <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1.5rem', borderRadius: '12px', borderLeft: '4px solid var(--income)' }}>
          <p className="text-muted">Income</p>
          {isEditing ? (
            <input type="number" value={editForm.income} onChange={e => setEditForm({...editForm, income: e.target.value})} style={{ marginTop: '0.5rem', fontSize: '1.2rem', padding: '0.5rem' }} />
          ) : (
            <h3 className="text-income" style={{ fontSize: '1.5rem' }}>{formatCur(stats.income)}</h3>
          )}
        </div>
        <div style={{ background: 'rgba(244, 63, 94, 0.1)', padding: '1.5rem', borderRadius: '12px', borderLeft: '4px solid var(--expense)' }}>
          <p className="text-muted">Expenses</p>
          {isEditing ? (
            <input type="number" value={editForm.expense} onChange={e => setEditForm({...editForm, expense: e.target.value})} style={{ marginTop: '0.5rem', fontSize: '1.2rem', padding: '0.5rem' }} />
          ) : (
            <h3 className="text-expense" style={{ fontSize: '1.5rem' }}>{formatCur(stats.expense)}</h3>
          )}
        </div>
      </div>

      <div>
        <h2 className="heading-sm">Recent Transactions</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {transactions.slice().reverse().map(t => (
            <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.1)', padding: '1rem', borderRadius: '8px' }}>
              <div>
                <strong style={{ display: 'block' }}>{t.description}</strong>
                <span className="text-muted">{t.category} • {t.date}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span className={t.type === 'income' ? 'text-income' : 'text-expense'} style={{ fontWeight: 600 }}>
                  {t.type === 'income' ? '+' : '-'}{formatCur(t.amount)}
                </span>
                <button onClick={() => handleDelete(t.id)} className="btn text-muted" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', border: 'none', background: 'rgba(244, 63, 94, 0.1)', color: 'var(--expense)' }}>
                  ✕
                </button>
              </div>
            </div>
          ))}
          {transactions.length === 0 && <p className="text-muted">No transactions yet.</p>}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
