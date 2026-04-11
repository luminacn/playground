import { Component } from '@angular/core';
import { LucideX } from '@lucide/angular';

@Component({
  selector: 'app',
  standalone: true,
  template: '<svg LucideX></svg>',
  imports: [LucideX],
})
export class App {}
