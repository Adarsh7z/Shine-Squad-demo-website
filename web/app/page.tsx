import Hero from '@/components/home/Hero';
import { Builds, Journey, OurPromise, Services } from '@/components/home/Sections';
import Reviews from '@/components/sections/Reviews';
import Visit from '@/components/sections/Visit';
import Booking from '@/components/sections/Booking';
import { getReviews } from '@/lib/reviews';

/*
  The home page, in the order a customer asks their questions:
  what is this (hero film) · what do you promise me · how does a visit work · what do you fit ·
  what have you done · what do drivers say (Google) · where are you · book.
  Motion: components/Motion.tsx (Lenis + GSAP ScrollTrigger); every section reads complete without it.
*/
export default async function Home() {
  const reviews = await getReviews();
  return (
    <>
      <Hero />
      <OurPromise />
      <Journey />
      <Services />
      <Builds />
      <Reviews data={reviews} />
      <Visit />
      <Booking />
    </>
  );
}
