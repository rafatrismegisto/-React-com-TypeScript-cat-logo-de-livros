// Tipos e interfaces da aplicação

export interface Book {
  _id?: string;
  title: string;
  author: string;
  status: 'Lido' | 'Não lido';
}

export interface BookFormData {
  title: string;
  author: string;
  status: 'Lido' | 'Não lido';
}

export interface BookItemProps {
  book: Book;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

export interface BookListProps {
  books: Book[];
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
  isLoading: boolean;
}

export interface BookFormProps {
  onAddBook: (book: BookFormData) => void;
  isLoading: boolean;
}

export interface AppState {
  books: Book[];
  isLoading: boolean;
  error: string | null;
}
