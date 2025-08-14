// src/components/MessageInput.jsx
'use client';

import { useState } from 'react';

export default function MessageInput({ onSend, sending }) {
  const [text, setText] = useState('');

  const handleSend = async () => {
    const value = text.trim();
    if (!value) return;
    setText('');
    await onSend(value);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="input-group">
      <textarea
        className="form-control"
        placeholder="Type your message..."
        value={text}
        disabled={sending}
        rows={1}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        style={{ resize: 'none' }}
      />
      <button
        className="btn btn-primary"
        type="button"
        onClick={handleSend}
        disabled={sending}
        aria-label="Send"
      >
        {sending ? 'Sending…' : 'Send'}
      </button>
    </div>
  );
}
