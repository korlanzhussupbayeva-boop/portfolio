export function BackgroundPattern() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Full-page JPEG wallpaper */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/images/aalto-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      {/* Light overlay so text stays readable */}
      <div className="absolute inset-0 bg-[#E6E2C5]/85" />

      {/* Soft color blobs for depth */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#E6E2C5] opacity-30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#2B4593] opacity-5 rounded-full blur-3xl translate-x-1/2" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#2B4593] opacity-5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#E6E2C5] opacity-20 rounded-full blur-3xl" />
    </div>
  );
}
