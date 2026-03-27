import { Directive, ElementRef, HostListener, Output, EventEmitter, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: false
})
export class HighlightDirective {
  @Input() articleId: string = '';
  @Output() textSelected = new EventEmitter<{
    text: string;
    start: number;
    end: number;
    articleId: string;
  }>();

  constructor(private el: ElementRef) {}

  @HostListener('mouseup')
  onMouseUp(): void {
    const selection = window.getSelection();

    if (selection && selection.toString().trim()) {
      const range = selection.getRangeAt(0);
      const container = this.el.nativeElement;

      // Находим позицию выделения относительно начала текста
      const preSelectionRange = range.cloneRange();
      preSelectionRange.selectNodeContents(container);
      preSelectionRange.setEnd(range.startContainer, range.startOffset);

      const start = preSelectionRange.toString().length;
      const end = start + selection.toString().length;

      this.textSelected.emit({
        text: selection.toString(),
        start,
        end,
        articleId: this.articleId,
      });

      selection.removeAllRanges();
    }
  }
}
