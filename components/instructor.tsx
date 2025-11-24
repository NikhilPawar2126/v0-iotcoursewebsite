"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Github, Linkedin, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Instructor() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card rounded-3xl border shadow-lg overflow-hidden"
        >
          <div className="grid md:grid-cols-12 gap-0">
            {/* LEFT IMAGE */}
            <div className="md:col-span-5 relative min-h-[400px]">
              <div className="absolute inset-0 bg-primary/20" />
              <Image
                src="https://www.simplilearn.com/ice9/free_resources_article_thumb/iot_devices.jpg"
                alt="Instructor Nikhil Pawar"
                fill
                className="object-cover"
                priority
              />

              <div className="absolute inset-0 flex items-end p-8 bg-gradient-to-t from-black/60 to-transparent">
                <div className="text-white">
                  <h3 className="text-2xl font-bold">Nikhil Pawar</h3>
                  <p className="opacity-90">IoT Solutions And Developer</p>
                </div>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-heading font-bold mb-6">Learn from the Expert</h2>

              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                "I've spent the last 5 years building IoT solutions for smart cities and industrial automation. I
                created this course to bridge the gap between electronics theory and real-world software
                implementation."
              </p>

              {/* STATS */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <h4 className="font-bold text-3xl text-primary">5+</h4>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <h4 className="font-bold text-3xl text-primary">50k+</h4>
                  <p className="text-sm text-muted-foreground">Students Taught</p>
                </motion.div>
              </div>

              {/* SOCIAL ICON BUTTONS */}
              <div className="flex gap-4">
                <Link href="https://www.linkedin.com/in/nikhil-pawar-103bb6303/" target="_blank">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full hover:scale-110 transition-transform bg-transparent"
                  >
                    <Linkedin className="h-5 w-5" />
                  </Button>
                </Link>

                

                <Link href="https://github.com/NikhilPawar2126" target="_blank">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full hover:scale-110 transition-transform bg-transparent"
                  >
                    <Github className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
