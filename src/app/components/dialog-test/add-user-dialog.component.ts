import { Component, inject, input, output, signal } from '@angular/core';
import { DialogRef } from '@angular/cdk/dialog';
import { FormsModule } from '@angular/forms';
import { LuminaDialogService } from '../ui/dialog/dialog.service';
// Direct imports to avoid the circular dependency error you saw earlier
import { LuminaDialogContentDirective } from '../ui/dialog/dialog-content.directive';
import { LuminaDialogHeaderDirective } from '../ui/dialog/dialog-header.directive';
import { LuminaDialogTitleDirective } from '../ui/dialog/dialog-title.directive';
import { LuminaDialogDescriptionDirective } from '../ui/dialog/dialog-description.directive';
import { LuminaDialogFooterDirective } from '../ui/dialog/dialog-footer.directive';
import { LuminaDialogCloseDirective } from '../ui/dialog/dialog-close.directive';
import { LuminaDialogCloseButtonComponent } from '../ui/dialog/dialog-close.component';

@Component({
  standalone: true,
  selector: 'app-add-user-dialog-content',
  exportAs: 'addUserDialogContent', // Good practice
  imports: [
    FormsModule,
    LuminaDialogContentDirective,
    LuminaDialogHeaderDirective,
    LuminaDialogTitleDirective,
    LuminaDialogDescriptionDirective,
    LuminaDialogFooterDirective,
    LuminaDialogCloseDirective,
    LuminaDialogCloseButtonComponent,
  ],
  template: `
    <div lmDialogContent [enableEnterKey]="true" (onEnter)="name().trim() && save()">
      <div lmDialogHeader>
        <h2 lmDialogTitle>Add User</h2>
        <button lmDialogCloseButton></button>
      </div>
      <div class="py-4">
        <input
          [ngModel]="name()"
          (ngModelChange)="name.set($event)"
          [disabled]="loading()"
          class="w-full border p-2 rounded focus:ring-2 focus:ring-black outline-none"
          placeholder="Enter name..."
        />
      </div>
      <div lmDialogFooter>
        <button lmDialogClose [disabled]="loading()" class="px-4 py-2 border rounded">
          Cancel
        </button>
        <button
          (click)="save()"
          [disabled]="loading() || !name().trim()"
          class="px-4 py-2 bg-black text-white rounded disabled:opacity-50"
        >
          {{ loading() ? 'Saving...' : 'Save' }}
        </button>
      </div>
    </div>
  `,
})
export class AddUserDialogContentComponent {
  // Added 'export'
  private ref = inject(DialogRef);
  name = signal('');
  loading = signal(false);

  save() {
    if (!this.name().trim()) return;
    this.loading.set(true);
    setTimeout(() => {
      this.loading.set(false);
      this.ref.close({ success: true, name: this.name() });
    }, 1000);
  }
}

@Component({
  selector: 'app-add-user-dialog',
  standalone: true,
  template: `
    <button
      (click)="open()"
      class="bg-black text-white px-4 py-2 rounded-md hover:bg-black/90 transition-colors"
    >
      {{ label() || 'Add User' }}
    </button>
  `,
})
export class AddUserDialogComponent {
  private dialog = inject(LuminaDialogService);
  label = input<string>();
  userAdded = output<{ name: string }>();

  open() {
    const ref = this.dialog.open(AddUserDialogContentComponent, {
      size: 'full', // sm, md, lg, xl, full
      persistent: true,
    });

    ref.closed.subscribe((result: any) => {
      if (result?.success) {
        this.userAdded.emit({ name: result.name });
      }
    });
  }
}
