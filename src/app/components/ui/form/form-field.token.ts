import { InjectionToken, Signal } from '@angular/core';

export interface LmFormFieldState {
  isInvalid: Signal<boolean>;
  control: Signal<any>;
}

export const LM_FORM_FIELD = new InjectionToken<LmFormFieldState>('LM_FORM_FIELD');
