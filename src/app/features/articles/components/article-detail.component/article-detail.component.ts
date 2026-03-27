import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Article } from '../../models/article.model';
import { ArticleService } from '../../services/article.service';

@Component({
  selector: 'app-article-detail',
  standalone: false,
  templateUrl: './article-detail.component.html',
  styleUrls: ['./article-detail.component.sass'],
})
export class ArticleDetailComponent implements OnInit {
  article: Article | undefined;
  selectedText: string = '';
  selectionStart: number = 0;
  selectionEnd: number = 0;

  tooltipText: string = '';
  tooltipVisible: boolean = false;
  tooltipTimeout: any;

  constructor(
    private articleService: ArticleService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.article = this.articleService.getArticleById(id);
    }
  }

  onTextSelected(event: { text: string; start: number; end: number; articleId: string }): void {
    this.selectedText = event.text;
    this.selectionStart = event.start;
    this.selectionEnd = event.end;
  }

  onAnnotationAdded(color: string, text: string): void {
    if (this.article) {
      this.articleService.addAnnotation(this.article.id, {
        text,
        color,
        startOffset: this.selectionStart,
        endOffset: this.selectionEnd,
      });
      this.selectedText = '';
    }
  }

  onEdit(): void {
    if (this.article) {
      this.router.navigate(['/articles', this.article.id, 'edit']);
    }
  }

  onBack(): void {
    this.router.navigate(['/articles']);
  }

  showTooltip(text: string, event: MouseEvent): void {
    this.tooltipText = text;
    this.tooltipVisible = true;

    // Позиционируем tooltip рядом с курсором
    const tooltipEl = document.querySelector('.tooltip') as HTMLElement;
    if (tooltipEl) {
      tooltipEl.style.left = `${event.pageX}px`;
      tooltipEl.style.top = `${event.pageY}px`;
    }
  }

  hideTooltip(): void {
    this.tooltipVisible = false;
    this.tooltipText = '';
  }
}
