import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";

const projects = [
  {
    title: "SCO Summit 2024 — Political Expert",
    description:
      "During the SCO Summit 2024 in Kazakhstan I acted as a political expert, analysing and offering opinions on regional politics across national and international media platforms including Khabar TV.",
    image: "/images/korlan-tv.jpg",
    tags: ["Communication", "Storytelling", "Subject Knowledge", "Media"],
    link: "#",
  },
  {
    title: "Erasmus Mundus Scholarship",
    description:
      "Awarded a competitive Erasmus Mundus Scholarship to pursue a double Master's in Political Science across three different universities in Central & Eastern Europe. Focus on EU democracy, regional science, and Eurasian studies.",
    image: "/images/korlan-eu.jpg",
    tags: ["CEE & Central Asia", "Research Methods", "European Studies", "Teamwork"],
    link: "#",
  },
  {
    title: "Expert Commentaries & Policy Briefs",
    description:
      "Published expert commentaries and policy briefs across various media platforms, contributing insights on Kazakhstan's governance, energy transition, and regional geopolitics.",
    image: "/images/korlan-glasgow.jpg",
    tags: ["Writing", "Policy Analysis", "Media", "Research"],
    link: "#",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 bg-white/40">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl text-center mb-4 text-[#2B4593]">Featured Work</h2>
          <p className="text-center mb-12 max-w-2xl mx-auto text-[#2B4593]/70">
            Research, media appearances, and international engagements I'm most proud of
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow overflow-hidden border-[#2B4593]/20 bg-white/60">
                <div className="overflow-hidden h-56">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="pt-6">
                  <h3 className="text-xl mb-3 text-[#2B4593] font-semibold">{project.title}</h3>
                  <p className="mb-4 text-[#2B4593]/80 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-[#E6E2C5] text-[#2B4593] rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
