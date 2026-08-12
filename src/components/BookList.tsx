// Componente que renderiza a lista de livros
import { BookItem } from './BookItem';
import { BookListProps } from '../types/Book';
import '../styles/BookList.css';

export const BookList = ({
  books,
  onDelete,
  onToggleStatus,
  isLoading,
}: BookListProps) => {
  if (isLoading) {
    return (
      <div className="book-list loading">
        <p>Carregando livros...</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="book-list empty">
        <p>Nenhum livro encontrado. Adicione um novo livro para começar!</p>
      </div>
    );
  }

  return (
    <div className="book-list">
      <h2>Meus Livros ({books.length})</h2>
      <div className="books-container">
        {books.map((book) => (
          <BookItem
            key={book._id}
            book={book}
            onDelete={onDelete}
            onToggleStatus={onToggleStatus}
          />
        ))}
      </div>
    </div>
  );
};
