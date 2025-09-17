"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Circle, Clock } from "lucide-react"
import Image from "next/image"

export function RoadmapSection() {
  const [activePhase, setActivePhase] = useState(0)

  const roadmapPhases = [
    {
      phase: "Phase 1",
      title: "The Sweet Beginning",
      status: "current",
      items: [
        "Token Launch & Initial Liquidity",
        "Community Building",
        "Website & Social Media Setup",
        "Layer Cake Utility Platform Development",
        "Staking Rewards System",
        "Community Governance Features",
      ],
    },
    {
      phase: "Phase 2",
      title: "Growing the Layers",
      status: "upcoming",
      items: ["DEX Listings", "Community Contests & Giveaways", "Partnership Announcements", "Holder Rewards Program"],
    },
    {
      phase: "Phase 3",
      title: "The Cake Factory",
      status: "future",
      items: [
        "NFT Collection Launch",
        "Advanced Staking Platform",
        "Mobile App Development",
        "Major Exchange Listings",
      ],
    },
    {
      phase: "Phase 4",
      title: "Sweet Domination",
      status: "future",
      items: [
        "Layer Cake DeFi Ecosystem",
        "Cross-chain Integration",
        "Governance Token Features",
        "Global Marketing Campaign",
      ],
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-6 w-6 text-green-500" />
      case "current":
        return <Clock className="h-6 w-6 text-primary animate-pulse" />
      default:
        return <Circle className="h-6 w-6 text-muted-foreground" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "border-green-500 bg-green-50 dark:bg-green-950"
      case "current":
        return "border-primary bg-primary/5"
      default:
        return "border-muted-foreground/30 bg-muted/30"
    }
  }

  return (
    <section id="roadmap" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Our Sweet Roadmap 🗺️</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Follow our journey as we build the most delicious ecosystem in crypto. Each phase brings new flavors to the
            Layer Cake experience!
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <Image
            src="/cake-astronaut.png"
            alt="Layer Cake astronaut going to the moon"
            width={350}
            height={350}
            className="hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roadmapPhases.map((phase, index) => (
              <Card
                key={index}
                className={`cursor-pointer transition-all duration-300 hover-lift ${getStatusColor(
                  phase.status,
                )} ${activePhase === index ? "ring-2 ring-primary" : ""}`}
                onClick={() => setActivePhase(index)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-sm font-medium text-muted-foreground mb-1">{phase.phase}</div>
                      <h3 className="text-xl font-bold">{phase.title}</h3>
                    </div>
                    {getStatusIcon(phase.status)}
                  </div>

                  <ul className="space-y-2">
                    {phase.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start space-x-2">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></div>
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {phase.status === "current" && (
                    <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                      <p className="text-sm font-medium text-primary">
                        🚀 Currently in progress! Stay tuned for updates.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Progress Indicator */}
          <div className="mt-12 flex justify-center">
            <div className="flex space-x-2">
              {roadmapPhases.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
                    index === activePhase ? "bg-primary" : "bg-muted-foreground/30"
                  }`}
                  onClick={() => setActivePhase(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
