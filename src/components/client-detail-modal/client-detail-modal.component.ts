import { Component, ChangeDetectionStrategy, input, output, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Client, Note, Task, ClientStatus } from '../../models/client.model';

@Component({
  selector: 'app-client-detail-modal',
  imports: [CommonModule, FormsModule],
  templateUrl: './client-detail-modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientDetailModalComponent {
  client = input.required<Client>();
  close = output<void>();
  save = output<Client>();

  editedClient = signal<Client | null>(null);
  newNoteText = signal('');
  newTaskDescription = signal('');
  newTag = signal('');
  
  statuses: ClientStatus[] = ['Active Client', 'New Lead', 'Potential', 'Not Qualified', 'Blacklist'];

  constructor() {
    effect(() => {
      const originalClient = this.client();
      // Deep copy to avoid mutating the original signal directly
      this.editedClient.set(JSON.parse(JSON.stringify(originalClient), (key, value) => {
        // JSON.stringify doesn't handle dates, so we revive them
        if (key === 'joinedDate' || key === 'nextFollowUp' || key === 'date') {
          return new Date(value);
        }
        return value;
      }));
    });
  }

  addNote() {
    const text = this.newNoteText().trim();
    if (!text) return;
    
    this.editedClient.update(client => {
      if (!client) return null;
      // FIX: Corrected typo from 'new date()' to 'new Date()' to properly instantiate a Date object.
      const newNote: Note = { date: new Date(), text };
      client.notes.unshift(newNote); // Add to the beginning
      return client;
    });
    this.newNoteText.set('');
  }

  addTask() {
    const description = this.newTaskDescription().trim();
    if (!description) return;

    this.editedClient.update(client => {
      if (!client) return null;
      const newTask: Task = { 
        id: Date.now(), 
        description, 
        completed: false 
      };
      client.tasks.push(newTask);
      return client;
    });
    this.newTaskDescription.set('');
  }
  
  toggleTask(taskId: number) {
    this.editedClient.update(client => {
       if (!client) return null;
       const task = client.tasks.find(t => t.id === taskId);
       if (task) {
         task.completed = !task.completed;
       }
       return client;
    });
  }

  addTag() {
    const tag = this.newTag().trim();
    if (!tag) return;
    
    this.editedClient.update(client => {
      if (!client || client.tags.includes(tag)) return client;
      client.tags.push(tag);
      return client;
    });
    this.newTag.set('');
  }

  removeTag(tagToRemove: string) {
    this.editedClient.update(client => {
      if (!client) return null;
      client.tags = client.tags.filter(tag => tag !== tagToRemove);
      return client;
    });
  }

  handleSave() {
    const clientToSave = this.editedClient();
    if (clientToSave) {
      this.save.emit(clientToSave);
    }
  }
}