import { Component, inject } from '@angular/core';
import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { LuminaDialogHeaderDirective } from '../ui/dialog/dialog-header.directive';
import { LuminaDialogTitleDirective } from '../ui/dialog/dialog-title.directive';
import { LuminaDialogDescriptionDirective } from '../ui/dialog/dialog-description.directive';
import { LuminaDialogFooterDirective } from '../ui/dialog/dialog-footer.directive';
import { LuminaDialogContentDirective } from '../ui/dialog/dialog-content.directive';
import { LuminaDialogCloseButtonComponent, LuminaDialogCloseDirective } from '../ui/dialog';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-edit-user-dialog',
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
    <div lmDialogContent>
      <div lmDialogHeader>
        <h2 lmDialogTitle>Edit User</h2>
        <button lmDialogCloseButton></button>
      </div>
      <p lmDialogDescription>Update user information</p>

      <div class="py-4">
        <input class="w-full border p-2 rounded" [(ngModel)]="data.name" placeholder="Name" />
      </div>

      <div lmDialogFooter>
        <button lmDialogClose class="px-3 py-2 border rounded">Cancel</button>

        <button class="px-3 py-2 bg-black text-white rounded">Save</button>
      </div>
    </div>
  `,
})
export class EditUserDialogComponent {
  private ref = inject(DialogRef);
  protected data = inject<{ name: string }>(DIALOG_DATA);

  save() {
    this.ref.close({ saved: true });
  }
}
