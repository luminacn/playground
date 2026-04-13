import { Component, signal, computed, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LucideChevronLeft, LucideChevronRight } from '@lucide/angular';

import { CalendarValue } from './date-picker.types';

@Component({
  selector: 'lm-calendar',
  standalone: true,
  imports: [CommonModule, LucideChevronLeft, LucideChevronRight],
  template: `
    <div class="flex gap-6 p-4 select-none">
      <!-- MONTH -->
      <div class="w-72">
        <!-- HEADER -->
        <div class="flex items-center justify-between mb-3">
          <button (click)="prevMonth()" class="p-2 rounded-md hover:bg-muted transition">
            <svg lucideChevronLeft class="w-4 h-4" />
          </button>

          <div class="text-sm font-medium tracking-wide">
            {{ currentMonthLabel() }}
          </div>

          <button (click)="nextMonth()" class="p-2 rounded-md hover:bg-muted transition">
            <svg lucideChevronRight class="w-4 h-4" />
          </button>
        </div>

        <!-- WEEK HEADER -->
        <div class="grid grid-cols-7 text-[11px] text-muted-foreground mb-2">
          <div class="text-center" *ngFor="let d of daysHeader">
            {{ d }}
          </div>
        </div>

        <!-- DAYS GRID -->
        <div class="grid grid-cols-7 gap-1">
          <button
            *ngFor="let day of monthDays()"
            (click)="select(day)"
            class="h-9 w-9 rounded-md text-sm transition flex items-center justify-center"
            [class.text-muted-foreground]="!isCurrentMonth(day)"
            [class.hover:bg-muted]="true"
          >
            {{ day.getDate() }}
          </button>
        </div>
      </div>

      <!-- MONTH 2 -->
      <div class="w-72">
        <div class="flex items-center justify-center mb-3 text-sm font-medium">
          {{ nextMonthLabel() }}
        </div>

        <div class="grid grid-cols-7 text-[11px] text-muted-foreground mb-2">
          <div class="text-center" *ngFor="let d of daysHeader">
            {{ d }}
          </div>
        </div>

        <div class="grid grid-cols-7 gap-1">
          <button
            *ngFor="let day of nextMonthDays()"
            (click)="select(day)"
            class="h-9 w-9 rounded-md text-sm transition flex items-center justify-center"
            [class.text-muted-foreground]="!isCurrentMonth(day, nextMonthBase())"
            [class.hover:bg-muted]="true"
          >
            {{ day.getDate() }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class LuminaCalendarComponent {
  // CONFIG
  mode = input<'single' | 'range'>('range');
  dateChange = output<CalendarValue>();

  // STATE
  currentMonth = signal(new Date());

  daysHeader = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  // LABELS
  currentMonthLabel = computed(() =>
    this.currentMonth().toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    }),
  );

  nextMonthBase = computed(() => {
    const d = new Date(this.currentMonth());
    d.setMonth(d.getMonth() + 1);
    return d;
  });

  nextMonthLabel = computed(() =>
    this.nextMonthBase().toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    }),
  );

  // NAV
  prevMonth() {
    const d = new Date(this.currentMonth());
    d.setMonth(d.getMonth() - 1);
    this.currentMonth.set(d);
  }

  nextMonth() {
    const d = new Date(this.currentMonth());
    d.setMonth(d.getMonth() + 1);
    this.currentMonth.set(d);
  }

  // DAYS
  private buildMonth(base: Date): Date[] {
    const year = base.getFullYear();
    const month = base.getMonth();

    const first = new Date(year, month, 1);
    const startDay = first.getDay();

    const days: Date[] = [];

    for (let i = startDay; i > 0; i--) {
      days.push(new Date(year, month, 1 - i));
    }

    const last = new Date(year, month + 1, 0).getDate();

    for (let i = 1; i <= last; i++) {
      days.push(new Date(year, month, i));
    }

    while (days.length < 42) {
      const lastDay = days[days.length - 1];
      days.push(new Date(lastDay.getFullYear(), lastDay.getMonth(), lastDay.getDate() + 1));
    }

    return days;
  }

  monthDays = computed(() => this.buildMonth(this.currentMonth()));

  nextMonthDays = computed(() => this.buildMonth(this.nextMonthBase()));

  // SELECT
  select(date: Date) {
    this.dateChange.emit({
      type: 'single',
      value: date,
    });
  }

  // HELPERS
  isCurrentMonth(date: Date, base: Date = this.currentMonth()) {
    return date.getMonth() === base.getMonth();
  }
}
