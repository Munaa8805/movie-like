import React from "react";
import Link from "next/link";
import Marquee from "./components/Marquee";

const NotFoundPage = () => {
  return (
    <section className="shell py-16 text-center">
      <Marquee lines={["404", "NO SHOWING"]} />
      <h1 className="mt-12 text-4xl md:text-5xl">This page isn&apos;t playing</h1>
      <p className="mx-auto mt-4 max-w-prose text-muted">
        The address may be mistyped, or the page has moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-sm bg-bulb px-5 py-3 font-semibold text-house hover:bg-milk"
      >
        Go to trending
      </Link>
    </section>
  );
};

export default NotFoundPage;
