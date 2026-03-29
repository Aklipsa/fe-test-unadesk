import { ComponentFixture, TestBed} from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticleDetailComponent } from './article-detail.component';
import { ArticleService } from '../../services/article.service';
import { Article } from '../../models/article.model';
import { Annotation } from '../../models/annotation.model';

describe('ArticleDetailComponent', () => {
  let component: ArticleDetailComponent;
  let fixture: ComponentFixture<ArticleDetailComponent>;
  let mockArticleService: jasmine.SpyObj<ArticleService>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockActivatedRoute: any;

  const mockArticle: Article = {
    id: '1',
    title: 'Test Article',
    content: 'This is a test article content with annotations.',
    annotations: [
      {
        id: 'ann-1',
        text: 'test annotation',
        color: 'yellow',
        startOffset: 10,
        endOffset: 24
      }
    ],
    color: 'rgb(15, 243, 27)',
    createdAt: new Date(),
    updatedAt: new Date()
  };

  beforeEach(async () => {
    // Мокируем сервисы
    mockArticleService = jasmine.createSpyObj('ArticleService', [
      'getArticleById',
      'addAnnotation',
      'deleteAnnotationsByArticleId'
    ]);
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockActivatedRoute = {
      snapshot: {
        paramMap: {
          get: (key: string) => key === 'id' ? '1' : null
        }
      }
    };

    await TestBed.configureTestingModule({
      declarations: [ArticleDetailComponent],
      providers: [
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: Router, useValue: mockRouter },
        { provide: ArticleService, useValue: mockArticleService }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ArticleDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('Создание компонента', () => {
    expect(component).toBeTruthy();
  });

  it('Загрузка статьи при инициализации', () => {
    mockArticleService.getArticleById.and.returnValue(mockArticle);

    component.ngOnInit();

    expect(mockArticleService.getArticleById).toHaveBeenCalledWith('1');
    expect(component.article).toEqual(mockArticle);
  });

  it('Обрабатка отсутствие ID статьи', () => {
    const routeSpy = spyOn(mockActivatedRoute.snapshot.paramMap, 'get').and.returnValue(null);

    component.ngOnInit();

    expect(routeSpy).toHaveBeenCalledWith('id');
    expect(component.article).toBeUndefined();
  });

  it('Перерисовка аннотации при изменениях DOM', () => {
    component.article = mockArticle;
    const container = document.createElement('div');
    component.contentContainer = { nativeElement: container } as any;
    spyOn(component, 'renderAnnotations');

    component.ngAfterViewChecked();

    expect(component.renderAnnotations).toHaveBeenCalled();
  });

  it('Рендер аннотации в HTML', () => {
    component.article = mockArticle;
    const container = document.createElement('div');
    component.contentContainer = { nativeElement: container } as any;

    component.renderAnnotations();

    expect(container.innerHTML).toContain('This is a <span');
    expect(container.innerHTML).toContain('data-annotation-id="ann-1"');
    expect(container.innerHTML).toContain('background-color: yellow');
  });

  it('Валидация корректных аннотаций', () => {
    const annotation: Annotation = {
      id: 'test',
      text: 'valid annotation',
      color: 'red',
      startOffset: 5,
      endOffset: 20
    };
    const isValid = component.isValidAnnotation(annotation, 'This is some test content for annotation testing.');

    expect(isValid).toBeTrue();
  });

  it('Отклонение некорректных аннотации (отрицательные индексы)', () => {
    const annotation: Annotation = {
      id: 'test',
      text: 'invalid',
      color: 'red',
      startOffset: -5,
      endOffset: 10
    };
    const isValid = component.isValidAnnotation(annotation, 'Test content');

    expect(isValid).toBeFalse();
  });

  it('Обработка выбора текста', () => {
    const rangeData = {
      start: 10,
      end: 20,
      text: 'selected text',
      articleId: '1'
    };

    component.onTextSelected(rangeData);

    expect(component.selectedRange).toEqual(rangeData);
  });

  it('Переходить к редактированию статьи', () => {
    component.article = mockArticle;

    component.editArticle();

    expect(mockRouter.navigate).toHaveBeenCalledWith(['/articles', '1', 'edit']);
  });

  it('Возврат к списку статей', () => {
    component.goBack();

    expect(mockRouter.navigate).toHaveBeenCalledWith(['/articles']);
  });
});
