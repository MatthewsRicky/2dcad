"use client"

import React, { JSX } from 'react'
import { navlinks } from '@/data/navigation'
import Link from 'next/link'
import { usePathname } from 'next/navigation'


export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="relative flex justify-around p-2 h-16 my-10 items-center bg-orange-100/50 w-[80%] mx-auto rounded-full">
      {navlinks.map((link) => {
        const Icon = link.icon;

        return(
        <Link
          href={link.href}
          key={link.href}
          className={`flex mx-4 text-sm font-normal text-gray-700 hover:text-gray-900 hover:bg-orange-50 transition-colors duration-300 px-2 py-3 rounded-lg
       ${pathname === link.href ? "relative top-[-12] h-10 items-baseline bg-orange-500 text-white px-3 py-2 rounded-lg shadow-md shadow-amber-950/40" : ""}`}
        >
          <Icon className="w-5 h-5 mr-4" />
          {link.name}
        </Link>
)})}
    </nav>
  );
}
