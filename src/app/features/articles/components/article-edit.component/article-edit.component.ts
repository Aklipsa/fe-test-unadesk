import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ArticleService } from '../../services/article.service';

@Component({
  selector: 'app-article-edit',
  standalone: false,
  templateUrl: './article-edit.component.html',
  styleUrls: ['./article-edit.component.sass'],
})
export class ArticleEditComponent implements OnInit {
  articleForm: FormGroup;
  isEditing: boolean = false;
  articleId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private articleService: ArticleService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.articleForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      content: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  ngOnInit(): void {
    this.articleId = this.route.snapshot.paramMap.get('id');
    if (this.articleId) {
      this.isEditing = true;
      const article = this.articleService.getArticleById(this.articleId);
      if (article) {
        this.articleForm.patchValue({
          title: article.title,
          content: article.content,
        });
      }
    }
  }

  onSubmit(): void {
    if (this.articleForm.valid) {
      const { title, content } = this.articleForm.value;
      if (this.isEditing && this.articleId) {
        this.articleService.updateArticle(this.articleId, title, content);
      } else {
        this.articleService.createArticle(title, content);
      }
      this.router.navigate(['/articles', this.articleId]);
    }
  }

  onCancel(): void {
    this.router.navigate(['/articles', this.articleId]);
  }
}
