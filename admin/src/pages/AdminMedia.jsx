import { useState } from 'react'
import { Plus, Play, Trash2 } from 'lucide-react'

export default function AdminMedia() {
  const [activeTab, setActiveTab] = useState('photos')

  const [photos, setPhotos] = useState([
    { id: 1, src: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80', caption: 'Match vs Eagles FC', date: 'Apr 24, 2026' },
    { id: 2, src: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&q=80', caption: 'Training session', date: 'Apr 22, 2026' },
    { id: 3, src: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=400&q=80', caption: 'Team photo 2026', date: 'Apr 15, 2026' },
    { id: 4, src: 'https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?w=400&q=80', caption: 'Junior Stars fun day', date: 'Apr 10, 2026' },
  ])

  const [videos, setVideos] = useState([
    { id: 1, thumb: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80', title: 'Match Highlights', duration: '3:45', date: 'Apr 24, 2026' },
    { id: 2, thumb: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&q=80', title: 'Training Drills', duration: '5:20', date: 'Apr 20, 2026' },
  ])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-white">Media Manager</h1><p className="text-naija-white-muted text-sm">Manage academy photos and videos</p></div>
      </div>

      <div className="flex gap-1 bg-naija-black-card p-1 rounded-xl w-fit border border-naija-border">
        <button onClick={() => setActiveTab('photos')} className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'photos' ? 'bg-naija-green text-white' : 'text-naija-white-muted hover:text-white'}`}>Photos</button>
        <button onClick={() => setActiveTab('videos')} className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'videos' ? 'bg-naija-green text-white' : 'text-naija-white-muted hover:text-white'}`}>Videos</button>
      </div>

      {activeTab === 'photos' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <div key={photo.id} className="group relative rounded-xl overflow-hidden bg-naija-black-card border border-naija-border">
              <img src={photo.src} alt={photo.caption} className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors" />
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setPhotos(photos.filter(p => p.id !== photo.id))} className="p-1.5 bg-white/90 rounded-lg text-red-500 hover:bg-white"><Trash2 size={14} /></button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform">
                <p className="text-white text-xs font-medium">{photo.caption}</p>
                <p className="text-white/70 text-xs">{photo.date}</p>
              </div>
            </div>
          ))}
          <button className="rounded-xl overflow-hidden border-2 border-dashed border-naija-border h-48 flex flex-col items-center justify-center text-naija-white-dim hover:border-naija-green hover:text-naija-green transition-colors">
            <Plus size={24} /><span className="text-xs mt-2 font-medium">Add Photo</span>
          </button>
        </div>
      )}

      {activeTab === 'videos' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map((video) => (
            <div key={video.id} className="group relative rounded-xl overflow-hidden bg-naija-black-card border border-naija-border">
              <img src={video.thumb} alt={video.title} className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center"><Play size={20} className="text-naija-black ml-1" /></div>
              </div>
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setVideos(videos.filter(v => v.id !== video.id))} className="p-1.5 bg-white/90 rounded-lg text-red-500 hover:bg-white"><Trash2 size={14} /></button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-medium text-sm">{video.title}</p>
                <div className="flex items-center gap-3 mt-1"><span className="text-white/70 text-xs">{video.duration}</span><span className="text-white/70 text-xs">{video.date}</span></div>
              </div>
            </div>
          ))}
          <button className="rounded-xl overflow-hidden border-2 border-dashed border-naija-border h-48 flex flex-col items-center justify-center text-naija-white-dim hover:border-naija-green hover:text-naija-green transition-colors">
            <Plus size={24} /><span className="text-xs mt-2 font-medium">Add Video</span>
          </button>
        </div>
      )}
    </div>
  )
}
