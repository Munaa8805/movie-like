"use client";
import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FaSearch, FaTimes } from "react-icons/fa";
import { moviesHref } from "./AllMovies";

// Wait this long after the last keystroke before searching
const DEBOUNCE_MS = 400;

const MovieSearch = () => {
  const router = useRouter();
  const urlQuery = (useSearchParams().get("q") || "").trim();
  const [value, setValue] = useState(urlQuery);

  // Keep the field in step when the URL changes elsewhere (genre link, back button)
  useEffect(() => {
    setValue(urlQuery);
  }, [urlQuery]);

  // Search as the user types; replace so each keystroke isn't a history entry
  useEffect(() => {
    const next = value.trim();
    if (next === urlQuery) return;
    const timer = setTimeout(() => {
      router.replace(moviesHref(null, 1, next), { scroll: false });
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [value, urlQuery, router]);

  const submit = (e) => {
    e.preventDefault();
    const next = value.trim();
    if (next !== urlQuery) router.push(moviesHref(null, 1, next));
  };

  const clear = () => {
    setValue("");
    router.push(moviesHref(null, 1));
  };

  return (
    <form role="search" onSubmit={submit} className="relative w-full md:max-w-sm">
      <label htmlFor="movie-search" className="sr-only">
        Search movies
      </label>
      <FaSearch
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
      />
      <input
        id="movie-search"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search by title"
        autoComplete="off"
        className="h-11 w-full rounded-full border border-seam bg-velvet pl-10 pr-10 text-ticket placeholder:text-muted focus:border-bulb focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={clear}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-beam"
        >
          <FaTimes aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      )}
    </form>
  );
};

export default MovieSearch;
