import {
  Component,
  signal,
  inject,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  ElementRef,
  output,
} from '@angular/core';

import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { CalendarValue } from './date-picker.types';
import { LuminaCalendarComponent } from './calendar.component';

@Component({
  selector: 'lm-date-picker',
  standalone: true,
  imports: [LuminaCalendarComponent],
  template: `
    <!-- TRIGGER -->
    <div
      #trigger
      class="border rounded-md px-3 py-2 cursor-pointer flex items-center justify-between"
      (click)="toggle()"
    >
      {{ label() || 'Pick a date' }}
    </div>

    <!-- PANEL -->
    <ng-template #panel>
      <div class="bg-white border rounded-md shadow-md p-2" [style.width.px]="triggerWidth()">
        <lm-calendar (dateChange)="onSelect($event)" />
      </div>
    </ng-template>
  `,
})
export class LuminaDatePickerComponent {
  private overlay = inject(Overlay);
  private vcr = inject(ViewContainerRef);
  private el = inject(ElementRef);

  value = signal<CalendarValue | null>(null);
  valueChange = output<CalendarValue>();

  @ViewChild('panel') panel!: TemplateRef<any>;
  @ViewChild('trigger', { static: true }) trigger!: ElementRef<HTMLElement>;

  overlayRef: OverlayRef | null = null;

  // 🔥 NEW: reactive width store
  triggerWidth = signal(0);

  toggle() {
    this.overlayRef ? this.close() : this.open();
  }

  open() {
    // 🔥 measure trigger width
    this.triggerWidth.set(this.trigger.nativeElement.offsetWidth);

    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(this.trigger.nativeElement)
      .withFlexibleDimensions(false)
      .withPush(false)
      .withPositions([
        {
          originX: 'start',
          originY: 'bottom',
          overlayX: 'start',
          overlayY: 'top',
          offsetY: 8,
        },
      ]);

    this.overlayRef = this.overlay.create({
      positionStrategy,
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      panelClass: 'lm-date-picker-panel',
    });

    this.overlayRef.backdropClick().subscribe(() => this.close());

    this.overlayRef.attach(new TemplatePortal(this.panel, this.vcr));
  }

  close() {
    this.overlayRef?.dispose();
    this.overlayRef = null;
  }

  onSelect(v: CalendarValue) {
    this.value.set(v);
    this.valueChange.emit(v);
    this.close();
  }

  label() {
    const v = this.value();
    if (!v) return '';

    return v.type === 'single'
      ? v.value.toLocaleDateString()
      : `${v.value.start.toLocaleDateString()} - ${v.value.end.toLocaleDateString()}`;
  }
}
