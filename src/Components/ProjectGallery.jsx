import React from "react";

const projects = [
  {
    image:
      "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/facade-1-e1645270652615.jpg",
    link: "#",
  },
  {
    image:
      "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/facade-2-e1645270605415.jpg",
    link: "#",
  },
  {
    image:
      "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/facade-e1645270680845.jpg",
    link: "#",
  },
  {
    image:
      "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/modern-house-facade-e1645270562362.jpg",
    link: "#",
  },
  {
    image:
      "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/dining-room-design-e1645270540907.jpg",
    link: "#",
  },
];

const ProjectGallery = () => {
  return (
    <section className="py-16 bg-white text-center">
      <div className="max-w-5xl mx-auto px-4">
        <p className="text-sm font-semibold text-indigo-600">Our Portfolio</p>
        <h2 className="text-3xl md:text-4xl font-bold my-4">
          The Project Done
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto mb-12">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
          tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-xl shadow-lg cursor-pointer"
            >
              <img
                src={project.image}
                alt={`Project ${index + 1}`}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out"
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out flex items-center justify-center">
                <a
                  href={project.link}
                  className="text-white text-sm font-semibold tracking-wide bg-indigo-600 px-5 py-2 rounded hover:bg-indigo-700 transition"
                >
                  MORE DETAIL →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;
