import { motion } from "motion/react";

const experiences = [
  {
    title: "Sales Manager",
    company: "Dimako Slovakia s.r.o.",
    period: "Jul 2025 – Dec 2025",
    location: "Slovakia",
    bullets: [
      "Managed B2B sales of timber products across European markets.",
      "Built and maintained relationships with key clients and distributors.",
      "Coordinated logistics and ensured timely delivery of orders.",
      "Contributed to market expansion strategy in new regions.",
    ],
    tags: ["Sales", "B2B", "Timber Industry", "Client Relations"],
  },
  {
    title: "Research Assistant — Policy Analyst",
    company: "Eurasian Integration Institute",
    period: "Jan 2024 – Jul 2025",
    location: "Astana, Kazakhstan",
    bullets: [
      "Conducted in-depth research on Kazakhstan's local governance and regional development.",
      "Authored expert commentaries and policy briefs for national and international audiences.",
      "Appeared as a political expert on national TV (Khabar) covering the SCO Summit 2024.",
      "Built and maintained a structured database of academic and policy sources.",
      "Presented findings to government bodies and partner institutions.",
    ],
    tags: ["Policy Analysis", "Research", "Media", "Kazakhstan"],
  },
  {
    title: "Volunteer Researcher",
    company: "CEE Bankwatch Network",
    period: "Jan 2024 – Sep 2024",
    location: "Remote",
    bullets: [
      "Co-authored research on the Almaty CHP-2 coal-to-gas conversion project.",
      "Analysed financing structures and environmental implications of the energy transition.",
      "Coordinated with international partners to gather data and validate findings.",
      "Contributed to publication of a report disseminated across European policy networks.",
    ],
    tags: ["Environmental Policy", "Energy Transition", "Research", "NGO"],
  },
  {
    title: "Research Assistant",
    company: "Institute of European Studies, Jagellonian University",
    period: "Nov 2022 – Mar 2023",
    location: "Kraków, Poland",
    bullets: [
      "Conducted a literature review on EU democracy promotion in the Eastern Partnership.",
      "Analysed EU external governance frameworks and their application in the Southern Neighbourhood.",
      "Supported academic staff with data collection, source verification, and report drafting.",
    ],
    tags: ["EU Studies", "Democracy Promotion", "Academic Research", "Literature Review"],
  },
  {
    title: "Administrative Assistant",
    company: "Friedrich Ebert Stiftung Kazakhstan",
    period: "Feb 2020 – Jul 2020",
    location: "Almaty, Kazakhstan",
    bullets: [
      "Supported the organisation of international conferences, workshops, and roundtables.",
      "Managed correspondence, scheduling, and documentation for senior staff.",
      "Assisted in translating materials between Kazakh, Russian, and English.",
      "Liaised with government officials, academics, and civil society representatives.",
    ],
    tags: ["Administration", "International Organisation", "Translation", "Events"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl text-center mb-4 text-[#2B4593]">Experience</h2>
          <p className="text-center mb-16 max-w-2xl mx-auto text-[#2B4593]/70">
            Professional roles across research, policy, and international organisations
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-[#2B4593]/20" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-10 md:pl-16"
              >
                {/* Dot */}
                <div className="absolute left-2.5 md:left-4.5 top-6 w-3 h-3 rounded-full bg-[#2B4593]" />

                <div className="bg-white/60 border border-[#2B4593]/15 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-[#2B4593]">{exp.title}</h3>
                      <p className="text-[#2B4593]/80 font-medium">{exp.company}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm text-[#2B4593]/70 font-medium">{exp.period}</p>
                      <p className="text-sm text-[#2B4593]/50">{exp.location}</p>
                    </div>
                  </div>

                  <ul className="space-y-1.5 mb-4">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2 text-[#2B4593]/80 text-sm leading-relaxed">
                        <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-[#2B4593]/40" />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-[#E6E2C5] text-[#2B4593] rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
