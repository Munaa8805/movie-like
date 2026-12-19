"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Movie from "./Movie";
import Spinner from "./Spinner";
import { moviesHref } from "./AllMovies";

const COUNT = 5;

// Popular movies from the same genre, shown under a movie's details
const SimilarMovies = ({ genre, excludeId }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!genre) return;
    const controller = new AbortController();
    const fetchSimilar = async () => {
      setLoading(true);
      setFailed(false);
      try {
        const params = new URLSearchParams({
          language: "en-US",
          sort_by: "popularity.desc",
          include_adult: "false",
          with_genres: String(genre.id),
          page: "1",
        });
        const res = await fetch(`https://api.themoviedb.org/3/discover/movie?${params}`, {
          signal: controller.signal,
          headers: {
            accept: "application/json",
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlOGI5M2NlZTg4ZjUxYTU1NWY2OTlmOTk2M2FlODUyYiIsInN1YiI6IjYyODliZDZiZmQxNDBiMDA1MDBjMDVjNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.YPfcRUkflgj9IqMPO1S6SLW6wFJ7pprsFoXZIWtpmjI",
          },
        });
        if (!res.ok) throw new Error(`TMDB returned ${res.status}`);
        const result = await res.json();
        setMovies(
          (result.results || []).filter((m) => m.id !== Number(excludeId)).slice(0, COUNT)
        );
      } catch (err) {
        if (err.name === "AbortError") return;
        console.log("Similar movies error", err);
        setFailed(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    fetchSimilar();
    return () => controller.abort();
  }, [genre, excludeId]);

  if (!genre) return null;

  return (
    <section aria-labelledby="similar-heading" className="shell mt-20 border-t border-seam pt-10">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="similar-heading">More {genre.name.toLowerCase()}</h2>
        <Link href={moviesHref(genre.id, 1)} className="text-sm text-beam hover:underline">
          See all {genre.name.toLowerCase()} movies
        </Link>
      </div>
      {loading && <Spinner />}
      {!loading && failed && (
        <p className="mt-6 text-muted">Related movies couldn&apos;t load. Refresh the page to try again.</p>
      )}
      {!loading && !failed && movies.length > 0 && (
        <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {movies.map((m) => (
            <li key={m.id}>
              <Movie movie={m} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default SimilarMovies;
