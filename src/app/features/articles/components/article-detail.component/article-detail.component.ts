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

    // Сортируем от конца к началу, чтобы избежать смещения индексов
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

  editArticle(): void {
    this.router.navigate(['/articles', this.article?.id, 'edit']);
  }

  goBack(): void {
    this.router.navigate(['/articles']);
  }
}
