"use client";

import Link from "next/link";
import {
  ArrowRightLeft,
  Flame,
  Dice5,
  Trophy,
  Gift,
  Menu,
} from "lucide-react";
import { SlotMachineIcon } from "@/components/khelo/icons";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import React from "react";

const navItems = [
  { name: "EXCHANGE", icon: ArrowRightLeft, href: "#" },
  { name: "SPORTSBOOK", icon: Flame, href: "#" },
  { name: "LIVE CASINO", icon: Dice5, href: "#" },
  { name: "SLOTS", icon: SlotMachineIcon, href: "#" },
  { name: "TOURNAMENTS", icon: Trophy, href: "#" },
  { name: "PROMOTIONS", icon: Gift, href: "#" },
];

const NavLink = ({ item }: { item: (typeof navItems)[0] }) => (
  <Link
    href={item.href}
    className="flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-accent"
  >
    <item.icon className="h-5 w-5 text-orange-400 group-hover:text-accent" />
    {item.name}
  </Link>
);

export function MainNav() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="sticky top-16 z-30 bg-black/90 backdrop-blur-sm shadow-md">
      <div className="container mx-auto px-2 sm:px-4">
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center justify-center h-12 space-x-6 lg:space-x-10">
          {navItems.map((item) => (
            <div key={item.name} className="group">
              <NavLink item={item} />
            </div>
          ))}
        </div>
        
        {/* Mobile Nav Trigger */}
        <div className="md:hidden flex items-center justify-between h-12">
           <span className="text-white font-bold">Menu</span>
           <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-black border-r-gray-800">
              <SheetHeader>
                <SheetTitle className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent text-2xl">
                  Khelo24Match
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col space-y-6 mt-8">
                {navItems.map((item) => (
                  <div key={item.name} className="group" onClick={() => setIsOpen(false)}>
                    <NavLink item={item} />
                  </div>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
