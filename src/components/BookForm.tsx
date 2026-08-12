// Componente formulário para adicionar um novo livro
import { useState, FormEvent, ChangeEvent } from 'react';
import { BookFormData, BookFormProps } from '../types/Book';
import '../styles/BookForm.css';

export const BookForm = ({ onAddBook, isLoading }: BookFormProps) => {
  const [formData, setFormData] = useState<BookFormData>({
    title: '',
    author: '',
    status: 'Não lido',
  });

  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validação básica
    if (!formData.title.trim() || !formData.author.trim()) {
      setError('Por favor, preencha todos os campos!');
      return;
    }

    try {
      onAddBook(formData);
      // Limpar formulário após sucesso
      setFormData({
        title: '',
        author: '',
        status: 'Não lido',
      });
    } catch (err) {
      setError('Erro ao adicionar livro. Tente novamente.');
    }
  };

  return (
    <div className="book-form-container">
      <h2>Adicionar Novo Livro</h2>
      <form onSubmit={handleSubmit} className="book-form">
        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <label htmlFor="title">Título do Livro *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Digite o título do livro"
            disabled={isLoading}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Autor *</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Digite o nome do autor"
            disabled={isLoading}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Status *</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            disabled={isLoading}
          >
            <option value="Não lido">Não lido</option>
            <option value="Lido">Lido</option>
          </select>
        </div>

        <button
          type="submit"
          className="btn-submit"
          disabled={isLoading}
        >
          {isLoading ? 'Adicionando...' : 'Adicionar Livro'}
        </button>
      </form>
    </div>
  );
};
