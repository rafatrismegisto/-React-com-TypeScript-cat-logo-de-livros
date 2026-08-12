// Componente que representa um único livro na lista
import { BookItemProps } from '../types/Book';
import '../styles/BookItem.css';

export const BookItem = ({
  book,
  onDelete,
  onToggleStatus,
}: BookItemProps) => {
  const handleDelete = () => {
    if (window.confirm(`Tem certeza que deseja remover "${book.title}"?`)) {
      onDelete(book._id || '');
    }
  };

  const handleToggleStatus = () => {
    onToggleStatus(book._id || '');
  };

  return (
    <div className="book-item">
      <div className="book-content">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">por {book.author}</p>
        <span className={`book-status ${book.status === 'Lido' ? 'read' : 'unread'}`}>
          {book.status}
        </span>
      </div>
      <div className="book-actions">
        <button
          className="btn-toggle"
          onClick={handleToggleStatus}
          title="Alterar status de leitura"
        >
          {book.status === 'Lido' ? 'Marcar como não lido' : 'Marcar como lido'}
        </button>
        <button
          className="btn-delete"
          onClick={handleDelete}
          title="Remover livro"
        >
          Remover
        </button>
      </div>
    </div>
  );
};
