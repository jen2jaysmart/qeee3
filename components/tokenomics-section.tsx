"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import Image from "next/image"

export function TokenomicsSection() {
  const tokenomics = [
    {
      category: "Community Holdings",
      percentage: 1,
      amount: "1% $LCake",
      description: "Remaining circulating supply for the community",
      color: "bg-primary",
    },
    {
      category: "Burnt Supply",
      percentage: 99,
      amount: "99% $LCake",
      description: "Permanently removed from circulation - deflationary mechanism",
      color: "bg-destructive",
    },
  ]

  return (
    <section id="tokenomics" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Sweet Tokenomics 🍰</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Ultra-deflationary tokenomics with 99% supply burnt! This isn't just any cake - it's a rare delicacy!
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Token Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="text-center hover-lift">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">100Q</div>
                <div className="text-muted-foreground">Total Supply</div>
              </CardContent>
            </Card>
            <Card className="text-center hover-lift">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-destructive mb-2">99%</div>
                <div className="text-muted-foreground">Supply Burnt</div>
              </CardContent>
            </Card>
            <Card className="text-center hover-lift">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-accent mb-2">$LCake</div>
                <div className="text-muted-foreground">Token Symbol</div>
              </CardContent>
            </Card>
            <Card className="text-center hover-lift">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-secondary mb-2">0%</div>
                <div className="text-muted-foreground">Tax on Trades</div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center mb-8">
            <Image
              src="/cake-chart.png"
              alt="Layer Cake showing growth chart"
              width={300}
              height={300}
              className="hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Distribution Chart */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center text-2xl">Token Distribution</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {tokenomics.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
                        <span className="font-semibold">{item.category}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{item.percentage}%</div>
                        <div className="text-sm text-muted-foreground">{item.amount}</div>
                      </div>
                    </div>
                    <Progress value={item.percentage} className="h-3" />
                    <p className="text-sm text-muted-foreground pl-7">{item.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Key Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover-lift">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 flex items-center">🔥 99% Supply Burnt</h3>
                <p className="text-muted-foreground">
                  Massive deflationary mechanism with 99% of tokens permanently removed from circulation. Scarcity
                  creates value!
                </p>
              </CardContent>
            </Card>
            <Card className="hover-lift">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 flex items-center">🔒 Liquidity Burnt</h3>
                <p className="text-muted-foreground">
                  Liquidity is permanently burnt - no rug pulls possible. Your investment is as safe as cake in a vault!
                </p>
              </CardContent>
            </Card>
            <Card className="hover-lift">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 flex items-center">✅ Owner Renounced</h3>
                <p className="text-muted-foreground">
                  Contract ownership has been renounced. This cake belongs to the community now - fully decentralized!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
