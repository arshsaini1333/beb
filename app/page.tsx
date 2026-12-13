import { Hero } from "@/components/home/Hero";
import {
  Categories,
  FaceWashPicker,
  HairRitual,
  Marquee,
  Quiz,
  RecentlyViewed,
  Showcase,
  Statement,
  TabbedProducts,
  Values,
} from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Categories />
      <Statement />
      <Showcase />
      <TabbedProducts />
      <FaceWashPicker />
      <HairRitual />
      <Quiz />
      <Values />
      <RecentlyViewed />
    </>
  );
}
