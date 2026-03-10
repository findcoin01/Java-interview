export interface Question {
  id: string;
  category: string;
  title: string;
  answer: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}
