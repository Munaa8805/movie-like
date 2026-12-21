"use client";
import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useGlobalContext } from "@/context/GlobalContext";
import Spinner from "./Spinner";
import Movie from "./Movie";
import Pagination from "./Pagination";
import MovieSearch from "./MovieSearch";

// TMDB's discover and search endpoints refuse pages above 500
const MAX_PAGES = 500;

// TMDB search can't filter by genre, so a query takes precedence over a genre
export function moviesHref(genre, page, query) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  else if (genre) params.set("genre", genre);
  if (page && page > 1) params.set("page", page);
  const qs = params.toString();
  return qs ? `/movies?${qs}` : "/movies";
}

const AllMovies = () => {
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") || "").trim();
  const genre = query ? null : Number(searchParams.get("genre")) || null;
  const page = Math.min(Math.max(Number(searchParams.get("page")) || 1, 1), MAX_PAGES);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [datas, setDatas] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const { globalGenresType } = useGlobalContext();

  useEffect(() => {
    const controller = new AbortController();
    const fetchGenreMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams({
          language: "en-US",
          include_adult: "false",
          page: String(page),
        });
        let endpoint = "discover/movie";
        if (query) {
          endpoint = "search/movie";
          params.set("query", query);
        } else {
          params.set("sort_by", "popularity.desc");
          if (genre) params.set("with_genres", String(genre));
        }

        const res = await fetch(`https://api.themoviedb.org/3/${endpoint}?${params}`, {
          method: "GET",
          signal: controller.signal,
          headers: {
            accept: "application/json",
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlOGI5M2NlZTg4ZjUxYTU1NWY2OTlmOTk2M2FlODUyYiIsInN1YiI6IjYyODliZDZiZmQxNDBiMDA1MDBjMDVjNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.YPfcRUkflgj9IqMPO1S6SLW6wFJ7pprsFoXZIWtpmjI",
          },
        });
        if (!res.ok) {
          throw new Error(`TMDB returned ${res.status}`);
        }
        const result = await res.json();
        setDatas(result.results || []);
        setTotalPages(Math.min(result.total_pages || 1, MAX_PAGES));
        setTotalResults(result.total_results || 0);
      } catch (err) {
        if (err.name === "AbortError") return;
        console.log("Error fetching movies", err);
        setDatas([]);
        setError("Movies couldn't load. Check your connection and try again.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    fetchGenreMovies();
    window.scrollTo({ top: 0 });
    return () => controller.abort();
  }, [genre, page, query]);

  const genreName = globalGenresType.find((g) => g.id === genre)?.name;

  return (
    <div className="w-full">
      <MovieSearch />
      <h1 className="mt-8 break-words text-4xl md:text-6xl">
        {query ? `\u201c${query}\u201d` : genreName ? genreName : "Popular now"}
      </h1>
      <p className="mt-2 text-muted">
        {query
          ? loading
            ? "Searching\u2026"
            : `${totalResults.toLocaleString()} ${totalResults === 1 ? "movie matches" : "movies match"} your search.`
          : genreName
          ? `${totalResults.toLocaleString()} ${genreName.toLowerCase()} movies, most popular first.`
          : "Search by title, or pick a genre to narrow the list."}
      </p>
      {loading && <Spinner loading={loading} />}
      {!loading && error && <p className="mt-10 text-muted">{error}</p>}
      {!loading && !error && datas.length === 0 && (
        <p className="mt-10 text-muted">
          {query
            ? "No movies match that title. Check the spelling or try a shorter search."
            : "No movies found on this page. Try another genre or go back to page 1."}
        </p>
      )}
      {!loading && (
        <>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 xl:grid-cols-4">
            {datas.map((movie) => (
              <li key={movie.id}>
                <Movie movie={movie} />
              </li>
            ))}
          </ul>
          <Pagination page={page} totalPages={totalPages} hrefFor={(p) => moviesHref(genre, p, query)} />
        </>
      )}
    </div>
  );
};

export default AllMovies;
