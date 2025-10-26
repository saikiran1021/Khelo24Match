import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import type { Game } from "@/lib/data";
import { cn } from "@/lib/utils";

export function GameCard({ game }: { game: Game }) {
  return (
    <Link href="#" className="block group">
      <Card className="bg-card overflow-hidden transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-accent/20">
        <CardContent className="p-0 relative">
          <Image
            src={game.image.src}
            alt={game.title}
            data-ai-hint={game.image.hint}
            width={300}
            height={200}
            className="w-full h-auto object-cover aspect-[3/2]"
          />
          {game.isLive && (
             <span className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse">
                LIVE
             </span>
          )}
          <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
            <h3 className="text-white text-sm font-bold truncate group-hover:text-accent transition-colors">
              {game.title}
            </h3>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
