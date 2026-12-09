import { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from './BookCard';

const API_URL = import.meta.env.VITE_API_URL;

function BookGrid({ genreId, search, sortBy }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function fetchBooks() {
      setLoading(true);
      setError('');

      try {
        const response = await axios.get(`${API_URL}/books`, {
          params: {
            genreId: genreId || undefined,
            search: search || undefined,
            page: 1,
            limit: 100,
          },
        });

        if (active) {
          setBooks(response.data);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
            'Unable to load books. Please try again.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchBooks();

    return () => {
      active = false;
    };
  }, [genreId, search]);

  const sortedBooks = [...books].sort((a, b) => {
    return a[sortBy].localeCompare(b[sortBy]);
  });

  if (loading) {
    return <p className="message">Loading books...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (books.length === 0) {
    return <p className="message">No books found.</p>;
  }

  return (
    <div className="book-grid">
      {sortedBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;