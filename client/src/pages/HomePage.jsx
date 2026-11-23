import { useState, useEffect } from 'react';
import axios from 'axios';
import BookGrid from '../components/BookGrid';
import SearchBar from '../components/SearchBar';

const API_URL = import.meta.env.VITE_API_URL;

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);
  const [sortBy, setSortBy] = useState('title');

  useEffect(() => {
    axios.get(`${API_URL}/genres`)
      .then((response) => setGenres(response.data))
      .catch((error) => console.error('Genre loading failed:', error));
  }, []);

  return (
    <main className="container">
      <section className="hero">
        <h1>Discover Your Next Favourite Book</h1>
        <p>Explore our collection and find your next great read.</p>
      </section>

      <section className="catalog">
        <h2>Our Book Collection</h2>

        <div className="filters">
          <SearchBar onSearch={setSearch} />

          <select
            value={genreId}
            onChange={(e) => setGenreId(e.target.value)}
          >
            <option value="">All Genres</option>

            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="title">Sort by Title</option>
            <option value="author">Sort by Author</option>
          </select>
        </div>

        <BookGrid
          genreId={genreId}
          search={search}
          sortBy={sortBy}
        />
      </section>
    </main>
  );
}

export default HomePage;