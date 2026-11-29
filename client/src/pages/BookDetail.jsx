import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ReadingListContext } from '../context/ReadingListContext';

const API_URL = import.meta.env.VITE_API_URL;

function BookDetail() {
  const { id } = useParams();

  const { readingList, dispatch } = useContext(ReadingListContext);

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

  const isAdded = readingList.some(item => item.id === book.id);

  const handleAdd = () => {
    dispatch({
      type: 'ADD_BOOK',
      payload: book
    });
  };

  const handleRemove = () => {
    dispatch({
      type: 'REMOVE_BOOK',
      payload: book.id
    });
  };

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

          {isAdded ? (
            <button onClick={handleRemove}>
              Remove from Reading List
            </button>
          ) : (
            <button onClick={handleAdd}>
              Add to Reading List
            </button>
          )}
        </div>
      </div>
    </main>
  );
}

export default BookDetail;