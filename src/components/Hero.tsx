import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Images */}
          <div className="space-y-6">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="https://static.showit.co/400/hvPlRddCcwDe2Nf17tfGxQ/shared/ba24.jpg"
                alt="Bride and groom embrace on couch at wedding venue in san diego"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="https://static.showit.co/400/aQ86Mn8huwtG5SIswYt-nQ/shared/ba22.jpg"
                alt="Bride and groom embrace on san diego rooftop after wedding ceremony"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 leading-tight">
              Timeless, documentary-style photography and videography.
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              For couples who crave authenticity, joy, and connection
            </p>
            <p className="text-lg text-gray-500 uppercase tracking-wide">
              Southern California photographers + videographers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

