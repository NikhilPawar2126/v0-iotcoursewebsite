"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, CheckCircle2, AlertCircle, User, Mail, Phone, Zap, Target } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EnrollmentDialogProps {
  isOpen: boolean
  onClose: () => void
}

export function EnrollmentDialog({ isOpen, onClose }: EnrollmentDialogProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    interest: "",
  })
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setStatus("idle")

    try {
      const response = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()
      console.log("[v0] API Response:", data)

      if (response.ok) {
        setStatus("success")
        setMessage("Enrollment successful! Admin will contact you soon.")
        setFormData({ fullName: "", email: "", phone: "", experience: "", interest: "" })
        setTimeout(() => {
          onClose()
          setStatus("idle")
        }, 3000)
      } else {
        setStatus("error")
        setMessage(data.error || "Something went wrong. Please try again.")
      }
    } catch (error) {
      console.error("[v0] Enrollment error:", error)
      setStatus("error")
      setMessage("Failed to submit enrollment. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 20,
      transition: { duration: 0.3 },
    },
  }

  const fieldVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.08, duration: 0.3 },
    }),
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-gradient-to-br from-background via-background to-accent/5 rounded-3xl shadow-2xl border border-primary/20 overflow-hidden w-full max-w-md"
            >
              {/* Header with gradient */}
              <div className="bg-gradient-to-r from-primary via-blue-500 to-blue-600 px-8 py-8 text-white flex justify-between items-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.2)_25%,rgba(68,68,68,.2)_50%,transparent_50%,transparent_75%,rgba(68,68,68,.2)_75%,rgba(68,68,68,.2))] bg-[length:60px_60px] animate-[slide_20s_linear_infinite]"></div>
                <div className="relative z-10">
                  <h2 className="text-3xl font-bold">Join the Course</h2>
                  <p className="text-white/80 text-sm mt-1">Start your IoT journey today</p>
                </div>
                <motion.button
                  onClick={onClose}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="hover:bg-white/20 p-2 rounded-full transition-colors relative z-10"
                >
                  <X className="h-6 w-6" />
                </motion.button>
              </div>

              {/* Content */}
              <div className="p-8 max-h-[80vh] overflow-y-auto">
                {status === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 gap-4"
                  >
                    <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 0.6, ease: "easeInOut" }}>
                      <CheckCircle2 className="h-20 w-20 text-green-500" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-center bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
                      Enrollment Successful!
                    </h3>
                    <p className="text-center text-muted-foreground text-base leading-relaxed">{message}</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Full Name */}
                    <motion.div custom={0} variants={fieldVariants} initial="hidden" animate="visible">
                      <label className="block text-sm font-bold mb-2 text-foreground flex items-center gap-2">
                        <User className="h-4 w-4 text-primary" />
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-input/50 bg-background/50 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm hover:border-input/80 backdrop-blur-sm"
                        placeholder="John Doe"
                      />
                    </motion.div>

                    {/* Email */}
                    <motion.div custom={1} variants={fieldVariants} initial="hidden" animate="visible">
                      <label className="block text-sm font-bold mb-2 text-foreground flex items-center gap-2">
                        <Mail className="h-4 w-4 text-primary" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-input/50 bg-background/50 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm hover:border-input/80 backdrop-blur-sm"
                        placeholder="john@example.com"
                      />
                    </motion.div>

                    {/* Phone */}
                    <motion.div custom={2} variants={fieldVariants} initial="hidden" animate="visible">
                      <label className="block text-sm font-bold mb-2 text-foreground flex items-center gap-2">
                        <Phone className="h-4 w-4 text-primary" />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-input/50 bg-background/50 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm hover:border-input/80 backdrop-blur-sm"
                        placeholder="+1 (555) 123-4567"
                      />
                    </motion.div>

                    {/* Experience Level */}
                    <motion.div custom={3} variants={fieldVariants} initial="hidden" animate="visible">
                      <label className="block text-sm font-bold mb-2 text-foreground flex items-center gap-2">
                        <Zap className="h-4 w-4 text-primary" />
                        Experience Level
                      </label>
                      <select
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-input/50 bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm hover:border-input/80 backdrop-blur-sm cursor-pointer"
                      >
                        <option value="">Select your level</option>
                        <option value="beginner">Beginner - New to IoT</option>
                        <option value="intermediate">Intermediate - Some experience</option>
                        <option value="advanced">Advanced - Experienced developer</option>
                      </select>
                    </motion.div>

                    {/* Interest */}
                    <motion.div custom={4} variants={fieldVariants} initial="hidden" animate="visible">
                      <label className="block text-sm font-bold mb-2 text-foreground flex items-center gap-2">
                        <Target className="h-4 w-4 text-primary" />
                        Main Interest
                      </label>
                      <select
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-input/50 bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-sm hover:border-input/80 backdrop-blur-sm cursor-pointer"
                      >
                        <option value="">Select your interest</option>
                        <option value="smart-home">Smart Home Automation</option>
                        <option value="robotics">Robotics & Drones</option>
                        <option value="wearables">Wearable Devices</option>
                        <option value="industrial">Industrial IoT</option>
                        <option value="other">Other</option>
                      </select>
                    </motion.div>

                    {/* Error Message */}
                    {status === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-red-50/50 dark:bg-red-900/20 border border-red-200/50 dark:border-red-900/50 rounded-xl p-4 flex gap-3 items-start backdrop-blur-sm"
                      >
                        <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-red-700 dark:text-red-200">{message}</p>
                      </motion.div>
                    )}

                    {/* Submit Button */}
                    <motion.div custom={5} variants={fieldVariants} initial="hidden" animate="visible">
                      <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white font-bold py-3 rounded-xl transition-all text-base shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-95"
                      >
                        {loading ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                          >
                            ⏳
                          </motion.div>
                        ) : (
                          "Start Learning Today"
                        )}
                      </Button>
                    </motion.div>

                    <motion.p
                      custom={6}
                      variants={fieldVariants}
                      initial="hidden"
                      animate="visible"
                      className="text-xs text-muted-foreground text-center leading-relaxed"
                    >
                      By enrolling, you agree to our Terms of Service and Privacy Policy.
                    </motion.p>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
