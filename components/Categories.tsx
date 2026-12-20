"use client"

import React, { useState } from "react";
import Image from "next/image";

export default function Categories() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  return (
    <div className="flex flex-col justify-center items-center gap-4 my-10">
      <h2 className="text-2xl font-bold mb-4">Categories</h2>
      <p>
        Browse our selection of categories to find the perfect design for your
        project.
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mx-auto justify-center items-center my-10">
        <li className="flex flex-col text-2xl gap-4 justify-baseline items-baseline min-h-70">
          Technical
          <Image src="/OIP-1153788816.jpg" alt="" width={400} height={300} />
        </li>
        <li className="flex flex-col text-2xl gap-4 justify-start min-h-70">
          Architectural
          <Image src="/OIP-3046758022.jpg" alt="" width={400} height={300} />
        </li>
        <li className="flex flex-col text-2xl gap-4 justify-start min-h-70">
          Mechanical
          <Image src="/th-1506256419.jpg" alt="" width={400} height={300} />
        </li>
        <li className="flex flex-col text-2xl gap-4 justify-start min-h-70">
          Landscape
          <Image src="/th-3798505849.jpg" alt="" width={400} height={300} />
        </li>
      </ul>
    </div>
  );
}
