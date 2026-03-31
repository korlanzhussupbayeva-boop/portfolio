import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Heart, Award } from "lucide-react";

const volunteering = [
  {
    role: "Volunteer",
    organisation: "Center for German Studies",
    period: "2017 – 2020",
    description:
      "Assisted in cultural and language promotion events, supporting German-Kazakhstani exchange programmes and workshops.",
  },
  {
    role: "Volunteer",
    organisation: "Red Crescent Kazakhstan",
    period: "2018",
    description:
      "Participated in humanitarian assistance initiatives, supporting community outreach and disaster-relief coordination efforts.",
  },
  {
    role: "Volunteer",
    organisation: "Correctional Boarding School No. 6",
    period: "2017 – 2019",
    description:
      "Organised educational activities, creative workshops, and mentoring sessions for children with special needs.",
  },
];

const certificates = [
  {
    title: "Election Observation Methodology",
    issuer: "OSCE / ODIHR",
    year: "2025",
    description: "Training on international election monitoring standards and democratic oversight frameworks.",
  },
  {
    title: "Human Rights & Rule of Law",
    issuer: "OSCE",
    year: "2025",
    description: "Comprehensive course on human rights mechanisms, legal frameworks, and their application in OSCE participating states.",
  },
  {
    title: "Presidential Appreciation Letter",
    issuer: "President of Kazakhstan",
    year: "2024",
    description: "Official recognition for contributions to analytical work and expert commentary on Kazakhstan's governance and development.",
  },
  {
    title: "Excel for Business",
    issuer: "LinkedIn Learning",
    year: "2026",
    description: "Advanced spreadsheet skills including data analysis, visualisation, and reporting for professional environments.",
  },
];

export function Insights() {
  return (
    <section id="insights" className="py-20 px-4 bg-white/40">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl text-center mb-4 text-[#2B4593]">Volunteerism & Certificates</h2>
          <p className="text-center mb-16 max-w-2xl mx-auto text-[#2B4593]/70">
            Giving back to communities and continuing to grow professionally
          </p>
        </motion.div>

        {/* Volunteering */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-[#E6E2C5] rounded-full flex items-center justify-center">
              <Heart className="size-5 text-[#2B4593]" />
            </div>
            <h3 className="text-2xl text-[#2B4593] font-semibold">Volunteering</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {volunteering.map((item, index) => (
              <motion.div
                key={item.organisation}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-[#2B4593]/20 bg-white/60 hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start mb-3">
                      <span className="px-3 py-1 bg-[#E6E2C5] text-[#2B4593] rounded-full text-xs font-medium">
                        {item.period}
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold text-[#2B4593] mb-1">{item.role}</h4>
                    <p className="text-[#2B4593]/70 text-sm font-medium mb-3">{item.organisation}</p>
                    <p className="text-[#2B4593]/70 text-sm leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certificates */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-[#E6E2C5] rounded-full flex items-center justify-center">
              <Award className="size-5 text-[#2B4593]" />
            </div>
            <h3 className="text-2xl text-[#2B4593] font-semibold">Certificates & Recognition</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-[#2B4593]/20 bg-white/60 hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start mb-3">
                      <span className="px-3 py-1 bg-[#E6E2C5] text-[#2B4593] rounded-full text-xs font-medium">
                        {cert.year}
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold text-[#2B4593] mb-1">{cert.title}</h4>
                    <p className="text-[#2B4593]/70 text-sm font-medium mb-3">{cert.issuer}</p>
                    <p className="text-[#2B4593]/70 text-sm leading-relaxed">{cert.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
