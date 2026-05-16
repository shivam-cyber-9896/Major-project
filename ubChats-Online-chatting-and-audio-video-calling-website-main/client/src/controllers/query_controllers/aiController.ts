import axios from "axios";

const baseUrl = import.meta.env.PROD ? "/" : "http://127.0.0.1:3000/";

// AI Assistant API calls
export const sendMessageToAI = async ({
  message,
  conversationHistory,
}: {
  message: string;
  conversationHistory?: { role: string; content: string }[];
}) => {
  const response = await axios.post(`${baseUrl}api/ai/chat`, {
    message,
    conversationHistory,
  });
  return response.data;
};

// Get AI response for quick suggestions
export const getAIQuickReply = async ({
  message,
  context,
}: {
  message: string;
  context?: string;
}) => {
  const response = await axios.post(`${baseUrl}api/ai/quick-reply`, {
    message,
    context,
  });
  return response.data;
};
