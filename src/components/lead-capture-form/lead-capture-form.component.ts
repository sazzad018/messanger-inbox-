import { Component, ChangeDetectionStrategy, output, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClientDataService } from '../../services/client-data.service';
import { Service } from '../../models/client.model';

@Component({
  selector: 'app-lead-capture-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './lead-capture-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeadCaptureFormComponent implements OnInit {
  submissionComplete = output<void>();

  private fb = inject(FormBuilder);
  private clientService = inject(ClientDataService);
  
  leadForm!: FormGroup;

  ngOnInit(): void {
    this.leadForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      facebook: [''],
      website: [''],
      problemDetails: ['']
    });
  }

  get f() { return this.leadForm.controls; }

  onSubmit(): void {
    if (this.leadForm.invalid) {
      this.leadForm.markAllAsTouched();
      return;
    }
    this.clientService.addClient(this.leadForm.value);
    this.submissionComplete.emit();
    this.leadForm.reset();
  }
}