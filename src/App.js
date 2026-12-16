<<<<<<< HEAD
import { FaHashtag, FaStar, FaRegClock } from "react-icons/fa";
import { BsStars } from "react-icons/bs";
import { useState, useEffect } from "react";
import "./app.css";
import StarRating from "./StarRating.js";

const apikey = "cf04b936";

export function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [error, setError] = useState("");
  const [watched, setWatched] = useState([]);

  function removeMovieFromWatchedList(id) {
    setWatched(() => watched.filter((movie) => movie.imdbID !== id));
  }

  function handleSelectedId(id) {
    setSelectedId(() => (selectedId === id ? null : id));
  }

  function closeMovieDetail() {
    setSelectedId(null);
  }

  function handleAddMovie(movie) {
    setWatched(() => [...watched, movie]);
  }

  // console.log(selectedId);
  useEffect(() => {
    const abort = new AbortController();
    async function fetchMovies() {
      try {
        setIsFetching(true);
        setError("");
        if (query.length < 3) {
          setMovies([]);
          setError("");
          return;
        }
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${apikey}&s=${query}`,
          { signal: abort.signal },
        );
        // console.log(res);
        const data = await res.json();
        // console.log(data);
        if (data.Response === "False") {
          throw new Error("The movie was not found 💥");
        }

        setMovies(data.Search);
      } catch (err) {
        // console.log(err.message);
        if (err.name !== "AbortError") {
          setMovies([]);
          setError(
            err instanceof TypeError
              ? `The connection is failed due to: ${err.message}`
              : err.message,
          );
        }
      } finally {
        setIsFetching(false);
      }
    }
    fetchMovies();

    return () => abort.abort();
  }, [query]);

  return (
    <div>
      <NavBar query={query} onSetQuery={setQuery} movies={movies} />
      <MainContent>
        <Box>
          {error ? (
            <LogError error={error} />
          ) : isFetching ? (
            <Loader />
          ) : (
            <MovieList onSelectId={handleSelectedId} movies={movies} />
          )}
        </Box>

        <Box>
          <>
            <span style={backStyle} className="back" onClick={closeMovieDetail}>
              &larr;
            </span>
            {selectedId ? (
              <MovieDetails
                selectedId={selectedId}
                onSetError={setError}
                onCloseMovieDetails={closeMovieDetail}
                onHandleAddMovie={handleAddMovie}
                watched={watched}
              />
            ) : (
              <>
                <WatchedListStats watched={watched} />
                <WatchedList
                  watched={watched}
                  onRemoveMovieFromWatchedList={removeMovieFromWatchedList}
                />
              </>
            )}
          </>
=======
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
>>>>>>> a57f0b60c00c8178b4640f5b0e1639c27b3b39c6
        </Box>
      </MainContent>
    </div>
  );
}

const navStyle = {
<<<<<<< HEAD
  display: "flex",
  justifyContent: "space-evenly",
  alignItems: "center",
  height: "50px",
  backgroundColor: "#5032B8",
  padding: "1.15rem 1rem",
  borderRadius: "5px",
  color: "white",
  fontSize: "1rem",
};

const inputStyle = {
  border: "none",
  outline: "none",
  padding: "0.75rem 1rem",
  width: "275px",
  borderRadius: "5px",
  backgroundColor: "#a892ea",
  color: "white",
  fontSize: "0.85rem",
};

const MainContentStyle = {
  margin: "1rem auto 0rem",
  width: "63%",
  height: "100vh",
  display: "flex",
  justifyContent: "space-between",
};

const boxStyle = {
  width: "48.5%",
  height: "100vh",
  backgroundColor: "#2b3035",
  borderRadius: "5px",
  position: "relative",
  overflowY: "auto",
};

const buttonStyle = {
  position: "absolute",
  right: "5px",
  top: "5px",
  width: "25px",
  height: "25px",
  borderRadius: "50%",
  border: "none",
  outline: "none",
  fontSize: "1rem",
  cursor: "pointer",
  color: "white",
  backgroundColor: "#212529",
};

const movieStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "1.5rem",
  padding: "0.5rem 1.5rem",
  height: "100px",
  borderBottom: "0.005px solid #f1eeeedb",
};

const movieNameStyle = {
  fontWeight: "bold",
  fontSize: "1rem",
  color: "white",
  letterSpacing: "0.05rem",
};

const calenderStyle = {
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  marginTop: "-25px",
  color: "#ffffffdb",
};

const watchedListStatsStyle = {
  backgroundColor: "#324154",
  padding: "1rem 1.5rem",
  boxShadow: "0 4px 15px rgba(0, 0, 0, 0.25)",
};

const WatchedStatsStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  color: "white",
  fontSize: "1rem",
};

const WatchedListStyle = {
  display: "flex",
  gap: "1.25rem",
  alignItems: "center",
  color: "white",
  fontSize: "1rem",
  marginTop: "-15px",
};

const WatchedMovieNameStyle = {
  marginTop: "5px",
  fontWeight: "bold",
  fontSize: "1rem",
  color: "white",
  letterSpacing: "0.05rem",
};

const movieDetailsStyle = {
  display: "flex",
};

const movieDetailsContent = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "Montserrat, sans-serif",
  color: "#BDBDBD",
};

const movieDataStyle = {
  color: "#BDBDBD",
  fontSize: "18.5px",
  fontFamily: "fangsong",
};

const labelsStyle = { color: "#5f3ed8", fontWeight: 500, fontSize: "19px" };

const plotStyle = {
  backgroundColor: "#3b434a",
  color: "#b8c7d9",
  padding: "9px 15px",
  fontFamily: "sans-serif",
  marginTop: "25px",
  borderRadius: "5px",
};

const backStyle = {
  position: "absolute",
  left: "5px",
  top: "3.5px",
  fontSize: "19px",
  color: "#5032B8",
  backgroundColor: "#fff",
  borderRadius: "50%",
  width: "25px",
  height: "25px",
  padding: "5px",
  cursor: "pointer",
  textAlign: "center",
  opacity: 0.5,
};

const addStyle = {
  cursor: "pointer",
  outline: "none",
  border: "1px solid transparent",
  borderRadius: "5px",
  padding: "7px 15px",
  fontFamily: "sans-serif",
  fontWeight: 500,
  fontSize: "15px",
  marginTop: "15px",
  backgroundColor: "#3b434a",
  color: "#e2e5e8",
};

function NavBar({ query, onSetQuery, movies }) {
=======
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
>>>>>>> a57f0b60c00c8178b4640f5b0e1639c27b3b39c6
  return (
    <div style={navStyle}>
      <div className="logo">
        <img src="/assests/popcorn-svgrepo-com.svg" alt="logo img" />
        <h5>usePopcorn</h5>
      </div>
<<<<<<< HEAD
      <input
        style={inputStyle}
        type="text"
        placeholder="Search Movies ....."
        value={query}
        onChange={(e) => onSetQuery(e.target.value)}
      />
      <p
        style={{
          fontWeight: 350,
          fontFamily: "serif",
          letterSpacing: "0.15rem",
        }}
      >
        Found
        <strong
          style={{
            fontFamily: "sans-serif",
            fontWeight: 500,
            fontSize: "21px",
          }}
        >
          {" "}
          {movies.length}{" "}
        </strong>
=======
      <input style={inputStyle} type="text" placeholder="Search Movies ....." />
      <p>
        Found
        <span> x </span>
>>>>>>> a57f0b60c00c8178b4640f5b0e1639c27b3b39c6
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

<<<<<<< HEAD
function MovieList({ onSelectId, movies }) {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <div
          key={movie.imdbID}
          style={movieStyle}
          className="movie"
          onClick={() => onSelectId(movie.imdbID)}
        >
          {/* {console.log(movie.Poster)} */}
          <img src={movie.Poster} alt={movie.Title} />
          <div style={{ width: "85%" }}>
            <h5 style={movieNameStyle}>{movie.Title}</h5>
            <div className="calender" style={calenderStyle}>
              <img src="/assests/popcorn-svgrepo-com.png" alt="callender" />
              <p>{movie.Year}</p>
=======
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
>>>>>>> a57f0b60c00c8178b4640f5b0e1639c27b3b39c6
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

<<<<<<< HEAD
function WatchedListStats({ watched }) {
  const totalRunTime = watched
    .map((movie) =>
      Number.isNaN(Number(movie.Runtime.split(" ")[0]))
        ? 0
        : Number(movie.Runtime.split(" ")[0]),
    )
    .reduce((cur, acc) => cur + acc, 0);

  const numMovies = watched.length;

  const imdbRatings = watched
    .map((movie) =>
      Number.isNaN(Number(movie.imdbRating)) ? 0 : Number(movie.imdbRating),
    )
    .reduce((cur, acc) => cur + acc, 0);
  // console.log(imdbRatings);

  const userRatings = watched
    .map((movie) => movie.userRating)
    .reduce((cur, acc) => cur + acc, 0);
  return (
    <div style={watchedListStatsStyle}>
      <p style={{ color: "#ffffffdb" }}>MOVIES YOU WATCHED</p>
      <div className="watched-list-movies-stats" style={WatchedStatsStyle}>
        <span>
          <FaHashtag style={{ color: "#2f80ed" }} /> {numMovies} movies
        </span>
        <span>
          <FaStar style={{ color: "#B38728" }} /> {Number(userRatings)}
        </span>
        <span>
          <BsStars style={{ color: "#B38728" }} /> {imdbRatings.toFixed(2)}
        </span>
        <span>
          <FaRegClock style={{ color: "#FFD200" }} /> {totalRunTime} min
=======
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
>>>>>>> a57f0b60c00c8178b4640f5b0e1639c27b3b39c6
        </span>
      </div>
    </div>
  );
}

<<<<<<< HEAD
function WatchedList({ watched, onRemoveMovieFromWatchedList }) {
  return (
    <div className="movie-list">
      {watched.map((movie) => (
        <div style={movieStyle} className="watchedMovie">
          <img
            src={movie.Poster}
            alt={movie.Title}
            style={{ width: "165px", height: "105px" }}
          />
          <div style={{ width: "85%", marginLeft: "75px" }}>
            <h5 style={WatchedMovieNameStyle}>{movie.Title}</h5>
            <div className="watched-list-movies-stats" style={WatchedListStyle}>
              <span>
                <FaStar style={{ color: "#B38728" }} /> {movie.userRating}
              </span>
              <span>
                <BsStars style={{ color: "#B38728" }} />
                {movie.imdbRating}
                {/* {console.log(movie.imdbRating)} */}
              </span>
              <span>
                <FaRegClock style={{ color: "#FFD200" }} />
                {movie.Runtime}
              </span>
            </div>
          </div>
          <span
            style={{
              padding: "5px 10px",
              fontSize: "21px",
              backgroundColor: "#800000",
              color: "white",
              borderRadius: "5px",
            }}
            onClick={() => onRemoveMovieFromWatchedList(movie.imdbID)}
          >
            &times;
          </span>
        </div>
      ))}
=======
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
>>>>>>> a57f0b60c00c8178b4640f5b0e1639c27b3b39c6
    </div>
  );
}

function Loader() {
  return <div className="loader">Loading.....</div>;
}
<<<<<<< HEAD

function MovieDetails({
  selectedId,
  onSetError,
  onCloseMovieDetails,
  onHandleAddMovie,
  watched,
}) {
  const [movie, setMovie] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [userRating, setUserRating] = useState("");
  // console.log(userRating);
  const {
    Title,
    Poster,
    Released,
    Runtime,
    Genre,
    imdbRating,
    Plot,
    Actors,
    Director,
    Language,
    Writer,
    imdbID,
  } = movie;
  // console.log(movie);

  useEffect(
    function () {
      async function getMovieDetails() {
        try {
          setIsLoading(true);
          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${apikey}&i=${selectedId}`,
          );
          const data = await res.json();
          if (data.Response === "False") {
            throw new Error("The movie not found 💥");
          }
          // console.log(data);
          setMovie(data);
        } catch (err) {
          onSetError(
            err instanceof TypeError
              ? `Failed to fetch the movie due to: ${err.message}`
              : err.message,
          );
        } finally {
          setIsLoading(false);
        }
      }
      getMovieDetails();
    },
    [selectedId],
  );

  useEffect(
    function () {
      if (!Title) return;
      document.title = `movie | ${Title}`;
      return () => (document.title = "usePopCorn");
    },

    [selectedId, Title],
  );

  useEffect(
    function () {
      function handleEscape(e) {
        if (e.code === "Escape") {
          // console.log("close");
          onCloseMovieDetails();
        }
      }

      document.addEventListener("keydown", handleEscape);

      return () => {
        document.removeEventListener("keydown", handleEscape);
      };
    },
    [onCloseMovieDetails],
  );

  function handleAdd() {
    const watchedMovie = {
      Title,
      Poster,
      Runtime,
      imdbRating,
      imdbID,
      userRating: userRating.length === 0 ? 0 : userRating,
    };
    onHandleAddMovie(watchedMovie);
    onCloseMovieDetails();
  }

  const findMovie = watched
    .map((movie) => movie.imdbID)
    .includes(selectedId.toString());

  const selectedMovie = watched.find((movie) => movie.imdbID === selectedId);

  // console.log(selectedMovie);

  return (
    <div style={{ height: "100vh" }}>
      {isLoading ? (
        <Loader />
      ) : (
        <div>
          <div style={movieDetailsStyle} className="movieDetails">
            <img src={Poster} alt={Title} />
            <div style={movieDetailsContent}>
              <p
                style={{
                  width: "100%",
                  textAlign: "center",
                  fontWeight: 500,
                  fontSize: "25px",
                  color: "white",
                }}
              >
                {Title}
              </p>
              <p style={{ width: "100%", textAlign: "center" }}>
                {Released} - {Runtime}
              </p>
              <p style={{ width: "100%", textAlign: "center" }}>{Genre}</p>
              <p style={{ width: "100%", textAlign: "center" }}>
                ⭐ {imdbRating} IMDB Rating
              </p>
            </div>
          </div>
          <div style={{ padding: "25px" }}>
            {findMovie ? (
              <p
                style={{
                  backgroundColor: "#30363b",
                  color: "#e2e58e",
                  textAlign: "center",
                  padding: "10px 15px",
                  fontWeight: 500,
                  fontSize: "19px",
                  borderRadius: "5px",
                }}
              >
                You rated this movie before{" "}
                <strong>{selectedMovie.userRating}</strong>⭐
              </p>
            ) : (
              <div
                style={{
                  textAlign: "center",
                  backgroundColor: "#30363b",
                  color: "#30363b",
                  padding: "10px 15px",
                  borderRadius: "5px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginTop: "10px",
                  }}
                >
                  <StarRating
                    maxRating={10}
                    size={30}
                    onSetMovieRating={setUserRating}
                  />
                </div>
                {userRating ? (
                  <button className="add" style={addStyle} onClick={handleAdd}>
                    Add movie to watched list
                  </button>
                ) : (
                  false
                )}
              </div>
            )}
            <p style={plotStyle} className="plot">
              {Plot}
            </p>
            <div style={{ padding: "9px 15px" }}>
              <p style={movieDataStyle}>
                <strong style={labelsStyle}>Cast:</strong> {Actors}
              </p>
              <p style={movieDataStyle}>
                <strong style={labelsStyle}>Director:</strong> {Director}
              </p>
              <p style={movieDataStyle}>
                <strong style={labelsStyle}>Language:</strong> {Language}
              </p>
              <p style={movieDataStyle}>
                <strong style={labelsStyle}>Writer:</strong> {Writer}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function LogError({ error }) {
  return <div className="error">{error}</div>;
}
=======
>>>>>>> a57f0b60c00c8178b4640f5b0e1639c27b3b39c6
