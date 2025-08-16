import React, { useState } from 'react';
import { NhostProvider } from '@nhost/react';
import { ApolloProvider } from '@apollo/client';
import { nhost } from './lib/nhost';
import { apolloClient } from './graphql/client';
import AuthWrapper from './components/auth/AuthWrapper';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import ChatWindow from './components/chat/ChatWindow';

const App: React.FC = () => {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

  return (
    <NhostProvider nhost={nhost}>
      <ApolloProvider client={apolloClient}>
        <AuthWrapper>
          <div className="h-screen flex flex-col">
            <Header />
            <div className="flex flex-1 overflow-hidden">
              <Sidebar
                selectedChatId={selectedChatId}
                onSelectChat={setSelectedChatId}
              />
              <main className="flex-1 flex flex-col">
                {selectedChatId ? (
                  <ChatWindow chatId={selectedChatId} />
                ) : (
                  <div className="flex-1 flex items-center justify-center bg-gray-50">
                    <div className="text-center">
                      <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                        Welcome to ChatBot
                      </h2>
                      <p className="text-gray-600">
                        Select a chat from the sidebar or create a new one to get started.
                      </p>
                    </div>
                  </div>
                )}
              </main>
            </div>
          </div>
        </AuthWrapper>
      </ApolloProvider>
    </NhostProvider>
  );
};

export default App;