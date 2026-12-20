import React from 'react'
import Image from 'next/image'

export default function Hero() {
  return (
    <div className="bg-linear-to-r from-orange-300/30 to-orange-500/30 text-white py-20 px-6 text-center">
      <Image
        src="/large.png"
        alt="first initial cad design to be used as a placeholder"
        width={800}
        height={600}
        className="mx-auto my-10 rounded-lg shadow-lg shadow-amber-950/40"
      />
    </div>
  );
}
