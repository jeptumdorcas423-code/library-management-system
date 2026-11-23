import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';

function App() {
  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">📚 Book Haven</Link>
        <Link to="/" className="nav-link">Home</Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetail />} />
      </Routes>

      <footer>
        <p>© 2026 Book Haven | Library Management System</p>
      </footer>
    </>
  );
}

export default App;