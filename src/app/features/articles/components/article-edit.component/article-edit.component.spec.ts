import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ArticleEditComponent } from './article-edit.component';
import { ArticleService } from '../../services/article.service';

// Mock-объекты
class MockArticleService {
  getArticleById = jasmine.createSpy('getArticleById');
  updateArticle = jasmine.createSpy('updateArticle');
  createArticle = jasmine.createSpy('createArticle');
}

class MockActivatedRoute {
  snapshot = {
    paramMap: {
      get: jasmine.createSpy('get'),
    },
  };
}

class MockRouter {
  navigate = jasmine.createSpy('navigate');
}

describe('ArticleEditComponent', () => {
  let component: ArticleEditComponent;
  let fixture: ComponentFixture<ArticleEditComponent>;
  let mockArticleService: MockArticleService;
  let mockActivatedRoute: MockActivatedRoute;
  let mockRouter: MockRouter;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    mockArticleService = new MockArticleService();
    mockActivatedRoute = new MockActivatedRoute();
    mockRouter = new MockRouter();

    await TestBed.configureTestingModule({
      declarations: [ArticleEditComponent],
      imports: [ReactiveFormsModule],
      providers: [
        FormBuilder,
        { provide: ArticleService, useValue: mockArticleService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ArticleEditComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
  });

  it('Cоздание компонента', () => {
    expect(component).toBeTruthy();
  });

  it('При инициализации без ID должен установить isEditing = false', () => {
    // Arrange
    mockActivatedRoute.snapshot.paramMap.get.and.returnValue(null);

    // Act
    component.ngOnInit();

    // Assert
    expect(component.isEditing).toBeFalse();
    expect(component.articleId).toBeNull();
  });

  it('При инициализации с ID должен установить isEditing = true и загрузить статью', () => {
    // Arrange
    const articleId = '123';
    const mockArticle = { id: articleId, title: 'Test Title', content: 'Test Content' };
    mockActivatedRoute.snapshot.paramMap.get.and.returnValue(articleId);
    mockArticleService.getArticleById.and.returnValue(mockArticle);

    // Act
    component.ngOnInit();

    // Assert
    expect(component.isEditing).toBeTrue();
    expect(component.articleId).toBe(articleId);
    expect(mockArticleService.getArticleById).toHaveBeenCalledWith(articleId);
    expect(component.articleForm.value).toEqual({
      title: mockArticle.title,
      content: mockArticle.content,
    });
  });

  it('onSubmit Вызывает createArticle и перенаправить при создании новой статьи', () => {
    // Arrange
    component.articleForm.setValue({
      title: 'New Title',
      content: 'New Content',
    });

    // Act
    component.onSubmit();

    // Assert
    expect(mockArticleService.createArticle).toHaveBeenCalledWith('New Title', 'New Content');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/articles']);
  });

  it('onSubmit Вызывает updateArticle и перенаправить при редактировании статьи', () => {
    // Arrange
    component.isEditing = true;
    component.articleId = '123';
    component.articleForm.setValue({
      title: 'Updated Title',
      content: 'Updated Content',
    });

    // Act
    component.onSubmit();

    // Assert
    expect(mockArticleService.updateArticle).toHaveBeenCalledWith(
      '123',
      'Updated Title',
      'Updated Content',
    );
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/articles']);
  });

  it('onSubmit Не вызывает  сервисы при невалидной форме', () => {
    // Arrange: устанавливаем невалидные значения
    component.articleForm.setValue({
      title: 'Ab', // меньше 3 символов
      content: 'Short', // меньше 10 символов
    });

    // Act
    component.onSubmit();

    // Assert
    expect(mockArticleService.createArticle).not.toHaveBeenCalled();
    expect(mockArticleService.updateArticle).not.toHaveBeenCalled();
    expect(mockRouter.navigate).not.toHaveBeenCalled();
  });

  it('onCancel Перенапривить на список статей', () => {
    // Act
    component.onCancel();

    // Assert
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/articles']);
  });

  it('Форма невалидна при пустом title', () => {
    component.articleForm.get('title')?.setValue('');
    expect(component.articleForm.valid).toBeFalse();
  });

  it('Форма должна валидна при корректных данных', () => {
    component.articleForm.setValue({
      title: 'Valid Title',
      content: 'Valid content that is long enough',
    });
    expect(component.articleForm.valid).toBeTrue();
  });
});
