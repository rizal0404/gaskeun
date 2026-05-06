export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
}

export interface UserFacingError {
  userMessage: string;
  technicalMessage: string;
  canRetry: boolean;
}

