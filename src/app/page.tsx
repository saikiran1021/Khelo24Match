import { Header } from "@/components/khelo/header";
import { MainNav } from "@/components/khelo/main-nav";
import { HeroSection } from "@/components/khelo/hero-section";
import { GameGrid } from "@/components/khelo/game-grid";
import { RecentWins } from "@/components/khelo/recent-wins";
import { Footer } from "@/components/khelo/footer";
import { recommendedGames, otherGames } from "@/lib/data";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <MainNav />
      <main className="flex-grow pt-28">
        <div className="container mx-auto px-2 sm:px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="flex flex-col gap-8 order-2 lg:order-1">
              <GameGrid title="Recommended Games" games={recommendedGames} />
              <GameGrid title="Play Real" games={otherGames} />
            </div>
            <div className="flex flex-col gap-8 order-1 lg:order-2">
              <HeroSection />
              <RecentWins />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
