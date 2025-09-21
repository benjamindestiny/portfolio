import { useState, useEffect } from "react";
import { navLinks } from "../constants";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`navbar ${
        scrolled ? "scrolled" : "not-scrolled"
      } mb-6 fixed top-0 left-0 w-full z-50`}
    >
      <div className="inner flex justify-between items-center px-5 md:px-10 py-3">
        {/* Logo */}
        <a href="#hero" className="logo flex-shrink-0">
          <img
            src="/images/mine2.png"
            alt="logo"
            className="w-28 h-auto md:w-40" // ✅ smaller on mobile
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex">
          <ul className="flex gap-6">
            {navLinks.map(({ link, name }) => (
              <li key={name} className="group">
                <a
                  href={link}
                  className="text-white hover:text-gray-300 transition"
                >
                  <span>{name}</span>
                  <span className="underline" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact Button (desktop only) */}
        <a
          href="#contact"
          className="hidden md:flex contact-btn group ml-6 px-4 py-2 rounded-lg bg-[#cd7c2e] text-white hover:bg-[#b56a25] transition"
        >
          <span>Contact me</span>
        </a>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`h-1 w-6 bg-white mb-1 rounded transition ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`h-1 w-6 bg-white mb-1 rounded transition ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-1 w-6 bg-white rounded transition ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1a1a1a] p-5">
          <ul className="flex flex-col gap-4">
            {navLinks.map(({ link, name }) => (
              <li key={name}>
                <a
                  href={link}
                  className="text-white block hover:text-[#cd7c2e] transition"
                  onClick={() => setMenuOpen(false)}
                >
                  {name}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="block w-full text-center bg-[#cd7c2e] text-white px-4 py-2 rounded-lg hover:bg-[#b56a25] transition"
                onClick={() => setMenuOpen(false)}
              >
                Contact me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default NavBar;
