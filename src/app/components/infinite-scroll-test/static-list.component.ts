import { Component, signal } from '@angular/core';
import { LuminaInfiniteScrollDirective } from '../ui/infinite-scroll/infinite-scroll.directive';
import { LuminaSpinnerComponent } from '../ui/spinner/spinner.component';

@Component({
  selector: 'app-static-list',
  standalone: true,
  imports: [LuminaInfiniteScrollDirective, LuminaSpinnerComponent],
  template: `
    <div
      class="h-[400px] overflow-y-auto border rounded-lg p-4 bg-background"
      lmInfiniteScroll
      [disabled]="loading()"
      (scrolled)="loadMore()"
    >
      <div class="space-y-3">
        @for (user of users(); track $index) {
          <div class="p-4 border rounded-md shadow-sm bg-card text-card-foreground">
            <p class="font-medium">{{ user.name }}</p>
            <p class="text-sm text-muted-foreground">ID: {{ user.id }}</p>
          </div>
        }
      </div>

      @if (loading()) {
        <div class="flex justify-center py-6">
          <lm-spinner />
        </div>
      }
    </div>
  `,
})
export class StaticListComponent {
  // Initial 10 users
  users = signal(Array.from({ length: 10 }, (_, i) => ({ id: i + 1, name: `User ${i + 1}` })));
  loading = signal(false);

  loadMore() {
    this.loading.set(true);

    // Simulate 800ms delay to see the spinner
    setTimeout(() => {
      const currentLength = this.users().length;
      const nextBatch = Array.from({ length: 10 }, (_, i) => ({
        id: currentLength + i + 1,
        name: `User ${currentLength + i + 1}`,
      }));

      this.users.update((prev) => [...prev, ...nextBatch]);
      this.loading.set(false);
    }, 800);
  }
}
