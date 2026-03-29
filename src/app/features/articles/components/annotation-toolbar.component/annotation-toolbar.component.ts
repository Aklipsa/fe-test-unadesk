import { Component, Input, Output, EventEmitter, SecurityContext } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-annotation-toolbar',
  standalone: false,
  templateUrl: './annotation-toolbar.component.html',
  styleUrls: ['./annotation-toolbar.component.sass'],
})
export class AnnotationToolbarComponent {
  @Input() articleId: string = ''; // Обязательно объявите @Input
  @Input() selectedText: string = '';
  @Input() showToolbar: boolean = false;

  @Output() annotationAdded = new EventEmitter<{ color: string; text: string }>();
  @Output() toolbarClosed = new EventEmitter<void>();

  colors = [
    { value: '#ffcccc', label: 'Красный' },
    { value: '#ccffcc', label: 'Зелёный' },
    { value: '#ccccff', label: 'Синий' },
    { value: '#ffffcc', label: 'Жёлтый' },
    { value: '#ffccff', label: 'Розовый' },
    { value: '#ccffff', label: 'Голубой' },
    { value: '#ffcc99', label: 'Оранжевый' },
    { value: '#99ccff', label: 'Светло‑синий' },
    { value: '#ccffcc99', label: 'Лаймовый' },
    { value: '#ff99cc', label: 'Малиновый' },
    { value: '#99ffcc', label: 'Бирюзовый' },
    { value: '#ffff99', label: 'Лимонный' },
  ];

  selectedColor: string = '#ffffcc';
  annotationText: string = '';

  constructor(private sanitizer: DomSanitizer) {}

  onColorSelect(color: string): void {
    this.selectedColor = color;
  }

  private sanitizeInput(input: string): string {
    if (!input) return '';

    // Удаляем HTML‑теги
    const noHtml = input.replace(/<[^>]*>/g, '');

    // Очищаем через Angular DomSanitizer
    const sanitized = this.sanitizer.sanitize(SecurityContext.HTML, noHtml);

    return sanitized || '';
  }

  onAddAnnotation(): void {
    const cleanText = this.sanitizeInput(this.annotationText);

    if (cleanText.trim()) {
      this.annotationAdded.emit({
        color: this.selectedColor,
        text: cleanText,
      });
      this.annotationText = '';
    }
  }

  closeToolbar(): void {
    const selection = window.getSelection();
    if (selection) {
      selection.removeAllRanges();
    }
    this.annotationText = '';
    this.toolbarClosed.emit();
  }
}
