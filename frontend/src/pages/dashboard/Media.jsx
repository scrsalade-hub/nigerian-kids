import { Image, Play, Heart, Calendar } from 'lucide-react'

export default function Media() {
  const photos = [
    { src: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80', caption: 'Match vs Eagles FC', date: 'Apr 24, 2026', likes: 12 },
    { src: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&q=80', caption: 'Training session', date: 'Apr 22, 2026', likes: 8 },
    { src: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=400&q=80', caption: 'Team photo 2026', date: 'Apr 15, 2026', likes: 24 },
    { src: 'https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?w=400&q=80', caption: 'Junior Stars fun day', date: 'Apr 10, 2026', likes: 15 },
    { src: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&q=80', caption: 'Penalty practice', date: 'Apr 05, 2026', likes: 6 },
    { src: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=400&q=80', caption: 'Strength training', date: 'Mar 28, 2026', likes: 9 },
  ]

  const videos = [
    { thumb: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80', title: 'Match Highlights vs Eagles FC', duration: '3:45', date: 'Apr 24, 2026' },
    { thumb: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&q=80', title: 'Best Goals Compilation', duration: '2:30', date: 'Apr 01, 2026' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Media Gallery</h1>
        <p className="text-naija-white-muted text-sm">Photos and videos of your child&apos;s journey</p>
      </div>

      <div className="bg-naija-black-card border border-naija-border rounded-card p-6">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <Play size={18} className="text-naija-green" /> Videos
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map((video, i) => (
            <div key={i} className="group relative rounded-xl overflow-hidden cursor-pointer border border-naija-border">
              <img src={video.thumb} alt={video.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                  <Play size={20} className="text-naija-black ml-1" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-medium text-sm">{video.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-white/70 text-xs">{video.duration}</span>
                  <span className="text-white/70 text-xs flex items-center gap-1"><Calendar size={10} /> {video.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-naija-black-card border border-naija-border rounded-card p-6">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <Image size={18} className="text-naija-green" /> Photos
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo, i) => (
            <div key={i} className="group relative rounded-xl overflow-hidden border border-naija-border">
              <img src={photo.src} alt={photo.caption} className="w-full h-48 object-cover group-hover:scale-105 transition-transform" />
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform">
                <p className="text-white text-xs font-medium">{photo.caption}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-white/70 text-xs flex items-center gap-1"><Calendar size={10} /> {photo.date}</span>
                  <button className="flex items-center gap-1 text-white/80 hover:text-naija-green text-xs transition-colors">
                    <Heart size={12} /> {photo.likes}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
