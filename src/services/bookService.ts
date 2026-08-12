// Serviço de API para operações CRUD com a API crudcrud.com
// Com fallback para dados mockados quando a API não está disponível
import axios from 'axios';
import { Book, BookFormData } from '../types/Book';
import { API_BASE_URL } from '../config/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Dados mockados para quando a API não está disponível
let mockBooks: Book[] = [
  {
    _id: '1',
    title: 'O Hobbit',
    author: 'J.R.R. Tolkien',
    status: 'Lido',
  },
  {
    _id: '2',
    title: 'Clean Code',
    author: 'Robert Martin',
    status: 'Não lido',
  },
  {
    _id: '3',
    title: '1984',
    author: 'George Orwell',
    status: 'Lido',
  },
];

/**
 * Obtém todos os livros (tenta API real, fallback para mock)
 */
export const fetchBooks = async (): Promise<Book[]> => {
  try {
    const response = await api.get<Book[]>('/');
    mockBooks = response.data;
    return response.data;
  } catch (error) {
    console.warn('⚠️ API indisponível. Usando dados mockados.', error);
    return mockBooks;
  }
};

/**
 * Adiciona um novo livro (tenta API real, fallback para mock)
 */
export const addBook = async (bookData: BookFormData): Promise<Book> => {
  try {
    const response = await api.post<Book>('/', bookData);
    return response.data;
  } catch (error) {
    console.warn('⚠️ API indisponível. Salvando localmente.');
    const newBook: Book = {
      _id: Date.now().toString(),
      ...bookData,
    };
    mockBooks.push(newBook);
    return newBook;
  }
};

/**
 * Remove um livro (tenta API real, fallback para mock)
 */
export const deleteBook = async (id: string): Promise<void> => {
  try {
    await api.delete(`/${id}`);
  } catch (error) {
    console.warn('⚠️ API indisponível. Removendo localmente.');
    mockBooks = mockBooks.filter((book) => book._id !== id);
  }
};

/**
 * Atualiza o status de um livro (tenta API real, fallback para mock)
 */
export const updateBook = async (
  id: string,
  bookData: Partial<Book>
): Promise<Book> => {
  try {
    const response = await api.put<Book>(`/${id}`, bookData);
    return response.data;
  } catch (error) {
    console.warn('⚠️ API indisponível. Atualizando localmente.');
    const bookIndex = mockBooks.findIndex((b) => b._id === id);
    if (bookIndex >= 0) {
      mockBooks[bookIndex] = { ...mockBooks[bookIndex], ...bookData };
      return mockBooks[bookIndex];
    }
    throw new Error('Livro não encontrado');
  }
};
