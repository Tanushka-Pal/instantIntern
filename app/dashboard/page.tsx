"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Brain, Calendar, Trophy, MessageCircle, Github, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"

export default function DashboardPage() {
  const [isDark, setIsDark] = useState(false)
  const [currentProject, setCurrentProject] = useState(null)
  const [user, setUser] = useState({
    name: "Alex Johnson",
    role: "Frontend Developer",
    avatar: "/placeholder.svg?height=40&width=40",
    level: 2,
    xp: 750,
    maxXp: 1000,
  })
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      localStorage.removeItem("user")
      window.location.href = "/auth"
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  // Add authentication check
  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      window.location.href = "/auth"
      return
    }

    try {
      const parsedUser = JSON.parse(userData)
      setUser(parsedUser)
    } catch (error) {
      console.error("Invalid user data:", error)
      localStorage.removeItem("user")
      window.location.href = "/auth"
    }
  }, [])

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme) {
      setIsDark(savedTheme === "dark")
      document.documentElement.classList.toggle("dark", savedTheme === "dark")
    }
  }, [])

  const themeClasses = isDark ? "bg-black text-gray-100" : "bg-white text-gray-900"

  const accentColor = isDark ? "text-cyan-400" : "text-indigo-600"
  const accentBg = isDark ? "bg-cyan-400" : "bg-indigo-600"

  const mockProjects = [
    {
      id: 1,
      title: "E-commerce Dashboard",
      company: "TechStart Inc.",
      role: "Frontend Developer",
      progress: 65,
      daysLeft: 12,
      status: "In Progress",
      description: "Building a responsive admin dashboard for an e-commerce platform",
    },
    {
      id: 2,
      title: "Mobile App Redesign",
      company: "DesignCorp",
      role: "UI/UX Designer",
      progress: 30,
      daysLeft: 18,
      status: "Planning",
      description: "Redesigning the user interface for a fitness tracking mobile app",
    },
  ]

  const mockStandups = [
    {
      date: "2025-01-06",
      completed: ["Implemented user authentication", "Fixed responsive layout issues"],
      planned: ["Add shopping cart functionality", "Integrate payment gateway"],
      blockers: ["Waiting for API documentation"],
    },
    {
      date: "2025-01-05",
      completed: ["Set up project structure", "Created component library"],
      planned: ["Implement user authentication", "Design dashboard layout"],
      blockers: [],
    },
  ]

  return (
    <div className={`min-h-screen transition-colors duration-300 ${themeClasses}`}>
      {/* Header */}
      <header className={`border-b ${isDark ? "border-gray-800" : "border-gray-200"} p-4`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div className="font-bold text-xl">
              <span className={accentColor}>Groot</span>IQ Dashboard
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="font-medium">{user.name}</p>
              <p className="text-sm opacity-70">{user.role}</p>
            </div>
            <div className="relative">
              <Avatar className="cursor-pointer" onClick={() => setShowUserMenu(!showUserMenu)}>
                <AvatarImage src={user.avatar || "/placeholder.svg"} />
                <AvatarFallback>AJ</AvatarFallback>
              </Avatar>
              {showUserMenu && (
                <div
                  className={`absolute right-0 mt-2 w-48 rounded-md shadow-lg ${
                    isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
                  } border z-50`}
                >
                  <div className="py-1">
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6">
        {/* User Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className={`${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-70">Level</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{user.level}</div>
              <Progress value={(user.xp / user.maxXp) * 100} className="mt-2" />
              <p className="text-xs opacity-70 mt-1">
                {user.xp}/{user.maxXp} XP
              </p>
            </CardContent>
          </Card>

          <Card className={`${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-70">Active Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs opacity-70">In progress</p>
            </CardContent>
          </Card>

          <Card className={`${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-70">Completed Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs opacity-70">This week</p>
            </CardContent>
          </Card>

          <Card className={`${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-70">Certificates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs opacity-70">Earned</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="projects" className="space-y-6">
          <TabsList className={`${isDark ? "bg-gray-900" : "bg-gray-100"}`}>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="standups">Daily Standups</TabsTrigger>
            <TabsTrigger value="mentor">AI Mentor</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Your Projects</h2>
              <Button className={`${accentBg} text-white`}>
                <Brain className="w-4 h-4 mr-2" />
                Generate New Project
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockProjects.map((project) => (
                <Card
                  key={project.id}
                  className={`${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{project.title}</CardTitle>
                        <CardDescription>
                          {project.company} • {project.role}
                        </CardDescription>
                      </div>
                      <Badge variant={project.status === "In Progress" ? "default" : "secondary"}>
                        {project.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm opacity-70 mb-4">{project.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} />
                      <div className="flex justify-between text-sm opacity-70">
                        <span>{project.daysLeft} days left</span>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="standups" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Daily Standups</h2>
              <Button className={`${accentBg} text-white`}>
                <Calendar className="w-4 h-4 mr-2" />
                Submit Today's Standup
              </Button>
            </div>

            <div className="space-y-4">
              {mockStandups.map((standup, index) => (
                <Card key={index} className={`${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
                  <CardHeader>
                    <CardTitle className="text-lg">{standup.date}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium text-green-600 mb-2">✅ Completed</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm opacity-70">
                        {standup.completed.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-blue-600 mb-2">📋 Planned</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm opacity-70">
                        {standup.planned.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    {standup.blockers.length > 0 && (
                      <div>
                        <h4 className="font-medium text-red-600 mb-2">🚫 Blockers</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm opacity-70">
                          {standup.blockers.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="mentor" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">AI Mentor Chat</h2>
              <Badge className={accentColor}>Online</Badge>
            </div>

            <Card className={`${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
              <CardContent className="p-6">
                <div className="space-y-4 mb-4 h-96 overflow-y-auto">
                  <div className="flex items-start space-x-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className={`${accentBg} text-white`}>AI</AvatarFallback>
                    </Avatar>
                    <div className={`p-3 rounded-lg max-w-xs ${isDark ? "bg-gray-800" : "bg-gray-100"}`}>
                      <p className="text-sm">
                        Hello! I'm your AI mentor. How can I help you with your current project today?
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 justify-end">
                    <div className={`p-3 rounded-lg max-w-xs ${accentBg} text-white`}>
                      <p className="text-sm">
                        I'm having trouble with the authentication flow in my e-commerce project.
                      </p>
                    </div>
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>AJ</AvatarFallback>
                    </Avatar>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className={`${accentBg} text-white`}>AI</AvatarFallback>
                    </Avatar>
                    <div className={`p-3 rounded-lg max-w-xs ${isDark ? "bg-gray-800" : "bg-gray-100"}`}>
                      <p className="text-sm">
                        I'd be happy to help! Can you tell me more about the specific issue you're facing with the
                        authentication flow?
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    className={`flex-1 p-2 rounded border ${
                      isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-300"
                    }`}
                  />
                  <Button className={`${accentBg} text-white`}>
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="portfolio" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Portfolio & Achievements</h2>
              <div className="space-x-2">
                <Button variant="outline">
                  <Github className="w-4 h-4 mr-2" />
                  Push to GitHub
                </Button>
                <Button className={`${accentBg} text-white`}>
                  <FileText className="w-4 h-4 mr-2" />
                  Export Portfolio
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className={`${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
                <CardHeader>
                  <CardTitle>Certificates Earned</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded border">
                    <div>
                      <p className="font-medium">Frontend Development</p>
                      <p className="text-sm opacity-70">Completed: Dec 2024</p>
                    </div>
                    <Trophy className={`w-6 h-6 ${accentColor}`} />
                  </div>
                  <div className="flex items-center justify-between p-3 rounded border">
                    <div>
                      <p className="font-medium">React Fundamentals</p>
                      <p className="text-sm opacity-70">Completed: Nov 2024</p>
                    </div>
                    <Trophy className={`w-6 h-6 ${accentColor}`} />
                  </div>
                  <div className="flex items-center justify-between p-3 rounded border">
                    <div>
                      <p className="font-medium">UI/UX Design Basics</p>
                      <p className="text-sm opacity-70">Completed: Oct 2024</p>
                    </div>
                    <Trophy className={`w-6 h-6 ${accentColor}`} />
                  </div>
                </CardContent>
              </Card>

              <Card className={`${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
                <CardHeader>
                  <CardTitle>Project Showcase</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 rounded border">
                    <p className="font-medium">E-commerce Dashboard</p>
                    <p className="text-sm opacity-70 mb-2">React, TypeScript, Tailwind CSS</p>
                    <div className="flex space-x-2">
                      <Badge variant="outline">Frontend</Badge>
                      <Badge variant="outline">Responsive</Badge>
                    </div>
                  </div>
                  <div className="p-3 rounded border">
                    <p className="font-medium">Task Management App</p>
                    <p className="text-sm opacity-70 mb-2">Next.js, Prisma, PostgreSQL</p>
                    <div className="flex space-x-2">
                      <Badge variant="outline">Full-stack</Badge>
                      <Badge variant="outline">Database</Badge>
                    </div>
                  </div>
                  <div className="p-3 rounded border">
                    <p className="font-medium">Weather App</p>
                    <p className="text-sm opacity-70 mb-2">React Native, API Integration</p>
                    <div className="flex space-x-2">
                      <Badge variant="outline">Mobile</Badge>
                      <Badge variant="outline">API</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
