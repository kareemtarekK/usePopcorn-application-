import { FaHashtag, FaStar, FaRegClock } from 'react-icons/fa';
import { BsStars } from 'react-icons/bs';
import { useState, useEffect } from 'react';
import './app.css';

const apikey = 'cf04b936';

export function App() {
  const [movies, setMovies] = useState([]);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    async function fetchMovies() {
      setIsFetching(true);
      const res = await fetch(
        `http://www.omdbapi.com/?apikey=${apikey}&s=batman`,
      );
      const data = await res.json();
      setIsFetching(false);
      setMovies(data.Search);
    }
    fetchMovies();
    return () => console.log('clean up');
  }, []);

  return (
    <div>
      <NavBar />
      <MainContent>
        <Box>{isFetching ? <Loader /> : <MovieList movies={movies} />}</Box>
        <Box>
          <WatchedListStats />
          <WatchedList />
        </Box>
      </MainContent>
    </div>
  );
}

const navStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  height: '50px',
  backgroundColor: '#5032B8',
  padding: '0.5rem 1rem',
  borderRadius: '5px',
  color: 'white',
  fontSize: '1rem',
};

const inputStyle = {
  border: 'none',
  outline: 'none',
  padding: '0.5rem 1rem',
  width: '250px',
  borderRadius: '5px',
  backgroundColor: '#a892ea',
  color: 'white',
  fontSize: '0.85rem',
};

const MainContentStyle = {
  margin: '1rem auto 0rem',
  width: '60%',
  height: '100vh',
  display: 'flex',
  justifyContent: 'space-between',
};

const boxStyle = {
  width: '48.5%',
  height: '100vh',
  backgroundColor: '#2b3035',
  borderRadius: '5px',
  position: 'relative',
  overflowY: 'auto',
};

const buttonStyle = {
  position: 'absolute',
  right: '5px',
  top: '5px',
  width: '25px',
  height: '25px',
  borderRadius: '50%',
  border: 'none',
  outline: 'none',
  fontSize: '1rem',
  cursor: 'pointer',
  color: 'white',
  backgroundColor: '#212529',
};

const movieStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '1.5rem',
  padding: '0.5rem 1.5rem',
  height: '100px',
  borderBottom: '0.005px solid #f1eeeedb',
};

const movieNameStyle = {
  fontWeight: 'bold',
  fontSize: '1rem',
  fontFamily: 'serif',
  color: 'white',
  letterSpacing: '0.05rem',
};

const calenderStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  marginTop: '-25px',
  color: '#ffffffdb',
};

const watchedListStatsStyle = {
  backgroundColor: '#324154',
  padding: '1rem 1.5rem',
  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.25)',
};

const WatchedStatsStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  color: 'white',
  fontSize: '1rem',
};

const WatchedListStyle = {
  display: 'flex',
  gap: '1.25rem',
  alignItems: 'center',
  color: 'white',
  fontSize: '1rem',
  marginTop: '-15px',
};

const WatchedMovieNameStyle = {
  marginTop: '5px',
  fontWeight: 'bold',
  fontSize: '1rem',
  fontFamily: 'serif',
  color: 'white',
  letterSpacing: '0.05rem',
};

function NavBar() {
  return (
    <div style={navStyle}>
      <div className="logo">
        <img src="/assests/popcorn-svgrepo-com.svg" alt="logo img" />
        <h5>usePopcorn</h5>
      </div>
      <input style={inputStyle} type="text" placeholder="Search Movies ....." />
      <p>
        Found
        <span> x </span>
        results
      </p>
    </div>
  );
}

function MainContent({ children }) {
  return <div style={MainContentStyle}>{children}</div>;
}

function Box({ children }) {
  return (
    <div style={boxStyle}>
      <button style={buttonStyle}>-</button>
      {children}
    </div>
  );
}

function MovieList({ movies }) {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <div key={movie.imdbID} style={movieStyle}>
          <img src={movie.Poster} alt={movie.Title} />
          <div style={{ width: '85%' }}>
            <h5 style={movieNameStyle}>${movie.Title}</h5>
            <div className="calender" style={calenderStyle}>
              <img
                src="/assests/calendar-plus-alt-svgrepo-com.svg"
                alt="callender"
              />
              <p>${movie.Year}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function WatchedListStats() {
  return (
    <div style={watchedListStatsStyle}>
      <p style={{ color: '#ffffffdb' }}>MOVIES YOU WATCHED</p>
      <div className="watched-list-movies-stats" style={WatchedStatsStyle}>
        <span>
          <FaHashtag style={{ color: '#2f80ed' }} /> x movies
        </span>
        <span>
          <FaStar style={{ color: '#B38728' }} /> 9.5
        </span>
        <span>
          <BsStars style={{ color: '#B38728' }} /> 9.5
        </span>
        <span>
          <FaRegClock style={{ color: '#FFD200' }} /> 150 min
        </span>
      </div>
    </div>
  );
}

function WatchedList() {
  return (
    <div className="movie-list">
      <div style={movieStyle}>
        <img src="/assests/interstellar.jpg" alt="movie name" />
        <div style={{ width: '85%' }}>
          <h5 style={WatchedMovieNameStyle}>interstellar</h5>
          <div className="watched-list-movies-stats" style={WatchedListStyle}>
            <span>
              <FaStar style={{ color: '#B38728' }} /> 9.5
            </span>
            <span>
              <BsStars style={{ color: '#B38728' }} /> 9.5
            </span>
            <span>
              <FaRegClock style={{ color: '#FFD200' }} /> 150 min
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Loader() {
  return <div className="loader">Loading.....</div>;
}
