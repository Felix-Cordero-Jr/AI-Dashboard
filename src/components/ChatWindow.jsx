// src/components/ChatWindow.jsx
'use client';

import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import LoadingSpinner from './LoadingSpinner';

export default function ChatWindow({ messages, isThinking }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.scrollTop = ref.current.scrollHeight;
  }, [messages, isThinking]);

  return (
    <div className="card h-100">
      <div className="card-body p-3" style={{ overflowY: 'auto' }} ref={ref}>
        {messages.length === 0 && (
          <div className="text-muted text-center py-5">Start a conversation…</div>
        )}
        {messages.map((m) => (
          <MessageBubble key={m.id} role={m.role} content={m.content} />
        ))}
        {isThinking && (
          <div className="d-flex align-items-center gap-2">
            <LoadingSpinner small />
            <span className="text-muted">Thinking…</span>
          </div>
        )}
      </div>
    </div>
  );
}
