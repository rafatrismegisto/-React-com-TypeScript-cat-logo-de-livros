// Componente principal da aplicação
import { useEffect, useState } from 'react';
import { Book, BookFormData, AppState } from './types/Book';
import { BookList } from './components/BookList';
import { BookForm } from './components/BookForm';
import {
  fetchBooks,
  addBook,
  deleteBook,
  updateBook,
} from './services/bookService';
import './styles/App.css';

function App() {
  const [state, setState] = useState<AppState>({
    books: [],
    isLoading: true,
    error: null,
  });

  // Carregar livros ao iniciar a aplicação
  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      const books = await fetchBooks();
      setState((prev) => ({ ...prev, books, isLoading: false }));
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Erro ao carregar livros. Verifique sua URL da API.';
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
      console.error(errorMessage);
    }
  };

  const handleAddBook = async (bookData: BookFormData) => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      const newBook = await addBook(bookData);
      setState((prev) => ({
        ...prev,
        books: [...prev.books, newBook],
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Erro ao adicionar livro';
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
      console.error(errorMessage);
    }
  };

  const handleDeleteBook = async (id: string) => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      await deleteBook(id);
      setState((prev) => ({
        ...prev,
        books: prev.books.filter((book) => book._id !== id),
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Erro ao remover livro';
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
      console.error(errorMessage);
    }
  };

  const handleToggleStatus = async (id: string) => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      const book = state.books.find((b) => b._id === id);
      if (!book) return;

      const newStatus = book.status === 'Lido' ? 'Não lido' : 'Lido';
      const updatedBook = await updateBook(id, { status: newStatus });

      setState((prev) => ({
        ...prev,
        books: prev.books.map((b) =>
          b._id === id ? { ...b, status: newStatus } : b
        ),
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Erro ao atualizar status do livro';
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
      console.error(errorMessage);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📚 Catálogo de Livros</h1>
        <p>Gerencie sua biblioteca pessoal</p>
      </header>

      <main className="app-main">
        {state.error && (
          <div className="error-banner">
            <strong>⚠️ Erro:</strong> {state.error}
            <br />
            <small>
              Certifique-se de que configurou corretamente sua URL da API em{' '}
              <code>src/config/api.ts</code>
            </small>
          </div>
        )}

        <div className="app-content">
          <BookForm onAddBook={handleAddBook} isLoading={state.isLoading} />
          <BookList
            books={state.books}
            onDelete={handleDeleteBook}
            onToggleStatus={handleToggleStatus}
            isLoading={state.isLoading}
          />
        </div>
      </main>

      <footer className="app-footer">
        <p>
          💡 API: <code>crudcrud.com</code> | React + TypeScript | Vite
        </p>
      </footer>
    </div>
  );
}

export default App;
