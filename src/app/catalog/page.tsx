"use client"

import { useState } from "react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Search, LayoutGrid, LayoutList, Filter, Star, BookOpen, Calendar, User } from "lucide-react"
import { Label } from "@/components/ui/label"

const books = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop", category: "Classic", year: 1925, rating: 4.5, available: true, isbn: "978-0-7432-7356-5" },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop", category: "Fiction", year: 1960, rating: 4.8, available: true, isbn: "978-0-06-112008-4" },
  { id: 3, title: "1984", author: "George Orwell", cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop", category: "Dystopian", year: 1949, rating: 4.6, available: false, isbn: "978-0-452-28423-4" },
  { id: 4, title: "Pride and Prejudice", author: "Jane Austen", cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop", category: "Romance", year: 1813, rating: 4.7, available: true, isbn: "978-0-14-143951-8" },
  { id: 5, title: "The Hobbit", author: "J.R.R. Tolkien", cover: "https://images.unsplash.com/photo-1621351183012-e2f3db3a5acd?w=400&h=600&fit=crop", category: "Fantasy", year: 1937, rating: 4.9, available: true, isbn: "978-0-547-92822-7" },
  { id: 6, title: "The Catcher in the Rye", author: "J.D. Salinger", cover: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=600&fit=crop", category: "Fiction", year: 1951, rating: 4.3, available: true, isbn: "978-0-316-76948-0" },
  { id: 7, title: "Harry Potter", author: "J.K. Rowling", cover: "https://images.unsplash.com/photo-1551029506-0807df4e2031?w=400&h=600&fit=crop", category: "Fantasy", year: 1997, rating: 4.9, available: false, isbn: "978-0-439-70818-8" },
  { id: 8, title: "The Lord of the Rings", author: "J.R.R. Tolkien", cover: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&h=600&fit=crop", category: "Fantasy", year: 1954, rating: 4.8, available: true, isbn: "978-0-618-64561-1" }
]

const categories = ["All", "Fiction", "Non-Fiction", "Fantasy", "Classic", "Romance", "Dystopian", "Science"]

export default function CatalogPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedBook, setSelectedBook] = useState<typeof books[0] | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [availabilityFilter, setAvailabilityFilter] = useState<"all" | "available" | "borrowed">("all")

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         book.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(book.category)
    const matchesAvailability = availabilityFilter === "all" || 
                               (availabilityFilter === "available" && book.available) ||
                               (availabilityFilter === "borrowed" && !book.available)
    return matchesSearch && matchesCategory && matchesAvailability
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <div className="flex-1 bg-gradient-to-br from-green-50/50 via-white to-green-50/50">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Book Catalog</h1>
            <p className="text-muted-foreground">Browse our complete collection of books</p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Filter className="h-5 w-5" />
                    Filters
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Availability */}
                  <div>
                    <Label className="text-sm font-semibold mb-3 block">Availability</Label>
                    <Select value={availabilityFilter} onValueChange={(value: any) => setAvailabilityFilter(value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Books</SelectItem>
                        <SelectItem value="available">Available</SelectItem>
                        <SelectItem value="borrowed">Borrowed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Categories */}
                  <div>
                    <Label className="text-sm font-semibold mb-3 block">Categories</Label>
                    <div className="space-y-2">
                      {categories.filter(c => c !== "All").map((category) => (
                        <div key={category} className="flex items-center space-x-2">
                          <Checkbox 
                            id={category}
                            checked={selectedCategories.includes(category)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedCategories([...selectedCategories, category])
                              } else {
                                setSelectedCategories(selectedCategories.filter(c => c !== category))
                              }
                            }}
                          />
                          <label
                            htmlFor={category}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                          >
                            {category}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => {
                      setSelectedCategories([])
                      setAvailabilityFilter("all")
                      setSearchQuery("")
                    }}
                  >
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Search and View Controls */}
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input 
                    placeholder="Search by title, author, or ISBN..." 
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                  >
                    <LayoutList className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Results Count */}
              <div className="mb-4">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredBooks.length} of {books.length} books
                </p>
              </div>

              {/* Books Grid/List */}
              <div className={viewMode === "grid" ? "grid sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
                {filteredBooks.map((book) => (
                  <Card 
                    key={book.id} 
                    className={`overflow-hidden border-border/40 hover:shadow-lg transition-all cursor-pointer ${
                      viewMode === "list" ? "flex flex-row" : ""
                    }`}
                    onClick={() => setSelectedBook(book)}
                  >
                    <CardHeader className={`p-0 ${viewMode === "list" ? "w-32" : ""}`}>
                      <div className={`relative ${viewMode === "list" ? "h-full" : "aspect-[2/3]"} overflow-hidden bg-muted`}>
                        <img 
                          src={book.cover} 
                          alt={book.title}
                          className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </CardHeader>
                    <div className={viewMode === "list" ? "flex-1" : ""}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <CardTitle className="text-lg line-clamp-1">{book.title}</CardTitle>
                          <Badge variant={book.available ? "default" : "secondary"} className="text-xs shrink-0">
                            {book.available ? "Available" : "Borrowed"}
                          </Badge>
                        </div>
                        <CardDescription className="line-clamp-1 mb-2">{book.author}</CardDescription>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span>{book.rating}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">{book.category}</Badge>
                        </div>
                      </CardContent>
                      {viewMode === "grid" && (
                        <CardFooter className="p-4 pt-0">
                          <Button className="w-full" variant={book.available ? "default" : "outline"}>
                            {book.available ? "Borrow Now" : "Reserve"}
                          </Button>
                        </CardFooter>
                      )}
                    </div>
                  </Card>
                ))}
              </div>

              {filteredBooks.length === 0 && (
                <div className="text-center py-12">
                  <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No books found</h3>
                  <p className="text-muted-foreground">Try adjusting your filters or search query</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Book Detail Modal */}
      <Dialog open={!!selectedBook} onOpenChange={(open) => !open && setSelectedBook(null)}>
        <DialogContent className="max-w-2xl">
          {selectedBook && (
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <img 
                  src={selectedBook.cover} 
                  alt={selectedBook.title}
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              <div>
                <DialogHeader>
                  <DialogTitle className="text-2xl">{selectedBook.title}</DialogTitle>
                  <DialogDescription className="text-base">{selectedBook.author}</DialogDescription>
                </DialogHeader>
                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <Badge variant={selectedBook.available ? "default" : "secondary"}>
                      {selectedBook.available ? "Available" : "Borrowed"}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{selectedBook.rating}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <BookOpen className="h-4 w-4" />
                      <span>Category: <span className="text-foreground font-medium">{selectedBook.category}</span></span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>Published: <span className="text-foreground font-medium">{selectedBook.year}</span></span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span>ISBN: <span className="text-foreground font-medium">{selectedBook.isbn}</span></span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
                    incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
                  </p>
                </div>
                <DialogFooter className="mt-6">
                  <Button variant="outline" onClick={() => setSelectedBook(null)}>
                    Close
                  </Button>
                  <Button variant={selectedBook.available ? "default" : "secondary"}>
                    {selectedBook.available ? "Borrow Now" : "Reserve Book"}
                  </Button>
                </DialogFooter>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  )
}
