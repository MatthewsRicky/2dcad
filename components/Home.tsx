import React from "react";
import Navbar from "./Navbar";
import Image from "next/image";
import Hero from "./Hero";
import Introduction from "./Introduction";

export default function Home() {
  return (
    <main>
    <Hero />
    <Introduction />
    </main>
  );
}
