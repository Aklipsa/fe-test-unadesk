import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Article } from '../../models/article.model';
import { ArticleService } from '../../services/article.service';

@Component({
  selector: 'app-articles-list.component',
  standalone: false,
  templateUrl: './articles-list.component.html',
  styleUrl: './articles-list.component.sass',
})
export class ArticlesListComponent implements OnInit {
  articles: Article[] = [];

  constructor(
    private articleService: ArticleService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadArticles();
  }

  loadArticles(): void {
    this.articleService.getArticles().subscribe({
      next: (articles) => {
        this.articles = articles;
      },
      error: (error) => {
        console.error('Ошибка загрузки статей:', error);
      },
    });
  }

  onDeleteArticle(id: string): void {
    this.articleService.deleteArticle(id).subscribe({
      next: () => {
        // Перезагружаем список статей после удаления
        this.loadArticles();
      },
      error: (error) => {
        console.error('Ошибка удаления статьи:', error);
      },
    });
  }

  onCreateNew(): void {
    this.router.navigate(['/articles/new']);
  }

  onViewArticle(id: string): void {
    this.router.navigate(['/articles', id]);
  }
}
