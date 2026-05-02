'use client'
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { Play, Info, Search, Bell, User, Menu } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

import Image from 'next/image';
import { SheetDemo } from './SheetDemo';
import Cards from './Cards';
import MoviesCards from './MoviesCards';

const movies = [
  { id: 1, title: "Atomic Blonde", img: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070" },
  { id: 2, title: "Inception", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1925" },
  { id: 3, title: "Interstellar", img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072" },
];

export default function MovieSlider() {
  return (
    <>
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans overflow-x-hidden">
      
  
      <style jsx global>{`
        /* Hide navigation arrows on mobile */
        .swiper-button-next, .swiper-button-prev {
          display: none !important;
        }
        /* Show navigation arrows only on desktop */
        @media (min-width: 768px) {
          .swiper-button-next, .swiper-button-prev {
            display: flex !important;
            color: white !important;
          }
        }
        /* Mobile pagination position adjustment */
        .swiper-pagination {
          bottom: 10px !important;
        }
      `}</style>
      
      <nav className="fixed top-0 w-full z-50 px-4 md:px-10 py-4 bg-gradient-to-b from-black/90 to-transparent">
        {/* Mobile: Grid (3 columns) | Laptop: Flex */}
        <div className="grid grid-cols-3 md:flex items-center justify-between">
          
          {/* 1. Left: SheetDemo (Mobile) / Logo + Links (Desktop) */}
          <div className="flex items-center gap-4 md:gap-10">
            <SheetDemo />
            
            {/* Logo: Hidden on mobile here, shown in center instead */}
            <div className="hidden md:flex items-center h-10">
              <Image 
                src="/logo.png" 
                alt="FlickRift Logo" 
                width={180} 
                height={40} 
                className="object-contain"
                priority 
              />
            </div>

            <ul className="hidden md:flex gap-6 text-sm text-gray-300">
              <li className="hover:text-white cursor-pointer transition">Home</li>
              <li className="hover:text-white cursor-pointer transition">Movies</li>
              <li className="hover:text-white cursor-pointer transition">Series</li>
            </ul>
          </div>

          {/* 2. Center: Logo (Only visible on Mobile) */}

            <div className="flex md:hidden justify-center items-center h-14"> {/* Container height thori aur barha di */}
              <Image 
                src="/logo.png" 
                alt="FlickRift Logo" 
                width={150} 
                height={60} 
                // scale ki jagah direct height control behtar hai
                className="object-contain" 
                priority 
              />
            </div>

          {/* 3. Right: Search & Profile */}
          <div className="flex items-center justify-end gap-3 md:gap-5">
            <Search className="w-5 h-5 cursor-pointer text-gray-300" />
            <Bell className="w-5 h-5 hidden sm:block cursor-pointer text-gray-300" />
            <div className="w-7 h-7 md:w-8 md:h-8 bg-red-600 rounded-sm flex items-center justify-center">
              <User className="w-4 h-4 md:w-5 md:h-5 text-white" />
            </div>
          </div>
          
        </div>
      </nav>

      <section className="h-[75vh] md:h-[85vh] w-full">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect="fade"
          navigation={true}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          className="h-full w-full"
        >
          {movies.map((movie) => (
            <SwiperSlide key={movie.id} className="relative">
              <img 
                src={movie.img} 
                alt={movie.title} 
                className="w-full h-full object-cover object-center md:object-top" 
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black via-black/60 to-transparent flex flex-col justify-end md:justify-center px-6 pb-20 md:pb-0 md:pl-40 lg:pl-30">
                <h2 className="text-3xl md:text-6xl font-bold mb-2 md:mb-4 tracking-tight text-white">
                  {movie.title}
                </h2>
                <p className="text-sm md:text-lg text-gray-300 max-w-xs md:max-w-lg mb-6 line-clamp-2">
                  Experience the next level of cinematic excellence. Now streaming exclusively on FlickRift.
                </p>
                <div className="flex gap-3">
                  <button className="flex items-center justify-center gap-2 bg-white text-black px-6 py-2.5 rounded-md font-bold text-sm md:text-base hover:bg-white/80 transition">
                    <Play size={18} fill="black" /> Play
                  </button>
                  <button className="flex items-center justify-center gap-2 bg-gray-500/40 text-white px-6 py-2.5 rounded-md font-bold text-sm md:text-base backdrop-blur-md hover:bg-gray-500/60 transition">
                    <Info size={18} /> Info
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <div className=''>
        <Cards />
      </div>

      <section className="px-4 md:px-12 py-8 md:py-10">
        <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6 text-gray-400">Trending Now</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {movies.map((movie) => (
            <div key={movie.id} className="group relative rounded-md overflow-hidden cursor-pointer aspect-video md:aspect-auto">
              <img 
                src={movie.img} 
                alt={movie.title}
                className="w-full h-32 md:h-40 object-cover transform group-hover:scale-105 transition duration-500" 
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center p-2 text-center text-white">
                <p className="font-bold text-xs md:text-sm">{movie.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <MoviesCards />
    </div>

    
    </>
  );
}