"use client";

import React, { JSX, useState, useEffect } from "react";
import { navlinks } from "@/data/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardIcon } from "@heroicons/react/24/solid";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleMenuOpen = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleMenuOpen);
    return () => window.removeEventListener("resize", handleMenuOpen);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="bg-orange-200/90 scrolled:bg-dark-background fixed flex flex-col mx-auto justify-around py-4 px-4 items-center w-full">
      <div className=" flex flex-col lg:flex-row justify-between items-center w-full mx-auto">
        <div className="flex flex-row justify-between items-center w-full lg:w-[90%] xl:w-[80%] mx-auto">
          <Link href="/" className="flex lg:hidden">
            <h1 className=" flex items-baseline mx-auto justify-around uppercase font-bold w-55 text-center rounded-sm bg-dark-background text-white py-2 shadow-md shadow-amber-950/40 transition-all duration-300 hover:bg-orange-500 hover:shadow-lg hover:shadow-amber-950/50">
              <span className="border-2 p-2 rounded-b-lg">CD</span>
              Cad Collective
            </h1>
          </Link>
          <button
            onClick={toggleMenu}
            className="lg:hidden text-white p-3 bg-dark-background rounded-full hover:bg-white hover:text-orange-500 shadow-md shadow-amber-950/40 transition-colors duration-300"
          >
            <ClipboardIcon className="w-5 h-5" />
          </button>
        </div>

        <nav className="relative hidden bg-orange-100/50 lg:flex justify-around p-2 h-24 my-4 items-center w-[90%] xl:w-[80%] mx-auto rounded-md shadow-md shadow-amber-950/40">
          <Link href="/" className="hidden lg:flex">
            <h1 className=" flex items-baseline mx-auto justify-around uppercase font-bold w-55 text-center rounded-sm bg-dark-background text-white py-2 shadow-md shadow-amber-950/40 transition-all duration-300 hover:bg-orange-500 hover:shadow-lg hover:shadow-amber-950/50">
              <span className="border-2 p-2 rounded-b-lg">CD</span>
              Cad Collective
            </h1>
          </Link>
          {navlinks.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                href={link.href}
                key={link.href}
                className={`flex mx-2 w-full text-sm font-normal text-gray-700 hover:scale-105 hover:text-slate-200 transition-colors duration-300 px-2 py-3 rounded-lg
       ${pathname === link.href ? "relative top-[-12] h-10 items-center bg-dark-background text-white px-3 py-2 rounded-lg shadow-md shadow-amber-950/40 transition-all duration-300" : ""} ${pathname !== link.href ? "relative hover:shadow-md hover:shadow-amber-950/40 transition-all duration-300 hover:top-[-6] hover:bg-orange-500 " : ""}`}
              >
                <Icon className="w-5 h-5 mr-4" />
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* mobile nav */}

        <nav className="lg:hidden flex flex-col justify-between my-4 p-2 w-full items-center">
          {navlinks.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                href={link.href}
                key={link.href}
                className={`${menuOpen ? "flex flex-col" : "hidden"} ${menuOpen && pathname !== link.href ? "bg-orange-300 my-2" : ""} w-full h-full mx-4 text-sm font-normal text-gray-700 hover:text-slate-100 hover:scale-105 hover:bg-orange-500 transition-colors duration-300 px-2 py-3 rounded-lg  ${pathname === link.href ? "relative top-[-12] h-full items-baseline bg-dark-background text-white px-3 py-2 shadow-md shadow-amber-950/40" : ""}`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Icon className="w-5 h-5 mr-4" />
                  {link.name}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
