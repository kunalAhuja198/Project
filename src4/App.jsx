import axios from "axios";
import { useState, useEffect, useRef } from "react";

const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(255px, 1fr))",
    gap: "1rem",
};

export function App() {
    const [movies, setMovies] = useState([]);
    const [title, setTitle] = useState("");
    const [debouncedTitle, setDebouncedTitle] = useState("");
    const [error, setError] = useState("");

    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);
    const [loadError, setLoadError] = useState(false);
    const [retryCount, setRetryCount] = useState(0);

    const endRef = useRef(null);
    const loadingRef = useRef(false);
    const hasMoreRef = useRef(true);

    // Keep ref updated with hasMore state
    hasMoreRef.current = hasMore;

    // Debounce search input
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setDebouncedTitle(title);
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [title]);

    // Filter movies locally
    const filteredMovies = movies.filter((movie) =>
        movie.title?.toLowerCase().includes(
            debouncedTitle.trim().toLowerCase()
        )
    );

    // Fetch movies
    useEffect(() => {
        const controller = new AbortController();

        const getMovies = async () => {
            loadingRef.current = true;
            setLoading(true);
            setLoadError(false);
            setError("");

            try {
                const apiKey = import.meta.env.VITE_TMDB_API_KEY;

                if (!apiKey) {
                    throw new Error("Missing VITE_TMDB_API_KEY in .env file");
                }

                const res = await axios.get(
                    "https://api.themoviedb.org/3/discover/movie",
                    {
                        params: {
                            api_key: apiKey,
                            page: page,
                        },
                        signal: controller.signal,
                    }
                );

                const incoming = res.data.results || [];
                const totalPages = Math.min(res.data.total_pages || 1, 500);

                setMovies((prev) => {
                    if (page === 1) {
                        return incoming;
                    }

                    const seenIds = new Set(
                        prev.map((movie) => movie.id)
                    );

                    const uniqueNew = incoming.filter(
                        (movie) => !seenIds.has(movie.id)
                    );

                    return [...prev, ...uniqueNew];
                });

                setHasMore(page < totalPages);
            } catch (err) {
                if (!controller.signal.aborted) {
                    console.error(err);

                    if (page === 1) {
                        setError(err.message || "Failed to load movies");
                    } else {
                        setLoadError(true);
                    }
                }
            } finally {
                if (!controller.signal.aborted) {
                    loadingRef.current = false;
                    setLoading(false);
                }
            }
        };

        getMovies();

        return () => {
            controller.abort();
        };
    }, [page, retryCount]);

    // Infinite scroll
    useEffect(() => {
        const target = endRef.current;

        if (!target) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];

                if (
                    entry.isIntersecting &&
                    !loadingRef.current &&
                    hasMoreRef.current &&
                    !loadError
                ) {
                    loadingRef.current = true;
                    setPage((prev) => prev + 1);
                }
            },
            {
                root: null,
                rootMargin: "300px",
                threshold: 0,
            }
        );

        observer.observe(target);

        return () => observer.disconnect();
    }, [loadError]);

    return (
        <div className="hf bg71">
            <div className="bh5 p2 fxc jsb bg50">
                <h3>Movies App</h3>

                <input
                    type="text"
                    name="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="search title..."
                    className="w15"
                />

                <button
                    type="button"
                    onClick={() => setTitle("")}
                >
                    Clear
                </button>
            </div>

            {error && <p className="p2">{error}</p>}

            {!error && (
                <>
                    <main className="p2 mt2" style={gridStyle}>
                        {filteredMovies.length > 0 ? (
                            filteredMovies.map((movie) =>
                                movie.poster_path ? (
                                    <div key={movie.id}>
                                        <img
                                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                            alt={movie.title || "Movie Poster"}
                                            style={{
                                                width: "100%",
                                                display: "block",
                                            }}
                                        />
                                    </div>
                                ) : null
                            )
                        ) : !loading ? (
                            <p>
                                No movies match "{debouncedTitle}".
                            </p>
                        ) : null}
                    </main>

                    {loading && (
                        <p className="p2">Loading movies...</p>
                    )}

                    {loadError && (
                        <p className="p2">
                            Could not load more movies.{" "}
                            <button
                                type="button"
                                onClick={() => {
                                    setLoadError(false);
                                    setRetryCount((c) => c + 1);
                                }}
                            >
                                Retry
                            </button>
                        </p>
                    )}

                    {hasMore && (
                        <div
                            ref={endRef}
                            style={{ height: "20px" }}
                        />
                    )}

                    {!hasMore && movies.length > 0 && (
                        <p className="p2">No more movies.</p>
                    )}
                </>
            )}
        </div>
    );
}