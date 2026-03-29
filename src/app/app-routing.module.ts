import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ArticlesListComponent } from './features/articles/components/articles-list.component/articles-list.component';
import { ArticleEditComponent } from './features/articles/components/article-edit.component/article-edit.component';
import { ArticleDetailComponent } from './features/articles/components/article-detail.component/article-detail.component';
import { HomeComponent } from './shared/components/home/home.component';
import { InfoComponent } from './shared/components/info/info.component';

const routes: Routes = [
  { path: '', redirectTo: '/articles', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'info', component: InfoComponent },
  { path: 'articles', component: ArticlesListComponent },
  { path: 'articles/new', component: ArticleEditComponent },
  { path: 'articles/:id', component: ArticleDetailComponent },
  { path: 'articles/:id/edit', component: ArticleEditComponent },
  { path: '**', redirectTo: '/articles' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
