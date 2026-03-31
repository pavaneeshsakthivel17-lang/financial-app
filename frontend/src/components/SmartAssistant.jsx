import React, { useState, useEffect, useRef } from 'react';

function SmartAssistant() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const fetchInitialAnalysis = async () => {
      setLoading(true);
      try {
        const res = await fetch('http://localhost:8000/api/assistant/analyze');
        const data = await res.json();
        setMessages([{ role: 'assistant', content: data.reply }]);
      } catch (e) {
        setMessages([{ role: 'assistant', content: "Failed to load financial analysis." }]);
      }
      setLoading(false);
    };
    fetchInitialAnalysis();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:8000/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch(e) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I am having trouble connecting." }]);
    }
    setLoading(false);
  };

  // Simple markdown renderer for bold and linebreaks
  const renderMessage = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return <span key={i} dangerouslySetInnerHTML={{ __html: part.replace(/\n/g, '<br/>') }} />;
    });
  };

  return (
    <div className="glass-panel" style={{ height: '70vh', display: 'flex', flexDirection: 'column' }}>
      <h2 className="heading-sm" style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
        AI Financial Assistant ✨
      </h2>
      
      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{
            alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
            maxWidth: '75%',
            background: msg.role === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
            padding: '1rem',
            borderRadius: msg.role === 'user' ? '12px 12px 0 12px' : '12px 12px 12px 0',
            lineHeight: '1.5'
          }}>
            {renderMessage(msg.content)}
          </div>
        ))}
        {loading && (
          <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '12px' }}>
            <span className="text-muted">Analyzing...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <input 
          type="text" 
          placeholder="Ask a question about your finances..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ marginBottom: 0, flex: 1 }}
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>Send</button>
      </form>
    </div>
  );
}

export default SmartAssistant;
