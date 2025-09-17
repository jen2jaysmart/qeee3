"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  const handleBuyNow = () => {
    window.open("https://dexscreener.com/bsc/0x92B17366c2499796881047D1583963767c97b220", "_blank")
  }

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Image src="/layer-cake-logo.png" alt="Layer Cake Logo" width={40} height={40} className="animate-wiggle" />
            <span className="text-xl font-bold text-primary">Layer Cake</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground hover:text-primary transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("tokenomics")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Tokenomics
            </button>
            <button
              onClick={() => scrollToSection("roadmap")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Roadmap
            </button>
            <button
              onClick={() => scrollToSection("community")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Community
            </button>
            <Button className="bg-primary hover:bg-primary/90" onClick={handleBuyNow}>
              Buy $LCake
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-card border-t border-border">
              <button
                onClick={() => scrollToSection("about")}
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors w-full text-left"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("tokenomics")}
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors w-full text-left"
              >
                Tokenomics
              </button>
              <button
                onClick={() => scrollToSection("roadmap")}
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors w-full text-left"
              >
                Roadmap
              </button>
              <button
                onClick={() => scrollToSection("community")}
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors w-full text-left"
              >
                Community
              </button>
              <div className="px-3 py-2">
                <Button className="w-full bg-primary hover:bg-primary/90" onClick={handleBuyNow}>
                  Buy $LCake
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
