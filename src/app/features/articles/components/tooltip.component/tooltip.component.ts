import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tooltip',
  standalone: false,
  templateUrl: './tooltip.component.html',
  styleUrls: ['./tooltip.component.sass'],
})
export class TooltipComponent {
  @Input() text: string = '';
  @Input() position: 'top' | 'bottom' | 'left' | 'right' = 'top';
  visible: boolean = false;

  show(): void {
    this.visible = true;
  }

  hide(): void {
    this.visible = false;
  }
}
