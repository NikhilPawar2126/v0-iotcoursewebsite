"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Home, Lock, Sun, Wifi } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"

const projects = [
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
]

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-muted/50 to-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div className="max-w-2xl">
            <Badge variant="outline" className="mb-4">
              Hands-On Learning
            </Badge>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Build Real-World Projects</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Apply your knowledge by building functional IoT devices. You won't just learn theory; you'll create
              solutions.
            </p>
          </div>
          <Link href="/projects">
            <Button
              variant="outline"
              className="rounded-full bg-transparent hover:bg-primary/5 hover:border-primary transition-all"
            >
              View All Projects <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          {/* </CHANGE> */}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="h-full"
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
                    <CardFooter className="pt-0">
                      <div className="w-full text-center text-sm text-primary font-medium group-hover:text-primary/80 transition-all">
                        View Details →
                      </div>
                    </CardFooter>
                  </Card>
                </motion.div>
              </Link>
              {/* </CHANGE> */}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
