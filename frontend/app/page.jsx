"use client";

import HeroSection from "@/components/home/HeroSection";
import BookList from "@/components/home/BookList";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Books Section */}
      <BookList />
    </>
  );
}
