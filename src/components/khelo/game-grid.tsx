import { GameCard } from "./game-card";
import type { Game } from "@/lib/data";

interface GameGridProps {
  title: string;
  games: Game[];
}

export function GameGrid({ title, games }: GameGridProps) {
  return (
    <section>
      <h2 className="text-xl md:text-2xl font-bold mb-4 text-white border-l-4 border-accent pl-3">
        {title}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </section>
  );
}
