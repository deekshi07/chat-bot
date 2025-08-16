import { useQuery, useMutation } from '@apollo/client';
import { GET_USER_CHATS } from '../graphql/queries';
import { CREATE_CHAT } from '../graphql/mutations';

export const useChats = () => {
  const { data, loading, error, refetch } = useQuery(GET_USER_CHATS);
  const [createChatMutation, { loading: creating }] = useMutation(CREATE_CHAT);

  const createChat = async (title: string) => {
    try {
      const result = await createChatMutation({
        variables: { title },
        refetchQueries: [GET_USER_CHATS],
      });
      return result.data?.insert_chats_one;
    } catch (error) {
      console.error('Error creating chat:', error);
      throw error;
    }
  };

  return {
    chats: data?.chats || [],
    loading,
    error,
    refetch,
    createChat,
    creating,
  };
};