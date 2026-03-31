import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { MapPin, Linkedin, Instagram, BookOpen } from "lucide-react";

const socials = [
  {
    label: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/korlan-z-952549171/",
    description: "Connect professionally",
  },
  {
    label: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/zhuss_korlan?igsh=dDM4eGNpMW1hYjdx&utm_source=qr",
    description: "@zhuss_korlan",
  },
  {
    label: "Substack",
    icon: BookOpen,
    href: "https://substack.com/@korlan",
    description: "Read my writing",
  },
  {
    label: "TikTok",
    icon: () => (
      <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
      </svg>
    ),
    href: "https://www.tiktok.com/@korra_zhuss",
    description: "@korra_zhuss",
  },
];

export function Contact() {
  return (
    <section className="py-20 px-4 bg-white/40">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-[#2B4593]">Let's Connect</h2>
          <p className="max-w-xl mx-auto text-[#2B4593]/80 text-lg">
            Open to collaborations in policy research, international development, and civic engagement.
          </p>
        </motion.div>

        {/* Location */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-2 mb-12 text-[#2B4593]/70"
        >
          <MapPin className="size-4" />
          <span>Astana, Kazakhstan</span>
        </motion.div>

        {/* Social cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {socials.map((social, index) => (
            <motion.div
              key={social.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <a href={social.href} target="_blank" rel="noopener noreferrer">
                <Card className="border-[#2B4593]/20 hover:shadow-lg hover:border-[#2B4593]/40 transition-all bg-white/60 cursor-pointer group">
                  <CardContent className="pt-6 pb-6 flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#E6E2C5] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#2B4593]/20 transition-colors">
                      <social.icon className="size-5 text-[#2B4593]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#2B4593]">{social.label}</p>
                      <p className="text-sm text-[#2B4593]/70">{social.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </a>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            asChild
            className="bg-[#2B4593] hover:bg-[#2B4593]/90 text-white"
          >
            <a href="https://www.linkedin.com/in/korlan-z-952549171/" target="_blank" rel="noopener noreferrer">
              Get In Touch
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
