import { Directive, input, computed, inject } from '@angular/core';
import { CdkAccordionItem } from '@angular/cdk/accordion';
import { cn } from '../../../lib/cn';

@Directive({
  selector: '[lmAccordionTrigger]',
  standalone: true,
  host: {
    '[class]': 'computedClass()',
    '(click)': 'item.toggle()',
    type: 'button',
    '[attr.aria-expanded]': 'item.expanded',
  },
})
export class LuminaAccordionTriggerDirective {
  protected item = inject(CdkAccordionItem);
  userClass = input('', { alias: 'class' });

  computedClass = computed(() =>
    cn(
      // Added w-full to take up the whole block
      // text-left ensures the label stays on the left when the button expands
      'flex w-full items-center justify-between py-4 text-left font-medium transition-all hover:underline',
      // Shadcn style: Rotate any SVG inside the trigger when expanded
      '[&[aria-expanded=true]>svg]:rotate-180',
      this.userClass(),
    ),
  );
}
