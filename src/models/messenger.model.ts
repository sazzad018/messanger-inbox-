export interface Message {
  text: string;
  sender: 'user' | 'customer';
  timestamp: Date;
}

export interface Conversation {
  id: number;
  customerName: string;
  lastMessage: string;
  messages: Message[];
}
