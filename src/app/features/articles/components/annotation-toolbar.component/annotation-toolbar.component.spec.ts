import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnnotationToolbarComponent } from './annotation-toolbar.component';
import { FormsModule } from '@angular/forms';

describe('AnnotationToolbarComponent', () => {
  let component: AnnotationToolbarComponent;
  let fixture: ComponentFixture<AnnotationToolbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AnnotationToolbarComponent],
      imports: [FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(AnnotationToolbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('Создание компонента', () => {
    expect(component).toBeTruthy();
  });

  it('Выбор цвета', () => {
    component.onColorSelect('#CCFFCC');
    expect(component.selectedColor).toBe('#CCFFCC');
  });
});
