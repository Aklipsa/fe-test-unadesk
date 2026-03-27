import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ArticleDetailComponent } from './components/article-detail.component/article-detail.component';
import { ArticleEditComponent } from './components/article-edit.component/article-edit.component';
import { ArticlesListComponent } from './components/articles-list.component/articles-list.component';

const routes: Routes = [
  {
    path: 'articles',
    children: [
      { path: '', component: ArticlesListComponent },
      { path: 'new', component: ArticleEditComponent },
      {
        path: ':id',
        children: [
          { path: '', component: ArticleDetailComponent },
          { path: 'edit', component: ArticleEditComponent },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ArticlesRoutingModule {}
