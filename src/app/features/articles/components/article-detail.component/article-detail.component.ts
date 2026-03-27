import { Component, OnInit, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Article } from '../../models/article.model';
import { ArticleService } from '../../services/article.service';
import { Annotation } from '../../models/annotation.model';

export function getDomPositionFromTextPosition(
  container: HTMLElement,
  textPosition: number,
  originalText: string,
): number {
  let currentTextLength = 0;

  function traverse(node: Node): number | null {
    if (node.nodeType === Node.TEXT_NODE) {
      const textLength = node.textContent?.length || 0;
      if (currentTextLength + textLength >= textPosition) {
        return textPosition - currentTextLength;
      }
      currentTextLength += textLength;
    } else if (node.hasChildNodes()) {
      for (let i = 0; i < node.childNodes.length; i++) {
        const result = traverse(node.childNodes[i]);
        if (result !== null) return result;
      }
    }
    return null;
  }

  const result = traverse(container);
  return result !== null ? result : originalText.length;
}

@Component({
  selector: 'app-article-detail',
  templateUrl: './article-detail.component.html',
  styleUrls: ['./article-detail.component.sass'],
  standalone: false,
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

    // Сортируем аннотации от конца к началу — чтобы индексы не сбивались при вставке HTML
    const sortedAnnotations = [...this.article.annotations].sort(
      (a, b) => b.startOffset - a.startOffset,
    );

    sortedAnnotations.forEach((annotation) => {
      if (this.isValidAnnotation(annotation, originalText)) {
        const startTag = `<span
        class="highlighted-annotation"
        data-annotation-id="${annotation.id}"
        style="background-color: ${annotation.color};"
        title="${annotation.text}"
      >`;
        const endTag = '</span>';

        // Вставляем теги вокруг выделенного фрагмента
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

    // Устанавливаем итоговый HTML в контейнер
    container.innerHTML = resultHtml;
  }

  isValidAnnotation(annotation: Annotation, articleContent: string): boolean {
    return (
      annotation.startOffset >= 0 &&
      annotation.endOffset <= articleContent.length &&
      annotation.startOffset < annotation.endOffset
    );
  }

  onTextSelected(range: { start: number; end: number; text: string; articleId: string }): void {
    this.selectedRange = range;
  }

  onAnnotationAdded(annotationData: { text: string; color: string }): void {
    if (this.article && this.selectedRange) {
      const { start, end } = this.selectedRange;
      if (start >= 0 && end <= this.article.content.length && start < end) {
        this.articleService.addAnnotation(this.selectedRange.articleId, {
          text: annotationData.text,
          color: annotationData.color,
          startOffset: start,
          endOffset: end,
        });
        // Перерисовываем после добавления аннотации
        setTimeout(() => this.renderAnnotations(), 0);
        this.selectedRange = null;
      } else {
        console.warn('Некорректные индексы аннотации:', start, end);
      }
    }
  }

  editArticle(): void {
    this.router.navigate(['/articles', this.article?.id, 'edit']);
  }

  goBack(): void {
    this.router.navigate(['/articles']);
  }
}
