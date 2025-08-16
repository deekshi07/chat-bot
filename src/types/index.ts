export interface User {
  id: string;
  email: string;
}

export interface Chat{
  id: string;
  title: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  chat_id: string;
  content: string;
  is_bot: boolean;
  user_id: string;
  created_at: string;
}

export interface SendMessageOutput {
  success: boolean;
  bot_response?: string;
  error?: string;
}