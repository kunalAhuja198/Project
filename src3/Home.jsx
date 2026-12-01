
import { useEffect, useState } from "react";

export default function Home() {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);

    const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
    const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

    const getUpcomingMovies = async () => {
        try {
            setLoading(true);

            const res = await fetch(
                `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`
            );

            const data = await res.json();
            setMovies(data.results || []);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const searchMovies = async (e) => {
        e.preventDefault();

        if (!search.trim()) {
            getUpcomingMovies();
            return;
        }

        try {
            setLoading(true);

            const res = await fetch(
                `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(search)}`
            );

            const data = await res.json();
            setMovies(data.results || []);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getUpcomingMovies();
    }, []);

    return (
        <div style={{ padding: "20px", background: "#141414", color: "white", minHeight: "100vh" }}>

            <h1>Movies App</h1>

            <form onSubmit={searchMovies}>
                <input
                    type="text"
                    placeholder="Search movies..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ padding: "12px", width: "250px" }}
                />

                <button type="submit" style={{ padding: "12px" }}>
                    Search
                </button>

                <button
                    type="button"
                    onClick={() => {
                        setSearch("");
                        getUpcomingMovies();
                    }}
                    style={{ padding: "12px", marginLeft: "8px" }}
                >
                    Upcoming
                </button>
            </form>

            <h2>{search ? "Search Results" : "Upcoming Movies"}</h2>

            {loading ? (
                <h3>Loading...</h3>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                    gap: "20px"
                }}>
                    {movies.map((movie) => (
                        <div key={movie.id}>
                            {movie.poster_path && (
                                <img
                                    src={IMAGE_URL + movie.poster_path}
                                    alt={movie.title}
                                    style={{ width: "100%", borderRadius: "10px" }}
                                />
                            )}

                            <h3>{movie.title}</h3>
                            <p>Release: {movie.release_date}</p>
                            <p>Rating: ⭐ {movie.vote_average?.toFixed(1)}</p>
                        </div>
                    ))}
                </div>
            )}

            {!loading && movies.length === 0 && (
                <p>No movies found.</p>
            )}
        </div>
    );
}
