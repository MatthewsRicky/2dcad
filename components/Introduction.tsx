import Image from 'next/image'
import React from 'react'

export default function Introduction() {
  return (
    <div className="introduction flex flex-col items-center justify-center line-height-1.5 text-center py-8 px-4 bg-dark-background gap-8shadow-md shadow-orange-900/60">
      <h1 className="text-3xl font-bold text-slate-100 py-5">Introduction</h1>
      <div className="flex flex-col md:flex-row md:gap-4 items-center justify-center h-full w-full lg:w-[90%] xl:w-[80%] lg:gap-8 mx-auto">
        <div className="text-slate-100/80 bg-slate-500 flex flex-col items-start justify-center gap-4 p-4 md:p-8 lg:p-12 max-h-100">
          <h1 className="text-3xl font-bold mb-4 ">CAD You Dig It</h1>
          <h2 className="text-xl text-slate-100 font-semibold">
            Welcome to our CAD design platform!
          </h2>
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
          <button className="bg-orange-500 text-white py-2 px-4 rounded-md hover:bg-orange-600 transition-colors duration-300">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
