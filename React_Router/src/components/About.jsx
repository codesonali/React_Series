

export default function About() {
  return (
    <div className="py-16 bg-white">
      <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">

        <div className="space-y-8 md:space-y-0 md:flex md:gap-10 lg:items-center">

          {/* Left Side - Image */}
          <div className="w-full md:w-5/12">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800"
              alt="Team working together"
              className="w-full rounded-lg shadow-lg object-cover"
            />
          </div>

          {/* Right Side - Content */}
          <div className="w-full md:w-7/12">

            <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
              Turning Ideas Into Meaningful Digital Experiences
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed">
              We believe that great ideas have the power to create meaningful
              change. Our focus is on combining creativity, technology, and
              innovation to build experiences that make everyday work simpler
              and more effective.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Driven by curiosity and a passion for continuous improvement,
              we believe in exploring new possibilities, embracing challenges,
              and transforming ideas into solutions that make a difference.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

