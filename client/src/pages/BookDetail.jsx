import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function fetchBook() {
      setLoading(true);
      setError('');

      try {
        const response = await axios.get(`${API_URL}/books/${id}`);

        if (active) setBook(response.data);
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message || 'Unable to find this book.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchBook();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <p className="message">Loading book details...</p>;

  if (error) return <p className="error">{error}</p>;

  if (!book) return <p className="message">Book not found.</p>;

  return (
    <main className="detail-container">
      <Link to="/" className="back-btn">← Back to Catalog</Link>

      <div className="detail-card">
        <div className="detail-cover">📚</div>

        <div>
          <h1>{book.title}</h1>

          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>ISBN:</strong> {book.isbn}</p>
          <p><strong>Genre:</strong> {book.genre?.name}</p>
          <p><strong>Total Copies:</strong> {book.totalCopies}</p>
          <p><strong>Available Copies:</strong> {book.availableCopies}</p>
        </div>
      </div>
    </main>
  );
}

export default BookDetail;