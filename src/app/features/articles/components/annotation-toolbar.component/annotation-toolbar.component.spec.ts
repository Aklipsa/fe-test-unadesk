import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnnotationToolbarComponent } from './annotation-toolbar.component';
import { FormsModule } from '@angular/forms';

describe('AnnotationToolbarComponent', () => {
  let component: AnnotationToolbarComponent;
  let fixture: ComponentFixture<AnnotationToolbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AnnotationToolbarComponent],
      imports: [FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(AnnotationToolbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit annotationAdded event with correct data', () => {
    const spy = spyOn(component.annotationAdded, 'emit');
    component.annotationText = 'Тестовая аннотация';
    component.selectedColor = '#FFCCCC';
    component.onAddAnnotation();

    expect(spy).toHaveBeenCalledWith({
      text: 'Тестовая аннотация',
      color: '#FFCCCC'
    });
    expect(component.annotationText).toBe('');
  });

  it('should select color correctly', () => {
    component.onColorSelect('#CCFFCC');
    expect(component.selectedColor).toBe('#CCFFCC');
  });
});
