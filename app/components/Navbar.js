"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { FaGoogle } from "react-icons/fa";
import Link from "next/link";
import Logo from "../../public/movielike.svg";
import { signIn, signOut, useSession, getProviders } from "next-auth/react";
import profileDefault from "@/app/assets/profile.png";
// import { getSessionUser } from "../../utils/getSessionUser";

const Navbar = () => {
  const { data: session } = useSession();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [providers, setProviders] = useState(null);
  const pathname = usePathname();
  const router = useRouter();
  const profileImage = session?.user?.image;
  useEffect(() => {
    const setAuthProviders = async () => {
      const res = await getProviders();
      setProviders(res);
    };
    setAuthProviders();
  }, []);
  const links = [
    { href: "/", label: "Trending" },
    { href: "/movies", label: "Movies" },
    ...(session ? [{ href: "/movies/favorite", label: "Favorites" }] : []),
  ];
  const linkClass = (href) =>
    `px-1 py-2 text-sm font-medium border-b-2 transition-colors ${
      pathname === href
        ? "border-bulb text-ticket"
        : "border-transparent text-muted hover:text-ticket"
    }`;

  return (
    <nav className="border-b border-seam bg-house">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <Link className="flex items-center gap-2.5" href="/">
            <Image className="h-7 w-auto" src={Logo} alt="" />
            <span className="font-display text-2xl font-black text-ticket">Movie like</span>
          </Link>
          <div className="hidden gap-6 md:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {!session &&
            providers &&
            Object.values(providers).map((provider) => (
              <button
                key={provider.name}
                onClick={() => signIn(provider.id)}
                className="hidden items-center gap-2 rounded-sm border border-seam px-3 py-2 text-sm text-ticket hover:border-beam md:flex"
              >
                <FaGoogle aria-hidden="true" />
                <span>Sign in with {provider.name}</span>
              </button>
            ))}

          {session && (
            <div className="relative">
              <button
                type="button"
                className="flex rounded-full ring-1 ring-seam"
                id="user-menu-button"
                aria-expanded={isProfileMenuOpen}
                aria-haspopup="menu"
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              >
                <span className="sr-only">Open account menu</span>
                <Image
                  className="h-8 w-8 rounded-full"
                  src={profileImage || profileDefault}
                  alt=""
                  width={40}
                  height={40}
                />
              </button>
              {isProfileMenuOpen && (
                <div
                  id="user-menu"
                  className="absolute right-0 z-20 mt-2 w-48 rounded-sm border border-seam bg-velvet py-1 shadow-xl"
                  role="menu"
                >
                  <p className="truncate px-4 py-2 text-xs text-muted">{session.user?.email}</p>
                  <button
                    className="block w-full px-4 py-2 text-left text-sm text-ticket hover:bg-seam"
                    role="menuitem"
                    onClick={() => {
                      setIsProfileMenuOpen(false);
                      signOut();
                      router.push("/");
                    }}
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            type="button"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className="rounded-sm p-2 text-muted hover:text-ticket md:hidden"
          >
            <span className="sr-only">Open main menu</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-menu" className="shell flex flex-col gap-1 border-t border-seam pb-4 pt-2 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`py-2 text-base ${pathname === l.href ? "text-bulb" : "text-ticket"}`}
            >
              {l.label}
            </Link>
          ))}
          {!session &&
            providers &&
            Object.values(providers).map((provider) => (
              <button
                key={provider.name}
                onClick={() => signIn(provider.id)}
                className="mt-2 flex items-center gap-2 self-start rounded-sm border border-seam px-3 py-2 text-sm text-ticket"
              >
                <FaGoogle aria-hidden="true" />
                <span>Sign in with {provider.name}</span>
              </button>
            ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
