"use client"

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Heart, Award, Clock, MapPin } from "lucide-react"

const features = [
  {
    icon: BookOpen,
    title: "Vast Collection",
    description: "Over 50,000 books across all genres, from classics to contemporary bestsellers."
  },
  {
    icon: Users,
    title: "Community Focus",
    description: "A welcoming space for readers of all ages to connect, learn, and grow together."
  },
  {
    icon: Heart,
    title: "Free Membership",
    description: "No monthly fees or hidden costs. Knowledge should be accessible to everyone."
  },
  {
    icon: Award,
    title: "Expert Curation",
    description: "Our librarians handpick recommendations and organize engaging literary events."
  }
]

const hours = [
  { day: "Monday - Friday", hours: "9:00 AM - 9:00 PM" },
  { day: "Saturday", hours: "10:00 AM - 6:00 PM" },
  { day: "Sunday", hours: "12:00 PM - 5:00 PM" }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <div className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-green-50 via-white to-green-50 py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-5xl font-bold tracking-tight text-foreground mb-6">
                About <span className="text-primary">GreenLeaf Library</span>
              </h1>
              <p className="text-lg leading-8 text-muted-foreground">
                For over 50 years, we've been a cornerstone of our community, fostering a love of 
                reading and lifelong learning. Our mission is to provide free access to knowledge, 
                inspire curiosity, and create a welcoming space for all.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Founded in 1974, GreenLeaf Library began as a small community initiative with just 
                    1,000 books in a converted storefront. Today, we've grown into a modern library 
                    system serving over 10,000 active members.
                  </p>
                  <p>
                    Our commitment to innovation while honoring tradition has made us a beloved institution. 
                    We've embraced digital lending, introduced maker spaces, and hosted thousands of 
                    community events, all while maintaining the quiet, contemplative atmosphere that 
                    libraries are known for.
                  </p>
                  <p>
                    We believe that libraries are more than just repositories of books—they're gathering 
                    places, learning centers, and catalysts for community connection. Every day, we work 
                    to fulfill our mission of making knowledge accessible to everyone.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop" 
                  alt="Library interior"
                  className="rounded-lg shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-muted/20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">What Makes Us Special</h2>
              <p className="text-muted-foreground">Discover why thousands choose GreenLeaf Library</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature) => (
                <Card key={feature.title} className="border-border/40">
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Hours & Location */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Hours */}
              <Card>
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="rounded-full bg-primary/10 p-2">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Opening Hours</h2>
                  </div>
                  <div className="space-y-4">
                    {hours.map((item) => (
                      <div key={item.day} className="flex justify-between items-center py-3 border-b border-border/40 last:border-0">
                        <span className="font-medium text-foreground">{item.day}</span>
                        <span className="text-muted-foreground">{item.hours}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-6 text-sm text-muted-foreground">
                    * Closed on major holidays. Please check our website for special closures.
                  </p>
                </CardContent>
              </Card>

              {/* Location */}
              <Card>
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="rounded-full bg-primary/10 p-2">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Location</h2>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Address</h3>
                      <p className="text-muted-foreground">
                        123 Library Street<br />
                        Book City, BC 12345<br />
                        United States
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Getting Here</h3>
                      <p className="text-muted-foreground">
                        Free parking available in the adjacent lot. Accessible via bus routes 12, 45, and 67. 
                        Bike racks available at the main entrance.
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 aspect-video bg-muted rounded-lg overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&h=400&fit=crop" 
                      alt="Library location"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">Meet Our Team</h2>
              <p className="text-muted-foreground">Dedicated professionals passionate about serving our community</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: "Sarah Johnson", role: "Head Librarian", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop" },
                { name: "Michael Chen", role: "Digital Services Manager", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" },
                { name: "Emily Rodriguez", role: "Youth Programs Coordinator", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop" },
                { name: "David Kim", role: "Reference Librarian", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop" }
              ].map((member) => (
                <Card key={member.name} className="border-border/40">
                  <CardContent className="p-6 text-center">
                    <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  )
}
