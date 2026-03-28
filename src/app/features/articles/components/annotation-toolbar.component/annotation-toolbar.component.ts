import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-annotation-toolbar',
  standalone: false,
  templateUrl: './annotation-toolbar.component.html',
  styleUrls: ['./annotation-toolbar.component.sass'],
})
export class AnnotationToolbarComponent {
  @Input() articleId: string = ''; // Обязательно объявите @Input
  @Input() selectedText: string = '';
  @Output() annotationAdded = new EventEmitter<{ color: string; text: string }>();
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

  onColorSelect(color: string): void {
    this.selectedColor = color;
  }

  onAddAnnotation(): void {
    if (this.annotationText.trim()) {
      this.annotationAdded.emit({
        color: this.selectedColor,
        text: this.annotationText,
      });
      this.annotationText = '';
    }
  }
}
