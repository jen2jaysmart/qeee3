"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Copy, ExternalLink } from "lucide-react"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"

export function HeroSection() {
  const [isAnimating, setIsAnimating] = useState(false)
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

  const handleCakeClick = () => {
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 2000)
  }

  const handleBuyNow = () => {
    window.open("https://dexscreener.com/bsc/0x92B17366c2499796881047D1583963767c97b220", "_blank")
  }

  const handleJoinCommunity = () => {
    window.open("https://t.me/+1UbtnasjQyE0ZDE8", "_blank")
  }

  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          {/* Hero Image */}
          <div className="mb-8 flex justify-center">
            <div
              className={`cursor-pointer transition-transform duration-300 hover:scale-105 ${
                isAnimating ? "animate-bounce-cake" : ""
              }`}
              onClick={handleCakeClick}
            >
              <Image
                src="/layer-cake-logo.png"
                alt="Layer Cake Mascot"
                width={300}
                height={300}
                className="mx-auto"
                priority
              />
            </div>
          </div>

          {/* Hero Text */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance mb-6">
            Slice into Fun with <span className="text-primary">Layer Cake!</span>
          </h1>

          <p className="text-xl sm:text-2xl text-muted-foreground text-balance mb-4 max-w-3xl mx-auto">
            The sweetest meme coin on the blockchain! Join our delicious community where every slice counts and every
            holder gets a piece of the cake!
          </p>

          <p className="text-lg text-primary font-semibold text-balance mb-8">
            We don't promise lambo, but a sweet cake!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-lg px-8 py-3 hover-lift"
              onClick={handleBuyNow}
            >
              Buy $LCake Now
              <ExternalLink className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-3 hover-lift bg-transparent"
              onClick={handleJoinCommunity}
            >
              Join Community
            </Button>
          </div>

          {/* Contract Address Card */}
          <Card className="max-w-2xl mx-auto p-6 bg-card/50 backdrop-blur-sm hover-lift">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <h3 className="font-semibold text-lg mb-2">Contract Address</h3>
                <p className="text-sm text-muted-foreground font-mono break-all">{contractAddress}</p>
              </div>
              <Button variant="outline" size="sm" onClick={copyToClipboard} className="shrink-0 bg-transparent">
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </Button>
            </div>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">🔥</div>
              <div className="text-2xl font-bold">99%</div>
              <div className="text-muted-foreground">Supply Burnt</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">🔒</div>
              <div className="text-2xl font-bold">Burnt</div>
              <div className="text-muted-foreground">Liquidity</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-2">✅</div>
              <div className="text-2xl font-bold">Renounced</div>
              <div className="text-muted-foreground">Ownership</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
