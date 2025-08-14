// src/components/MessageBubble.jsx
import AvatarCircle from './AvatarCircle';

export default function MessageBubble({ role, content }) {
  const isUser = role === 'user';
  return (
    <div className={`d-flex mb-3 ${isUser ? 'justify-content-end' : 'justify-content-start'}`}>
      {!isUser && <AvatarCircle initials="A" />}
      <div className={`mx-2`}>
        <div
          className={`card ${isUser ? 'bg-primary text-white' : 'bg-light'}`}
          style={{ maxWidth: 520 }}
        >
          <div className="card-body py-2 px-3">
            <p className="mb-0">{content}</p>
          </div>
        </div>
      </div>
      {isUser && <AvatarCircle initials="U" />}
    </div>
  );
}
