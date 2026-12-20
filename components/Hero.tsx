import React from 'react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-dark-background">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-center opacity-75"
        style={{ backgroundImage: `url('/large.png')` }}
      >
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,44,37,0.9),rgba(16,44,37,0.72),rgba(16,44,37,0.25))]">
          <h1 className="text-4xl font-bold text-slate-100">CAD COLLECTIVE</h1>
        </div>
      </div>
    </section>
  );
}
