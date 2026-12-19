import React from "react";
import Image from "next/image";
import Link from "next/link";

const MAX_CAST = 20;

const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

// Top-billed actors with photo, name and the character they play
const Cast = ({ cast = [] }) => {
  const people = [...cast].sort((a, b) => a.order - b.order).slice(0, MAX_CAST);
  if (people.length === 0) return null;

  return (
    <section aria-labelledby="cast-heading" className="shell mt-20 border-t border-seam pt-10">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="cast-heading">Cast</h2>
        {cast.length > people.length && (
          <p className="text-sm text-muted">
            Top {people.length} of {cast.length} actors
          </p>
        )}
      </div>
      <ul className="-mx-4 mt-8 flex snap-x gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        {people.map((person) => (
          <li key={person.credit_id} className="w-32 shrink-0 snap-start sm:w-36">
            <Link href={`/actors/${person.id}`} className="group block rounded-sm">
            <div className="relative aspect-[2/3] overflow-hidden rounded-sm bg-velvet ring-1 ring-seam">
              {person.profile_path ? (
                <Image
                  src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                  alt=""
                  fill
                  sizes="144px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="grid h-full place-items-center font-display text-4xl font-black text-muted"
                >
                  {initials(person.name)}
                </span>
              )}
            </div>
            <p className="mt-3 font-semibold leading-snug group-hover:text-beam">{person.name}</p>
            {person.character && (
              <p className="mt-0.5 line-clamp-2 text-sm leading-snug text-muted">{person.character}</p>
            )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Cast;
