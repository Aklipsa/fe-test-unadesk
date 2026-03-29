import { Component } from '@angular/core';

@Component({
  selector: 'app-info',
  templateUrl: './info.component.html',
  styleUrls: ['./info.component.sass'],
  standalone: false,
})
export class InfoComponent {
  // Данные о программе
  programName = 'Информационное приложение';
  programDescription =
    'Мощное и удобное приложение для создания, редактирования и публикации новостных статей с поддержкой подсветки текста и добавление аннотаций.';

  // Данные о разработчике
  developer = {
    name: 'Арсений Голубев',
    role: 'Frontend‑разработчик',
    experience:
      'Опыт разработки веб‑приложений более 4 лет. Специализируюсь на создании пользовательских интерфейсов с использованием Angular, React.',
    email: 'ars.golubew2013@yandex.ru',
    github: 'github.com/aklipsa',
    initials: 'АГ',
  };

  // Данные для футера
  currentYear = new Date().getFullYear();
  copyrightText = `© ${this.currentYear} Новостное приложение. Все права защищены.`;

  constructor() {}

  ngOnInit(): void {}

  /**
   * Метод для открытия профиля GitHub в новой вкладке
   */
  openGitHub(): void {
    const githubUrl = `https://${this.developer.github}`;
    window.open(githubUrl, '_blank', 'noopener,noreferrer');
  }

  /**
   * Метод для копирования email в буфер обмена
   */
  copyEmail(): void {
    navigator.clipboard
      .writeText(this.developer.email)
      .then(() => {
        this.showNotification('Email скопирован в буфер обмена!');
      })
      .catch((err) => {
        console.error('Ошибка при копировании email:', err);
        this.showNotification('Не удалось скопировать email', true);
      });
  }

  /**
   * Вспомогательный метод для показа уведомлений
   * @param message Текст уведомления
   * @param isError Флаг ошибки (опционально)
   */
  private showNotification(message: string, isError: boolean = false): void {
    // Создаём элемент уведомления
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '12px 20px';
    notification.style.borderRadius = '8px';
    notification.style.zIndex = '10000';
    notification.style.fontSize = '14px';
    notification.style.fontWeight = '500';

    // Стилизуем в зависимости от типа
    if (isError) {
      notification.style.backgroundColor = '#fee2e2';
      notification.style.color = '#dc2626';
      notification.style.border = '1px solid #fecaca';
    } else {
      notification.style.backgroundColor = '#dcfce7';
      notification.style.color = '#166534';
      notification.style.border = '1px solid #bbf7d0';
    }

    document.body.appendChild(notification);

    // Удаляем через 3 секунды
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 3000);
  }
}
