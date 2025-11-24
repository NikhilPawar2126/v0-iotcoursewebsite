"use client"

import { motion } from "framer-motion"
import {
  ArrowLeft,
  Battery,
  Camera,
  ChevronRight,
  Cloud,
  Home,
  Lock,
  Smartphone,
  Sun,
  ThermometerSun,
  Wifi,
  Wind,
} from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

const allProjects = [
  {
    id: "smart-home-automation",
    title: "Smart Home Automation",
    category: "Intermediate",
    description: "Control lights and appliances remotely using a mobile app and ESP32.",
    icon: <Home className="h-10 w-10 text-blue-500" />,
    tags: ["ESP32", "Blynk", "Relay"],
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: "iot-weather-station",
    title: "IoT Weather Station",
    category: "Beginner",
    description: "Monitor temperature and humidity in real-time and log data to the cloud.",
    icon: <Sun className="h-10 w-10 text-orange-500" />,
    tags: ["DHT11", "Arduino", "Thingspeak"],
    color: "from-orange-500/20 to-yellow-500/20",
  },
  {
    id: "smart-door-lock",
    title: "Smart Door Lock System",
    category: "Advanced",
    description: "Biometric and RFID based secure entry system with log keeping.",
    icon: <Lock className="h-10 w-10 text-red-500" />,
    tags: ["RFID", "Servo", "Security"],
    color: "from-red-500/20 to-pink-500/20",
  },
  {
    id: "smart-agriculture",
    title: "Smart Agriculture",
    category: "Intermediate",
    description: "Auto-irrigation system based on soil moisture levels to save water.",
    icon: <Wifi className="h-10 w-10 text-green-500" />,
    tags: ["Soil Sensor", "Water Pump", "Automation"],
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    id: "air-quality-monitor",
    title: "Air Quality Monitor",
    category: "Beginner",
    description: "Track air pollution levels and get alerts when quality deteriorates.",
    icon: <Wind className="h-10 w-10 text-purple-500" />,
    tags: ["MQ135", "PM2.5", "Dashboard"],
    color: "from-purple-500/20 to-indigo-500/20",
  },
  {
    id: "smart-parking",
    title: "Smart Parking System",
    category: "Intermediate",
    description: "Detect available parking slots and guide drivers using mobile app.",
    icon: <Camera className="h-10 w-10 text-teal-500" />,
    tags: ["Ultrasonic", "IoT Cloud", "Mobile"],
    color: "from-teal-500/20 to-cyan-500/20",
  },
  {
    id: "energy-monitor",
    title: "Energy Monitoring",
    category: "Advanced",
    description: "Track power consumption of appliances and optimize energy usage.",
    icon: <Battery className="h-10 w-10 text-yellow-500" />,
    tags: ["ACS712", "Analytics", "Cost Savings"],
    color: "from-yellow-500/20 to-amber-500/20",
  },
  {
    id: "temperature-controller",
    title: "Temperature Controller",
    category: "Beginner",
    description: "Maintain optimal room temperature with automated fan/heater control.",
    icon: <ThermometerSun className="h-10 w-10 text-red-400" />,
    tags: ["LM35", "Relay", "Automation"],
    color: "from-red-400/20 to-orange-400/20",
  },
  {
    id: "smart-street-lights",
    title: "Smart Street Lights",
    category: "Intermediate",
    description: "Auto-dimming street lights based on motion and ambient light.",
    icon: <Sun className="h-10 w-10 text-amber-500" />,
    tags: ["LDR", "PIR", "Energy Saving"],
    color: "from-amber-500/20 to-yellow-500/20",
  },
  {
    id: "health-monitoring",
    title: "Health Monitoring",
    category: "Advanced",
    description: "Track heart rate, SpO2, and temperature with cloud storage.",
    icon: <Smartphone className="h-10 w-10 text-pink-500" />,
    tags: ["MAX30100", "Cloud", "Healthcare"],
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    id: "smart-greenhouse",
    title: "Smart Greenhouse",
    category: "Advanced",
    description: "Automated climate control for optimal plant growth conditions.",
    icon: <Cloud className="h-10 w-10 text-green-600" />,
    tags: ["Multi-Sensor", "Automation", "Agriculture"],
    color: "from-green-600/20 to-emerald-600/20",
  },
  {
    id: "fire-detection",
    title: "Fire Detection System",
    category: "Intermediate",
    description: "Early fire detection with instant alerts and automated response.",
    icon: <Wifi className="h-10 w-10 text-orange-600" />,
    tags: ["Flame Sensor", "SMS Alert", "Safety"],
    color: "from-orange-600/20 to-red-600/20",
  },
]

export default function AllProjectsPage() {
  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="container px-4 md:px-6 mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Link href="/">
            <Button variant="ghost" className="mb-6 -ml-4 hover:bg-transparent hover:text-primary">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Badge variant="outline" className="mb-4">
              12 Projects
            </Badge>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4">All IoT Projects</h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              Explore our comprehensive collection of hands-on IoT projects. Each project is designed to help you master
              specific skills while building real-world applications.
            </p>
          </motion.div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link href={`/projects/${project.id}`}>
                <motion.div whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300 }} className="h-full">
                  <Card className="h-full border-2 shadow-lg hover:shadow-2xl hover:border-primary/50 transition-all duration-300 overflow-hidden group flex flex-col cursor-pointer">
                    <div
                      className={`h-36 bg-gradient-to-br ${project.color} flex items-center justify-center relative p-6`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.15, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className="bg-white dark:bg-card p-3 rounded-xl shadow-lg z-10"
                      >
                        {project.icon}
                      </motion.div>
                      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-black to-transparent"></div>
                    </div>
                    <CardHeader className="pt-6 flex-grow-0">
                      <div className="flex justify-between items-center mb-2">
                        <Badge variant="secondary" className="font-medium text-xs">
                          {project.category}
                        </Badge>
                        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                      </div>
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors leading-snug">
                        {project.title}
                      </h3>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs bg-muted px-2.5 py-1 rounded-md text-muted-foreground font-medium border"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}
