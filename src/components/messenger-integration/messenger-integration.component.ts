import { Component, ChangeDetectionStrategy, signal, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-messenger-integration',
  imports: [CommonModule, FormsModule],
  templateUrl: './messenger-integration.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessengerIntegrationComponent {
  connectionChanged = output<boolean>();

  isExpanded = signal(true);
  isConnected = signal(false);
  
  pageId = signal('123456789012345');
  accessToken = signal('EAA...');
  verifyToken = signal('my-secret-token');
  
  webhookUrl = computed(() => {
    // In a real app, this would be a real, persistent URL.
    // For this demo, we generate a placeholder.
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://yourapp.com';
    return `${origin}/api/messenger-webhook`;
  });
  
  linkCopied = signal(false);

  toggleExpansion() {
    this.isExpanded.update(v => !v);
  }

  copyWebhookUrl() {
    navigator.clipboard.writeText(this.webhookUrl()).then(() => {
      this.linkCopied.set(true);
      setTimeout(() => this.linkCopied.set(false), 2000);
    }).catch(err => {
      console.error('Failed to copy link: ', err);
    });
  }
  
  saveConfiguration() {
    // In a real app, this would send the data to a secure backend and verify the connection.
    console.log('Saving configuration:', {
      pageId: this.pageId(),
      accessToken: this.accessToken(),
      verifyToken: this.verifyToken(),
    });
    
    if(this.pageId() && this.accessToken() && this.verifyToken()) {
        this.isConnected.set(true);
        this.connectionChanged.emit(true);
    } else {
        alert('Please fill in all configuration fields.');
    }
  }

  disconnect() {
    this.isConnected.set(false);
    this.connectionChanged.emit(false);
  }
}
