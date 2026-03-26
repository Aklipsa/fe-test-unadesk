import { Injectable } from '@angular/core';
import { Annotation } from '../models/annotation.model';

@Injectable({
  providedIn: 'root'
})
export class AnnotationService {
  private readonly STORAGE_KEY = 'annotations';

  /**
   * Получает аннотации для конкретной статьи
   * @param articleId ID статьи
   */
  getAnnotationsByArticle(articleId: string): Annotation[] {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    const annotations: Annotation[] = stored ? JSON.parse(stored) : [];
    return annotations.filter(ann => ann.articleId === articleId);
  }

  /**
   * Сохраняет аннотацию в localStorage
   * @param annotation Аннотация для сохранения
   */
  saveAnnotation(annotation: Annotation): void {
    const annotations = this.getAllAnnotations();
    const existingIndex = annotations.findIndex(a => a.id === annotation.id);

    if (existingIndex !== -1) {
      annotations[existingIndex] = annotation;
    } else {
      annotations.push(annotation);
    }

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(annotations));
  }

  /**
   * Удаляет аннотацию по ID
   * @param id ID аннотации для удаления
   */
  deleteAnnotation(id: string): void {
    const annotations = this.getAllAnnotations().filter(ann => ann.id !== id);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(annotations));
  }

  /**
   * Вспомогательный метод для получения всех аннотаций
   */
  private getAllAnnotations(): Annotation[] {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  /**
   * Генерирует уникальный ID для аннотации
   */
  generateId(): string {
    return Math.random().toString(36).substring(2, 15);
  }
}
