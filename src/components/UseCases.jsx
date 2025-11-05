import React from "react";

const UseCases = () => {
  const useCases = [
    {
      category: "Content Creators",
      description:
        "Original background music for videos, streams, and podcasts",
      color: "purple",
      image:
        "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      category: "Musicians",
      description:
        "Inspiration, demos, and full productions to spark creativity",
      color: "blue",
      image:
        "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      category: "Brands",
      description: "Custom audio branding and commercial music",
      color: "green",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      category: "Everyone Else",
      description: "Fun, personal projects, and musical exploration",
      color: "pink",
      image:
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            For creators of all kinds
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Whether you're a professional or just getting started, Suno helps
            you create amazing music.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="group relative bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 hover:border-gray-600 overflow-hidden transition-all duration-300 transform hover:scale-105"
            >
              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={useCase.image}
                  alt={useCase.category}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div
                  className={`w-8 h-8 rounded-lg bg-${useCase.color}-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  {useCase.category}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {useCase.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section with AI Visualization */}
        <div className="mt-20 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div
              className="animate-fade-in-up"
              style={{ animationDelay: "0ms" }}
            >
              <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                10M+
              </div>
              <div className="text-gray-400">Songs created</div>
            </div>
            <div
              className="animate-fade-in-up"
              style={{ animationDelay: "200ms" }}
            >
              <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                150+
              </div>
              <div className="text-gray-400">Countries</div>
            </div>
            <div
              className="animate-fade-in-up"
              style={{ animationDelay: "400ms" }}
            >
              <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                24/7
              </div>
              <div className="text-gray-400">Music generation</div>
            </div>
          </div>

          {/* AI Visualization Image */}
          <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden border border-gray-800">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="AI Music Analytics Dashboard"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
