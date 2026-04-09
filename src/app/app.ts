import { Component, signal } from '@angular/core';
import { LuminaButtonDirective } from './components/ui/button/button.directive';
import { LuminaInputDirective } from './components/ui/input/input.directive';
import { LuminaInputGroupComponent } from './components/ui/input/input-group.component';
import { LuminaSwitchComponent } from './components/ui/switch/switch.component';
import { FormsModule } from '@angular/forms';
import { LuminaSeparatorComponent } from './components/ui/separator/separator.component';
import {
  LuminaRadioGroupComponent,
  LuminaRadioItemComponent,
} from './components/ui/radio/radio.component';
import { LuminaBadgeComponent } from './components/ui/badge/badge.component';
import { LuminaCheckboxComponent } from './components/ui/checkbox/checkbox.component';
import {
  LuminaCardComponent,
  LuminaCardContentComponent,
  LuminaCardDescriptionComponent,
  LuminaCardFooterComponent,
  LuminaCardHeaderComponent,
  LuminaCardTitleComponent,
} from './components/ui/card/card.component';
import { LuminaSkeletonComponent } from './components/ui/skeleton/skeleton.component';

@Component({
  selector: 'app-root',
  imports: [
    FormsModule,
    LuminaButtonDirective,
    LuminaInputDirective,
    LuminaInputGroupComponent,
    LuminaSwitchComponent,
    LuminaSeparatorComponent,
    LuminaRadioGroupComponent,
    LuminaRadioItemComponent,
    LuminaBadgeComponent,
    LuminaCheckboxComponent,
    LuminaCardComponent,
    LuminaCardHeaderComponent,
    LuminaCardTitleComponent,
    LuminaCardDescriptionComponent,
    LuminaCardContentComponent,
    LuminaCardFooterComponent,
    LuminaSkeletonComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('luminacn-playground');
  isDarkMode = false;
  isAccepted = false;
  selectedPlan = 'free';
}
