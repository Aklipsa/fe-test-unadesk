import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ArticleListComponent } from './components/article-list/article-list.component';
import { ArticleEditorComponent } from './components/article-editor/article-editor.component';
import { AnnotationHighlightComponent } from './components/annotation-highlight/annotation-highlight.component';
import { ArticleService } from './services/articles.service';
import { AnnotationService } from './services/annotation.service';

@NgModule({
  declarations: [
    ArticleListComponent,
    ArticleEditorComponent,
    AnnotationHighlightComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  providers: [ArticleService, AnnotationService],
  exports: [
    ArticleListComponent
  ]
})
export class ArticlesModule {}