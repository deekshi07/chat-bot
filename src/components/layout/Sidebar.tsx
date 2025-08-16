import React, { useState } from 'react';
import { useChats } from '../../hooks/useChats';
import { PlusIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/outline';
interface Chat {
  id: string;
  title: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}


interface SidebarProps {
  selectedChatId: string | null;
  onSelectChat: (chatId: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ selectedChatId, onSelectChat }) => {
  const { chats, loading, createChat, creating } = useChats();
  const [newChatTitle, setNewChatTitle] = useState('');
  const [showNewChatForm, setShowNewChatForm] = useState(false);

  const handleCreateChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChatTitle.trim()) return;

    try {
      const newChat = await createChat(newChatTitle.trim());
      if (newChat) {
        onSelectChat(newChat.id);
        setNewChatTitle('');
        setShowNewChatForm(false);
      }
    } catch (error) {
      console.error('Failed to create chat:', error);
    }
  };

  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col h-full">
      <div className="p-4">
        <button
          onClick={() => setShowNewChatForm(true)}
          className="w-full flex items-center justify-center px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          New Chat
        </button>
        
        {showNewChatForm && (
          <form onSubmit={handleCreateChat} className="mt-4">
            <input
              type="text"
              value={newChatTitle}
              onChange={(e) => setNewChatTitle(e.target.value)}
              placeholder="Chat title..."
              className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              autoFocus
            />
            <div className="flex justify-end space-x-2 mt-2">
              <button
                type="button"
                onClick={() => {
                  setShowNewChatForm(false);
                  setNewChatTitle('');
                }}
                className="px-3 py-1 text-sm text-gray-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={creating || !newChatTitle.trim()}
                className="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 rounded disabled:opacity-50"
              >
                Create
              </button>
            </div>
          </form>
        )}
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="p-4 text-center text-gray-400">Loading chats...</div>
        ) : (
          <div className="space-y-1 p-2">
            {chats.map((chat: Chat) => (
              <button
                key={chat.id}
                onClick={() => onSelectChat(chat.id)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center ${
                  selectedChatId === chat.id
                    ? 'bg-gray-700 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <ChatBubbleLeftIcon className="h-4 w-4 mr-3 flex-shrink-0" />
                <span className="truncate">{chat.title}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;