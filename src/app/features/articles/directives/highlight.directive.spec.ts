import { Component, DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HighlightDirective } from './highlight.directive';

// Компонент‑обёртка для тестирования директивы
@Component({
  template: `
    <div appHighlight [articleId]="'123'" #highlight>Это тестовый текст для выделения.</div>
  `,
  standalone: false,
})
class TestComponent {}

describe('HighlightDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;
  let directiveElement: DebugElement;
  let directiveInstance: HighlightDirective;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HighlightDirective, TestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    directiveElement = fixture.debugElement.query(By.directive(HighlightDirective));
    directiveInstance = directiveElement.injector.get(HighlightDirective);
    fixture.detectChanges();
  });

  it('Создание', () => {
    expect(directiveInstance).toBeTruthy();
  });

  it('Проверка наличия articleId', () => {
    expect(directiveInstance.articleId).toBe('123');
  });

  function getTextContent(element: HTMLElement): string {
    return element.textContent || '';
  }

  it('Корректно рассчитывать позиции в текстовом узле', () => {
    const nativeElement = directiveElement.nativeElement;
    const fullText = getTextContent(nativeElement);
    console.log('Полный текст:', fullText); // Для отладки

    const selection = window.getSelection()!;
    selection.removeAllRanges();

    const range = document.createRange();
    const textNode = nativeElement.firstChild;

    if (textNode && textNode.nodeType === Node.TEXT_NODE) {
      range.setStart(textNode, 5);
      range.setEnd(textNode, 15);
      selection.addRange(range);
    }

    let emittedData: any;
    directiveInstance.textSelected.subscribe((data) => {
      emittedData = data;
    });

    nativeElement.dispatchEvent(new Event('mouseup'));

    expect(emittedData.text).toBe(fullText.substring(5, 15));
  });

  it('При выделении текста должен эмитить событие textSelected', () => {
    // Arrange
    const nativeElement = directiveElement.nativeElement;
    const selection = window.getSelection()!;

    selection.removeAllRanges();

    const range = document.createRange();
    const textNode = nativeElement.firstChild;

    if (textNode && textNode.nodeType === Node.TEXT_NODE) {
      range.setStart(textNode, 4); // Начинаем с индекса 4 ('т' перед «тестовый»)
      range.setEnd(textNode, 15); // Заканчиваем на индексе 15
    }

    selection.addRange(range);

    let emittedData: any;
    directiveInstance.textSelected.subscribe((data) => {
      emittedData = data;
    });

    // Act
    nativeElement.dispatchEvent(new Event('mouseup'));

    // Assert
    expect(emittedData).toBeDefined();
    expect(emittedData.start).toBe(4);
    expect(emittedData.end).toBe(15);
    expect(emittedData.text).toBe('тестовый те'); // Теперь совпадает с ожидаемым
    expect(emittedData.articleId).toBe('123');
  });

  it('Нет эмитита событие при отсутствии выделения', () => {
    // Arrange
    const nativeElement = directiveElement.nativeElement;
    const selection = window.getSelection()!;
    selection.removeAllRanges(); // убеждаемся, что ничего не выделено

    let eventEmitted = false;
    directiveInstance.textSelected.subscribe(() => {
      eventEmitted = true;
    });

    // Act
    nativeElement.dispatchEvent(new Event('mouseup'));

    // Assert
    expect(eventEmitted).toBeFalse();
  });
});
