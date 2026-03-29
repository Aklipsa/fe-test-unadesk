import { Annotation } from './annotation.model';

export interface Article {
  id: string;
  title: string;
  color: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  annotations: Annotation[];
}
