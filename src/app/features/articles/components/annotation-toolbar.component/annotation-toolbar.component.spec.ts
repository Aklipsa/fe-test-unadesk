import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnnotationToolbarComponent } from './annotation-toolbar.component';

describe('AnnotationToolbarComponent', () => {
  let component: AnnotationToolbarComponent;
  let fixture: ComponentFixture<AnnotationToolbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnnotationToolbarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AnnotationToolbarComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
