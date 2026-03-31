import { motion } from "motion/react";

export function Education() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl text-center mb-4 text-[#2B4593]">About Me</h2>
          <p className="text-center mb-16 max-w-2xl mx-auto text-[#2B4593]/70">
            Policy analyst, researcher, and lifelong learner
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: photo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src="/images/korlan-glasgow.jpg"
                alt="Korlan at the University of Glasgow"
                className="w-full object-cover"
                style={{ maxHeight: "520px", objectPosition: "center" }}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#2B4593]/60 to-transparent p-6">
                <p className="text-white text-sm font-medium">University of Glasgow, Scotland</p>
              </div>
            </div>
          </motion.div>

          {/* Right: text */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-[#2B4593] leading-relaxed">
              Since 2024 I have worked as a Policy Analyst at the Eurasian Integration Institute,
              where I dived deep into Kazakhstan's local governance politics. There I learned
              that I'm passionate about local development: I enjoy conducting surveys, analysing
              and researching populations to create effective solutions for common well-being.
            </p>
            <p className="text-lg text-[#2B4593] leading-relaxed">
              I believe that every community has its own story and reducing it into politics
              hinders progress.
            </p>
            <p className="text-lg text-[#2B4593] leading-relaxed">
              I hold a <strong className="text-[#2B4593]">double Master's in Political Science</strong>,
              focused on Central and Eastern Europe, Russia, and Eurasia, and a{" "}
              <strong className="text-[#2B4593]">Regional Science Degree</strong>.
            </p>
            <p className="text-lg text-[#2B4593] leading-relaxed">
              Beside research and analysis, I am also skilled in organisation and management,
              with experience across international organizations, research institutes, and
              government bodies.
            </p>

            {/* Key areas */}
            <div className="pt-4">
              <p className="text-sm uppercase tracking-widest text-[#2B4593] mb-3 font-medium">Focus Areas</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Central Asian Politics & Society",
                  "Kazakhstan's Local Governance",
                  "Research & Analysis",
                  "Strategic Thinking",
                  "International Development",
                  "Environmental Policy",
                ].map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 bg-[#E6E2C5] text-[#2B4593] rounded-full text-sm font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
