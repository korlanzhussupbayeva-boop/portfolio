export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 border-t border-[#2B4593]/20 bg-white/40">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#2B4593]/70">
            © {currentYear} Korlan. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="https://www.linkedin.com/in/korlan-z-952549171/" target="_blank" rel="noopener noreferrer" className="text-[#2B4593]/70 hover:text-[#2B4593] transition-colors text-sm">
              LinkedIn
            </a>
            <a href="https://www.instagram.com/zhuss_korlan?igsh=dDM4eGNpMW1hYjdx&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-[#2B4593]/70 hover:text-[#2B4593] transition-colors text-sm">
              Instagram
            </a>
            <a href="https://substack.com/@korlan" target="_blank" rel="noopener noreferrer" className="text-[#2B4593]/70 hover:text-[#2B4593] transition-colors text-sm">
              Substack
            </a>
            <a href="https://www.tiktok.com/@korra_zhuss" target="_blank" rel="noopener noreferrer" className="text-[#2B4593]/70 hover:text-[#2B4593] transition-colors text-sm">
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
