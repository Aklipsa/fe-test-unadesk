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
    this.articleService.getArticles().subscribe((articles) => {
      this.articles = articles.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    });
  }

  onCreateNew(): void {
    this.router.navigate(['/articles/new']);
  }

  onViewArticle(id: string): void {
    this.router.navigate(['/articles', id]);
  }
}
