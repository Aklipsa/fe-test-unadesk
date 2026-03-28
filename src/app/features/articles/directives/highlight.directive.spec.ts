import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HighlightDirective } from './highlight.directive';
import { Component, ViewChild } from '@angular/core';

@Component({
  template: `<div appHighlight #highlightEl>
    Это тестовый текст для аннотаций. Повторяющийся текст здесь.
  </div>`
})
class TestHostComponent {
  @ViewChild(HighlightDirective) directive!: HighlightDirective;
}

describe('HighlightDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let hostComponent: TestHostComponent;
  let directive: HighlightDirective;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TestHostComponent, HighlightDirective]
    });
    fixture = TestBed.createComponent(TestHostComponent);
    hostComponent = fixture.componentInstance;
    fixture.detectChanges();
    directive = hostComponent.directive;
  });

  it('should create an instance', () => {
    expect(directive).toBeTruthy();
  });

  it('should emit correct selection when text is selected', () => {
    const spy = spyOn(directive.textSelected, 'emit');
    const container = fixture.nativeElement.querySelector('[appHighlight]');

    // Имитируем выделение текста
    const range = document.createRange();
    range.setStart(container.firstChild!, 5);
    range.setEnd(container.firstChild!, 15);

    const selection = window.getSelection()!;
    selection.removeAllRanges();
    selection.addRange(range);

    // Вызываем событие mouseup
    container.dispatchEvent(new Event('mouseup'));

    expect(spy).toHaveBeenCalledWith({
      start: 5,
      end: 15,
      text: ' тестовый т',
      articleId: undefined // articleId не установлен в тесте
    });
  });
});
