"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Cake, Users, Zap, Heart } from "lucide-react"
import Image from "next/image"

export function AboutSection() {
  const features = [
    {
      icon: <Cake className="h-8 w-8 text-primary" />,
      title: "Sweet Rewards",
      description:
        "Every holder gets a slice of the rewards! Our tokenomics are designed to benefit the entire community.",
    },
    {
      icon: <Users className="h-8 w-8 text-accent" />,
      title: "Strong Community",
      description: "Join thousands of cake lovers in our vibrant community. We're building something special together!",
    },
    {
      icon: <Zap className="h-8 w-8 text-secondary" />,
      title: "Lightning Fast",
      description: "Built on efficient blockchain technology for quick transactions and low fees.",
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Made with Love",
      description: "Layer Cake isn't just a token - it's a movement of positivity and fun in the crypto space.",
    },
  ]

  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">What Makes Layer Cake Special?</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Layer Cake isn't just another meme coin - we're building a sweet community where everyone gets their fair
            slice of the pie!
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <Image
            src="/cake-friends.png"
            alt="Layer Cake with cat and dog friends"
            width={400}
            height={300}
            className="hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover-lift bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-balance">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Story Section */}
        <div className="mt-16 max-w-4xl mx-auto text-center">
          <Card className="p-8 bg-card/50 backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-6">The Layer Cake Story</h3>
            <p className="text-lg text-muted-foreground text-balance leading-relaxed">
              Born from the idea that crypto should be fun and accessible to everyone, Layer Cake represents the sweet
              side of DeFi. Our adorable mascot embodies the joy and community spirit we bring to the blockchain. Each
              layer of our cake represents a different aspect of our ecosystem - from rewards to community governance to
              future innovations. Join us as we build the most delicious corner of the crypto universe! 🍰✨
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}
