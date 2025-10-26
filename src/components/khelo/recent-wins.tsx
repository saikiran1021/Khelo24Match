import Image from "next/image";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { recentWins } from "@/lib/data";
import { ScrollArea } from "@/components/ui/scroll-area";

export function RecentWins() {
  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-white border-l-4 border-accent pl-3">
            Recent Wins
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96 w-full">
            <ul className="space-y-4 pr-4">
            {recentWins.map((win) => (
                <li key={win.id} className="flex items-center gap-4 bg-gray-800/50 p-3 rounded-lg">
                    <Image
                        src={win.avatar.src}
                        alt={`${win.user}'s avatar`}
                        data-ai-hint={win.avatar.hint}
                        width={40}
                        height={40}
                        className="rounded-full"
                    />
                    <div className="flex-grow">
                        <p className="font-semibold text-white">{win.user}</p>
                        <p className="text-sm text-gray-400">won on {win.game}</p>
                    </div>
                    <div className="text-right">
                        <p className="font-bold text-green-400">₹{win.amount}</p>
                         <Image
                            src={win.gameImage.src}
                            alt={win.game}
                            data-ai-hint={win.gameImage.hint}
                            width={32}
                            height={32}
                            className="rounded-md ml-auto mt-1"
                        />
                    </div>
                </li>
            ))}
            </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
