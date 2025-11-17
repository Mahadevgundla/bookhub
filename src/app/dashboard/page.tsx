"use client"

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Clock, Heart, Calendar, TrendingUp, Star, RefreshCw, Award, Target, Flame, Bell, BookMarked, Users, MessageSquare } from "lucide-react"

const borrowedBooks = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200&h=300&fit=crop", dueDate: "2024-02-15", daysLeft: 5 },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&h=300&fit=crop", dueDate: "2024-02-20", daysLeft: 10 },
]

const readingHistory = [
  { id: 1, title: "1984", author: "George Orwell", cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=200&h=300&fit=crop", returnedDate: "2024-01-15", rating: 5 },
  { id: 2, title: "Pride and Prejudice", author: "Jane Austen", cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=200&h=300&fit=crop", returnedDate: "2024-01-10", rating: 4 },
  { id: 3, title: "The Hobbit", author: "J.R.R. Tolkien", cover: "https://images.unsplash.com/photo-1621351183012-e2f3db3a5acd?w=200&h=300&fit=crop", returnedDate: "2024-01-05", rating: 5 },
]

const favorites = [
  { id: 1, title: "Harry Potter", author: "J.K. Rowling", cover: "https://images.unsplash.com/photo-1551029506-0807df4e2031?w=200&h=300&fit=crop", available: false },
  { id: 2, title: "The Lord of the Rings", author: "J.R.R. Tolkien", cover: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=200&h=300&fit=crop", available: true },
]

const reservations = [
  { id: 1, title: "The Catcher in the Rye", author: "J.D. Salinger", cover: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=200&h=300&fit=crop", position: 2, estimatedDate: "2024-02-25" },
]

const recommendations = [
  { id: 1, title: "Brave New World", author: "Aldous Huxley", cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=200&h=300&fit=crop", rating: 4.3, reason: "Based on your interest in dystopian fiction" },
  { id: 2, title: "The Alchemist", author: "Paulo Coelho", cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&h=300&fit=crop", rating: 4.6, reason: "Popular in your reading category" },
  { id: 3, title: "Sapiens", author: "Yuval Noah Harari", cover: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=200&h=300&fit=crop", rating: 4.7, reason: "Trending in non-fiction" },
]

const recentActivity = [
  { id: 1, action: "Borrowed", book: "To Kill a Mockingbird", time: "2 hours ago" },
  { id: 2, action: "Reviewed", book: "1984", time: "1 day ago" },
  { id: 3, action: "Reserved", book: "The Catcher in the Rye", time: "2 days ago" },
  { id: 4, action: "Returned", book: "The Hobbit", time: "5 days ago" },
]

const achievements = [
  { id: 1, title: "Bookworm", description: "Read 10 books", icon: BookOpen, earned: true, progress: 10, total: 10 },
  { id: 2, title: "Speed Reader", description: "Read 5 books in a month", icon: Flame, earned: true, progress: 5, total: 5 },
  { id: 3, title: "Consistent Reader", description: "Read for 30 days straight", icon: Calendar, earned: false, progress: 18, total: 30 },
  { id: 4, title: "Genre Explorer", description: "Read from 5 different genres", icon: Target, earned: false, progress: 3, total: 5 },
]

const popularBooks = [
  { id: 1, title: "Atomic Habits", author: "James Clear", cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=200&h=300&fit=crop", borrows: 234 },
  { id: 2, title: "Dune", author: "Frank Herbert", cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=200&h=300&fit=crop", borrows: 198 },
  { id: 3, title: "Project Hail Mary", author: "Andy Weir", cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200&h=300&fit=crop", borrows: 187 },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <div className="flex-1 bg-gradient-to-br from-green-50/50 via-white to-green-50/50">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">My Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's your reading journey</p>
          </div>

          {/* Stats Overview */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Books Borrowed</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{borrowedBooks.length}</div>
                <p className="text-xs text-muted-foreground">Active loans</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Books Read</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{readingHistory.length}</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Reading Streak</CardTitle>
                <Flame className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">18</div>
                <p className="text-xs text-muted-foreground">Days in a row</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Achievements</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2/4</div>
                <p className="text-xs text-muted-foreground">Badges earned</p>
              </CardContent>
            </Card>
          </div>

          {/* Reading Goals */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Monthly Reading Goal
                </CardTitle>
                <CardDescription>You're on track to meet your goal!</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">3 of 5 books read</span>
                    <span className="text-sm text-muted-foreground">60%</span>
                  </div>
                  <Progress value={60} className="h-3" />
                </div>
                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-foreground">15</p>
                    <p className="text-xs text-muted-foreground">Books this year</p>
                  </div>
                  <div className="text-center border-x border-border/40">
                    <p className="text-2xl font-bold text-foreground">847</p>
                    <p className="text-xs text-muted-foreground">Pages read</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-foreground">32h</p>
                    <p className="text-xs text-muted-foreground">Reading time</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                  <div className="rounded-full bg-primary/10 p-2">
                    <BookMarked className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Reserved book available</p>
                    <p className="text-xs text-muted-foreground">Pick up by Feb 28</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                  <div className="rounded-full bg-orange-100 p-2">
                    <Clock className="h-4 w-4 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Due date reminder</p>
                    <p className="text-xs text-muted-foreground">2 books due in 5 days</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="borrowed" className="space-y-6">
            <TabsList className="grid w-full max-w-2xl grid-cols-5">
              <TabsTrigger value="borrowed">Borrowed</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
              <TabsTrigger value="favorites">Favorites</TabsTrigger>
              <TabsTrigger value="recommendations">For You</TabsTrigger>
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
            </TabsList>

            {/* Borrowed Books */}
            <TabsContent value="borrowed" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Currently Borrowed</CardTitle>
                  <CardDescription>Books you need to return</CardDescription>
                </CardHeader>
                <CardContent>
                  {borrowedBooks.length === 0 ? (
                    <div className="text-center py-8">
                      <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No borrowed books</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {borrowedBooks.map((book) => (
                        <div key={book.id} className="flex gap-4 p-4 border border-border/40 rounded-lg">
                          <img src={book.cover} alt={book.title} className="w-20 h-28 object-cover rounded" />
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">{book.title}</h3>
                            <p className="text-sm text-muted-foreground mb-3">{book.author}</p>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Due date:</span>
                                <Badge variant={book.daysLeft <= 3 ? "destructive" : "default"}>
                                  {book.dueDate} ({book.daysLeft} days left)
                                </Badge>
                              </div>
                              <Progress value={(book.daysLeft / 14) * 100} className="h-2" />
                            </div>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Button size="sm" variant="outline">
                              <RefreshCw className="h-4 w-4 mr-2" />
                              Renew
                            </Button>
                            <Button size="sm" variant="secondary">Return</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Reading History */}
            <TabsContent value="history" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Reading History</CardTitle>
                  <CardDescription>Books you've read</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {readingHistory.map((book) => (
                      <Card key={book.id} className="overflow-hidden">
                        <CardHeader className="p-0">
                          <img src={book.cover} alt={book.title} className="w-full aspect-[2/3] object-cover" />
                        </CardHeader>
                        <CardContent className="p-4">
                          <h3 className="font-semibold line-clamp-1 mb-1">{book.title}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-1 mb-2">{book.author}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`h-4 w-4 ${i < book.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} 
                                />
                              ))}
                            </div>
                            <span className="text-xs text-muted-foreground">{book.returnedDate}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Favorites */}
            <TabsContent value="favorites" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Favorite Books</CardTitle>
                  <CardDescription>Your saved collection</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {favorites.map((book) => (
                      <Card key={book.id} className="overflow-hidden">
                        <CardHeader className="p-0">
                          <img src={book.cover} alt={book.title} className="w-full aspect-[2/3] object-cover" />
                        </CardHeader>
                        <CardContent className="p-4">
                          <h3 className="font-semibold line-clamp-1 mb-1">{book.title}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-1 mb-3">{book.author}</p>
                          <div className="flex gap-2">
                            <Button size="sm" className="flex-1" variant={book.available ? "default" : "outline"}>
                              {book.available ? "Borrow" : "Reserve"}
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Recommendations */}
            <TabsContent value="recommendations" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recommended For You</CardTitle>
                  <CardDescription>Personalized suggestions based on your reading history</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {recommendations.map((book) => (
                      <Card key={book.id} className="overflow-hidden">
                        <CardHeader className="p-0">
                          <img src={book.cover} alt={book.title} className="w-full aspect-[2/3] object-cover" />
                        </CardHeader>
                        <CardContent className="p-4">
                          <h3 className="font-semibold line-clamp-1 mb-1">{book.title}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-1 mb-2">{book.author}</p>
                          <div className="flex items-center gap-1 mb-3">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">{book.rating}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mb-3 italic">{book.reason}</p>
                          <Button size="sm" className="w-full">View Details</Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Popular Right Now
                  </CardTitle>
                  <CardDescription>Most borrowed books this month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {popularBooks.map((book, index) => (
                      <div key={book.id} className="flex items-center gap-4 p-4 border border-border/40 rounded-lg">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 font-bold text-primary">
                          {index + 1}
                        </div>
                        <img src={book.cover} alt={book.title} className="w-12 h-16 object-cover rounded" />
                        <div className="flex-1">
                          <h3 className="font-semibold">{book.title}</h3>
                          <p className="text-sm text-muted-foreground">{book.author}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Users className="h-4 w-4" />
                            <span>{book.borrows} borrows</span>
                          </div>
                        </div>
                        <Button size="sm">Borrow</Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Achievements */}
            <TabsContent value="achievements" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    Your Achievements
                  </CardTitle>
                  <CardDescription>Track your reading milestones</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {achievements.map((achievement) => (
                      <Card key={achievement.id} className={`${achievement.earned ? "bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30" : "border-border/40"}`}>
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className={`rounded-full p-3 ${achievement.earned ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                              <achievement.icon className="h-6 w-6" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold mb-1">{achievement.title}</h3>
                              <p className="text-sm text-muted-foreground mb-3">{achievement.description}</p>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-muted-foreground">Progress</span>
                                  <span className="font-medium">{achievement.progress}/{achievement.total}</span>
                                </div>
                                <Progress value={(achievement.progress / achievement.total) * 100} className="h-2" />
                              </div>
                              {achievement.earned && (
                                <Badge className="mt-3">Earned!</Badge>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    Recent Activity
                  </CardTitle>
                  <CardDescription>Your library activity timeline</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-center gap-4 pb-4 border-b border-border/40 last:border-0 last:pb-0">
                        <div className="rounded-full bg-primary/10 p-2">
                          <BookOpen className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm">
                            <span className="font-medium">{activity.action}</span> "{activity.book}"
                          </p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  )
}