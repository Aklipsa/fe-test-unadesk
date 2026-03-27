import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ArticlesListComponent } from './components/articles-list.component/articles-list.component';
import { RouterModule } from '@angular/router';
import { StorageService } from '../../core/services/storage.service';
import { AnnotationToolbarComponent } from './components/annotation-toolbar.component/annotation-toolbar.component';
import { ArticleDetailComponent } from './components/article-detail.component/article-detail.component';
import { ArticleEditComponent } from './components/article-edit.component/article-edit.component';
import { TooltipComponent } from './components/tooltip.component/tooltip.component';
import { HighlightDirective } from './directives/highlight.directive';
import { ArticleService } from './services/article.service';

@NgModule({
  declarations: [
    ArticlesListComponent,
    ArticleDetailComponent,
    ArticleEditComponent,
    AnnotationToolbarComponent,
    TooltipComponent,
    HighlightDirective,
  ],
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterModule],
  providers: [StorageService, ArticleService],
  exports: [ArticlesListComponent, ArticleDetailComponent, ArticleEditComponent],
})
export class ArticlesModule {}
