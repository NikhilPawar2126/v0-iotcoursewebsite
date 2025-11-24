import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { Syllabus } from "@/components/syllabus"
import { Roadmap } from "@/components/roadmap"
import { Tools } from "@/components/tools"
import Instructor from "@/components/instructor"
import { FAQ } from "@/components/faq"

export default function Page() {
  return (
    <>
      <Hero />
      <Projects />
      <Syllabus />
      <Roadmap />
      <Tools />
      <Instructor />
      <FAQ />
    </>
  )
}
