import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Linkedin, Mail } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Background: Bauhaus design poster */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/images/bauhaus-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-[#E6E2C5]/88"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm uppercase tracking-widest text-[#2B4593] mb-4 font-medium">
            Policy Analyst & Researcher
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 text-[#2B4593]" style={{ fontFamily: 'var(--font-h1)' }}>
            I'm <span className="text-[#2B4593]">Korlan</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-[#2B4593]/80">
            Based in Astana, Kazakhstan
          </p>
          <p className="text-lg mb-12 max-w-2xl mx-auto text-[#2B4593]/70">
            Over four years of experience supporting programme and project implementation
            across international organizations, research institutes, and government bodies.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-2xl mx-auto">
            {[
              { value: "4+", label: "Years of Experience" },
              { value: "5", label: "Intl. Organizations" },
              { value: "9+", label: "Research Reports" },
              { value: "5", label: "Languages" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-[#2B4593]">{stat.value}</p>
                <p className="text-sm text-[#2B4593]/60">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-4 justify-center mb-8">
            <Button size="lg" asChild className="bg-[#2B4593] hover:bg-[#2B4593]/90">
              <a href="#projects">View My Work</a>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-[#2B4593] text-[#2B4593] hover:bg-[#E6E2C5]">
              <a href="#experience">Experience</a>
            </Button>
          </div>

          <div className="flex gap-4 justify-center">
            <Button variant="ghost" size="icon" asChild className="text-[#2B4593] hover:bg-[#E6E2C5]">
              <a href="https://www.linkedin.com/in/korlan-z-952549171/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="size-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild className="text-[#2B4593] hover:bg-[#E6E2C5]">
              <a href="https://www.instagram.com/zhuss_korlan?igsh=dDM4eGNpMW1hYjdx&utm_source=qr" target="_blank" rel="noopener noreferrer">
                <Mail className="size-5" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}