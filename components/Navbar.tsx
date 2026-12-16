import React from 'react'
import { navlinks } from '@/data/navigation'
export default function Navbar() {
  return (
    <nav className='flex justify-center items-center'>
      {navlinks.map((link: { name: string; href: string }) => (
          <ul className='flex gap-10 w-screen justify-center items-center' key={link.href}>
            <li className='text-2xl font-bold text-green-400 hover:text-gray-500 transition-colors duration-300'>
              <a key={link.href} href={link.href}>
                {link.name}
              </a>
            </li>
          </ul>
      ))}
    </nav>
  );
}
