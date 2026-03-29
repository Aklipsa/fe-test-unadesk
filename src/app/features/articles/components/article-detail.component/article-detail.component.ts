import {
  Component,
  OnInit,
  ElementRef,
  ViewChild,
  AfterViewChecked,
  ViewEncapsulation,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Article } from '../../models/article.model';
import { ArticleService } from '../../services/article.service';
import { Annotation } from '../../models/annotation.model';

@Component({
  selector: 'app-article-detail',
  templateUrl: './article-detail.component.html',
  styleUrls: ['./article-detail.component.sass'],
  standalone: false,
  encapsulation: ViewEncapsulation.None, // отключаем инкапсуляцию
})
export class ArticleDetailComponent implements OnInit, AfterViewChecked {
  @ViewChild('contentContainer', { static: false }) contentContainer!: ElementRef<HTMLElement>;
  article: Article | undefined;
  selectedRange: { start: number; end: number; text: string; articleId: string } | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private articleService: ArticleService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.article = this.articleService.getArticleById(id);
      if (this.article) {
        setTimeout(() => this.renderAnnotations(), 0);
      }
    }
  }

  ngAfterViewChecked(): void {
    // Перерисовываем аннотации после любых изменений DOM
    if (this.article && this.contentContainer) {
      this.renderAnnotations();
    }
  }

  renderAnnotations(): void {
    if (!this.article || !this.contentContainer) return;

    const container = this.contentContainer.nativeElement;
    const originalText = this.article.content;
    let resultHtml = originalText;
    // Сортируем от конца к началу, чтобы избежать смещения индексов
    const sortedAnnotations = [...this.article.annotations].sort(
      (a, b) => b.startOffset - a.startOffset,
    );

    sortedAnnotations.forEach((annotation) => {
      if (this.isValidAnnotation(annotation, originalText)) {
        const startTag = `<span
          class="highlighted-annotation"
          data-annotation-id="${annotation.id}"
          data-annotation-text="${annotation.text}"
          style="background-color: ${annotation.color}; position: relative; padding: 2px 5px; border-radius: 4px;"
        >`;
        const endTag = '</span>';

        resultHtml =
          resultHtml.substring(0, annotation.endOffset) +
          endTag +
          resultHtml.substring(annotation.endOffset);
        resultHtml =
          resultHtml.substring(0, annotation.startOffset) +
          startTag +
          resultHtml.substring(annotation.startOffset);
      }
    });

    container.innerHTML = resultHtml;
  }

  isValidAnnotation(annotation: Annotation, articleContent: string): boolean {
    return (
      annotation.startOffset >= 0 &&
      annotation.endOffset <= articleContent.length &&
      annotation.startOffset < annotation.endOffset &&
      annotation.text.length > 0
    );
  }

  onTextSelected(rangeData: { start: number; end: number; text: string; articleId: string }): void {
    this.selectedRange = {
      start: rangeData.start,
      end: rangeData.end,
      text: rangeData.text,
      articleId: rangeData.articleId,
    };
  }

  onAnnotationAdded(annotationData: { text: string; color: string }): void {
    if (this.article && this.selectedRange) {
      console.log('this.selectedRange', this.selectedRange);

      const { start, end, text } = this.selectedRange;
      if (
        this.isValidAnnotation(
          { startOffset: start, endOffset: end, text, color: annotationData.color } as Annotation,
          this.article.content,
        )
      ) {
        this.articleService.addAnnotation(this.selectedRange.articleId, {
          text: annotationData.text,
          color: annotationData.color,
          startOffset: start,
          endOffset: end,
        });
        setTimeout(() => this.renderAnnotations(), 0);
        this.selectedRange = null;
      } else {
        console.warn('Некорректные индексы или пустой текст аннотации:', start, end, text);
      }
    }
  }

  onDeleteAnnotations() {
    this.articleService.deleteAnnotationsByArticleId(this.article!.id);
    setTimeout(() => this.renderAnnotations(), 0);
    this.selectedRange = null;
  }

  onToolbarClosed(): void {
    this.selectedRange = null;
    const selection = window.getSelection();
    if (selection) {
      selection.removeAllRanges(); // Убираем визуальное выделение
    }
    console.log('Панель аннотаций закрыта, выделение очищено');
  }

  // Новый метод для обработки отмены выделения извне
  clearSelection(): void {
    this.onToolbarClosed();
  }

  editArticle(): void {
    this.router.navigate(['/articles', this.article?.id, 'edit']);
  }

  goBack(): void {
    this.router.navigate(['/articles']);
  }
}
