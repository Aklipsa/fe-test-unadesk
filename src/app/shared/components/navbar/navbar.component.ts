import { Component } from '@angular/core';

@Component({
  selector: 'atg-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.sass',
  standalone: false,
})
export class NavbarComponent {
  public isMenuOpen = false;

  public name = 'Frontend Test UnaDesk';

  public menuItems = [
    { label: 'Главная', route: 'home' },
    { label: 'Новостная лента', route: 'articles' },
    { label: 'О программе', route: 'info' },
  ];

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
