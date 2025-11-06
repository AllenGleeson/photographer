import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Weddings",
    description: "Capture the real, unscripted moments of your wedding day.",
    image: "https://static.showit.co/400/YGgCjOEeOnT24PfuCgKYAw/shared/pitter0536.jpg",
    alt: "Bride and groom share a martini at wedding reception in san diego",
    href: "/weddings",
  },
  {
    title: "Videography",
    description: "Hit play on forever.",
    image: "https://static.showit.co/800/rGIThvRa8Xlo6ZLMFOPayA/289764/malane0364.jpg",
    alt: "Wedding videography",
    href: "/videography",
  },
  {
    title: "Engagements",
    description: "Whether it's documenting your engagement or photos just because.",
    image: "https://static.showit.co/400/UVgyKc_2NSbMowNXijzn_A/shared/reed189.jpg",
    alt: "Couple embrace next to classic car for engagement photos in san diego",
    href: "/engagements",
  },
  {
    title: "Families",
    description: "Preserve those fleeting, everyday moments with your family.",
    image: "https://static.showit.co/400/76v2Ai_KJxmVUq8caRWnfA/shared/ba27.jpg",
    alt: "Mom holds baby on beach for family photos",
    href: "/families",
  },
];

export default function Services() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            View Our Services
          </h2>
          <div className="w-32 h-0.5 bg-gray-900 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Link
              key={index}
              href={service.href}
              className="group relative aspect-[4/3] rounded-lg overflow-hidden"
            >
              <Image
                src={service.image}
                alt={service.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl md:text-3xl font-serif mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm md:text-base text-white/90">
                    {service.description}
                  </p>
                  <span className="inline-block mt-4 text-sm font-medium border-b border-white/50">
                    Learn more →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

