import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Article } from '../../models/article.model';

@Component({
  selector: 'app-article-editor',
  templateUrl: './article-editor.component.html',
  styleUrls: ['./article-editor.component.sass'],
  standalone: false
})
export class ArticleEditorComponent {
    
  @Input() article: Article = {
    id: '',
    title: '',
    content: '',
    createdAt: new Date(),
    updatedAt: new Date()
  };

  @Output() save = new EventEmitter<Article>();

  @Output() cancel = new EventEmitter<void>();

  onSave(): void {
    this.save.emit({
      ...this.article,
      updatedAt: new Date()
    });
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
