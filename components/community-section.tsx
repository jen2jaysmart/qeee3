"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink, MessageCircle, Users } from "lucide-react"

export function CommunitySection() {
  const socialLinks = [
    {
      name: "X (Twitter)",
      icon: "🐦",
      url: "https://x.com/LAYERCAKE0",
      description: "Follow us for the latest updates and memes!",
      members: "Growing daily",
    },
    {
      name: "Telegram",
      icon: "💬",
      url: "https://t.me/+1UbtnasjQyE0ZDE8",
      description: "Join our active community chat",
      members: "Sweet discussions",
    },
  ]

  const communityStats = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Active Community",
      description: "Join thousands of cake lovers worldwide",
    },
    {
      icon: <MessageCircle className="h-8 w-8 text-accent" />,
      title: "24/7 Support",
      description: "Our community is always here to help",
    },
  ]

  return (
    <section id="community" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Join Our Sweet Community! 🎉</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Connect with fellow cake enthusiasts, share memes, get support, and stay updated on all things Layer Cake.
            Our community is the heart of our ecosystem!
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Social Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {socialLinks.map((social, index) => (
              <Card key={index} className="hover-lift bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">{social.icon}</span>
                      <div>
                        <h3 className="text-xl font-semibold">{social.name}</h3>
                        <p className="text-sm text-muted-foreground">{social.members}</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{social.description}</p>
                  <Button className="w-full" onClick={() => window.open(social.url, "_blank")}>
                    Join Now
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Community Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {communityStats.map((stat, index) => (
              <Card key={index} className="text-center hover-lift">
                <CardContent className="p-6">
                  <div className="mb-4 flex justify-center">{stat.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{stat.title}</h3>
                  <p className="text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Community Highlights */}
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Why Join Our Community?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div>
                  <div className="text-2xl mb-2">🎁</div>
                  <h4 className="font-semibold mb-2">Exclusive Rewards</h4>
                  <p className="text-sm text-muted-foreground">
                    Community members get first access to airdrops, contests, and special events.
                  </p>
                </div>
                <div>
                  <div className="text-2xl mb-2">📈</div>
                  <h4 className="font-semibold mb-2">Market Updates</h4>
                  <p className="text-sm text-muted-foreground">
                    Stay informed with real-time updates, analysis, and trading discussions.
                  </p>
                </div>
                <div>
                  <div className="text-2xl mb-2">🤝</div>
                  <h4 className="font-semibold mb-2">Make Friends</h4>
                  <p className="text-sm text-muted-foreground">
                    Connect with like-minded crypto enthusiasts and cake lovers worldwide.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
