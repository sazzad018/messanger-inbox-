import { Component, ChangeDetectionStrategy, inject, signal, ViewChild, ElementRef, effect } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MessengerDataService } from '../../services/messenger-data.service';
import { Conversation } from '../../models/messenger.model';

@Component({
  selector: 'app-messenger-chat',
  imports: [CommonModule, FormsModule],
  providers: [DatePipe],
  templateUrl: './messenger-chat.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessengerChatComponent {
  @ViewChild('chatContainer') private chatContainer!: ElementRef;

  private messengerService = inject(MessengerDataService);

  conversations = this.messengerService.getConversations();
  selectedConversation = signal<Conversation | null>(null);
  newMessage = signal('');

  constructor() {
     effect(() => {
        // When a conversation is selected or its messages change, scroll to the bottom.
        this.selectedConversation();
        this.conversations(); // Rerun effect when messages are added
        
        // Use a microtask to allow the DOM to update before scrolling.
        Promise.resolve().then(() => this.scrollToBottom());
    });
  }

  selectConversation(conversation: Conversation) {
    this.selectedConversation.set(conversation);
  }
  
  sendMessage() {
    const text = this.newMessage().trim();
    const conversation = this.selectedConversation();
    if (text && conversation) {
      this.messengerService.sendMessage(conversation.id, text);
      this.newMessage.set('');
    }
  }

  private scrollToBottom(): void {
    if (this.chatContainer?.nativeElement) {
      try {
        this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
      } catch (err) {
        console.error('Could not scroll to bottom:', err);
      }
    }
  }
}