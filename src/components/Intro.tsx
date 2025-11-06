export default function Intro() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gray-900">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-75"
          poster="https://static.showit.co/file/QALk2gR7Hv7PbytvNjYpjQ/shared/11.jpg"
        >
          <source
            src="https://static.showit.co/file/mKbPyOl1J2h6afV98GQ3YA/shared/copy_of_brittneys_art_direction_5_1.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Logo Overlay */}
      <div className="relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">
          Astray
        </h1>
        <p className="text-lg md:text-xl text-white/90 font-light">
          Photography & Videography
        </p>
      </div>
    </section>
  );
}

