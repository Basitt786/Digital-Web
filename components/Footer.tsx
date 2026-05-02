import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Twitter, Instagram, Youtube, Github } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-gray-400 py-10 border-t border-zinc-900">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center sm:text-left">
          
          {/* Logo & About */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image 
                src="/logo.png" 
                alt="Dezyon Digital Logo" 
                width={130} 
                height={40} 
                className="object-contain mx-auto sm:mx-0"
              />
            </Link>

            <p className="text-sm leading-relaxed mb-4">
              Experience the next level of cinematic excellence. Dezyon Digital brings you the latest movies and shows in stunning quality.
            </p>

            <div className="flex justify-center sm:justify-start gap-4">
              <Facebook className="w-5 h-5 cursor-pointer hover:text-white transition" />
              <Instagram className="w-5 h-5 cursor-pointer hover:text-white transition" />
              <Twitter className="w-5 h-5 cursor-pointer hover:text-white transition" />
              <Youtube className="w-5 h-5 cursor-pointer hover:text-white transition" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-red-500 transition">Home</Link></li>
              <li><Link href="/movies" className="hover:text-red-500 transition">Movies</Link></li>
              <li><Link href="/tv-shows" className="hover:text-red-500 transition">TV Shows</Link></li>
              <li><Link href="/trending" className="hover:text-red-500 transition">Trending</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-4">Support</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="#">Help Center</Link></li>
              <li><Link href="#">Terms of Service</Link></li>
              <li><Link href="#">Privacy Policy</Link></li>
              <li><Link href="#">Contact Us</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-4">Subscribe</h4>
            <p className="text-sm mb-3">Get the latest updates on new releases.</p>

            <div className="flex flex-col sm:flex-row gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-zinc-900 border border-zinc-800 rounded-md px-4 py-2 text-sm focus:outline-none focus:border-red-600"
              />
              <button className="bg-red-600 text-white font-bold px-4 py-2 rounded-md hover:bg-red-700 transition w-full sm:w-auto">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zinc-900 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-center md:text-left">
          <p>© 2026 Dezyon Digital. All rights reserved.</p>

          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
            <span>Made with ❤️ in Karachi</span>

            <Link href="https://github.com" className="flex items-center gap-1 hover:text-white">
              <Github className="w-4 h-4" /> GitHub
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer