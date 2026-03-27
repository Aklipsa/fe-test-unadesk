import { Directive, ElementRef, HostListener, Output, EventEmitter, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: false,
})
export class HighlightDirective {
  @Input() articleId!: string;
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
    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);
    const container = this.el.nativeElement;

    // Получаем исходный текст статьи
    const originalText = container.textContent || '';

    // Рассчитываем позицию начала выделения
    const startContainer = range.startContainer;
    const startOffset = range.startOffset;

    let startPos = 0;
    if (startContainer === container.firstChild) {
      startPos = startOffset;
    } else {
      // Если выделение в дочернем узле (например, в <span>), пересчитываем
      startPos = this.calculatePositionInOriginalText(startContainer, startOffset, originalText);
    }

    // Аналогично для конца выделения
    const endContainer = range.endContainer;
    const endOffset = range.endOffset;
    let endPos = startPos + range.toString().length;
    if (endContainer !== startContainer) {
      endPos = this.calculatePositionInOriginalText(endContainer, endOffset, originalText);
    }

    this.textSelected.emit({
      start: startPos,
      end: endPos,
      text: range.toString(),
      articleId: this.articleId,
    });

    selection.removeAllRanges();
  }

  private calculatePositionInOriginalText(
    node: Node,
    offset: number,
    originalText: string,
  ): number {
    let pos = 0;
    let currentNode: Node | null = this.el.nativeElement.firstChild;

    while (currentNode && currentNode !== node) {
      if (currentNode.nodeType === Node.TEXT_NODE) {
        pos += currentNode.textContent?.length || 0;
      } else if (currentNode.hasChildNodes()) {
        // Рекурсивно обходим дочерние узлы
        pos += this.getTextLengthRecursive(currentNode);
      }
      currentNode = currentNode.nextSibling;
    }

    if (node.nodeType === Node.TEXT_NODE) {
      pos += offset;
    }
    return pos;
  }

  private getTextLengthRecursive(node: Node): number {
    if (node.nodeType === Node.TEXT_NODE) {
      return node.textContent?.length || 0;
    }
    let length = 0;
    node.childNodes.forEach((child) => {
      length += this.getTextLengthRecursive(child);
    });
    return length;
  }
}
