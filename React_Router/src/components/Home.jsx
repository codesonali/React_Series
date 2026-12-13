
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4">

      {/* Hero Section */}
      <aside className="sm:mx-8 mx-2 my-10 overflow-hidden rounded-lg">

        <div className="flex flex-col md:flex-row items-center gap-10 py-10 md:py-16">

          {/* Left Side - Image */}
          <div className="w-full md:w-7/12">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000"
              alt="Modern workspace"
              className="w-full h-72 md:h-96 object-cover rounded-lg"
            />
          </div>

          {/* Right Side - Text */}
          <div className="w-full md:w-5/12 space-y-6 text-center md:text-left">

            <h2 className="text-3xl lg:text-5xl font-bold">
              Build Something Amazing. Make It Happen.
              <span className="block mt-3 text-xl lg:text-2xl text-gray-700">
                Discover smarter solutions, explore new possibilities, and turn your ideas into reality with technology.
              </span>
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Discover new possibilities, embrace innovation,
              and turn your ideas into meaningful experiences.
            </p>

            <Link
              className="inline-flex text-white items-center px-6 py-3 font-medium bg-orange-700 rounded-lg hover:bg-orange-800 transition"
              to="/"
            >
              Explore Now
            </Link>

          </div>
        </div>
      </aside>

      {/* Second Section */}
      <div className="grid place-items-center sm:mt-12 mt-8">

        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000"
          alt="Team meeting"
          className="w-full max-w-2xl h-80 object-cover rounded-lg"
        />

        <h1 className="text-center text-2xl sm:text-5xl py-10 font-bold">
          Designed to Make a Difference
        </h1>

        <p className="max-w-2xl text-center text-gray-600 pb-10">
          Great ideas deserve great execution. Explore new possibilities
          and build something meaningful through creativity and innovation.
        </p>

      </div>

    </div>
  );
}
