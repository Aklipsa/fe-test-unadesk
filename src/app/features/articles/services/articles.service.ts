import { Injectable } from '@angular/core';
import { Article } from '../models/article.model';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {
  private readonly STORAGE_KEY = 'articles';

  /**
   * Получает все статьи из localStorage
   */
  getArticles(): Article[] {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  /**
   * Сохраняет статью в localStorage
   * @param article Статья для сохранения
   */
  saveArticle(article: Article): void {
    const articles = this.getArticles();
    const existingIndex = articles.findIndex(a => a.id === article.id);

    if (existingIndex !== -1) {
      articles[existingIndex] = article;
    } else {
      articles.push(article);
    }

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(articles));
  }

  /**
   * Удаляет статью по ID
   * @param id ID статьи для удаления
   */
  deleteArticle(id: string): void {
    const articles = this.getArticles().filter(article => article.id !== id);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(articles));
  }

  /**
   * Генерирует уникальный ID
   */
  generateId(): string {
    return Math.random().toString(36).substring(2, 15);
  }
}
