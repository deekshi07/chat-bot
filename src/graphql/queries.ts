import { gql } from '@apollo/client';

export const GET_USER_CHATS = gql`
  query GetUserChats {
    chats(order_by: { updated_at: desc }) {
      id
      title
      created_at
      updated_at
    }
  }
`;

export const GET_CHAT_MESSAGES = gql`
  query GetChatMessages($chat_id: uuid!) {
    messages(where: { chat_id: { _eq: $chat_id } }, order_by: { created_at: asc }) {
      id
      content
      is_bot
      created_at
    }
  }
`;

export const GET_CHAT_BY_ID = gql`
  query GetChatById($id: uuid!) {
    chats_by_pk(id: $id) {
      id
      title
      user_id
    }
  }
`;