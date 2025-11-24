"use client"

import { motion } from "framer-motion"
import React from "react"
import {
  ArrowLeft,
  Battery,
  BookOpen,
  Camera,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Github,
  Home,
  Lock,
  Smartphone,
  Sun,
  Target,
  ThermometerSun,
  Wifi,
  Wind,
} from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { EnrollmentDialog } from "./enrollment-dialog"

const iconMap: Record<string, any> = {
  Home: Home,
  Sun: Sun,
  Lock: Lock,
  Wifi: Wifi,
  Wind: Wind,
  Camera: Camera,
  Battery: Battery,
  ThermometerSun: ThermometerSun,
  Smartphone: Smartphone,
  Cloud: Cloud,
}

export function ProjectDetail({ project, id }: { project: any; id: string }) {
  const IconComponent = iconMap[project.icon] || Home
  const [enrollmentOpen, setEnrollmentOpen] = React.useState(false)

  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/projects">
            <Button variant="ghost" className="mb-6 -ml-4 hover:bg-transparent hover:text-primary">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Projects
            </Button>
          </Link>
        </div>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className={`bg-gradient-to-br ${project.color} rounded-3xl p-12 mb-8 flex items-center justify-center`}>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-white dark:bg-card p-6 rounded-2xl shadow-2xl"
            >
              <IconComponent className="h-12 w-12 text-primary" />
            </motion.div>
          </div>

          <div className="flex flex-wrap gap-3 mb-4">
            <Badge variant="secondary" className="text-sm px-3 py-1">
              {project.category}
            </Badge>
            {project.tags.map((tag: string) => (
              <Badge key={tag} variant="outline" className="text-sm">
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4 text-balance">{project.title}</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">{project.fullDescription}</p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Button size="lg" className="rounded-full">
              <Github className="mr-2 h-5 w-5" />
              View Source Code
            </Button>
            <Button size="lg" variant="outline" className="rounded-full bg-transparent">
              <ExternalLink className="mr-2 h-5 w-5" />
              Live Demo
            </Button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Components Required */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <Card className="h-full border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  Components Required
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {project.components.map((component: string, idx: number) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{component}</span>
                    </motion.li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          {/* Learning Objectives */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <Card className="h-full border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Target className="h-5 w-5 text-primary" />
                  </div>
                  Learning Objectives
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {project.learningObjectives.map((objective: string, idx: number) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <div className="bg-primary/10 rounded-full p-1 shrink-0 mt-0.5">
                        <div className="h-2 w-2 bg-primary rounded-full" />
                      </div>
                      <span className="text-sm leading-relaxed">{objective}</span>
                    </motion.li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <Separator className="my-12" />

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <h2 className="text-3xl font-heading font-bold mb-4">Ready to Build This Project?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Enroll in our comprehensive IoT course to get step-by-step guidance, all required components, and lifetime
            access to project materials.
          </p>
          <Button size="lg" className="rounded-full" onClick={() => setEnrollmentOpen(true)}>
            Enroll in Course
          </Button>
        </motion.div>
      </div>
      <EnrollmentDialog isOpen={enrollmentOpen} onClose={() => setEnrollmentOpen(false)} />
    </main>
  )
}
