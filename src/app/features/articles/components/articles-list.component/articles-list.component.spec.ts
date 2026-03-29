import { ComponentFixture, TestBed, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { ArticlesListComponent } from './articles-list.component';
import { ArticleService } from '../../services/article.service';
import { Article } from '../../models/article.model';

// Mock-объекты
const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Article 1',
    content: 'Content 1',
    color: 'rgb(15, 243, 27)',
    createdAt: new Date(),
    updatedAt: new Date(),
    annotations: [],
  },
  {
    id: '2',
    title: 'Article 2',
    content: 'Content 2',
    color: 'rgb(15, 243, 27)',
    createdAt: new Date(),
    updatedAt: new Date(),
    annotations: [],
  },
];

class MockArticleService {
  getArticles = jasmine.createSpy('getArticles').and.returnValue(of(mockArticles));
  deleteArticle = jasmine.createSpy('deleteArticle').and.returnValue(of(undefined));
}

class MockRouter {
  navigate = jasmine.createSpy('navigate');
}

describe('ArticlesListComponent', () => {
  let component: ArticlesListComponent;
  let fixture: ComponentFixture<ArticlesListComponent>;
  let mockArticleService: MockArticleService;
  let mockRouter: MockRouter;

  beforeEach(async () => {
    mockArticleService = new MockArticleService();
    mockRouter = new MockRouter();

    await TestBed.configureTestingModule({
      declarations: [ArticlesListComponent],
      providers: [
        { provide: ArticleService, useValue: mockArticleService },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ArticlesListComponent);
    component = fixture.componentInstance;
  });

  it('Создание компонента', () => {
    expect(component).toBeTruthy();
  });

  it('При инициализации загрузка статьи', () => {
    // Act
    component.ngOnInit();

    // Assert
    expect(mockArticleService.getArticles).toHaveBeenCalled();
    expect(component.articles).toEqual(mockArticles);
  });

  it('loadArticles Загрузка статьи и устанавливать их в массив', () => {
    // Arrange
    const newArticles: Article[] = [
      {
        id: '3',
        title: 'New Article',
        content: 'New Content',
        color: 'rgb(15, 243, 27)',
        createdAt: new Date(),
        updatedAt: new Date(),
        annotations: [],
      },
    ];
    mockArticleService.getArticles.and.returnValue(of(newArticles));

    // Act
    component.loadArticles();

    // Assert
    expect(mockArticleService.getArticles).toHaveBeenCalled();
    expect(component.articles).toEqual(newArticles);
  });

  it('onCreateNew Перенаправление на страницу создания новой статьи', () => {
    // Act
    component.onCreateNew();

    // Assert
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/articles/new']);
  });

  it('onViewArticle Перенаправление на страницу просмотра статьи', () => {
    // Act
    component.onViewArticle('123');

    // Assert
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/articles', '123']);
  });

  it('loadArticles Обработка ошибки загрузки статей', () => {
    // Arrange
    const errorMessage = 'Failed to load articles';
    mockArticleService.getArticles.and.returnValue(throwError(() => new Error(errorMessage)));
    spyOn(console, 'error');

    // Act
    component.loadArticles();

    // Assert
    expect(console.error).toHaveBeenCalledWith('Ошибка загрузки статей:', jasmine.any(Error));
    expect(component.articles).toEqual([]);
  });

  it('onDeleteArticle Обработка ошибки удаления статьи', () => {
    // Arrange
    const errorMessage = 'Failed to delete article';
    mockArticleService.deleteArticle.and.returnValue(throwError(() => new Error(errorMessage)));
    spyOn(console, 'error');

    // Act
    component.onDeleteArticle('999');

    // Assert
    expect(console.error).toHaveBeenCalledWith('Ошибка удаления статьи:', jasmine.any(Error));
  });
});
