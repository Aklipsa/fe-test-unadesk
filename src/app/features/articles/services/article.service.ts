import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { StorageService } from '../../../core/services/storage.service';
import { Article } from '../models/article.model';
import { Annotation } from '../models/annotation.model';
import { generateRandomColor, generateSecureUUID } from '../../../shared/utils/helper.utils';

@Injectable({
  providedIn: 'root',
})
export class ArticleService {
  private articles: Article[] = [];
  private articlesSubject = new BehaviorSubject<Article[]>([]);
  private storageKey = 'news-articles';

  constructor(private storageService: StorageService) {
    this.loadArticles();
  }

  private loadArticles(): void {
    const saved = this.storageService.load<Article[]>(this.storageKey);
    if (saved) {
      this.articles = saved;
    } else {
      // Инициализация тестовыми данными
      this.articles = [
        {
          id: generateSecureUUID(),
          title: 'Первая новость',
          color: generateRandomColor(),
          content: 'Это содержание первой новости с возможностью аннотирования.',
          createdAt: new Date(),
          updatedAt: new Date(),
          annotations: [],
        },
      ];
      this.saveArticles();
    }
    this.articlesSubject.next([...this.articles]);
  }

  private saveArticles(): void {
    this.storageService.save(this.storageKey, this.articles);
    this.articlesSubject.next([...this.articles]);
  }

  getArticles(): Observable<Article[]> {
    return this.articlesSubject.asObservable();
  }

  getArticleById(id: string): Article | undefined {
    return this.articles.find((article) => article.id === id);
  }

  createArticle(title: string, content: string): void {
    const newArticle: Article = {
      id: generateSecureUUID(),
      title,
      color: generateRandomColor(),
      content,
      createdAt: new Date(),
      updatedAt: new Date(),
      annotations: [],
    };
    this.articles.unshift(newArticle);
    this.saveArticles();
  }

  updateArticle(id: string, title: string, content: string): void {
    const article = this.getArticleById(id);
    if (article) {
      article.title = title;
      article.content = content;
      article.updatedAt = new Date();
      this.saveArticles();
    }
  }

  deleteAnnotationsByArticleId(id: string): void {
    const article = this.getArticleById(id);
    if (article) {
      article.annotations = [],
      article.updatedAt = new Date();
      this.saveArticles();
    }
  }

  deleteArticle(articleId: string): Observable<void> {
    const index = this.articles.findIndex(article => article.id === articleId);

    if (index === -1) {
      console.warn(`Статья с ID ${articleId} не найдена`);
      return of(undefined); // Возвращаем Observable с undefined, если статья не найдена
    }

    // Удаляем статью из массива
    this.articles.splice(index, 1);

    // Сохраняем обновлённый массив в хранилище
    this.saveArticles();

    console.log(`Статья с ID ${articleId} успешно удалена`);
    return of(undefined);
  }

  addAnnotation(articleId: string, annotation: Omit<Annotation, 'id'>): void {
    const article = this.getArticleById(articleId);
    if (article) {
      const newAnnotation: Annotation = {
        ...annotation,
        id: generateSecureUUID(),
      };
      article.annotations.push(newAnnotation);
      article.updatedAt = new Date();
      this.saveArticles();
    }
  }

  updateAnnotation(articleId: string, annotationId: string, updated: Partial<Annotation>): void {
    const article = this.getArticleById(articleId);
    if (article) {
      const annotation = article.annotations.find((a) => a.id === annotationId);
      if (annotation) {
        Object.assign(annotation, updated);
        article.updatedAt = new Date();
        this.saveArticles();
      }
    }
  }

  deleteAnnotation(articleId: string, annotationId: string): void {
    const article = this.getArticleById(articleId);
    if (article) {
      article.annotations = article.annotations.filter((a) => a.id !== annotationId);
      article.updatedAt = new Date();
      this.saveArticles();
    }
  }
}
