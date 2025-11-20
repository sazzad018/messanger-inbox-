import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LeadCaptureFormComponent } from '../lead-capture-form/lead-capture-form.component';

@Component({
  selector: 'app-lead-form-page',
  imports: [CommonModule, LeadCaptureFormComponent],
  templateUrl: './lead-form-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeadFormPageComponent {
  // FIX: Explicitly typed the 'router' property as 'Router'. This resolves a type
  // inference issue where the compiler treated 'router' as 'unknown'.
  private router: Router = inject(Router);

  handleSubmission(): void {
    this.router.navigate(['/thank-you']);
  }
}
