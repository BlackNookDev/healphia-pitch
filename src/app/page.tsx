import { BusinessModel } from "@/components/sections/BusinessModel";
import { Competition } from "@/components/sections/Competition";
import { Hero } from "@/components/sections/Hero";
import { Vision } from "@/components/sections/Vision";
import { Problem } from "@/components/sections/Problem";
import { Product } from "@/components/sections/Product";
import { Solution } from "@/components/sections/Solution";
import { Footer } from "@/components/sections/Footer";
import { Team } from "@/components/sections/Team";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <Hero />
        <Vision />
        <Problem />
        <Solution />
        <Product />
        <BusinessModel />
        <Competition />
        <Team />
      </main>
      <Footer />
    </div>
  );
}
