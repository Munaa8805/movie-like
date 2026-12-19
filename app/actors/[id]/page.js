"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import Spinner from "@/app/components/Spinner";
import Movie from "@/app/components/Movie";

const RECENT_COUNT = 5;

// Talk shows, documentaries and specials where the person appears as themselves
const isSelfRole = (character = "", name = "") => {
  const role = character.trim().toLowerCase();
  return /^(self|himself|herself|themselves)\b/.test(role) || role === name.trim().toLowerCase();
};

// Last N released movies with an acting role, newest first
function recentMovies(credits = [], count, name) {
  const today = new Date().toISOString().slice(0, 10);
  const seen = new Set();
  return credits
    .filter((m) => m.release_date && m.release_date <= today && !isSelfRole(m.character, name))
    .sort((a, b) => b.release_date.localeCompare(a.release_date))
    .filter((m) => (seen.has(m.id) ? false : seen.add(m.id)))
    .slice(0, count);
}

function formatDate(iso) {
  if (!iso) return null;
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function ageOf(birthday, deathday) {
  if (!birthday) return null;
  const end = deathday ? new Date(deathday) : new Date();
  const start = new Date(birthday);
  let age = end.getFullYear() - start.getFullYear();
  const beforeBirthday =
    end.getMonth() < start.getMonth() ||
    (end.getMonth() === start.getMonth() && end.getDate() < start.getDate());
  return beforeBirthday ? age - 1 : age;
}

const ActorDetail = () => {
  const { id } = useParams();
  const router = useRouter();
  const [person, setPerson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showFullBio, setShowFullBio] = useState(false);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    const fetchPerson = async () => {
      setLoading(true);
      setShowFullBio(false);
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/person/${id}?language=en-US&append_to_response=movie_credits`,
          {
            signal: controller.signal,
            headers: {
              accept: "application/json",
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlOGI5M2NlZTg4ZjUxYTU1NWY2OTlmOTk2M2FlODUyYiIsInN1YiI6IjYyODliZDZiZmQxNDBiMDA1MDBjMDVjNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.YPfcRUkflgj9IqMPO1S6SLW6wFJ7pprsFoXZIWtpmjI",
            },
          }
        );
        if (!res.ok) throw new Error(`TMDB returned ${res.status}`);
        setPerson(await res.json());
      } catch (err) {
        if (err.name === "AbortError") return;
        console.log("Actor detail error", err);
        setPerson(null);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    fetchPerson();
    window.scrollTo({ top: 0 });
    return () => controller.abort();
  }, [id]);

  if (loading) return <Spinner />;

  if (!person) {
    return (
      <section className="shell py-16">
        <h1 className="text-4xl">Actor not found</h1>
        <p className="mt-3 text-muted">This person may have been removed from TMDB.</p>
        <Link href="/movies" className="mt-6 inline-block text-beam hover:underline">
          Browse movies
        </Link>
      </section>
    );
  }

  const age = ageOf(person.birthday, person.deathday);
  const facts = [
    ["Known for", person.known_for_department],
    [
      "Born",
      person.birthday &&
        `${formatDate(person.birthday)}${!person.deathday && age !== null ? ` (age ${age})` : ""}`,
    ],
    ["Died", person.deathday && `${formatDate(person.deathday)} (age ${age})`],
    ["Birthplace", person.place_of_birth],
    ["Movies", person.movie_credits?.cast?.length ? person.movie_credits.cast.length.toLocaleString() : null],
  ].filter(([, v]) => v);

  const bio = person.biography?.trim();
  const paragraphs = bio ? bio.split(/\n+/).filter(Boolean) : [];
  const longBio = paragraphs.length > 2 || (bio && bio.length > 700);
  const shownParagraphs = showFullBio || !longBio ? paragraphs : paragraphs.slice(0, 2);
  const recent = recentMovies(person.movie_credits?.cast, RECENT_COUNT, person.name);

  return (
    <article className="pb-6">
      <div className="shell pt-6">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-sm text-ticket hover:text-beam"
        >
          <FaArrowLeft aria-hidden="true" /> Back
        </button>
      </div>

      <div className="shell mt-8 grid gap-8 md:grid-cols-[minmax(0,16rem)_1fr] md:gap-12">
        <div className="relative mx-auto aspect-[2/3] w-44 overflow-hidden rounded-sm bg-velvet shadow-2xl ring-1 ring-seam md:w-full">
          {person.profile_path ? (
            <Image
              src={`https://image.tmdb.org/t/p/w500${person.profile_path}`}
              alt={person.name}
              fill
              sizes="(min-width: 768px) 16rem, 11rem"
              priority
              className="object-cover"
            />
          ) : (
            <span className="grid h-full place-items-center font-display text-6xl font-black text-muted">
              {person.name
                .split(" ")
                .slice(0, 2)
                .map((p) => p[0])
                .join("")}
            </span>
          )}
        </div>

        <div>
          <h1 className="text-5xl md:text-7xl">{person.name}</h1>

          <dl className="mt-8 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-5 border-t border-seam pt-6 sm:grid-cols-3">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="mt-1 font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          <section aria-labelledby="bio-heading" className="mt-10 max-w-prose">
            <h2 id="bio-heading" className="text-2xl md:text-3xl">
              Biography
            </h2>
            {paragraphs.length === 0 ? (
              <p className="mt-4 text-muted">TMDB has no biography for {person.name} yet.</p>
            ) : (
              <div id="bio-text" className="mt-4 space-y-4 leading-relaxed">
                {shownParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            )}
            {longBio && (
              <button
                type="button"
                aria-expanded={showFullBio}
                aria-controls="bio-text"
                onClick={() => setShowFullBio(!showFullBio)}
                className="mt-4 text-sm text-beam hover:underline"
              >
                {showFullBio ? "Show less" : "Read full biography"}
              </button>
            )}
          </section>
        </div>
      </div>

      <section aria-labelledby="recent-heading" className="shell mt-20 border-t border-seam pt-10">
        <h2 id="recent-heading">Latest movies</h2>
        <p className="mt-2 text-muted">
          Most recent released movies with an acting role, newest first.
        </p>
        {recent.length === 0 ? (
          <p className="mt-6 text-muted">No released movies with an acting role on TMDB.</p>
        ) : (
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {recent.map((m) => (
              <li key={m.id}>
                <Movie movie={m} role={m.character} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
};

export default ActorDetail;
