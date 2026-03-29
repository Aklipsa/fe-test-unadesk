import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ArticlesModule } from './features/articles/articles.module';
import { ArticlesRoutingModule } from './features/articles/articles-routing.module';
import { HomeComponent } from './pages/home/home.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { InfoComponent } from './pages/info/info.component';

@NgModule({
  declarations: [AppComponent, NavbarComponent, HomeComponent, InfoComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    // Feature
    ArticlesModule,
    ArticlesRoutingModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
