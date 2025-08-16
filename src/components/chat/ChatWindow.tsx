import React, { useEffect, useRef } from 'react';
import { useMessages } from '../../hooks/useMessages';
import MessageItem from './MessageItem';
import MessageInput from './MessageInput';

interface ChatWindowProps {
  chatId: string;
}

interface Message {
  id: string;
  content: string;
  chat_id: string;
  is_bot: boolean;
  user_id: string;
  created_at: string; // or Date if your hook converts it
}
/**
 * ChatWindow component that displays a chat interface with messages and input
 * @param chatId - The ID of the chat to display messages for
 */
const ChatWindow: React.FC<ChatWindowProps> = ({ chatId }) => {
  // Custom hook to manage messages state and sending functionality
  const { messages, sendMessage, sending } = useMessages(chatId) as {
    messages: Message[];
    sendMessage: (content: string) => Promise<void>;
    sending: boolean;
  };

  // Reference to the last message element for auto-scrolling
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    await sendMessage(content);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message: Message) => (
          <MessageItem key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="border-t border-gray-200 p-4">
        <MessageInput onSendMessage={handleSendMessage} disabled={sending} />
      </div>
    </div>
  );
};

export default ChatWindow;
