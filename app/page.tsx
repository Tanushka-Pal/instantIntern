"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Moon, Sun, Menu, X, ChevronRight, Brain, Calendar, FileText, Github, MessageCircle, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function HomePage() {
  const [isDark, setIsDark] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme) {
      setIsDark(savedTheme === "dark")
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light")
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "how-it-works", "features", "get-started"]
      const current = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const themeClasses = isDark ? "bg-black text-gray-100" : "bg-white text-gray-900"

  const accentColor = isDark ? "text-cyan-400" : "text-indigo-600"
  const accentBg = isDark ? "bg-cyan-400" : "bg-indigo-600"

  return (
    <div className={`min-h-screen transition-colors duration-300 ${themeClasses}`}>
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 backdrop-blur-md border-b transition-colors duration-300 ${
          isDark ? "bg-black/80 border-gray-800" : "bg-white/80 border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px:8">
          <div className="flex justify-between items-center h-16">
            <motion.div className="font-bold text-xl" whileHover={{ scale: 1.05 }}>
              <span className={accentColor}>Groot</span>IQ
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {[
                { id: "home", label: "Home" },
                { id: "about", label: "About" },
                { id: "how-it-works", label: "How It Works" },
                { id: "features", label: "Features" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors duration-200 hover:${accentColor.replace("text-", "text-")} ${
                    activeSection === item.id ? accentColor : ""
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <Button
                onClick={() => (window.location.href = "/auth")}
                className={`${accentBg} hover:opacity-90 text-white`}
              >
                Get Started
              </Button>
            </div>

            {/* Theme Toggle & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <motion.button
                onClick={() => setIsDark(!isDark)}
                className={`p-2 rounded-full transition-colors duration-200 ${
                  isDark ? "bg-gray-800 hover:bg-gray-700" : "bg-gray-100 hover:bg-gray-200"
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <AnimatePresence mode="wait">
                  {isDark ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Sun className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Moon className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden border-t ${isDark ? "border-gray-800 bg-black" : "border-gray-200 bg-white"}`}
            >
              <div className="px-4 py-4 space-y-4">
                {[
                  { id: "home", label: "Home" },
                  { id: "about", label: "About" },
                  { id: "how-it-works", label: "How It Works" },
                  { id: "features", label: "Features" },
                  { id: "get-started", label: "Get Started" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block w-full text-left py-2 hover:opacity-70 transition-opacity"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                Your Internship.{" "}
                <span
                  className={`${accentColor} bg-gradient-to-r ${
                    isDark ? "from-cyan-400 to-green-400" : "from-indigo-600 to-blue-600"
                  } bg-clip-text text-transparent`}
                >
                  Simulated by AI.
                </span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-80">
                Experience real internships through AI-generated projects, daily standups, and performance feedback.
                Build your resume while learning from industry simulations.
              </p>
              <Button
                onClick={() => (window.location.href = "/auth")}
                size="lg"
                className={`${accentBg} hover:opacity-90 text-white text-lg px-8 py-4 rounded-full`}
              >
                Start Your Internship
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="mt-16"
            >
              <div
                className={`relative max-w-4xl mx-auto p-8 rounded-2xl ${
                  isDark ? "bg-gray-900/50" : "bg-gray-50/50"
                } backdrop-blur-sm border ${isDark ? "border-gray-800" : "border-gray-200"}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <Brain className={`w-12 h-12 mx-auto mb-4 ${accentColor}`} />
                    <h3 className="font-semibold mb-2">AI-Powered</h3>
                    <p className="text-sm opacity-70">Smart project generation</p>
                  </div>
                  <div className="text-center">
                    <Calendar className={`w-12 h-12 mx-auto mb-4 ${accentColor}`} />
                    <h3 className="font-semibold mb-2">Daily Standups</h3>
                    <p className="text-sm opacity-70">Real team experience</p>
                  </div>
                  <div className="text-center">
                    <Award className={`w-12 h-12 mx-auto mb-4 ${accentColor}`} />
                    <h3 className="font-semibold mb-2">Resume Ready</h3>
                    <p className="text-sm opacity-70">Portfolio & certificates</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why <span className={accentColor}>GrootIQ</span> Exists
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg mb-8 opacity-80">
                Many students struggle to gain real-world experience due to limited internship opportunities. GrootIQ
                bridges this gap by providing AI-simulated internship experiences that are as close to the real thing as
                possible.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                <Card className={`${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
                  <CardHeader>
                    <CardTitle className={accentColor}>For Students</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="opacity-80">
                      Get hands-on experience in your field without the barriers of traditional internships. Build real
                      projects, receive feedback, and create a portfolio that stands out.
                    </p>
                  </CardContent>
                </Card>

                <Card className={`${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
                  <CardHeader>
                    <CardTitle className={accentColor}>Industry Simulation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="opacity-80">
                      Experience realistic workplace scenarios, team dynamics, and project management through our
                      advanced AI simulation engine.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className={`mt-12 p-6 rounded-lg ${isDark ? "bg-gray-900/50" : "bg-gray-50"}`}>
                <p className="text-sm opacity-70 mb-2">A note from the founder:</p>
                <p className="italic">
                  "Having experienced the challenge of finding meaningful internships firsthand, I created GrootIQ to
                  democratize access to professional experience. Every student deserves the opportunity to learn and
                  grow in their chosen field."
                </p>
                <p className="text-sm mt-2 opacity-70">— Tanushka Pal, Founder</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              How It <span className={accentColor}>Works</span>
            </h2>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Get started with your AI internship in four simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Choose Role",
                description: "Select from Development, Design, Product Management, Content, or Marketing roles",
                icon: "🎯",
              },
              {
                step: "02",
                title: "Get Assigned a Project",
                description:
                  "AI simulates a realistic startup environment and assigns you to a team with specific goals",
                icon: "🚀",
              },
              {
                step: "03",
                title: "Work Daily with AI Peers",
                description: "Participate in daily standups, receive feedback, and collaborate on realistic tasks",
                icon: "👥",
              },
              {
                step: "04",
                title: "Build Resume-Ready Output",
                description:
                  "Generate certificates, portfolio pieces, and GitHub contributions that showcase your work",
                icon: "📋",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`h-full ${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"} hover:shadow-lg transition-shadow`}
                >
                  <CardHeader className="text-center">
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <Badge variant="outline" className={`mb-2 ${accentColor}`}>
                      Step {item.step}
                    </Badge>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">{item.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Powerful <span className={accentColor}>Features</span>
            </h2>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Everything you need for a comprehensive internship experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "AI-based Team & PM",
                description: "Work with AI teammates and project managers that simulate real workplace dynamics",
              },
              {
                icon: Calendar,
                title: "Daily Standups with Feedback",
                description: "Regular check-ins with constructive feedback to improve your skills and performance",
              },
              {
                icon: FileText,
                title: "Real Project Generation",
                description: "AI creates authentic projects based on current industry trends and requirements",
              },
              {
                icon: Award,
                title: "Auto-certificate & Portfolio Export",
                description: "Automatically generate certificates and export your work to build your portfolio",
              },
              {
                icon: Github,
                title: "GitHub Push Integration",
                description: "Seamlessly push your code to GitHub to showcase your development work",
              },
              {
                icon: MessageCircle,
                title: "Chat-style Mentor Interaction",
                description: "Get guidance from AI mentors through natural conversation interfaces",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`h-full ${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"} hover:shadow-lg transition-all duration-300 hover:scale-105`}
                >
                  <CardHeader>
                    <feature.icon className={`w-12 h-12 mb-4 ${accentColor}`} />
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Started Section */}
      <section id="get-started" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div
              className={`relative p-12 rounded-2xl ${
                isDark ? "bg-gradient-to-r from-gray-900 to-gray-800" : "bg-gradient-to-r from-gray-50 to-gray-100"
              } border ${isDark ? "border-gray-700" : "border-gray-200"}`}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Start Your <span className={accentColor}>AI Internship</span>?
              </h2>
              <p className="text-lg mb-8 opacity-80 max-w-2xl mx-auto">
                Join thousands of students who are already building their careers through AI-simulated internship
                experiences.
              </p>
              <Button
                size="lg"
                className={`${accentBg} hover:opacity-90 text-white text-lg px-12 py-4 rounded-full`}
                onClick={() => (window.location.href = "/auth")}
              >
                Launch Your Internship Now
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t ${isDark ? "border-gray-800 bg-black" : "border-gray-200 bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="font-bold text-xl mb-4">
                <span className={accentColor}>Groot</span>IQ
              </div>
              <p className="opacity-70 mb-4">
                Empowering students with AI-simulated internship experiences to build real-world skills and career-ready
                portfolios.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                {["Home", "About", "Services", "Portfolio", "Contact"].map((link) => (
                  <button
                    key={link}
                    className="block opacity-70 hover:opacity-100 transition-opacity"
                    onClick={() => scrollToSection(link.toLowerCase())}
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Get In Touch</h3>
              <a
                href="mailto:tanushkapal30@gmail.com"
                className="opacity-70 hover:opacity-100 transition-opacity flex items-center"
              >
                📧 tanushkapal30@gmail.com
              </a>
            </div>
          </div>

          <div
            className={`mt-8 pt-8 border-t ${isDark ? "border-gray-800" : "border-gray-200"} flex flex-col md:flex-row justify-between items-center`}
          >
            <p className="opacity-70 text-sm">© 2025 Tanushka Pal. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <button className="opacity-70 hover:opacity-100 transition-opacity text-sm">Privacy Policy</button>
              <button className="opacity-70 hover:opacity-100 transition-opacity text-sm">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
