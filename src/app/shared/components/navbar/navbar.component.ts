import { Component } from '@angular/core';

@Component({
  selector: 'atg-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.sass',
  standalone: false,
})
export class NavbarComponent {
  public isMenuOpen = false;

  public name = 'FE Test UnaDesk';

  public menuItems = [
    { label: 'Главная', route: 'main' },
    { label: 'Статьи CRUD', route: 'article-list' },
    { label: 'О программе', route: 'info' },
  ];

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
