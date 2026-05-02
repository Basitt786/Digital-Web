"use client"

import { useState, useEffect } from "react" // 1. Hooks add kiye
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { Menu, Home, Film, Tv, TrendingUp } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function SheetDemo() {
  // 2. Mounting logic for hydration fix
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Jab tak browser confirm nahi karta, kuch render nahi hoga (no error!)
  if (!mounted) return null

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-zinc-800">
          <Menu className="w-10 h-10 cursor-pointer" />
        </Button>
      </SheetTrigger>
      
      <SheetContent side="right" className="bg-zinc-950 text-white border-zinc-800 w-[300px]">
        <SheetHeader className="text-left border-b border-zinc-800 pb-4">
          <SheetTitle className="text-red-600 text-2xl font-bold tracking-tighter">
            <Image 
              src="/logo.png" 
              alt="FlickRift Logo" 
              width={150} 
              height={40} 
              className="inline-block mr-2 h-auto w-auto" // h-auto/w-auto warning se bachne ke liye
            />
          </SheetTitle>
        </SheetHeader>

        <nav className="flex justify-center flex-col gap-4 mt-8 px-4">
          <SheetClose asChild>
            <Link href="/" className="flex items-center gap-4 text-lg font-medium hover:text-red-500 transition-colors">
              <Home className="w-5 h-5" /> Home
            </Link>
          </SheetClose>
          
          <SheetClose asChild>
            <Link href="/movies" className="flex items-center gap-4 text-lg font-medium hover:text-red-500 transition-colors">
              <Film className="w-5 h-5" /> Movies
            </Link>
          </SheetClose>

          <SheetClose asChild>
            <Link href="/tv-shows" className="flex items-center gap-4 text-lg font-medium hover:text-red-500 transition-colors">
              <Tv className="w-5 h-5" /> TV Shows
            </Link>
          </SheetClose>

          <SheetClose asChild>
            <Link href="/trending" className="flex items-center gap-4 text-lg font-medium hover:text-red-500 transition-colors">
              <TrendingUp className="w-5 h-5" /> Trending
            </Link>
          </SheetClose>
        </nav>

        <div className="absolute bottom-8 left-6">
           <p className="text-zinc-500 text-sm">© 2026 FlickRift</p>
        </div>
      </SheetContent>
    </Sheet>
  )
}