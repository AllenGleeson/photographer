import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Images */}
          <div className="space-y-6">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="https://static.showit.co/400/0qfIRNbHclTj1qXSfeizfA/289764/sandiegoweddingphotographer.jpg"
                alt="Brittney and Andy of Astray photography and videography"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="https://static.showit.co/400/yphLUXiAAirU4xt2eJcxCA/shared/ba4.jpg"
                alt="Detail shots of brides shoes, rings and love note at san diego wedding venue"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900">
              Get to know us
            </h2>
            <h3 className="text-3xl md:text-4xl font-serif text-gray-800">
              Hi, we're Andy & Brittney
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              With over 10 years of experience in photography and filmmaking,
              we've had the honor of capturing nearly a thousand incredible love
              stories. Our passion goes beyond taking photos—we're storytellers,
              preserving the fleeting moments that make life unforgettable. To
              us, you're not just a client; you're part of our journey, and we
              promise to pour our hearts and souls into every shot.
            </p>
            <div className="w-24 h-0.5 bg-gray-900"></div>
            <Link
              href="/about"
              className="inline-block text-sm font-medium text-gray-900 uppercase tracking-wide border-b border-gray-900 hover:opacity-70 transition-opacity"
            >
              Learn more
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

