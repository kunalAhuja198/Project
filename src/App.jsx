
import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);

    const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

    useEffect(() => {
        const getMovies = async () => {
            try {
                setLoading(true);

                const url = search.trim()
                    ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(search)}`
                    : `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`;

                const res = await fetch(url);
                const data = await res.json();

                setMovies(data.results || []);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        const timer = setTimeout(getMovies, 400);

        return () => clearTimeout(timer);
    }, [search]);

    return (
        <div className="app">

            <header className="navbar">
                <h2>Movies App</h2>

                <input
                    type="text"
                    placeholder="search title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button onClick={() => setSearch("")}>
                    Logout
                </button>
            </header>

            <main className="movie-container">
                {loading ? (
                    <h2>Loading...</h2>
                ) : (
                    <div className="movie-grid">
                        {movies.map((movie) => (
                            <div className="movie-card" key={movie.id}>
                                <img
                                    src={
                                        movie.backdrop_path
                                            ? `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`
                                            : `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                    }
                                    alt={movie.title}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </main>

        </div>
    );
}
// import { BrowserRouter } from "react-router-dom";
// import StudentsApp from "../src3/StudentsApp";

// function App() {
//     return (
//         <BrowserRouter>
//             <StudentsApp />
//         </BrowserRouter>
//     );
// }

// export default App;