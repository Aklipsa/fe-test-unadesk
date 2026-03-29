import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Article } from '../../features/articles/models/article.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.sass'],
  standalone: false,
})
export class HomeComponent {
  articles: Article[] = [];
  loading = false;

  constructor(private router: Router) {}

  goToList(): void {
    this.router.navigate(['/articles']);
  }
}
