"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";

const Movie = ({ movie, rank, role }) => {
  const title = movie.title || movie.name || "Untitled";
  const date = movie.release_date || movie.first_air_date;
  const year = date ? date.slice(0, 4) : null;

  return (
    <Link href={`/movies/${movie.id}`} className="group block rounded-sm">
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-sm bg-velvet ring-1 ring-seam">
        {movie.poster_path ? (
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            fill
            sizes="(min-width: 976px) 20vw, (min-width: 768px) 30vw, 50vw"
            alt=""
          />
        ) : (
          <div className="grid h-full place-items-center p-4 text-center font-display text-2xl font-extrabold text-muted">
            {title}
          </div>
        )}
        {rank ? (
          <span className="absolute left-0 top-0 bg-house/85 px-2.5 py-1 font-display text-2xl font-black leading-none text-milk">
            {rank}
          </span>
        ) : null}
      </div>
      <h3 className="mt-3 line-clamp-2 text-base leading-snug group-hover:text-beam">{title}</h3>
      {role && <p className="mt-0.5 line-clamp-1 text-sm text-ticket/80">as {role}</p>}
      <p className="mt-1 flex items-center gap-3 text-sm text-muted">
        {year && <span>{year}</span>}
        {movie.vote_average ? (
          <span className="flex items-center gap-1 text-bulb">
            <FaStar aria-hidden="true" className="h-3 w-3" />
            <span>{movie.vote_average.toFixed(1)}</span>
            <span className="sr-only">out of 10</span>
          </span>
        ) : null}
        {movie.original_language && (
          <span className="uppercase">{movie.original_language}</span>
        )}
      </p>
    </Link>
  );
};

export default Movie;
