import { Component, Input, Output, EventEmitter, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { Annotation } from '../../models/annotation.model';

@Component({
  selector: 'app-annotation-highlight',
  templateUrl: './annotation-highlight.component.html',
  styleUrls: ['./annotation-highlight.component.sass'],
  standalone: false
})
export class AnnotationHighlightComponent implements AfterViewInit {
  @Input() text: string = '';
  @Input() annotations: Annotation[] = [];
  @Output() annotationCreated = new EventEmitter<{ start: number; end: number; comment: string; color: string }>();
  @Output() annotationClicked = new EventEmitter<Annotation>();

  @ViewChild('textContainer') textContainer!: ElementRef<HTMLElement>;

  // Свойства для модального окна аннотации
  selectedText: string = '';
  selectionStart: number = -1;
  selectionEnd: number = -1;
  comment: string = ''; // Добавлено: свойство для комментария
  selectedColor: string = '#ffff00'; // Добавлено: выбранный цвет подсветки

  // Доступные цвета для аннотаций
  colors: string[] = ['#ffff00', '#ff9999', '#99ff99', '#9999ff', '#ffcc99'];

  ngAfterViewInit(): void {
    this.applyAnnotations();
  }

  onMouseUp(): void {
    const selection = window.getSelection();
    if (selection && selection.toString().trim()) {
      const range = selection.getRangeAt(0);
      const preSelectionRange = range.cloneRange();
      preSelectionRange.selectNodeContents(this.textContainer.nativeElement);
      preSelectionRange.setEnd(range.startContainer, range.startOffset);

      this.selectionStart = preSelectionRange.toString().length;
      this.selectionEnd = this.selectionStart + selection.toString().length;
      this.selectedText = selection.toString();
    }
  }

  createAnnotation(): void {
    if (this.selectionStart !== -1 && this.selectionEnd !== -1) {
      this.annotationCreated.emit({
        start: this.selectionStart,
        end: this.selectionEnd,
        comment: this.comment,
        color: this.selectedColor
      });
      this.clearSelection();
    }
  }

  clearSelection(): void {
    window.getSelection()?.removeAllRanges();
    this.selectedText = '';
    this.selectionStart = -1;
    this.selectionEnd = -1;
    this.comment = ''; // Сброс комментария
    this.selectedColor = '#ffff00'; // Сброс цвета
  }

  private applyAnnotations(): void {
    if (!this.textContainer) return;

    const container = this.textContainer.nativeElement;
    container.innerHTML = '';

    // Разбиваем текст на части с аннотациями
    let currentPosition = 0;
    const sortedAnnotations = [...this.annotations].sort((a, b) => a.startOffset - b.startOffset);

    sortedAnnotations.forEach(annotation => {
      // Текст до аннотации
      if (annotation.startOffset > currentPosition) {
        const textBefore = this.text.substring(currentPosition, annotation.startOffset);
        container.appendChild(document.createTextNode(textBefore));
      }

      // Создаём элемент аннотации
      const span = document.createElement('span');
      span.textContent = annotation.text;
      span.style.backgroundColor = annotation.color;
      span.style.cursor = 'pointer';
      span.title = annotation.comment;
      span.addEventListener('click', () => this.annotationClicked.emit(annotation));
      container.appendChild(span);

      currentPosition = annotation.end;
    });

    // Оставшийся текст после последней аннотации
    if (currentPosition < this.text.length) {
      container.appendChild(document.createTextNode(this.text.substring(currentPosition)));
    }
  }
}
