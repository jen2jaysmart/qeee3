"use client"

import { Button } from "@/components/ui/button"
import { Copy } from "lucide-react"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"

export function Footer() {
  const { toast } = useToast()
  const contractAddress = "0x92B17366c2499796881047D1583963767c97b220"

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(contractAddress)
      toast({
        title: "Copied!",
        description: "Contract address copied to clipboard",
      })
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please copy the address manually",
        variant: "destructive",
      })
    }
  }

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Image src="/layer-cake-logo.png" alt="Layer Cake Logo" width={40} height={40} />
              <span className="text-xl font-bold text-primary">Layer Cake</span>
            </div>
            <p className="text-muted-foreground text-balance">
              The sweetest meme coin on the blockchain. Join our delicious community where every slice counts! 🍰
            </p>
            <div className="flex space-x-4">
              <Button variant="outline" size="sm" onClick={() => window.open("https://x.com/LAYERCAKE0", "_blank")}>
                🐦 Twitter
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open("https://t.me/+1UbtnasjQyE0ZDE8", "_blank")}
              >
                💬 Telegram
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <button
                className="block text-muted-foreground hover:text-primary transition-colors"
                onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
              >
                About Layer Cake
              </button>
              <button
                className="block text-muted-foreground hover:text-primary transition-colors"
                onClick={() => document.getElementById("tokenomics")?.scrollIntoView({ behavior: "smooth" })}
              >
                Tokenomics
              </button>
              <button
                className="block text-muted-foreground hover:text-primary transition-colors"
                onClick={() => document.getElementById("roadmap")?.scrollIntoView({ behavior: "smooth" })}
              >
                Roadmap
              </button>
              <button
                className="block text-muted-foreground hover:text-primary transition-colors"
                onClick={() => document.getElementById("community")?.scrollIntoView({ behavior: "smooth" })}
              >
                Community
              </button>
            </div>
          </div>

          {/* Contract Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contract Address</h3>
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm font-mono text-muted-foreground break-all mb-3">{contractAddress}</p>
              <Button variant="outline" size="sm" onClick={copyToClipboard} className="w-full bg-transparent">
                <Copy className="h-4 w-4 mr-2" />
                Copy Address
              </Button>
            </div>
            <div className="text-sm text-muted-foreground">
              <p className="mb-2">⚠️ Always verify the contract address before trading</p>
              <p>🔒 Liquidity is locked for your security</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-8 pt-8 text-center">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-muted-foreground text-sm">
              © 2025 Layer Cake. All rights reserved. Made with 🍰 and ❤️ by the community.
            </p>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>🚀 To the moon!</span>
              <span>•</span>
              <span>🍰 Sweet gains ahead</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
