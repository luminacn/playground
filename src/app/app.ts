import { Component, inject, signal, viewChild } from '@angular/core';
import { LuminaButtonDirective } from './components/ui/button/button.directive';
import { LuminaInputDirective } from './components/ui/input/input.directive';
import { LuminaInputGroupComponent } from './components/ui/input/input-group.component';
import { LuminaSwitchComponent } from './components/ui/switch/switch.component';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LuminaRadioGroupComponent } from './components/ui/radio/radio.component';
import { LuminaCheckboxComponent } from './components/ui/checkbox/checkbox.component';
import { LuminaTextareaDirective } from './components/ui/textarea/textarea.directive';
import { LuminaBadgeDirective } from './components/ui/badge/badge.directive';
import { LuminaCardTitleDirective } from './components/ui/card/card-title.directive';
import { LuminaCardHeaderDirective } from './components/ui/card/card-header.directive';
import { LuminaCardFooterDirective } from './components/ui/card/card-footer.directive';
import { LuminaCardDescriptionDirective } from './components/ui/card/card-description.directive';
import { LuminaCardContentDirective } from './components/ui/card/card-content.directive';
import { LuminaCardDirective } from './components/ui/card/card.directive';
import { LuminaInputIconDirective } from './components/ui/input/input-icon.directive';
import { LuminaAspectRatioDirective } from './components/ui/layout/aspect-ratio.directive';
import { LuminaContainerDirective } from './components/ui/layout/container.directive';
import { LuminaRadioItemDirective } from './components/ui/radio/radio-item.directive';
import { LuminaSeparatorDirective } from './components/ui/separator/separator.directive';
import { LuminaSkeletonDirective } from './components/ui/skeleton/skeleton.directive';
import { LuminaSpinnerComponent } from './components/ui/spinner/spinner.component';
import { LuminaAvatarComponent } from './components/ui/avatar/avatar.component';
import {
  LuminaAvatarFallbackDirective,
  LuminaAvatarImageDirective,
} from './components/ui/avatar/avatar.directive';
import {
  LuminaAlertDescriptionDirective,
  LuminaAlertDirective,
  LuminaAlertTitleDirective,
} from './components/ui/alert/alert.directive';
import { LuminaProgressComponent } from './components/ui/progress/progress.component';
import { LuminaKbdDirective } from './components/ui/keyboard/kbd.directive';
import { LuminaFormFieldComponent } from './components/ui/form/form-field.component';
import { LuminaFormMessageComponent } from './components/ui/form/form-message.component';
import { LuminaLabelDirective } from './components/ui/label/label.directive';
import {
  LuminaBreadcrumbDirective,
  LuminaBreadcrumbListDirective,
} from './components/ui/breadcrumb/breadcrumb.directive';
import {
  LuminaBreadcrumbEllipsisDirective,
  LuminaBreadcrumbSeparatorDirective,
} from './components/ui/breadcrumb/breadcrumb-shared.directive';
import {
  LuminaBreadcrumbItemDirective,
  LuminaBreadcrumbLinkDirective,
  LuminaBreadcrumbPageDirective,
} from './components/ui/breadcrumb/breadcrumb-item.directive';
import { LuminaScrollAreaDirective } from './components/ui/scrollarea/scroll-area.directive';
import { LuminaSliderDirective } from './components/ui/slider/slider.directive';
import { LuminaCollapsibleDirective } from './components/ui/collapsible/collapsible.directive';
import { LuminaToggleGroupDirective } from './components/ui/togglegroup/toggle-group.directive';
import { LuminaDialogService } from './components/ui/dialog';
import { EditUserDialogComponent } from './components/dialog-test/edit-user.dialog';
import { AddUserDialogComponent } from './components/dialog-test/add-user-dialog.component';
import { LuminaAccordionContentDirective } from './components/ui/accordion/accordion-content.directive';
import { LuminaAccordionDirective } from './components/ui/accordion/accordion.directive';
import { LuminaAccordionItemDirective } from './components/ui/accordion/accordion-item.directive';
import { LuminaAccordionTriggerComponent } from './components/ui/accordion/accordion-trigger.component';
import { LuminaTabsContentDirective } from './components/ui/tabs/tabs-content.directive';
import { LuminaTabsDirective } from './components/ui/tabs/tabs.directive';
import { LuminaTabsListDirective } from './components/ui/tabs/tabs-list.directive';
import { LuminaTabsTriggerDirective } from './components/ui/tabs/tabs-trigger.directive';
import { LuminaTooltipDirective } from './components/ui/tooltip/tooltip.directive';
import { LuminaDropdownMenuCheckboxItemComponent } from './components/ui/dropdown-menu/dropdown-menu-checkbox-item.component';
import { LuminaDropdownMenuContentComponent } from './components/ui/dropdown-menu/dropdown-menu-content.component';
import { LuminaDropdownMenuItemDirective } from './components/ui/dropdown-menu/dropdown-menu-item.directive';
import { LuminaDropdownMenuRadioItemComponent } from './components/ui/dropdown-menu/dropdown-menu-radio-item.component';
import { LuminaDropdownMenuSubTriggerDirective } from './components/ui/dropdown-menu/dropdown-menu-sub-trigger.directive';
import { LuminaDropdownMenuTriggerDirective } from './components/ui/dropdown-menu/dropdown-menu-trigger.directive';
import { LuminaDropdownMenuSeparatorDirective } from './components/ui/dropdown-menu/dropdown-menu-separator.directive';
import { LuminaDropdownMenuLabelDirective } from './components/ui/dropdown-menu/dropdown-menu-label.directive';
import { LuminaPopoverContentComponent } from './components/ui/popover/popover-content.component';
import { LuminaPopoverDirective } from './components/ui/popover/popover.directive';
import { LuminaPopoverCloseDirective } from './components/ui/popover/popover-close.directive';
import { LuminaToastService } from './components/ui/toast/toast.service';
import { LuminaToasterComponent } from './components/ui/toast/toast-toaster.component';
import { LuminaStepperDirective } from './components/ui/stepper/stepper.directive';
import { LuminaStepperItemDirective } from './components/ui/stepper/stepper-item.directive';
import { LuminaStepperTriggerComponent } from './components/ui/stepper/stepper-trigger.component';
import { StaticListComponent } from './components/infinite-scroll-test/static-list.component';
import { OtpPage } from './components/otp-input/otp-input.component';
import {
  LucideChevronDown,
  LucideMoveLeft,
  LucideMoveRight,
  LucideMoveVertical,
} from '@lucide/angular';
import { LuminaToggleItemDirective } from './components/ui/togglegroup/toggle-item.directive';
import {
  LuminaSheetContentComponent,
  LuminaSheetDescriptionDirective,
  LuminaSheetFooterDirective,
  LuminaSheetHeaderDirective,
  LuminaSheetService,
  LuminaSheetTitleDirective,
  LuminaSheetTriggerDirective,
} from './components/ui/sheet';
import { LuminaNavigationMenuDirective } from './components/ui/navigation/navigation-menu.directive';
import { LuminaNavigationMenuTriggerDirective } from './components/ui/navigation/navigation-menu-trigger.directive';
import { LuminaNavigationMenuViewportComponent } from './components/ui/navigation/navigation-menu-viewport.component';
import { LuminaContextMenuContentComponent } from './components/ui/context-menu/context-menu-content.component';
import { LuminaContextMenuTriggerDirective } from './components/ui/context-menu/context-menu-trigger.directive';
import { LuminaContextMenuItemDirective } from './components/ui/context-menu/context-menu-item.directive';
import { LuminaComboboxContentComponent } from './components/ui/combobox/combobox-content.component';
import { LuminaComboboxDirective } from './components/ui/combobox/combobox.directive';
import { LuminaComboboxInputDirective } from './components/ui/combobox/combobox-input.directive';
import { LuminaComboboxItemDirective } from './components/ui/combobox/combobox-item.directive';
import { LuminaComboboxTagComponent } from './components/ui/combobox/combobox-tag.component';
import { CommonModule } from '@angular/common';
import { LuminaDatePickerComponent } from './components/ui/date-picker/date-picker.component';
import { CalendarValue } from './components/ui/date-picker/date-picker.types';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    LuminaButtonDirective,
    LuminaInputDirective,
    LuminaInputGroupComponent,
    LuminaSwitchComponent,
    LuminaSeparatorDirective,
    LuminaRadioGroupComponent,
    LuminaRadioItemDirective,
    LuminaCheckboxComponent,
    LuminaCardDirective,
    LuminaCardContentDirective,
    LuminaCardDescriptionDirective,
    LuminaCardFooterDirective,
    LuminaCardHeaderDirective,
    LuminaCardTitleDirective,
    LuminaSkeletonDirective,
    LuminaTextareaDirective,
    LuminaAspectRatioDirective,
    LuminaBadgeDirective,
    LuminaInputIconDirective,
    LuminaContainerDirective,
    LuminaSpinnerComponent,
    LuminaAvatarComponent,
    LuminaAvatarFallbackDirective,
    LuminaAvatarImageDirective,
    LuminaAlertDescriptionDirective,
    LuminaAlertDirective,
    LuminaAlertTitleDirective,
    LuminaProgressComponent,
    LuminaKbdDirective,
    LuminaFormFieldComponent,
    LuminaFormMessageComponent,
    LuminaLabelDirective,
    LuminaBreadcrumbDirective,
    LuminaBreadcrumbEllipsisDirective,
    LuminaBreadcrumbItemDirective,
    LuminaBreadcrumbLinkDirective,
    LuminaBreadcrumbListDirective,
    LuminaBreadcrumbPageDirective,
    LuminaBreadcrumbSeparatorDirective,
    LuminaScrollAreaDirective,
    LuminaSliderDirective,
    LuminaCollapsibleDirective,
    LuminaToggleGroupDirective,
    AddUserDialogComponent,
    LuminaAccordionContentDirective,
    LuminaAccordionDirective,
    LuminaAccordionItemDirective,
    LuminaAccordionTriggerComponent,
    LuminaTabsContentDirective,
    LuminaTabsDirective,
    LuminaTabsListDirective,
    LuminaTabsTriggerDirective,
    LuminaTooltipDirective,
    LuminaDropdownMenuCheckboxItemComponent,
    LuminaDropdownMenuContentComponent,
    LuminaDropdownMenuItemDirective,
    LuminaDropdownMenuRadioItemComponent,
    LuminaDropdownMenuSubTriggerDirective,
    LuminaDropdownMenuTriggerDirective,
    LuminaDropdownMenuSeparatorDirective,
    LuminaPopoverContentComponent,
    LuminaPopoverDirective,
    LuminaPopoverCloseDirective,
    LuminaToasterComponent,
    LuminaStepperDirective,
    LuminaStepperItemDirective,
    LuminaStepperTriggerComponent,
    StaticListComponent,
    OtpPage,
    LucideMoveLeft,
    LucideMoveRight,
    LucideMoveVertical,
    LuminaToggleItemDirective,
    LuminaSheetContentComponent,
    LuminaSheetDescriptionDirective,
    LuminaSheetFooterDirective,
    LuminaSheetHeaderDirective,
    LuminaSheetTitleDirective,
    LuminaSheetTriggerDirective,
    LuminaNavigationMenuDirective,
    LuminaNavigationMenuViewportComponent,
    LuminaNavigationMenuTriggerDirective,
    LucideChevronDown,
    LuminaContextMenuContentComponent,
    LuminaContextMenuTriggerDirective,
    LuminaContextMenuItemDirective,
    LuminaComboboxContentComponent,
    LuminaComboboxDirective,
    LuminaComboboxInputDirective,
    LuminaComboboxItemDirective,
    LuminaComboboxTagComponent,
    LuminaDatePickerComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected menu = viewChild.required(LuminaNavigationMenuDirective);
  protected readonly title = signal('luminacn-playground');
  isDarkMode = false;
  isAccepted = false;
  selectedPlan = 'free';
  searchQuery = signal('');
  isLoading = signal(false);
  progress = signal(5);
  step = signal(0);
  isAccountValid = signal(true);
  uploadPercentage = signal(1);
  messageControl = new FormControl('');
  emailControl = new FormControl('');
  volumeControl = new FormControl('0');
  otpValue = signal('');
  alignment = signal('');

  users = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Alex Johnson' },
  ];

  onDate(event: CalendarValue) {
    console.log('calendar value:', event);

    if (event.type === 'single') {
      console.log('single:', event.value);
    } else {
      console.log('range:', event.value.start, event.value.end);
    }
  }

  save() {
    this.isLoading.set(true);
    setTimeout(() => {
      this.isLoading.set(false);
      alert('Changes saved!');
    }, 2000);
  }
  private dialog = inject(LuminaDialogService);

  private toast = inject(LuminaToastService);
  private sheet = inject(LuminaSheetService);

  submit() {}

  notify() {
    this.toast.show({ title: 'Global Toast!' });
  }

  open() {
    this.dialog.open(EditUserDialogComponent, {
      data: { name: 'John Doe' },
      size: 'lg',
      variant: 'default',
      persistent: true,
    });
  }
}
