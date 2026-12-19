import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-seam">
      <div className="shell flex flex-col gap-4 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {year} <a className="text-ticket hover:text-beam" href="https://munaa.pro/">Munaa Pro</a>.
          Movie data from TMDB.
        </p>
        <div className="flex gap-5">
          <a href="https://github.com/Munaa8805" target="_blank" rel="noreferrer" className="hover:text-ticket" aria-label="GitHub">
            <FaGithub className="h-6 w-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/munaa-tsetsegmaa-39a95664/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-ticket"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="h-6 w-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
