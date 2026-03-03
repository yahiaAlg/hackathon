import React, { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { navLinks } from "@/constants";
import { hackathonLogo, menu, close } from "@/assets";
import { PageProps } from "@/types";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import ResponsiveNavLink from "../ResponsiveNavLink";

const NEW_REGISTRATION_LINK = 'https://docs.google.com/forms/d/e/1FAIpQLSeO8eYh_7o_wpjN7lw-67MUZx6ezhak8kAirWPRgQf44ZR0qg/viewform';

const Navbar = () => {
  const { auth } = usePage<PageProps>().props;
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full fixed top-0 z-20 transition-colors duration-300 ${
        scrolled ? "bg-primary text-white" : "text-white bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <Link className="flex w-1/3 items-center gap-2" href={route("welcome")}>
            <img src={hackathonLogo} alt="logo" className="w-10 h-10 object-contain" />
            <p>هاكثون الهندسة العكسية</p>
          </Link>

          {/* Desktop Menu Links */}
          <div className="w-1/3 hidden md:flex justify-center">
            <div className="flex items-baseline space-x-4">
              {navLinks.map((nav) => (
                <Link
                  key={nav.id}
                  href={route(nav.link)}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    active === nav.title
                      ? "bg-blue-400 text-white"
                      : "hover:bg-blue-300 hover:text-white"
                  }`}
                  onClick={() => setActive(nav.title)}
                >
                  {nav.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Auth Links */}
          <div className="w-1/3 hidden md:flex justify-end">
            <div className="flex items-center space-x-4">
              <a
                href={NEW_REGISTRATION_LINK}
                className="text-sm font-medium px-3 py-2 rounded-md hover:bg-blue-400 hover:text-white"
              >
                التسجيل في المسابقة
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="mr-2 flex md:hidden">
            <button
              onClick={() => setToggle(!toggle)}
              className="inline-flex items-center justify-center p-2 rounded-md hover:bg-blue-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <img
                src={toggle ? close : menu}
                alt="menu"
                className="h-6 w-6"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {toggle && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 bg-[#1856BA] text-white space-y-1 sm:px-3">
            {navLinks.map((nav) => (
              <Link
                key={nav.id}
                href={route(nav.link)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  active === nav.title
                    ? "bg-blue-400 text-white"
                    : "hover:bg-blue-300 hover:text-white"
                }`}
                onClick={() => {
                  setToggle(false);
                  setActive(nav.title);
                }}
              >
                {nav.title}
              </Link>
            ))}
            <a
              href={NEW_REGISTRATION_LINK}
              className={`block px-3 py-2 rounded-md text-base font-medium hover:bg-blue-300 hover:text-white`}
            >
              التسجيل في المسابقة
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
