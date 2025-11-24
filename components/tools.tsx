"use client"

import { motion } from "framer-motion"
import { Cpu, Database, Server, Wifi, Code, Smartphone } from "lucide-react"

const tools = [
  { name: "Arduino", icon: <Cpu className="h-8 w-8" />, desc: "Hardware Platform" },
  { name: "Raspberry Pi", icon: <Server className="h-8 w-8" />, desc: "Mini Computer" },
  { name: "ESP32", icon: <Wifi className="h-8 w-8" />, desc: "WiFi Microcontroller" },
  { name: "Python", icon: <Code className="h-8 w-8" />, desc: "Scripting Language" },
  { name: "MQTT", icon: <Smartphone className="h-8 w-8" />, desc: "Messaging Protocol" },
  { name: "Firebase", icon: <Database className="h-8 w-8" />, desc: "Realtime Database" },
]

export function Tools() {
  return (
    <section className="py-20 border-y bg-background">
      <div className="container px-4 md:px-6 mx-auto text-center">
        <h2 className="text-3xl font-heading font-bold mb-12">Tools & Technologies You Will Master</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {tools.map((tool, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="h-20 w-20 rounded-2xl bg-muted/50 flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300 group-hover:scale-110">
                {tool.icon}
              </div>
              <div>
                <h3 className="font-bold">{tool.name}</h3>
                <p className="text-xs text-muted-foreground">{tool.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
