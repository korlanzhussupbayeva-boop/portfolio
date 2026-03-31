import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { FileText, Globe, Database, Search, BookOpen, Languages } from "lucide-react";

const skills = [
  {
    icon: Search,
    title: "Policy Analysis",
    description: "In-depth analysis of international policy, government governance, and civic institutions",
  },
  {
    icon: FileText,
    title: "Research & Reporting",
    description: "Producing issue papers, monographs, literature reviews, and policy briefs",
  },
  {
    icon: Globe,
    title: "International Development",
    description: "Experience across EU, Central Asian, and Eurasian development programs",
  },
  {
    icon: Database,
    title: "Database Management",
    description: "Building and managing structured databases using Excel and research tools",
  },
  {
    icon: BookOpen,
    title: "Environmental Policy",
    description: "Urban development, energy transition, coal-to-gas conversion, and infrastructure",
  },
  {
    icon: Languages,
    title: "Multilingual",
    description: "Fluent in English, Russian, and Kazakh; working knowledge of German and Polish — translation and cross-cultural communication",
  },
];

export function Skills() {
  return (
    <section className="py-20 px-4 bg-white/40">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl text-center mb-4 text-[#2B4593]">Skills & Expertise</h2>
          <p className="text-center mb-12 max-w-2xl mx-auto text-[#2B4593]/70">
            Bridging research, policy, and international engagement
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow border-[#2B4593]/20 bg-white/60">
                <CardContent className="pt-6">
                  <div className="mb-4 w-12 h-12 bg-[#E6E2C5] rounded-lg flex items-center justify-center">
                    <skill.icon className="size-6 text-[#2B4593]" />
                  </div>
                  <h3 className="text-xl mb-2 text-[#2B4593]">{skill.title}</h3>
                  <p className="text-[#2B4593]/70">{skill.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}