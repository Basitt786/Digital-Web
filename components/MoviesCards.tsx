"use client"
import React, { useState } from 'react'

type MoviesCardsProps = {
  src?: string
  poster?: string
  title?: string
  genre?: string
  year?: string
  duration?: string
  rating?: number
  ageRating?: string
  description?: string
  tags?: string[]
  cast?: string
  views?: string
}

const MoviesCards: React.FC<MoviesCardsProps> = ({
  src = '/videos.mp4',
  poster = '/movie-thumbnail.jpg',
  title = 'Movie Title',
  genre = 'Action',
  year = '2024',
  duration = '2h 18m',
  rating = 8.4,
  ageRating = '18+',
  description = 'Heres what a few Creator Agents have to say…',
  tags = ['Thriller', 'Drama', 'Suspense'],
  cast = 'Ali Zafar, Mahira Khan',
  views = '2.4M views',
}) => {
  const [saved, setSaved] = useState(false)

  return (
    <div
      className="w-full max-w-2xl mx-auto rounded-2xl overflow-hidden"
      style={{ background: '#0f1521', border: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="relative aspect-video bg-[#050810] overflow-hidden">
        <video
          className="w-full h-full object-cover"
          controls
          preload="none"
          poster={poster}
        >
          <source src={src} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Badges */}
        <span className="absolute top-3 left-3 z-10 text-white text-[10px] font-medium tracking-wider px-2 py-0.5 rounded-md"
          style={{ background: '#e11d48' }}>
          HD
        </span>
        <span className="absolute top-3 right-3 z-10 text-[10px] font-medium tracking-wide px-2.5 py-0.5 rounded-md"
          style={{ background: 'rgba(234,179,8,0.12)', color: '#fbbf24', border: '1px solid rgba(251,191,36,0.25)' }}>
          NEW
        </span>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5" style={{ background: 'rgba(255,255,255,0.07)' }}>
          <div className="h-full w-[38%]" style={{ background: 'linear-gradient(90deg,#e11d48,#f97316)' }} />
        </div>

        {/* Glow Effect */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-12 rounded-full pointer-events-none"
          style={{ background: 'rgba(225,29,72,0.15)', filter: 'blur(20px)' }} />
      </div>

      {/* Card Body */}
      <div className="p-5 pb-6">

        {/* Title + Rating */}
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-[26px] tracking-wide leading-none" style={{
            fontFamily: "'Bebas Neue', sans-serif", color: '#f1f5f9'
          }}>
            {title}
          </h2>
          <div className="flex items-center gap-1 mt-1 shrink-0">
            <span style={{ color: '#fbbf24', fontSize: 13 }}>★</span>
            <span className="text-sm font-medium" style={{ color: '#f1f5f9' }}>{rating}</span>
            <span className="text-xs" style={{ color: '#475569' }}>/10</span>
          </div>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-2 flex-wrap mt-1.5 text-[11px] tracking-widest uppercase" style={{ color: '#475569' }}>
          <span>{genre}</span>
          <Dot /><span>{year}</span>
          <Dot /><span>{duration}</span>
          <Dot /><span style={{ color: '#e11d48' }}>{ageRating}</span>
        </div>

        {/* Description */}
        <p className="mt-3 text-[13.5px] leading-relaxed line-clamp-2" style={{ color: '#64748b' }}>
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {tags.map(tag => (
            <span key={tag} className="text-[11px] px-2.5 py-1 rounded-md tracking-wide"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#64748b' }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-4 flex-wrap">
          <button
            className="flex-1 min-w-[130px] flex items-center justify-center gap-2 py-[11px] px-4 rounded-[10px] text-[13.5px] font-medium text-white transition-all hover:opacity-85 active:scale-95"
            style={{ background: 'linear-gradient(135deg,#e11d48,#be123c)' }}
          >
            <PlayIcon />
            Play Now
          </button>

          <button
            onClick={() => setSaved(!saved)}
            className="flex items-center gap-1.5 py-[11px] px-4 rounded-[10px] text-[13px] transition-all hover:brightness-110 active:scale-95"
            style={{
              background: saved ? 'rgba(251,191,36,0.06)' : 'rgba(255,255,255,0.04)',
              border: saved ? '1px solid rgba(251,191,36,0.3)' : '1px solid rgba(255,255,255,0.08)',
              color: saved ? '#fbbf24' : '#94a3b8',
            }}
          >
            <BookmarkIcon filled={saved} />
            {saved ? 'Saved' : 'Watchlist'}
          </button>

          <button
            className="flex items-center gap-1.5 py-[11px] px-4 rounded-[10px] text-[13px] transition-all active:scale-95"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#94a3b8' }}
          >
            <ShareIcon />
            Share
          </button>
        </div>

        {/* Divider + Footer */}
        <div className="mt-4 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="flex items-center justify-between text-[11.5px]" style={{ color: '#334155' }}>
            <span>Cast: <span style={{ color: '#64748b' }}>{cast}</span></span>
            <span className="flex items-center gap-1">
              <EyeIcon />
              {views}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

const Dot = () => (
  <span style={{ width: 3, height: 3, borderRadius: '50%', background: '#334155', display: 'inline-block' }} />
)

const PlayIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z" /></svg>
)

const BookmarkIcon = ({ filled }: { filled: boolean }) => (
  <svg width="14" height="14" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </svg>
)

const ShareIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
)

const EyeIcon = () => (
  <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
  </svg>
)

export default MoviesCards