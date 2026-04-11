import { Component, signal, effect } from '@angular/core';
import { LuminaInputOtpComponent } from '../ui/input-otp/input-otp.component';

@Component({
  selector: 'otp-page',
  standalone: true,
  imports: [LuminaInputOtpComponent],
  templateUrl: './otp-input.component.html',
})
export class OtpPage {
  otpValue = signal('');

  constructor() {
    effect(() => {
      // Auto-submit when the user finishes typing
      if (this.otpValue().length === 6) {
        this.submitCode(this.otpValue());
      }
    });
  }

  submitCode(code: string) {
    console.log('Verifying code...', code);
  }

  verify() {
    this.submitCode(this.otpValue());
  }
}
