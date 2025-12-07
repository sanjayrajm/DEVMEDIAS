import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Eye, Heart, Share2, Filter, Grid, List } from 'lucide-react'

const PortfolioPage = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [viewMode, setViewMode] = useState('grid')

  const categories = [
    { id: 'all', name: 'All Projects', count: 24 },
    { id: 'reels', name: 'Viral Reels', count: 12 },
    { id: 'branding', name: 'Brand Identity', count: 6 },
    { id: 'campaigns', name: 'Digital Campaigns', count: 4 },
    { id: 'websites', name: 'Websites', count: 2 }
  ]

  const portfolioItems = [
    {
      id: 1,
      title: "Viral Food Reel Campaign",
      category: "reels",
      client: "Spice Garden Restaurant",
      views: "2.3M",
      likes: "145K",
      shares: "12K",
      description: "A mouth-watering reel series that increased restaurant footfall by 300%",
      tags: ["Food", "Restaurant", "Viral Content"],
      thumbnail: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
      type: "video"
    },
    {
      id: 2,
      title: "Tech Startup Brand Identity",
      category: "branding",
      client: "InnovateTech Solutions",
      views: "850K",
      likes: "45K",
      shares: "3.2K",
      description: "Complete brand transformation for a B2B tech startup",
      tags: ["Branding", "Logo Design", "Tech"],
      thumbnail: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600",
      type: "image"
    },
    {
      id: 3,
      title: "Fashion Brand Launch Campaign",
      category: "campaigns",
      client: "Urban Threads",
      views: "1.8M",
      likes: "89K",
      shares: "7.5K",
      description: "Multi-platform campaign that generated 500% ROI in first month",
      tags: ["Fashion", "Campaign", "Social Media"],
      thumbnail: "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=600",
      type: "video"
    },
    {
      id: 4,
      title: "Travel Vlog Series",
      category: "reels",
      client: "Wanderlust Adventures",
      views: "3.1M",
      likes: "198K",
      shares: "15K",
      description: "Cinematic travel content that boosted bookings by 250%",
      tags: ["Travel", "Cinematic", "Adventure"],
      thumbnail: "https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=600",
      type: "video"
    },
    {
      id: 5,
      title: "E-commerce Website Design",
      category: "websites",
      client: "Artisan Crafts Co.",
      views: "420K",
      likes: "28K",
      shares: "2.1K",
      description: "Modern e-commerce platform with 40% conversion rate improvement",
      tags: ["Web Design", "E-commerce", "UX/UI"],
      thumbnail: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600",
      type: "image"
    },
    {
      id: 6,
      title: "Fitness Brand Transformation",
      category: "branding",
      client: "PowerFit Gym",
      views: "1.2M",
      likes: "67K",
      shares: "4.8K",
      description: "Complete rebrand that increased membership by 180%",
      tags: ["Fitness", "Branding", "Health"],
      thumbnail: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600",
      type: "image"
    },
    {
      id: 7,
      title: "Product Launch Reel Series",
      category: "reels",
      client: "TechGadget Pro",
      views: "2.7M",
      likes: "156K",
      shares: "11K",
      description: "Product showcase reels that sold out inventory in 48 hours",
      tags: ["Product", "Tech", "Launch"],
      thumbnail: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600",
      type: "video"
    },
    {
      id: 8,
      title: "Real Estate Digital Campaign",
      category: "campaigns",
      client: "Premium Properties",
      views: "950K",
      likes: "52K",
      shares: "3.7K",
      description: "Luxury property campaign with 95% lead conversion rate",
      tags: ["Real Estate", "Luxury", "Digital Marketing"],
      thumbnail: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600",
      type: "image"
    }
  ]

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{ paddingTop: '100px' }}
    >
      {/* Hero Section */}
      <section style={{ padding: '80px 0 60px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '60px' }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="liquid-glass"
              style={{
                display: 'inline-block',
                padding: '10px 25px',
                marginBottom: '30px',
                borderRadius: '25px'
              }}
            >
              <span className="neon-text" style={{ fontSize: '14px', fontWeight: '600' }}>
                🎨 OUR PORTFOLIO
              </span>
            </motion.div>

            <h1 className="orbitron holographic" style={{ 
              fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
              fontWeight: '900',
              marginBottom: '30px',
              lineHeight: '1.1'
            }}>
              Viral Content That <span className="neon-text">Delivers</span>
            </h1>

            <p style={{ 
              fontSize: '20px', 
              color: 'var(--text-gray)', 
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: '1.6'
            }}>
              Explore our collection of viral reels, brand transformations, and digital campaigns 
              that have generated millions of views and driven real business results.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '30px',
              marginBottom: '60px'
            }}
          >
            {[
              { number: '50M+', label: 'Total Views', icon: Eye },
              { number: '2.5M+', label: 'Engagement', icon: Heart },
              { number: '500+', label: 'Projects', icon: Play },
              { number: '150+', label: 'Happy Clients', icon: Share2 }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="liquid-glass floating"
                style={{ 
                  padding: '30px', 
                  borderRadius: '20px', 
                  textAlign: 'center'
                }}
              >
                <stat.icon size={32} className="neon-text" style={{ marginBottom: '15px' }} />
                <div className="orbitron neon-text" style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '5px' }}>
                  {stat.number}
                </div>
                <p style={{ color: 'var(--text-gray)', fontSize: '14px' }}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Filter & Controls */}
      <section style={{ padding: '0 0 40px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="liquid-glass"
            style={{ 
              padding: '25px', 
              borderRadius: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '20px'
            }}
          >
            {/* Category Filters */}
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveFilter(category.id)}
                  className={`smooth-transition ${activeFilter === category.id ? 'gradient-button' : 'liquid-glass'}`}
                  style={{
                    background: activeFilter === category.id ? 'var(--gradient-orange)' : 'transparent',
                    border: activeFilter === category.id ? 'none' : '1px solid rgba(255, 107, 53, 0.3)',
                    borderRadius: '15px',
                    padding: '10px 20px',
                    color: activeFilter === category.id ? 'var(--matte-black)' : 'var(--text-white)',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Filter size={14} />
                  {category.name}
                  <span style={{ 
                    background: activeFilter === category.id ? 'rgba(10, 10, 10, 0.2)' : 'rgba(255, 107, 53, 0.2)',
                    padding: '2px 8px',
                    borderRadius: '10px',
                    fontSize: '12px'
                  }}>
                    {category.count}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div style={{ display: 'flex', gap: '10px' }}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode('grid')}
                className={`smooth-transition ${viewMode === 'grid' ? 'neon-glow' : ''}`}
                style={{
                  background: viewMode === 'grid' ? 'var(--neon-orange)' : 'transparent',
                  border: '1px solid rgba(255, 107, 53, 0.3)',
                  borderRadius: '10px',
                  padding: '10px',
                  color: viewMode === 'grid' ? 'var(--matte-black)' : 'var(--neon-orange)',
                  cursor: 'pointer'
                }}
              >
                <Grid size={16} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode('list')}
                className={`smooth-transition ${viewMode === 'list' ? 'neon-glow' : ''}`}
                style={{
                  background: viewMode === 'list' ? 'var(--neon-orange)' : 'transparent',
                  border: '1px solid rgba(255, 107, 53, 0.3)',
                  borderRadius: '10px',
                  padding: '10px',
                  color: viewMode === 'list' ? 'var(--matte-black)' : 'var(--neon-orange)',
                  cursor: 'pointer'
                }}
              >
                <List size={16} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section style={{ padding: '0 0 100px 0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>
          <motion.div
            layout
            style={{ 
              display: 'grid', 
              gridTemplateColumns: viewMode === 'grid' 
                ? 'repeat(auto-fit, minmax(350px, 1fr))' 
                : '1fr',
              gap: '30px' 
            }}
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -10 }}
                className="liquid-glass-strong hover-lift smooth-transition"
                style={{ 
                  borderRadius: '25px',
                  overflow: 'hidden',
                  background: 'rgba(10, 10, 10, 0.9)',
                  display: viewMode === 'list' ? 'flex' : 'block',
                  gap: viewMode === 'list' ? '30px' : '0'
                }}
              >
                {/* Thumbnail */}
                <div style={{ 
                  position: 'relative',
                  width: viewMode === 'list' ? '300px' : '100%',
                  height: viewMode === 'list' ? '200px' : '250px',
                  overflow: 'hidden',
                  borderRadius: viewMode === 'list' ? '20px' : '25px 25px 0 0',
                  flexShrink: 0
                }}>
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                  />
                  
                  {/* Overlay */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.3), rgba(10, 10, 10, 0.7))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.3s ease'
                  }}
                  className="portfolio-overlay"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="neon-glow"
                      style={{
                        width: '60px',
                        height: '60px',
                        background: 'var(--gradient-orange)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                    >
                      <Play size={24} color="var(--matte-black)" />
                    </motion.div>
                  </div>

                  {/* Type Badge */}
                  <div style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    background: item.type === 'video' ? 'var(--gradient-orange)' : 'rgba(255, 107, 53, 0.8)',
                    padding: '5px 12px',
                    borderRadius: '15px',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: 'var(--matte-black)'
                  }}>
                    {item.type === 'video' ? '🎥 Video' : '🖼️ Image'}
                  </div>
                </div>

                {/* Content */}
                <div style={{ 
                  padding: viewMode === 'list' ? '20px 20px 20px 0' : '25px',
                  flex: 1
                }}>
                  {/* Category & Client */}
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '15px'
                  }}>
                    <span style={{
                      background: 'rgba(255, 107, 53, 0.2)',
                      padding: '5px 15px',
                      borderRadius: '15px',
                      fontSize: '12px',
                      fontWeight: '600',
                      color: 'var(--neon-orange)'
                    }}>
                      {categories.find(cat => cat.id === item.category)?.name}
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--text-gray)' }}>
                      {item.client}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="orbitron" style={{ 
                    fontSize: '20px', 
                    fontWeight: '700', 
                    marginBottom: '10px',
                    color: 'var(--text-white)'
                  }}>
                    {item.title}
                  </h3>
                  
                  <p style={{ 
                    color: 'var(--text-gray)', 
                    fontSize: '14px', 
                    lineHeight: '1.5',
                    marginBottom: '20px'
                  }}>
                    {item.description}
                  </p>

                  {/* Tags */}
                  <div style={{ 
                    display: 'flex', 
                    gap: '8px', 
                    marginBottom: '20px',
                    flexWrap: 'wrap'
                  }}>
                    {item.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        style={{
                          background: 'rgba(255, 107, 53, 0.1)',
                          border: '1px solid rgba(255, 107, 53, 0.3)',
                          padding: '4px 10px',
                          borderRadius: '10px',
                          fontSize: '11px',
                          color: 'var(--text-gray)'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '15px',
                    background: 'rgba(255, 107, 53, 0.05)',
                    borderRadius: '15px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <Eye size={14} className="neon-text" />
                      <span style={{ fontSize: '12px', fontWeight: '600' }}>{item.views}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <Heart size={14} className="neon-text" />
                      <span style={{ fontSize: '12px', fontWeight: '600' }}>{item.likes}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <Share2 size={14} className="neon-text" />
                      <span style={{ fontSize: '12px', fontWeight: '600' }}>{item.shares}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        .portfolio-overlay {
          opacity: 0;
        }
        
        .liquid-glass-strong:hover .portfolio-overlay {
          opacity: 1;
        }
        
        .liquid-glass-strong:hover img {
          transform: scale(1.1);
        }

        @media (max-width: 768px) {
          section > div > div {
            grid-template-columns: 1fr !important;
          }
          
          .liquid-glass-strong {
            display: block !important;
          }
          
          .liquid-glass-strong > div:first-child {
            width: 100% !important;
            height: 200px !important;
            border-radius: 25px 25px 0 0 !important;
          }
          
          div[style*="display: flex"] {
            flex-wrap: wrap !important;
            gap: 10px !important;
          }
        }
      `}</style>
    </motion.div>
  )
}

export default PortfolioPage
