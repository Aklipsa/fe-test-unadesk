import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  /**
   * Безопасное получение данных из localStorage с обработкой ошибок
   * @param key Ключ для получения данных
   * @returns Парсированные данные или null при ошибке
   */
  get<T>(key: string): T | null {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }

  /**
   * Безопасное сохранение данных в localStorage с обработкой ошибок
   * @param key Ключ для сохранения данных
   * @param data Данные для сохранения
   */
  set(key: string, data: any): void {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  }

  /**
   * Удаление данных из localStorage
   * @param key Ключ для удаления данных
   */
  remove(key: string): void {
    localStorage.removeItem(key);
  }
}
