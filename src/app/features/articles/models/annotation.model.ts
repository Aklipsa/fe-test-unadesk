export interface Annotation {
  id: string;
  articleId: string;
  startOffset: number;
  end: number;
  text: string;
  comment: string;
  color: string;
  createdAt: Date;
}