import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <div className="book-card">
      <div className="book-cover">📖</div>

      <div className="book-info">
        <h3>{book.title}</h3>
        <p>By {book.author}</p>

        <span className="genre">
          {book.genre?.name || 'Uncategorized'}
        </span>

        <p className="copies">
          Available copies: {book.availableCopies}
        </p>

        <Link to={`/books/${book.id}`} className="details-btn">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default BookCard;