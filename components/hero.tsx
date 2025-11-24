"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Code2, Cpu, Globe, Layers, PlayCircle, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EnrollmentDialog } from "./enrollment-dialog"

export function Hero() {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false)

  const handleEnrollClick = () => {
    setEnrollmentOpen(true)
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-primary/5 blur-[120px] -z-10 rounded-full mix-blend-multiply dark:mix-blend-screen opacity-50"></div>

      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary w-fit">
              <Badge variant="secondary" className="mr-2 bg-primary text-primary-foreground hover:bg-primary/90">
                New
              </Badge>
              Updated for 2025
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight leading-tight text-balance">
              Master the <span className="text-primary">Internet of Things</span> From Scratch
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg text-pretty">
              Learn to build smart devices, connect them to the cloud, and analyze data. From Arduino basics to advanced
              AWS IoT projects.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Button
                  size="lg"
                  className="rounded-full h-14 px-10 text-base bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
                  onClick={handleEnrollClick}
                >
                  Enroll Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full h-14 px-8 text-base bg-transparent hover:bg-accent transition-all"
                onClick={() => scrollToSection("roadmap")}
              >
                View Roadmap
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-6 text-sm text-muted-foreground font-medium">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-primary" />
                <span>C++ & Python</span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-primary" />
                <span>Hands-on Hardware</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-primary" />
                <span>Cloud Integration</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative mx-auto lg:ml-auto"
          >
            <div className="relative w-full max-w-[500px] aspect-square">
              {/* Decorative Circle */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-blue-400/20 rounded-full blur-3xl animate-pulse"></div>

              {/* Main Visual Card */}
              <div className="relative z-10 bg-card/80 backdrop-blur-xl border rounded-3xl shadow-2xl p-6 md:p-8 w-full h-full flex flex-col justify-between overflow-hidden">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-xl">Smart Home Hub</h3>
                    <p className="text-sm text-muted-foreground">Connected • Active</p>
                  </div>
                  <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></div>
                </div>

                {/* Animated Connection Lines Visualization */}
                <div className="absolute inset-0 z-[-1] opacity-30">
                  <svg className="w-full h-full" viewBox="0 0 400 400">
                    <path
                      d="M200 200 L100 100"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      className="animate-[dash_20s_linear_infinite]"
                    />
                    <path d="M200 200 L300 100" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
                    <path d="M200 200 L100 300" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
                    <path d="M200 200 L300 300" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
                    <circle cx="200" cy="200" r="40" fill="currentColor" className="text-primary/10" />
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-auto">
                  <div className="bg-background/80 p-4 rounded-2xl border flex flex-col gap-2">
                    <div className="bg-orange-100 dark:bg-orange-900/30 w-8 h-8 rounded-full flex items-center justify-center text-orange-600 dark:text-orange-400">
                      <Zap className="h-4 w-4" />
                    </div>
                    <span className="text-xs text-muted-foreground">Energy</span>
                    <span className="font-bold text-lg">2.4 kWh</span>
                  </div>
                  <div className="bg-background/80 p-4 rounded-2xl border flex flex-col gap-2">
                    <div className="bg-blue-100 dark:bg-blue-900/30 w-8 h-8 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <Layers className="h-4 w-4" />
                    </div>
                    <span className="text-xs text-muted-foreground">Devices</span>
                    <span className="font-bold text-lg">12 Active</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 4, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border z-20 hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg text-green-600 dark:text-green-400">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">Code deployed</p>
                    <p className="text-sm font-bold">Successfully</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge 2 */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border z-20 hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg text-purple-600 dark:text-purple-400">
                    <PlayCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">Live Simulation</p>
                    <p className="text-sm font-bold">Running...</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <EnrollmentDialog isOpen={enrollmentOpen} onClose={() => setEnrollmentOpen(false)} />
    </section>
  )
}
