"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Clock } from "lucide-react"
import { useState } from "react"

const stages = [
  {
    id: 1,
    title: "Basics of IoT",
    description: "Understand the core concepts, sensors, actuators, and embedded systems architecture.",
    color: "bg-blue-500",
    duration: "Week 1-2",
    topics: ["IoT Architecture", "Sensor Types", "Actuator Fundamentals", "Data Flow Concepts"],
    outcomes: ["Identify IoT components", "Understand system design"],
  },
  {
    id: 2,
    title: "Electronics Fundamentals",
    description: "Master breadboards, resistors, LEDs, motors, and digital vs analog signals.",
    color: "bg-indigo-500",
    duration: "Week 3-4",
    topics: ["Circuit Design", "Component Reading", "Breadboard Prototyping", "Signal Types"],
    outcomes: ["Build basic circuits", "Read component datasheets"],
  },
  {
    id: 3,
    title: "Microcontrollers",
    description: "Deep dive into Arduino, ESP32, and Raspberry Pi basics for hardware control.",
    color: "bg-violet-500",
    duration: "Week 5-7",
    topics: ["Arduino IDE Setup", "ESP32 Programming", "GPIO Control", "Serial Communication"],
    outcomes: ["Program microcontrollers", "Interface with sensors"],
  },
  {
    id: 4,
    title: "Programming",
    description: "Learn C/C++ for Arduino, MicroPython, and Python for GPIO programming.",
    color: "bg-purple-500",
    duration: "Week 8-10",
    topics: ["C/C++ Basics", "MicroPython", "Libraries & APIs", "Code Optimization"],
    outcomes: ["Write efficient code", "Debug embedded programs"],
  },
  {
    id: 5,
    title: "Communication Protocols",
    description: "Connect devices using Bluetooth, WiFi, MQTT, and HTTP/REST APIs.",
    color: "bg-fuchsia-500",
    duration: "Week 11-13",
    topics: ["WiFi Configuration", "MQTT Protocol", "REST APIs", "Bluetooth LE"],
    outcomes: ["Enable device communication", "Implement IoT protocols"],
  },
  {
    id: 6,
    title: "Cloud IoT",
    description: "Visualize data with Thingspeak, Firebase, AWS IoT, and Node-RED.",
    color: "bg-pink-500",
    duration: "Week 14-16",
    topics: ["Cloud Platforms", "Data Visualization", "Real-time Databases", "AWS IoT Core"],
    outcomes: ["Deploy cloud solutions", "Create dashboards"],
  },
  {
    id: 7,
    title: "Capstone Projects",
    description: "Build a Smart Home System, Weather Station, and IoT Dashboard.",
    color: "bg-rose-500",
    duration: "Week 17-20",
    topics: ["Project Planning", "Integration", "Testing", "Deployment"],
    outcomes: ["Complete portfolio projects", "Present solutions"],
  },
]

export function Roadmap() {
  const [hoveredStage, setHoveredStage] = useState<number | null>(null)

  return (
    <section id="roadmap" className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4">
            Learning Path
          </Badge>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Your Journey to IoT Mastery</h2>
          <p className="text-muted-foreground text-lg">
            A structured step-by-step roadmap designed to take you from a complete beginner to an IoT Expert.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/20 via-primary to-primary/20 md:-translate-x-1/2 rounded-full"></div>
          {/* </CHANGE> */}

          <div className="space-y-12">
            {stages.map((stage, index) => (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 items-start md:items-center ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
                onMouseEnter={() => setHoveredStage(stage.id)}
                onMouseLeave={() => setHoveredStage(null)}
              >
                <motion.div
                  animate={hoveredStage === stage.id ? { scale: 1.2 } : { scale: 1 }}
                  className="absolute left-0 md:left-1/2 w-10 h-10 rounded-full border-4 border-background bg-primary z-10 md:-translate-x-1/2 flex items-center justify-center shadow-lg"
                >
                  <motion.div
                    animate={hoveredStage === stage.id ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ repeat: hoveredStage === stage.id ? Number.POSITIVE_INFINITY : 0, duration: 1.5 }}
                    className="w-3 h-3 bg-white rounded-full"
                  ></motion.div>
                </motion.div>
                {/* </CHANGE> */}

                <div className="pl-16 md:pl-0 w-full md:w-1/2 md:px-12">
                  <motion.div
                    whileHover={{ scale: 1.03, y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="bg-card border-2 rounded-2xl p-6 shadow-md hover:shadow-2xl hover:border-primary/50 transition-all duration-300 group relative overflow-hidden"
                  >
                    {/* Background gradient on hover */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredStage === stage.id ? 0.05 : 0 }}
                      className={`absolute inset-0 ${stage.color} opacity-0 group-hover:opacity-5 transition-opacity`}
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white ${stage.color} shadow-lg`}
                          >
                            {stage.id}
                          </span>
                          <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                            {stage.title}
                          </h3>
                        </div>
                        <Badge variant="secondary" className="flex items-center gap-1 text-xs">
                          <Clock className="h-3 w-3" />
                          {stage.duration}
                        </Badge>
                      </div>

                      <p className="text-muted-foreground mb-4">{stage.description}</p>

                      {/* Expandable details on hover */}
                      <AnimatePresence>
                        {hoveredStage === stage.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-3 border-t pt-4 mt-4"
                          >
                            <div>
                              <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                                <span className="h-1 w-1 bg-primary rounded-full"></span>
                                Key Topics
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {stage.topics.map((topic) => (
                                  <span
                                    key={topic}
                                    className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full font-medium border border-primary/20"
                                  >
                                    {topic}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                                <span className="h-1 w-1 bg-green-500 rounded-full"></span>
                                Learning Outcomes
                              </h4>
                              <ul className="space-y-1">
                                {stage.outcomes.map((outcome) => (
                                  <li key={outcome} className="text-sm text-muted-foreground flex items-start gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span>{outcome}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                </div>
                {/* </CHANGE> */}

                <div className="hidden md:block w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
