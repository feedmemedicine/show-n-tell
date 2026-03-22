import { createContext, useContext, useState, useEffect } from 'react';
import { messages as seedMessages } from '../data/mockData';

const STORAGE_KEY = 'showntell_messages';

const MessagesContext = createContext(null);

function loadMessages() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : seedMessages;
  } catch {
    return seedMessages;
  }
}

export function MessagesProvider({ children }) {
  const [messages, setMessages] = useState(loadMessages);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  const sendMessage = (senderId, receiverId, text) => {
    const msg = {
      id: `msg-${Date.now()}`,
      senderId,
      receiverId,
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, msg]);
    return msg;
  };

  const getConversationWith = (currentUserId, otherUserId) => {
    return messages
      .filter(
        (m) =>
          (m.senderId === currentUserId && m.receiverId === otherUserId) ||
          (m.senderId === otherUserId && m.receiverId === currentUserId)
      )
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  };

  const getConversationPartners = (currentUserId) => {
    const ids = new Set();
    messages.forEach((m) => {
      if (m.senderId === currentUserId) ids.add(m.receiverId);
      if (m.receiverId === currentUserId) ids.add(m.senderId);
    });
    return Array.from(ids);
  };

  return (
    <MessagesContext.Provider
      value={{
        messages,
        sendMessage,
        getConversationWith,
        getConversationPartners,
      }}
    >
      {children}
    </MessagesContext.Provider>
  );
}

export function useMessages() {
  const ctx = useContext(MessagesContext);
  if (!ctx) throw new Error('useMessages must be used within MessagesProvider');
  return ctx;
}
