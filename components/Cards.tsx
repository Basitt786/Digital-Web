'use client'
import React from 'react'
import Image from 'next/image'

const movies = [
  {
    id: 1,
    title: "The Creator Agents",
    description: "Transform your real estate videos into high-converting, lead-generating content.",
    img: "/Group 1.png",
  },
    {   id: 2,
        title: "How We Helped Zak Go From 5 to 9 Sales a Month on YouTube",
        description: "Discover how our AI-powered video editing service helped Zak boost his YouTube sales from 5 to 9 per month.",
        img: "/headshot.png",
    },

     {   id: 3,
        title: "How Tammy Built a 100k View/Month YouTube Machine",
        description: "Learn how Tammy leveraged our AI video editing service to create a YouTube channel that consistently generates 100k views per month.",
        img: "/Tammy.png",
    },

    {   id: 4,
        title: "How Luis's Channel Went from Invisible to a Local Authority in Just 3 Months",
        description: "Learn how Luis leveraged our AI video editing service to create a YouTube channel that consistently generates 100k views per month.",
        img: "/head.png",
    }

];

const Cards = () => {
  return (
    <section className="px-4 md:px-12 py-10">
      <h2 className="text-xl md:text-2xl font-bold mb-6 text-white/90">Recommended For You</h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {movies.map((movie) => (
          <div 
            key={movie.id} 
            className="group cursor-pointer bg-zinc-900/40 rounded-xl overflow-hidden hover:bg-zinc-800/60 transition-all duration-300 border border-transparent hover:border-zinc-700 shadow-lg"
          >
            {/* Image Container */}
            <div className="relative aspect-[2/3] w-full overflow-hidden">
            <Image 
                src={movie.img} 
                alt={movie.title}
                fill
                // Ye line add kardi hai:
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                priority={movie.id <= 2} // Pehli do images ko jaldi load karne ke liye
            />
            </div>

            {/* Content Section */}
            <div className="p-3 md:p-4">
              <h3 className="text-sm md:text-base font-bold text-white line-clamp-1 group-hover:text-red-500 transition-colors">
                {movie.title}
              </h3>
              <p className="mt-2 text-xs text-gray-400 line-clamp-2 leading-relaxed">
                {movie.description}
              </p>
              
              {/* Optional: Add a small badge or year */}
              <div className="mt-3 flex items-center gap-2">
                <span className="text-[10px] bg-zinc-800 text-gray-300 px-2 py-0.5 rounded">HD</span>
                <span className="text-[10px] text-gray-500">2026</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Cards
