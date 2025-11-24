"use client"

import { motion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Do I need prior coding experience?",
    answer: "No! We start from the very basics of C++ and Python. However, basic computer knowledge is recommended.",
  },
  {
    question: "What hardware do I need to buy?",
    answer:
      "You will need a basic starter kit including an Arduino Uno, ESP32, jumper wires, sensors (DHT11, Ultrasonic), and a breadboard. A full list is provided upon enrollment.",
  },
  {
    question: "Will I get a certificate?",
    answer:
      "Yes, upon completing all modules and the capstone project, you will receive a verifiable industry-recognized certificate.",
  },
  {
    question: "How long do I have access to the course?",
    answer: "You get lifetime access to all course materials, including future updates and new projects.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20">
      <div className="container px-4 md:px-6 mx-auto max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-lg font-medium">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
