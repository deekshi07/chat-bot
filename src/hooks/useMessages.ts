import { useMutation, useSubscription } from '@apollo/client';
import { INSERT_MESSAGE, SEND_MESSAGE_ACTION, UPDATE_CHAT_TIMESTAMP } from '../graphql/mutations';
import { MESSAGES_SUBSCRIPTION } from '../graphql/subscriptions';

export const useMessages = (chatId: string | null) => {
  const { data: subscriptionData } = useSubscription(MESSAGES_SUBSCRIPTION, {
    variables: { chat_id: chatId },
    skip: !chatId,
  });

  const [insertMessage] = useMutation(INSERT_MESSAGE);
  const [sendMessageAction, { loading: sending }] = useMutation(SEND_MESSAGE_ACTION);
  const [updateChatTimestamp] = useMutation(UPDATE_CHAT_TIMESTAMP);

  const sendMessage = async (content: string) => {
    if (!chatId) return;

    try {
      // First, insert user message
      await insertMessage({
        variables: {
          chat_id: chatId,
          content,
          is_bot: false,
        },
      });

      // Update chat timestamp
      await updateChatTimestamp({
        variables: { id: chatId },
      });

      // Then trigger chatbot via Hasura Action
      await sendMessageAction({
        variables: {
          chat_id: chatId,
          message: content,
        },
      });
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  };

  return {
    messages: subscriptionData?.messages || [],
    sendMessage,
    sending,
  };
};