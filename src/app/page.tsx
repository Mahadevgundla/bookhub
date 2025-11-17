"use client"

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, BookOpen, Users, Clock, Star, ArrowRight, TrendingUp } from "lucide-react"
import Link from "next/link"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

const featuredBooks = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    category: "Classic",
    rating: 4.5,
    available: true
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    category: "Fiction",
    rating: 4.8,
    available: true
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop",
    category: "Dystopian",
    rating: 4.6,
    available: false
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    category: "Romance",
    rating: 4.7,
    available: true
  },
  {
    id: 5,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    cover: "https://images.unsplash.com/photo-1621351183012-e2f3db3a5acd?w=400&h=600&fit=crop",
    category: "Fantasy",
    rating: 4.9,
    available: true
  }
]

const stats = [
  { icon: BookOpen, label: "Books Available", value: "50,000+" },
  { icon: Users, label: "Active Members", value: "10,000+" },
  { icon: Clock, label: "Open Hours", value: "9AM - 9PM" },
  { icon: Star, label: "Member Rating", value: "4.9/5" }
]

const categories = [
  { name: "Fiction", count: 12500, color: "bg-green-100 text-green-700" },
  { name: "Non-Fiction", count: 8900, color: "bg-blue-100 text-blue-700" },
  { name: "Science", count: 6700, color: "bg-purple-100 text-purple-700" },
  { name: "History", count: 5400, color: "bg-orange-100 text-orange-700" },
  { name: "Children", count: 7800, color: "bg-pink-100 text-pink-700" },
  { name: "Technology", count: 4200, color: "bg-indigo-100 text-indigo-700" }
]

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-white to-green-50 py-20 lg:py-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1600&h=900&fit=crop&q=80')] opacity-5 bg-cover bg-center" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-7xl mb-6">
              Discover Your Next <span className="text-primary">Great Read</span>
            </h1>
            <p className="text-lg leading-8 text-muted-foreground mb-8">
              Explore our vast collection of over 50,000 books. From timeless classics to contemporary bestsellers, 
              find the perfect book for your journey.
            </p>
            
            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  placeholder="Search by title, author, or ISBN..." 
                  className="pl-10 h-12 text-base"
                />
              </div>
              <Button size="lg" className="h-12 px-8">
                Search Books
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/catalog">
                <Button size="lg" variant="outline" className="gap-2">
                  Browse Catalog
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/membership">
                <Button size="lg" variant="secondary">
                  Join Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-border/40 bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="rounded-full bg-primary/10 p-3">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books Carousel */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Featured Books</h2>
              </div>
              <p className="text-muted-foreground">Handpicked selections from our librarians</p>
            </div>
            <Link href="/catalog">
              <Button variant="ghost" className="gap-2">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {featuredBooks.map((book) => (
                <CarouselItem key={book.id} className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <Card className="overflow-hidden border-border/40 hover:shadow-lg transition-shadow">
                    <CardHeader className="p-0">
                      <div className="relative aspect-[2/3] overflow-hidden bg-muted">
                        <img 
                          src={book.cover} 
                          alt={book.title}
                          className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                        />
                        <Badge className="absolute top-3 right-3 bg-white/90 text-foreground border-border/40">
                          {book.category}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4">
                      <CardTitle className="text-lg line-clamp-1 mb-1">{book.title}</CardTitle>
                      <CardDescription className="line-clamp-1 mb-3">{book.author}</CardDescription>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{book.rating}</span>
                        </div>
                        <Badge variant={book.available ? "default" : "secondary"} className="text-xs">
                          {book.available ? "Available" : "Borrowed"}
                        </Badge>
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Button className="w-full" variant={book.available ? "default" : "outline"}>
                        {book.available ? "Borrow Now" : "Reserve"}
                      </Button>
                    </CardFooter>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4" />
            <CarouselNext className="-right-4" />
          </Carousel>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-3">Browse by Category</h2>
            <p className="text-muted-foreground">Explore our diverse collection organized by genre</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link key={category.name} href={`/catalog?category=${category.name.toLowerCase()}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer border-border/40">
                  <CardContent className="p-6 text-center">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${category.color} mb-3`}>
                      <BookOpen className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.count.toLocaleString()} books</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">
              Ready to Start Your Reading Journey?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of readers and get access to our entire collection. 
              Free membership with no monthly fees.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/membership">
                <Button size="lg" className="gap-2">
                  Become a Member
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}