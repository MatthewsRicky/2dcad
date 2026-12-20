import Image from 'next/image'
import React from 'react'

export default function Introduction() {
  return (
    <div className="introduction flex flex-col items-center justify-center line-height-1.5 text-center py-8 px-4 bg-dark-background gap-8">

      <h1 className="text-3xl font-bold text-slate-100">Introduction</h1>
      <div className="flex flex-col md:flex-row items-center justify-center rounded-md shadow-md shoadow-black/50 h-full w-full lg:w-[90%] xl:w-[80%] mx-auto">
        <Image
          src="/OIP-1153788816.jpg"
          alt=""
          width={600}
          height={400}
          className="w-full shadow-md shadow-orange-900/60"
        />
        <div className="introduction-text flex flex-col items-center justify-center w-full p-4 bg-white/80 h-inherit">
          <h1 className="text-3xl font-bold mb-4">CAD You Dig It</h1>
          <h2>Welcome to our CAD design platform!</h2>
          <p className="text-left mb-4">
            Get started with our intuitive CAD design tools and bring your ideas
            to life. We offer a wide range of features to help you design and
            create amazing projects.
          </p>
          <p className="text-left mb-4">
            Our money-back guarantee ensures your satisfaction with every
            purchase. Speak to our in-house specialists for personalized
            assistance.
          </p>
        </div>
      </div>
    </div>
  );
}
