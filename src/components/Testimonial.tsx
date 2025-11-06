export default function Testimonial() {
  return (
    <section className="py-20 bg-gray-100 relative">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5 bg-[url('https://static.showit.co/800/VFUo-W5kmHhwBwoPTINjHg/shared/mobile_paper_texture.jpg')] bg-repeat"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg">
          <div className="space-y-6">
            <h3 className="text-3xl md:text-4xl font-serif text-gray-900 italic">
              "I was nearly in tears when I saw the wedding photos."
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              "The team at Astray picked up on shots others simply wouldn't.
              They memorialized our day in a way I don't think anyone else could.
              They captured parts of my wedding that I didn't get to fully
              appreciate at the time. Astray was one of the best decisions I
              made in terms of planning my wedding."
            </p>
            <div className="w-24 h-0.5 bg-gray-900"></div>
            <p className="text-xl font-semibold text-gray-900">
              Rachel + Brad
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

