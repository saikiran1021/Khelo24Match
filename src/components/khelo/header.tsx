import { Phone, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UkFlagIcon } from "@/components/khelo/icons";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-sm">
      <div className="container mx-auto px-2 sm:px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                Khelo24Match
              </span>
            </h1>
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <Button variant="outline" className="hidden sm:inline-flex border-blue-500 text-white hover:bg-blue-500/10 hover:text-white">
              LOGIN
            </Button>
            <Button className="hidden sm:inline-flex bg-green-600 hover:bg-green-700 text-white font-bold">
              REGISTER
            </Button>
            <Button variant="ghost" size="icon" aria-label="Contact Phone">
              <Phone className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Select Language">
              <UkFlagIcon />
            </Button>
            <Button variant="ghost" size="icon" aria-label="More Options">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
       <div className="h-0.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
    </header>
  );
}
