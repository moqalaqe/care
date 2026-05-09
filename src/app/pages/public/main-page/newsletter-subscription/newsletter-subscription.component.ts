import { Component, inject, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { filter, finalize } from 'rxjs/operators';

import { SVG } from '@core/consts/SVGs';
import { NewsletterApiService } from '@core/services/newsletter.service';

@Component({
  selector: 'mdcr-newsletter-subscription',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './newsletter-subscription.component.html',
  styleUrl: './newsletter-subscription.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsletterComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly newsletterService = inject(NewsletterApiService);

  public readonly SVG = SVG;

  public readonly showSuccessMessage = signal(false);
  public readonly isSubmitting = signal(false);

  public newsletterForm!: FormGroup;

  public get email(): AbstractControl | null {
    return this.newsletterForm.get('email');
  }

  public ngOnInit(): void {
    this.newsletterForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  public onSubscribe(): void {
    if (!this.newsletterForm.valid) {
      return;
    }

    this.isSubmitting.set(true);

    this.newsletterService
      .subscribeToNews()
      .pipe(
        filter(Boolean),
        finalize(() => this.isSubmitting.set(false)),
      )
      .subscribe(() => {
        this.showSuccessMessage.set(true);
        this.newsletterForm.reset();
      });
  }

  public closeMessage(): void {
    this.showSuccessMessage.set(false);
  }
}
