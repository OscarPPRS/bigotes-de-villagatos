import React, { useEffect, useState } from 'react';

type CatProfile = {
  id: string;
  name: string;
  age: number;
  personality: string;
  story: string;
};

type ChatMessage = {
  from: 'user' | 'cat';
  text: string;
};

export const ChatGato: React.FC = () => {
  const [cats, setCats] = useState<CatProfile[]>([]);
  const [selectedCatId, setSelectedCatId] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Cargar gatos
  useEffect(() => {
    fetch('/api/cats') // Asegúrate de que esté accesible
      .then((res) => res.json())
      .then(setCats)
      .catch(console.error);
  }, []);

  const handleSend = async () => {
    if (!input.trim() || !selectedCatId) return;

    const userMsg: ChatMessage = { from: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          catId: selectedCatId,
          userMessage: input
        })
      });

      const data = await res.json();
      const catMsg: ChatMessage = { from: 'cat', text: data.message };

      setMessages((prev) => [...prev, catMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { from: 'cat', text: 'Ups, algo salió mal hablando con el michi.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const selectedCat = cats.find((c) => c.id === selectedCatId);

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 16 }}>
      <h2>Habla con un gato 🐾</h2>

      <select
        value={selectedCatId}
        onChange={(e) => {
          setSelectedCatId(e.target.value);
          setMessages([]);
        }}
        style={{ width: '100%', padding: 8, marginBottom: 16 }}
      >
        <option value="">Selecciona un gato</option>
        {cats.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name} ({cat.age} años)
          </option>
        ))}
      </select>

      <div
        style={{
          border: '1px solid #ccc',
          borderRadius: 8,
          padding: 16,
          minHeight: 200,
          maxHeight: 300, 
          overflowY: 'auto', 
          background: '#f9f9f9',
          marginBottom: 12
        }}
      >
        {messages.length === 0 ? (
          <p style={{ color: '#999' }}>
            {selectedCat
              ? `Empieza a hablar con ${selectedCat.name}...`
              : 'Selecciona un gato para comenzar.'}
          </p>
        ) : (
          messages.map((msg, i) => (
            <div
              key={i}
              style={{
                textAlign: msg.from === 'user' ? 'right' : 'left',
                marginBottom: 8
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  padding: '8px 12px',
                  borderRadius: 16,
                  background: msg.from === 'user' ? '#d1e7dd' : '#e2e3e5',
                  maxWidth: '80%'
                }}
              >
                {msg.text}
              </span>
            </div>
          ))
        )}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          value={input}
          disabled={!selectedCatId || loading}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
          placeholder="Escribe tu mensaje..."
          style={{ flexGrow: 1, padding: 8 }}
        />
        <button onClick={handleSend} disabled={loading || !input.trim()}>
          {loading ? '...' : 'Enviar'}
        </button>
      </div>
    </div>
  );
};
