"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Spinner from "./Spinner";
import { moviesHref } from "./AllMovies";
import { useGlobalContext } from "@/context/GlobalContext";

const Sidebar = () => {
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  // While searching, no genre applies, so none is highlighted
  const searching = Boolean((searchParams.get("q") || "").trim());
  const selectedGenre = Number(searchParams.get("genre")) || null;
  const {
    globalGenresType,
    setGlobalGenresType,
  } = useGlobalContext();

  useEffect(() => {
    const fetchGenresData = async () => {
      try {
        let url = "https://api.themoviedb.org/3/genre/movie/list?language=en";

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
          throw new Error("Failed to fetch genres data");
        }
        let result = await res.json();

        setGlobalGenresType(result.genres);
      } catch (error) {
        console.log("Error fetching trending movies", error);
      } finally {
        setLoading(false);
      }
    };
    if (globalGenresType.length === 0) {
      fetchGenresData();
    }
  }, [globalGenresType]);
  return (
    <nav aria-label="Genres" className="md:sticky md:top-6">
      <h2 className="mb-3 text-xl text-muted md:text-2xl">Genres</h2>
      {loading && globalGenresType.length === 0 && <Spinner loading />}
      <ul className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:gap-0.5 md:overflow-visible md:pb-0">
        {[{ id: null, name: "All genres" }, ...globalGenresType].map((item) => {
          const active = !searching && selectedGenre === item.id;
          return (
            <li key={item.id ?? "all"} className="shrink-0">
              <Link
                href={moviesHref(item.id, 1)}
                aria-current={active ? "page" : undefined}
                className={`block w-full whitespace-nowrap rounded-full border px-3 py-1.5 text-sm transition-colors md:rounded-none md:border-0 md:border-l-2 md:px-3 md:py-2 md:text-base ${
                  active
                    ? "border-bulb bg-bulb text-house md:bg-velvet md:text-bulb"
                    : "border-seam text-ticket hover:text-beam md:border-transparent"
                }`}
              >
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Sidebar;
