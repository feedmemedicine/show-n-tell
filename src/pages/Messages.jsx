import { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getAvatar } from '../utils/defaultAvatar';
import { useMessages } from '../context/MessagesContext';
import './Messages.css';

export default function Messages() {
  const { currentUser, allUsers } = useAuth();
  const {
    getConversationWith,
    getConversationPartners,
    sendMessage,
  } = useMessages();
  const { userId: selectedUserId } = useParams();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);
  const containerRef = useRef(null);

  const partnerIds = getConversationPartners(currentUser?.id);
  const withSelected = selectedUserId && !partnerIds.includes(selectedUserId)
    ? [...partnerIds, selectedUserId]
    : partnerIds;
  const partners = withSelected
    .map((id) => allUsers.find((u) => u.id === id))
    .filter(Boolean)
    .sort((a, b) => {
      const convA = getConversationWith(currentUser.id, a.id);
      const convB = getConversationWith(currentUser.id, b.id);
      const lastA = convA[convA.length - 1]?.createdAt || '';
      const lastB = convB[convB.length - 1]?.createdAt || '';
      return new Date(lastB) - new Date(lastA);
    });

  const selectedUser = selectedUserId
    ? allUsers.find((u) => u.id === selectedUserId)
    : partners[0];

  const conversation = selectedUser
    ? getConversationWith(currentUser?.id, selectedUser.id)
    : [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !currentUser || !selectedUser) return;
    sendMessage(currentUser.id, selectedUser.id, inputText);
    setInputText('');
  };

  const formatTime = (str) => {
    const d = new Date(str);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (!currentUser) return null;

  return (
    <div className="messages-page" ref={containerRef}>
      <div className="messages-sidebar">
        <h2 className="messages-sidebar-title">Messages</h2>
        {partners.length === 0 ? (
          <p className="messages-empty">No conversations yet.</p>
        ) : (
          <div className="messages-conversation-list">
            {partners.map((user) => {
              const conv = getConversationWith(currentUser.id, user.id);
              const lastMsg = conv[conv.length - 1];
              const isSelected = selectedUser?.id === user.id;
              return (
                <Link
                  key={user.id}
                  to={`/messages/${user.id}`}
                  className={`messages-conversation-item ${isSelected ? 'selected' : ''}`}
                >
                  <img src={getAvatar(user)} alt="" className="conv-avatar" />
                  <div className="conv-info">
                    <span className="conv-name">{user.displayName}</span>
                    {lastMsg && (
                      <span className="conv-preview">
                        {lastMsg.senderId === currentUser.id ? 'You: ' : ''}
                        {lastMsg.text}
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
      <div className="messages-main">
        {selectedUser ? (
          <>
            <div className="messages-header">
              <Link to={`/profile/${selectedUser.id}`} className="messages-header-user">
                <img src={getAvatar(selectedUser)} alt="" className="messages-header-avatar" />
                <div>
                  <span className="messages-header-name">{selectedUser.displayName}</span>
                  <span className="messages-header-username">@{selectedUser.username}</span>
                </div>
              </Link>
            </div>
            <div className="messages-thread">
              {conversation.map((msg) => {
                const isOwn = msg.senderId === currentUser.id;
                const sender = allUsers.find((u) => u.id === msg.senderId);
                return (
                  <div
                    key={msg.id}
                    className={`message-bubble ${isOwn ? 'own' : 'theirs'}`}
                  >
                    {!isOwn && (
                      <img src={getAvatar(sender)} alt="" className="bubble-avatar" />
                    )}
                    <div className="bubble-content">
                      <p className="bubble-text">{msg.text}</p>
                      <span className="bubble-time">{formatTime(msg.createdAt)}</span>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
            <form onSubmit={handleSend} className="messages-input-form">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type a message..."
                className="messages-input"
                autoComplete="off"
              />
              <button type="submit" className="messages-send" disabled={!inputText.trim()}>
                Send
              </button>
            </form>
          </>
        ) : (
          <div className="messages-placeholder">
            <span className="messages-placeholder-icon">💬</span>
            <p>Select a conversation or <Link to={`/profile/${currentUser.id}`}>find friends</Link> to message</p>
          </div>
        )}
      </div>
    </div>
  );
}
