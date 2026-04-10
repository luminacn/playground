import { Component, contentChild, computed, input } from '@angular/core';
import { NgControl } from '@angular/forms';
import { cn } from '../../../lib/cn';
import { LM_FORM_FIELD } from './form-field.token';

@Component({
  selector: 'lm-form-field',
  standalone: true,
  providers: [{ provide: LM_FORM_FIELD, useExisting: LuminaFormFieldComponent }],
  template: `<ng-content />`,
  host: { '[class]': 'computedClass()' },
})
export class LuminaFormFieldComponent {
  userClass = input('', { alias: 'class' });
  control = contentChild(NgControl);

  isInvalid = computed(() => {
    const ctrl = this.control()?.control;
    return !!(ctrl?.invalid && (ctrl?.touched || ctrl?.dirty));
  });

  protected computedClass = computed(() => cn('space-y-2 w-full block', this.userClass()));
}
