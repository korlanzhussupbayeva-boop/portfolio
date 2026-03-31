import { motion } from "motion/react";

const media = [
  {
    src: "/images/korlan-tv.jpg",
    caption: "Khabar TV — SCO Summit Analysis, Astana 2024",
    tag: "TV Interview",
  },
  {
    src: "/images/korlan-eu.jpg",
    caption: "European Parliament, Brussels",
    tag: "International",
  },
  {
    src: "/images/korlan-olympics.jpg",
    caption: "Paris 2024 Olympic Games",
    tag: "International",
  },
];

export function MediaStrip() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-[#2B4593]">In the Field</h2>
          <p className="max-w-xl mx-auto text-[#2B4593]/70">
            From television studios to international parliaments and global events
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {media.map((item, index) => (
            <motion.div
              key={item.caption}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-2xl shadow-lg group"
            >
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-72 object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B4593]/70 via-transparent to-transparent" />
              {/* Tag */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-[#E6E2C5] text-[#2B4593] rounded-full text-xs font-bold uppercase tracking-wide">
                  {item.tag}
                </span>
              </div>
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-white text-sm font-medium leading-snug">{item.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
