// Этот файл требуется karma.conf.js и загружает рекурсивно все .spec и фреймворк‑файлы
import { getTestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';

declare const require: {
  context(
    path: string,
    deep?: boolean,
    filter?: RegExp,
  ): {
    keys(): string[];
    <T>(id: string): T;
  };
};

// Инициализация тестовой среды
getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
