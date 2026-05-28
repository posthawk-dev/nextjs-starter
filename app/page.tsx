'use client';

import { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | { error: string }>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');

    const res = await fetch('/api/welcome', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, name }),
    });

    if (res.ok) {
      setStatus('sent');
      setEmail('');
      setName('');
    } else {
      const data = await res.json().catch(() => ({ error: { message: 'Unknown error' } }));
      setStatus({ error: data.error?.message ?? 'Failed to send' });
    }
  }

  return (
    <main style={{ maxWidth: 480, margin: '4rem auto', padding: '0 1.5rem' }}>
      <h1 style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.03em' }}>
        Send a welcome email
      </h1>
      <p style={{ marginTop: 12, color: '#888', lineHeight: 1.6, fontSize: 14 }}>
        Fill in a name and email, click send. The API route at <code style={{ color: '#a697ff' }}>app/api/welcome/route.ts</code>{' '}
        renders a React Email template and hands it off to Posthawk. Check your inbox.
      </p>

      <form onSubmit={handleSubmit} style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={status === 'sending'}
          style={inputStyle}
        />
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={status === 'sending'}
          style={inputStyle}
        />
        <button type="submit" disabled={status === 'sending' || !email || !name} style={buttonStyle}>
          {status === 'sending' ? 'Sending…' : 'Send welcome email'}
        </button>
      </form>

      {status === 'sent' && (
        <p style={{ marginTop: 16, color: '#4ade80', fontSize: 13 }}>✓ Sent. Check the inbox.</p>
      )}
      {typeof status === 'object' && (
        <p style={{ marginTop: 16, color: '#f87171', fontSize: 13 }}>✗ {status.error}</p>
      )}

      <p style={{ marginTop: 48, color: '#555', fontSize: 12, lineHeight: 1.6 }}>
        Powered by <a href="https://posthawk.dev" style={{ color: '#8262ff' }}>Posthawk</a>.
        Set <code>POSTHAWK_API_KEY</code> and <code>POSTHAWK_FROM_EMAIL</code> in your env to send real mail.
      </p>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  height: 38,
  padding: '0 12px',
  background: '#1e1e1e',
  border: '1px solid #2b2b2b',
  borderRadius: 6,
  color: '#f2f2f2',
  fontSize: 14,
  outline: 'none',
};

const buttonStyle: React.CSSProperties = {
  height: 38,
  padding: '0 16px',
  background: '#8262ff',
  border: 'none',
  borderRadius: 6,
  color: '#ffffff',
  fontSize: 14,
  fontWeight: 600,
};
