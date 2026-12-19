"use client";
import { useState, useEffect } from "react";
import Spinner from "./Spinner";
import Movie from "./Movie";
import Marquee from "./Marquee";
import Link from "next/link";

const TrendingMovies = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1000);
  const [totalResults, setTotalResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMoviesData = async () => {
      try {
        let url =
          "https://api.themoviedb.org/3/trending/all/day?language=en-US&page=1";

        const options = {
          method: "GET",
          headers: {
            accept: "application/json",
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlOGI5M2NlZTg4ZjUxYTU1NWY2OTlmOTk2M2FlODUyYiIsInN1YiI6IjYyODliZDZiZmQxNDBiMDA1MDBjMDVjNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.YPfcRUkflgj9IqMPO1S6SLW6wFJ7pprsFoXZIWtpmjI",
          },
          next: {
            revalidate: 120,
          },
        };
        let res = await fetch(url, options);
        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }
        let result = await res.json();
        console.log("results", result);
        setMovies(result.results);
        setPage(result.page);
        setTotalPages(result.total_pages);
        setTotalResults(result.total_results);
      } catch (error) {
        console.log("Error fetching trending movies", error);
      } finally {
        setLoading(false);
      }
    };
    if (movies.length === 0) {
      fetchMoviesData();
    }
  }, [movies]);
  return (
    <section className="shell pb-6 pt-10 md:pt-14">
      <Marquee lines={["NOW SHOWING", "TRENDING TODAY"]} />
      <div className="mt-12 flex items-baseline justify-between gap-4 md:mt-16">
        <h2>Trending today</h2>
        <Link href="/movies" className="text-sm text-beam hover:underline">
          Browse by genre
        </Link>
      </div>
      <p className="mt-2 max-w-prose text-muted">
        The films and shows people are watching most right now, ranked by TMDB.
      </p>
      {loading && <Spinner loading={loading} />}
      {!loading && movies.length === 0 && (
        <p className="mt-10 text-muted">
          Trending titles couldn&apos;t load. Check your connection and refresh the page.
        </p>
      )}
      <ol className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
        {movies.map((movie, i) => (
          <li key={movie.id}>
            <Movie movie={movie} rank={i + 1} />
          </li>
        ))}
      </ol>
    </section>
  );
};

export default TrendingMovies;
