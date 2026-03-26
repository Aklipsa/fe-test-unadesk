import { Component, OnInit } from '@angular/core';
import { Article } from '../../models/article.model';
import { Annotation } from '../../models/annotation.model';
import { ArticleService } from '../../services/articles.service';
import { AnnotationService } from '../../services/annotation.service';

@Component({
  selector: 'app-article-list',
  templateUrl: './article-list.component.html',
  styleUrls: ['./article-list.component.sass'],
  standalone: false
})
export class ArticleListComponent implements OnInit {
  articles: Article[] = [];
  selectedArticle: Article | null = null;
  editingArticle: Article | null = null;
  annotations: Annotation[] = [];

  constructor(
    private articleService: ArticleService,
    private annotationService: AnnotationService,
  ) {}

  ngOnInit(): void {
    this.loadArticles();
  }

  loadArticles(): void {
    this.articles = this.articleService.getArticles();
  }

  selectArticle(article: Article): void {
    this.selectedArticle = article;
    this.annotations = this.annotationService.getAnnotationsByArticle(article.id);
  }

  startEditing(article?: Article): void {
    if (article) {
      this.editingArticle = { ...article };
    } else {
      this.editingArticle = {
        id: this.articleService.generateId(),
        title: '',
        content: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    }
  }

  saveArticle(article: Article): void {
    this.articleService.saveArticle(article);
    this.editingArticle = null;
    this.loadArticles();
    if (!this.selectedArticle || this.selectedArticle.id === article.id) {
      this.selectArticle(article);
    }
  }

  deleteArticle(id: string): void {
    if (confirm('Вы уверены, что хотите удалить эту статью?')) {
      this.articleService.deleteArticle(id);
      this.loadArticles();
      if (this.selectedArticle?.id === id) {
        this.selectedArticle = null;
      }
    }
  }

  cancelEditing(): void {
    this.editingArticle = null;
  }

  createAnnotation(annotationData: { start: number; end: number; comment: string }): void {
    const annotation: Annotation = {
      id: this.annotationService.generateId(),
      articleId: this.selectedArticle!.id,
      startOffset: annotationData.start,
      end: annotationData.end,
      text: this.selectedArticle!.content.substring(annotationData.start, annotationData.end),
      comment: annotationData.comment,
      color: '#ffff00', // жёлтый по умолчанию
      createdAt: new Date(),
    };
    this.annotationService.saveAnnotation(annotation);
    this.annotations = this.annotationService.getAnnotationsByArticle(this.selectedArticle!.id);
  }

  deleteAnnotation(id: string): void {
    if (confirm('Вы уверены, что хотите удалить эту аннотацию?')) {
      this.annotationService.deleteAnnotation(id);
      this.annotations = this.annotationService.getAnnotationsByArticle(this.selectedArticle!.id);
    }
  }
}
