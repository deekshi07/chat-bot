import React from 'react';
interface Message {
  id: string;
  chat_id: string;
  content: string;
  is_bot: boolean;
  user_id: string;
  created_at: string;
}
import { UserIcon, CpuChipIcon } from '@heroicons/react/24/outline';

interface MessageItemProps {
  message: Message;
}

const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isBot = message.is_bot;

  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-xs lg:max-w-md ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        <div className={`flex-shrink-0 ${isBot ? 'mr-2' : 'ml-2'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            isBot ? 'bg-blue-500' : 'bg-gray-500'
          }`}>
            {isBot ? (
              <CpuChipIcon className="h-5 w-5 text-white" />
            ) : (
              <UserIcon className="h-5 w-5 text-white" />
            )}
          </div>
        </div>
        <div
          className={`px-4 py-2 rounded-lg ${
            isBot
              ? 'bg-gray-100 text-gray-800'
              : 'bg-blue-600 text-white'
          }`}
        >
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
          <p className="text-xs mt-1 opacity-70">
            {new Date(message.created_at).toLocaleTimeString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MessageItem;