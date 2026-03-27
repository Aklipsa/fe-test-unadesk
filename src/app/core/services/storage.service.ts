import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  save<T>(key: string, data: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('LocalStorage save error:', error);
      alert('Не удалось сохранить данные. Проверьте настройки браузера.');
    }
  }

  load<T>(key: string): T | null {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('LocalStorage load error:', error);
      return null;
    }
  }

  remove(key: string): void {
    localStorage.removeItem(key);
  }
}
