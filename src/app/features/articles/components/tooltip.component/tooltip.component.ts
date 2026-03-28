import { Component, Input, HostListener, ElementRef } from '@angular/core';

@Component({
  selector: 'app-annotation-tooltip',
  templateUrl: 'tooltip.component.html',
  styleUrl: 'tooltip.component.sass',

  standalone: false,
})
export class TooltipComponent {
  @Input() text: string = '';
  @Input() isVisible: boolean = false;
  @Input() position: { left: number; top: number } = { left: 0, top: 0 };

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.isVisible = true;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.isVisible = false;
  }
}
