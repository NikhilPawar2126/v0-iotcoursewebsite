"use client"

import { motion } from "framer-motion"
import { Clock, PenTool, BookOpen } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const syllabusData = [
  {
    id: "item-1",
    title: "Module 1: Introduction to Internet of Things",
    duration: "1 Week",
    lessons: [
      "History & Evolution of IoT",
      "IoT Architecture Layers",
      "Sensors & Actuators Deep Dive",
      "Setting up your Lab",
    ],
  },
  {
    id: "item-2",
    title: "Module 2: Electronics & Circuit Design",
    duration: "2 Weeks",
    lessons: [
      "Voltage, Current, Resistance",
      "Using Breadboards & Multimeters",
      "Digital vs Analog I/O",
      "Circuit Safety & Best Practices",
    ],
  },
  {
    id: "item-3",
    title: "Module 3: Microcontrollers (Arduino & ESP32)",
    duration: "3 Weeks",
    lessons: [
      "Introduction to Arduino IDE",
      "Programming logic in C++",
      "Interfacing ESP32 with WiFi",
      "Interrupts & Timers",
    ],
  },
  {
    id: "item-4",
    title: "Module 4: Connectivity & Protocols",
    duration: "2 Weeks",
    lessons: [
      "Serial Communication (UART, SPI, I2C)",
      "MQTT Protocol for IoT",
      "HTTP vs WebSocket",
      "Bluetooth Low Energy (BLE)",
    ],
  },
  {
    id: "item-5",
    title: "Module 5: Cloud Platforms & Visualization",
    duration: "2 Weeks",
    lessons: [
      "Setting up Thingspeak",
      "AWS IoT Core Basics",
      "Building Dashboards with Node-RED",
      "Data Analytics Basics",
    ],
  },
]

export function Syllabus() {
  return (
    <section id="syllabus" className="py-20">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="sticky top-24"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Comprehensive Curriculum</h2>
            <p className="text-muted-foreground text-lg mb-8">
              Our syllabus is designed by industry experts to ensure you learn the most relevant and in-demand skills in
              the IoT landscape.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <motion.div whileHover={{ scale: 1.05 }} className="bg-primary/5 p-4 rounded-xl border border-primary/10">
                <Clock className="h-6 w-6 text-primary mb-2" />
                <h4 className="font-bold text-lg">8 Weeks</h4>
                <p className="text-sm text-muted-foreground">Total Duration</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="bg-primary/5 p-4 rounded-xl border border-primary/10">
                <PenTool className="h-6 w-6 text-primary mb-2" />
                <h4 className="font-bold text-lg">15+ Tools</h4>
                <p className="text-sm text-muted-foreground">Software & Hardware</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl border shadow-sm p-2"
          >
            <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
              {syllabusData.map((module) => (
                <AccordionItem key={module.id} value={module.id} className="px-4 border-b last:border-0">
                  <AccordionTrigger className="hover:no-underline py-4">
                    <div className="flex flex-col items-start text-left">
                      <span className="text-lg font-bold">{module.title}</span>
                      <span className="text-xs text-muted-foreground font-medium mt-1 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {module.duration}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <ul className="space-y-2">
                      {module.lessons.map((lesson, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-center gap-3 text-sm text-muted-foreground bg-muted/30 p-2 rounded-lg"
                        >
                          <BookOpen className="h-4 w-4 text-primary shrink-0" />
                          {lesson}
                        </motion.li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
