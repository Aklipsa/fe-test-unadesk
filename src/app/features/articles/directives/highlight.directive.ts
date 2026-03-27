import { Directive, ElementRef, HostListener, Output, EventEmitter, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: false,
})
export class HighlightDirective {
  @Input() articleId: string = '';
  @Output() textSelected = new EventEmitter<{
    start: number;
    end: number;
    text: string;
    articleId: string;
  }>();

  constructor(private el: ElementRef) {}

  @HostListener('mouseup')
  onMouseUp(): void {
    const selection = window.getSelection();
    if (selection && selection.toString().trim()) {
      const selectedText = selection.toString();
      const container = this.el.nativeElement;
      const originalText = container.textContent || '';

      // Находим позицию выделенного текста в исходном тексте
      const startIndex = originalText.indexOf(selectedText);
      if (startIndex !== -1) {
        this.textSelected.emit({
          start: startIndex,
          end: startIndex + selectedText.length,
          text: selectedText,
          articleId: this.articleId,
        });
      }

      selection.removeAllRanges();
    }
  }
}
