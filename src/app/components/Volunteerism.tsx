import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Dumbbell, Mountain, Flower2 } from "lucide-react";

const interests = [
  {
    icon: Flower2,
    title: "Yoga",
    description:
      "Finding balance and clarity on the mat — a grounding practice that fuels focus and creativity.",
  },
  {
    icon: Dumbbell,
    title: "Weightlifting",
    description:
      "Strength training as a practice in persistence — showing up consistently and embracing progressive growth.",
  },
  {
    icon: Mountain,
    title: "Climbing",
    description:
      "Problem-solving with your body — every route is a puzzle that demands focus, trust, and determination.",
  },
];

export function Volunteerism() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl text-center mb-4 text-[#2B4593]">Beyond Work</h2>
          <p className="text-center mb-12 max-w-2xl mx-auto text-[#2B4593]/70">
            When I'm not researching policy, you'll find me moving — on the mat, under the bar, or up a wall.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {interests.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <Card className="h-full text-center border-[#2B4593]/20 hover:shadow-lg transition-shadow bg-white/60">
                <CardContent className="pt-10 pb-10">
                  <div className="mx-auto mb-5 w-16 h-16 bg-[#E6E2C5] rounded-full flex items-center justify-center">
                    <item.icon className="size-7 text-[#2B4593]" />
                  </div>
                  <h3 className="text-2xl mb-3 text-[#2B4593]">{item.title}</h3>
                  <p className="text-[#2B4593]/70 leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
