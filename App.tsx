import React, { useState, useEffect } from 'react';
import { Play, X, Filter, Instagram, Mail, Phone, ArrowRight, Star, Users, Award, TrendingUp } from 'lucide-react';

interface VideoItem {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
  videoUrl: string;
  description: string;
  views: string;
  likes: string;
}

const portfolioItems: VideoItem[] = [
  {
    id: 1,
    title: "Viral Instagram Reel",
    category: "short-form",
    thumbnail: "https://images.pexels.com/photos/3945313/pexels-photo-3945313.jpeg?auto=compress&cs=tinysrgb&w=400",
    videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    description: "Trendy short-form content that went viral",
    views: "2.3M",
    likes: "180K"
  },
  {
    id: 2,
    title: "Gaming Montage",
    category: "gaming",
    thumbnail: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=400",
    videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    description: "Epic gaming highlights with dynamic transitions",
    views: "892K",
    likes: "65K"
  },
  {
    id: 3,
    title: "Football Skills Edit",
    category: "football",
    thumbnail: "https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=400",
    videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    description: "Professional football skills showcase",
    views: "1.2M",
    likes: "95K"
  },
  {
    id: 4,
    title: "Product Advertisement",
    category: "ecommerce",
    thumbnail: "https://images.pexels.com/photos/972804/pexels-photo-972804.jpeg?auto=compress&cs=tinysrgb&w=400",
    videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    description: "Converting eCommerce product ad",
    views: "456K",
    likes: "32K"
  },
  {
    id: 5,
    title: "Documentary Style",
    category: "documentary",
    thumbnail: "https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=400",
    videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    description: "Cinematic documentary storytelling",
    views: "678K",
    likes: "48K"
  },
  {
    id: 6,
    title: "Color Grading Showcase",
    category: "color-grading",
    thumbnail: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400",
    videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    description: "Professional color correction and grading",
    views: "234K",
    likes: "18K"
  },
  {
    id: 7,
    title: "Anime Music Video",
    category: "anime",
    thumbnail: "https://images.pexels.com/photos/2182863/pexels-photo-2182863.jpeg?auto=compress&cs=tinysrgb&w=400",
    videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    description: "Creative anime-style editing",
    views: "1.1M",
    likes: "87K"
  },
  {
    id: 8,
    title: "Long-form Content",
    category: "long-form",
    thumbnail: "https://images.pexels.com/photos/3194521/pexels-photo-3194521.jpeg?auto=compress&cs=tinysrgb&w=400",
    videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    description: "Engaging long-form video content",
    views: "567K",
    likes: "42K"
  },
  {
    id: 9,
    title: "Brand Commercial",
    category: "ads",
    thumbnail: "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=400",
    videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    description: "High-converting brand advertisement",
    views: "789K",
    likes: "56K"
  }
];

const categories = [
  { id: 'all', name: 'All Work', count: portfolioItems.length },
  { id: 'short-form', name: 'Short-form', count: 1 },
  { id: 'long-form', name: 'Long-form', count: 1 },
  { id: 'gaming', name: 'Gaming', count: 1 },
  { id: 'football', name: 'Football', count: 1 },
  { id: 'ecommerce', name: 'eCommerce', count: 1 },
  { id: 'documentary', name: 'Documentary', count: 1 },
  { id: 'color-grading', name: 'Color Grading', count: 1 },
  { id: 'anime', name: 'Anime', count: 1 },
  { id: 'ads', name: 'Advertisements', count: 1 }
];

function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [filteredItems, setFilteredItems] = useState(portfolioItems);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    filterItems('all');
  }, []);

  const filterItems = (category: string) => {
    setActiveCategory(category);
    if (category === 'all') {
      setFilteredItems(portfolioItems);
    } else {
      setFilteredItems(portfolioItems.filter(item => item.category === category));
    }
  };

  const openModal = (video: VideoItem) => {
    setSelectedVideo(video);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedVideo(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/3945313/pexels-photo-3945313.jpeg?auto=compress&cs=tinysrgb&w=1920)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 via-slate-900/90 to-indigo-900/80" />
        
        <div className={`relative z-10 text-center px-6 max-w-6xl mx-auto transform transition-all duration-1500 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 backdrop-blur-sm border border-purple-300/30 rounded-full px-6 py-3 mb-6">
              <Star className="w-5 h-5 text-yellow-400" />
              <span className="text-purple-200">Premium Video Editing Agency</span>
            </div>
            <h1 className="text-7xl md:text-9xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
                EditKaro
              </span>
              <span className="text-white">.in</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Transforming your vision into viral content. From gaming montages to brand commercials, 
              we craft videos that captivate and convert.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Users className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold">500+</div>
              <div className="text-gray-400">Happy Clients</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Award className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
              <div className="text-2xl font-bold">1200+</div>
              <div className="text-gray-400">Projects Done</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <TrendingUp className="w-8 h-8 text-pink-400 mx-auto mb-2" />
              <div className="text-2xl font-bold">50M+</div>
              <div className="text-gray-400">Total Views</div>
            </div>
          </div>

          <button 
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-purple-500/25"
          >
            View Our Work
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full animate-pulse mt-2"></div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Our Portfolio
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explore our diverse collection of video editing masterpieces across multiple categories
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Filter className="w-6 h-6 text-purple-400 self-center mr-4" />
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => filterItems(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                    : 'bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white backdrop-blur-sm border border-white/20'
                }`}
              >
                {category.name}
                <span className="ml-2 text-sm opacity-75">({category.count})</span>
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className={`group cursor-pointer transform transition-all duration-500 hover:scale-105 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onClick={() => openModal(item)}
              >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-sm border border-white/10 hover:border-purple-500/50 transition-all duration-300">
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                        <Play className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 mb-4 line-clamp-2">{item.description}</p>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        {item.views} views
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        {item.likes} likes
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-purple-900/20 to-indigo-900/20 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            What We Do
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            From concept to viral content, we provide comprehensive video editing services
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Social Media Content", desc: "Instagram reels, TikTok videos, YouTube shorts" },
              { title: "Gaming Videos", desc: "Montages, highlights, streaming content" },
              { title: "Sports Editing", desc: "Football skills, match highlights, player profiles" },
              { title: "Commercial Ads", desc: "Brand videos, product showcases, promotional content" },
              { title: "Color Grading", desc: "Professional color correction and enhancement" },
              { title: "Motion Graphics", desc: "Animations, titles, visual effects" }
            ].map((service, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105">
                <h3 className="text-xl font-semibold mb-3 text-purple-400">{service.title}</h3>
                <p className="text-gray-400">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Ready to Create?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Let's bring your vision to life with professional video editing that converts
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <a href="mailto:info@editkaro.in" className="group flex flex-col items-center gap-4 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <Mail className="w-8 h-8 text-purple-400 group-hover:text-purple-300" />
              <div>
                <h3 className="font-semibold text-lg mb-1">Email Us</h3>
                <p className="text-gray-400">info@editkaro.in</p>
              </div>
            </a>
            <a href="tel:+919999999999" className="group flex flex-col items-center gap-4 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-indigo-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <Phone className="w-8 h-8 text-indigo-400 group-hover:text-indigo-300" />
              <div>
                <h3 className="font-semibold text-lg mb-1">Call Us</h3>
                <p className="text-gray-400">+91 99999 99999</p>
              </div>
            </a>
            <a href="https://instagram.com/editkaro.in" className="group flex flex-col items-center gap-4 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-pink-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <Instagram className="w-8 h-8 text-pink-400 group-hover:text-pink-300" />
              <div>
                <h3 className="font-semibold text-lg mb-1">Follow Us</h3>
                <p className="text-gray-400">@editkaro.in</p>
              </div>
            </a>
          </div>

          <button className="group inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-purple-500/25">
            Start Your Project
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2025 EditKaro.in - Crafting Viral Content, One Edit at a Time
          </p>
        </div>
      </footer>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-gradient-to-br from-purple-900/50 to-indigo-900/50 rounded-2xl overflow-hidden border border-white/20">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="aspect-video">
              <video
                controls
                className="w-full h-full"
                poster={selectedVideo.thumbnail}
              >
                <source src={selectedVideo.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2">{selectedVideo.title}</h3>
              <p className="text-gray-300 mb-4">{selectedVideo.description}</p>
              <div className="flex gap-6 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {selectedVideo.views} views
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  {selectedVideo.likes} likes
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;