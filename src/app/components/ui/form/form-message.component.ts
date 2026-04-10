import { Component, inject, computed, input } from '@angular/core';
import { cn } from '../../../lib/cn';
import { LM_FORM_FIELD } from './form-field.token';

@Component({
  selector: 'lm-form-message',
  standalone: true,
  template: `
    @if (isInvalid()) {
      <p [class]="computedClass()">
        <ng-content />
        {{ autoError() }}
      </p>
    }
  `,
})
export class LuminaFormMessageComponent {
  private field = inject(LM_FORM_FIELD, { optional: true });
  userClass = input('', { alias: 'class' });

  isInvalid = computed(() => this.field?.isInvalid() ?? false);

  autoError = computed(() => {
    const errors = this.field?.control()?.errors;
    if (!errors) return '';
    if (errors['required']) return 'This field is required.';
    if (errors['email']) return 'Invalid email address.';
    return '';
  });

  protected computedClass = computed(() =>
    cn('text-[0.8rem] font-medium text-destructive', this.userClass()),
  );
}
