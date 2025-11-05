
import React from "react";

const Features = () => {
  const features = [
    {
      icon: "🎵",
      title: "Text to Music",
      description:
        "Describe any style, genre, or sound and hear it come to life instantly.",
      gradient: "from-purple-500 to-pink-500",
      image:
        "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      icon: "🎤",
      title: "Custom Lyrics",
      description:
        "Write your own lyrics or let AI generate them based on your prompt.",
      gradient: "from-blue-500 to-cyan-500",
      image:
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      icon: "⚡",
      title: "Instant Generation",
      description:
        "Create complete songs with vocals and instruments in seconds.",
      gradient: "from-green-500 to-emerald-500",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      icon: "🎛️",
      title: "Advanced Controls",
      description:
        "Fine-tune style, mood, and instrumentation to match your vision.",
      gradient: "from-orange-500 to-red-500",
      image:
        "https://images.unsplash.com/photo-1589003077984-894e133dabab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Powerful creation tools
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Everything you need to bring your musical ideas to life, no
            experience required.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-gray-600 transition-all duration-300 transform hover:scale-105 overflow-hidden"
            >
              <div className="relative h-40 mb-4 rounded-lg overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div
                  className={`absolute top-3 left-3 w-10 h-10 rounded-lg bg-gradient-to-r ${feature.gradient} flex items-center justify-center text-lg backdrop-blur-sm`}
                >
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Demo Showcase */}
        <div className="mt-20 bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-3xl p-8 border border-gray-800 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">Hear the difference</h3>
              <p className="text-gray-400 text-lg mb-6">
                From simple descriptions to fully produced tracks, experience
                the magic of AI music generation.
              </p>
              <div className="space-y-4">
                {[
                  "Pop ballad with piano and strings",
                  "Energetic EDM drop with heavy bass",
                  "Jazz trio with smooth saxophone",
                ].map((prompt, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 text-gray-300"
                  >
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span>"{prompt}"</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1557672172-298e090bd0f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="AI Music Studio Interface"
                className="w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                <div className="text-center w-full">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-3 hover:scale-110 transition-transform duration-300 cursor-pointer">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-white font-semibold">
                    Play generated sample
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
