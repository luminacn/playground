import { Directive, computed, input } from '@angular/core';
import { badgeVariants } from './badge.variants';
import { cn } from '../../../lib/cn';
import { LuminaBadgeVariant } from './badge.types';

@Directive({
  selector: '[lmBadge]',
  standalone: true,
  host: {
    '[class]': 'computedClass()',
  },
})
export class LuminaBadgeDirective {
  variant = input<LuminaBadgeVariant, LuminaBadgeVariant | ''>('default', {
    alias: 'lmBadge',
    transform: (v) => (v === '' ? 'default' : v),
  });

  userClass = input<string>('', { alias: 'class' });

  computedClass = computed(() =>
    cn(badgeVariants({ variant: this.variant() as LuminaBadgeVariant }), this.userClass()),
  );
}
