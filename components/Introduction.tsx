import Image from 'next/image'
import React from 'react'

export default function Introduction() {
  return (
    <div className="introduction flex items-center justify-center line-height-1.5 text-center py-8 px-4 bg-linear-to-r from-emerald-100/30 to-emerald-300/30 gap-8">
      <Image src="/OIP-1153788816.jpg" alt="" width={600} height={400} className='w-[40%] rounded shadow-md shadow-orange-900/60' />
      <div className="introduction-text ml-4 flex flex-col items-center justify-center w-[45%] p-4 rounded-md shadow-md shoadow-black/50 bg-white/80">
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
  );
}
