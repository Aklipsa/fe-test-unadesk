import { Component, Input, Output, EventEmitter, HostBinding } from '@angular/core';

@Component({
  selector: 'app-tooltip',
  standalone: false,
  template: `
    <div class="tooltip__content" [style.background-color]="color">
      {{ text }}
    </div>
  `,
  styleUrls: ['./tooltip.component.sass'],
})
export class TooltipComponent {
  @Input() text: string = '';
  @Input() color: string = '#ffff00';
  @Output() close = new EventEmitter<void>();

  @HostBinding('class.tooltip--visible') isVisible = false;

  show(): void {
    this.isVisible = true;
  }

  hide(): void {
    this.isVisible = false;
  }
}
