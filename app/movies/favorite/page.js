import React from "react";
import Link from "next/link";

const FavoriteMovies = () => {
  return (
    <section className="shell py-14">
      <h1>Favorite movies</h1>
      <p className="mt-4 max-w-prose text-muted">
        Movies you save will show up here.
      </p>
      <Link
        href="/movies"
        className="mt-8 inline-block rounded-sm bg-bulb px-5 py-3 font-semibold text-house hover:bg-milk"
      >
        Browse movies
      </Link>
    </section>
  );
};

export default FavoriteMovies;
