import { Injectable, signal } from '@angular/core';
import { Conversation, Message } from '../models/messenger.model';

@Injectable({
  providedIn: 'root',
})
export class MessengerDataService {
  private conversations: Conversation[] = [
    {
      id: 1,
      customerName: 'Rahim Sheikh',
      lastMessage: 'Sounds great, thank you!',
      messages: [
        { text: 'Hello! I saw your ad on Facebook and I am interested in your social media marketing package.', sender: 'customer', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) },
        { text: 'Hi Rahim! Thanks for reaching out. We would be happy to help. What are your primary goals?', sender: 'user', timestamp: new Date(Date.now() - 1.9 * 60 * 60 * 1000) },
        { text: 'We want to increase our online sales and brand visibility.', sender: 'customer', timestamp: new Date(Date.now() - 1.8 * 60 * 60 * 1000) },
        { text: 'Excellent. Our package is designed for exactly that. I have just sent the proposal to your email.', sender: 'user', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000) },
        { text: 'Sounds great, thank you!', sender: 'customer', timestamp: new Date(Date.now() - 0.9 * 60 * 60 * 1000) },
      ],
    },
    {
      id: 3,
      customerName: 'Abdullah Al Mamun',
      lastMessage: 'Okay, I will check the proposal.',
      messages: [
        { text: 'Hi, I was referred by a friend. Do you offer SEO services?', sender: 'customer', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000) },
        { text: 'Hello Abdullah! Yes, we specialize in SEO. What is your website URL?', sender: 'user', timestamp: new Date(Date.now() - 4.5 * 60 * 60 * 1000) },
        { text: 'Okay, I will check the proposal.', sender: 'customer', timestamp: new Date(Date.now() - 4.4 * 60 * 60 * 1000) },
      ],
    },
    {
      id: 5,
      customerName: 'Jamil Ahmed',
      lastMessage: 'Perfect, let\'s schedule a call for tomorrow.',
      messages: [
        { text: 'I need a quote for Google Ads.', sender: 'customer', timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000) },
        { text: 'Hi Jamil, I can prepare that for you. Could you provide some details about your business and target audience?', sender: 'user', timestamp: new Date(Date.now() - 7.9 * 60 * 60 * 1000) },
        { text: 'I run a local garage. I want to target people searching for car repairs in my area.', sender: 'customer', timestamp: new Date(Date.now() - 7.8 * 60 * 60 * 1000) },
         { text: 'Perfect, let\'s schedule a call for tomorrow.', sender: 'customer', timestamp: new Date(Date.now() - 7.7 * 60 * 60 * 1000) },
      ],
    },
     {
      id: 6,
      customerName: 'Sadia Afrin',
      lastMessage: 'Can you send me more info?',
      messages: [
        { text: 'Hi there, interested in social media management.', sender: 'customer', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000) },
        { text: 'Can you send me more info?', sender: 'customer', timestamp: new Date(Date.now() - 0.5 * 60 * 60 * 1000) },
      ],
    },
  ];

  private conversationsSignal = signal<Conversation[]>(this.conversations);

  getConversations() {
    return this.conversationsSignal.asReadonly();
  }

  sendMessage(conversationId: number, messageText: string) {
    this.conversationsSignal.update(convos => {
      const conversation = convos.find(c => c.id === conversationId);
      if (conversation) {
        const newMessage: Message = {
          text: messageText,
          sender: 'user',
          timestamp: new Date(),
        };
        conversation.messages.push(newMessage);
        conversation.lastMessage = messageText;

        // Simulate a reply
        setTimeout(() => {
          this.receiveMessage(conversationId);
        }, 1000);
      }
      return [...convos];
    });
  }

  private receiveMessage(conversationId: number) {
     this.conversationsSignal.update(convos => {
      const conversation = convos.find(c => c.id === conversationId);
      if (conversation) {
        const replyMessage: Message = {
          text: 'Thank you for your message. We will get back to you shortly!',
          sender: 'customer',
          timestamp: new Date(),
        };
        conversation.messages.push(replyMessage);
        conversation.lastMessage = replyMessage.text;
      }
      return [...convos];
    });
  }
}
