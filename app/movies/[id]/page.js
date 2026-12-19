"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import Spinner from "@/app/components/Spinner";
import SimilarMovies from "@/app/components/SimilarMovies";
import Cast from "@/app/components/Cast";
import { FaArrowLeft, FaStar } from "react-icons/fa";
import EigtheenPlus from "../../assets/18.png";

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchMovieData = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const url = `https://api.themoviedb.org/3/movie/${id}?language=en-US&append_to_response=credits`;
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
        setMovie(result);
      } catch (error) {
        console.log("Movie detail error", error);
        setMovie(null);
      } finally {
        setLoading(false);
      }
    };
    fetchMovieData();
    window.scrollTo({ top: 0 });
  }, [id]);
  if (loading) {
    return <Spinner />;
  }
  if (movie === null) {
    return (
      <section className="shell py-16">
        <h1 className="text-4xl">Movie not found</h1>
        <p className="mt-3 text-muted">This movie may have been removed from TMDB.</p>
        <Link href="/movies" className="mt-6 inline-block text-beam hover:underline">
          Back to movies
        </Link>
      </section>
    );
  }

  const year = movie.release_date ? movie.release_date.slice(0, 4) : null;
  const hours = movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : null;
  const facts = [
    ["Released", movie.release_date],
    ["Runtime", hours],
    ["Language", movie.spoken_languages?.map((l) => l.english_name || l.name).join(", ")],
    ["Revenue", movie.revenue ? `$${movie.revenue.toLocaleString()}` : null],
    ["Votes", movie.vote_count ? movie.vote_count.toLocaleString() : null],
  ].filter(([, v]) => v);

  return (
    <article>
      <div className="relative h-56 overflow-hidden md:h-80">
        {movie.backdrop_path && (
          <Image
            src={`https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`}
            alt=""
            fill
            sizes="100vw"
            priority
            className="object-cover opacity-50"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-house" />
        <div className="shell relative pt-6">
          <Link href="/movies" className="inline-flex items-center gap-2 text-sm text-ticket hover:text-beam">
            <FaArrowLeft aria-hidden="true" /> Back to movies
          </Link>
        </div>
      </div>

      <div className="shell -mt-32 grid gap-8 md:-mt-48 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-12">
        <div className="relative mx-auto aspect-[2/3] w-48 overflow-hidden rounded-sm bg-velvet shadow-2xl ring-1 ring-seam md:w-full">
          {movie.poster_path && (
            <Image
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={`${movie.title} poster`}
              fill
              sizes="(min-width: 768px) 18rem, 12rem"
              priority
              className="object-cover"
            />
          )}
        </div>

        <div className="md:pt-40">
          <h1 className="text-5xl md:text-7xl">{movie.title}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-4 text-muted">
            {year && <span>{year}</span>}
            {movie.vote_average ? (
              <span className="flex items-center gap-1.5 text-bulb">
                <FaStar aria-hidden="true" />
                {movie.vote_average.toFixed(1)}
                <span className="text-muted">/ 10</span>
              </span>
            ) : null}
            {movie.adult ? (
              <Image src={EigtheenPlus} alt="Adults only" className="h-7 w-7" />
            ) : null}
          </p>
          {movie.tagline && <p className="mt-6 font-display text-2xl font-extrabold text-milk">{movie.tagline}</p>}
          <p className="mt-4 max-w-prose text-lg leading-relaxed">{movie.overview}</p>

          {movie.genres?.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Genres">
              {movie.genres.map((genre) => (
                <li key={genre.id} className="chip">
                  {genre.name}
                </li>
              ))}
            </ul>
          )}

          <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-5 border-t border-seam pt-6 sm:grid-cols-3">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="mt-1 font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          {movie.production_companies?.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl md:text-3xl">Made by</h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {movie.production_companies.map((company) => (
                  <li
                    key={company.id}
                    className="flex items-center gap-3 rounded-sm bg-velvet px-4 py-3 text-sm"
                  >
                    {company.logo_path && (
                      <span className="relative h-7 w-16 rounded-sm bg-milk">
                        <Image
                          src={`https://image.tmdb.org/t/p/w185${company.logo_path}`}
                          alt=""
                          fill
                          sizes="64px"
                          className="object-contain p-1"
                        />
                      </span>
                    )}
                    <span>
                      {company.name}
                      {company.origin_country && (
                        <span className="ml-2 text-muted">{company.origin_country}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {movie.homepage && (
            <a
              href={movie.homepage}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-block rounded-sm bg-bulb px-5 py-3 font-semibold text-house hover:bg-milk"
            >
              Visit official site
            </a>
          )}
        </div>
      </div>

      <Cast cast={movie.credits?.cast} />

      <SimilarMovies genre={movie.genres?.[0]} excludeId={movie.id} />
    </article>
  );
};

export default MovieDetail;
