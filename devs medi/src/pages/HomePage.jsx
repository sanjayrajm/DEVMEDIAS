import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Star, ArrowRight, Zap, Users, Award, TrendingUp } from 'lucide-react'

const HomePage = () => {
  const [currentReel, setCurrentReel] = useState(0)
  const [stats, setStats] = useState({ projects: 0, clients: 0, views: 0 })

  // Auto-rotating reel previews
  const reelPreviews = [
    { title: "Viral Food Reel", views: "2.3M", category: "Food & Lifestyle" },
    { title: "Tech Product Launch", views: "1.8M", category: "Technology" },
    { title: "Fashion Brand Story", views: "3.1M", category: "Fashion" },
    { title: "Travel Adventure", views: "2.7M", category: "Travel" }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReel((prev) => (prev + 1) % reelPreviews.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  // Animated counter effect
  useEffect(() => {
    const animateStats = () => {
      const targets = { projects: 500, clients: 150, views: 50 }
      const duration = 2000
      const steps = 60

      let step = 0
      const interval = setInterval(() => {
        step++
        const progress = step / steps
        const easeOut = 1 - Math.pow(1 - progress, 3)

        setStats({
          projects: Math.floor(targets.projects * easeOut),
          clients: Math.floor(targets.clients * easeOut),
          views: Math.floor(targets.views * easeOut)
        })

        if (step >= steps) clearInterval(interval)
      }, duration / steps)
    }

    const timer = setTimeout(animateStats, 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Hero Section */}
      <section style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', width: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            {/* Left Content */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="liquid-glass floating"
                style={{
                  display: 'inline-block',
                  padding: '10px 20px',
                  marginBottom: '20px',
                  borderRadius: '25px'
                }}
              >
                <span className="neon-text" style={{ fontSize: '14px', fontWeight: '600' }}>
                  🚀 AI-POWERED CONTENT CREATION
                </span>
              </motion.div>

              <h1 className="orbitron" style={{ 
                fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
                fontWeight: '900', 
                lineHeight: '1.1',
                marginBottom: '20px'
              }}>
                We Create <span className="holographic">Reels</span>,<br />
                Not Just <span className="neon-text">Content</span>
              </h1>

              <p style={{ 
                fontSize: '18px', 
                color: 'var(--text-gray)', 
                marginBottom: '30px',
                lineHeight: '1.6'
              }}>
                Youth-led creative agency from Kanchipuram specializing in viral reels, 
                short-form content, and AI-enhanced digital campaigns that capture hearts and minds.
              </p>

              <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
                <Link to="/booking" style={{ textDecoration: 'none' }}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="gradient-button neon-glow"
                    style={{ fontSize: '18px', padding: '18px 35px' }}
                  >
                    Start Your Project
                  </motion.button>
                </Link>

                <Link to="/portfolio" style={{ textDecoration: 'none' }}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="liquid-glass hover-glow smooth-transition"
                    style={{
                      background: 'transparent',
                      border: '2px solid var(--neon-orange)',
                      borderRadius: '15px',
                      padding: '16px 30px',
                      color: 'var(--neon-orange)',
                      fontSize: '18px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    <Play size={20} />
                    View Our Work
                  </motion.button>
                </Link>
              </div>

              {/* Stats */}
              <div style={{ display: 'flex', gap: '40px' }}>
                <div>
                  <div className="neon-text orbitron" style={{ fontSize: '2rem', fontWeight: '700' }}>
                    {stats.projects}+
                  </div>
                  <div style={{ color: 'var(--text-gray)', fontSize: '14px' }}>Projects Completed</div>
                </div>
                <div>
                  <div className="neon-text orbitron" style={{ fontSize: '2rem', fontWeight: '700' }}>
                    {stats.clients}+
                  </div>
                  <div style={{ color: 'var(--text-gray)', fontSize: '14px' }}>Happy Clients</div>
                </div>
                <div>
                  <div className="neon-text orbitron" style={{ fontSize: '2rem', fontWeight: '700' }}>
                    {stats.views}M+
                  </div>
                  <div style={{ color: 'var(--text-gray)', fontSize: '14px' }}>Total Views</div>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Floating Reel Preview */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              style={{ position: 'relative' }}
            >
              <div className="floating" style={{ position: 'relative' }}>
                <motion.div
                  key={currentReel}
                  initial={{ rotateY: 90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="liquid-glass-strong pulse-glow"
                  style={{
                    width: '300px',
                    height: '500px',
                    margin: '0 auto',
                    borderRadius: '30px',
                    background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.1), rgba(255, 140, 66, 0.05))',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '30px',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  {/* Reel Content */}
                  <div>
                    <div style={{
                      width: '60px',
                      height: '60px',
                      background: 'var(--gradient-orange)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '20px'
                    }}>
                      <Play size={24} color="var(--matte-black)" />
                    </div>
                    
                    <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '10px' }}>
                      {reelPreviews[currentReel].title}
                    </h3>
                    
                    <div style={{ 
                      background: 'rgba(255, 107, 53, 0.2)', 
                      padding: '5px 15px', 
                      borderRadius: '15px',
                      display: 'inline-block',
                      fontSize: '12px',
                      marginBottom: '20px'
                    }}>
                      {reelPreviews[currentReel].category}
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                      <TrendingUp size={16} className="neon-text" />
                      <span className="neon-text" style={{ fontSize: '18px', fontWeight: '700' }}>
                        {reelPreviews[currentReel].views} views
                      </span>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '5px' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="var(--neon-orange)" color="var(--neon-orange)" />
                      ))}
                    </div>
                  </div>

                  {/* Animated background elements */}
                  <div style={{
                    position: 'absolute',
                    top: '-50%',
                    right: '-50%',
                    width: '200%',
                    height: '200%',
                    background: 'conic-gradient(from 0deg, transparent, rgba(255, 107, 53, 0.1), transparent)',
                    animation: 'spin 20s linear infinite',
                    zIndex: -1
                  }} />
                </motion.div>

                {/* Floating elements around the reel */}
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="liquid-glass"
                  style={{
                    position: 'absolute',
                    top: '20%',
                    left: '-20px',
                    padding: '15px',
                    borderRadius: '15px'
                  }}
                >
                  <Zap size={24} className="neon-text" />
                </motion.div>

                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="liquid-glass"
                  style={{
                    position: 'absolute',
                    bottom: '30%',
                    right: '-20px',
                    padding: '15px',
                    borderRadius: '15px'
                  }}
                >
                  <Users size={24} className="neon-text" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            position: 'absolute',
            bottom: '30px',
            left: '50%',
            transform: 'translateX(-50%)',
            color: 'var(--neon-orange)'
          }}
        >
          <ArrowRight size={24} style={{ transform: 'rotate(90deg)' }} />
        </motion.div>
      </section>

      {/* Services Preview Section */}
      <section style={{ padding: '100px 0', position: 'relative' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '80px' }}
          >
            <h2 className="orbitron holographic" style={{ 
              fontSize: 'clamp(2rem, 4vw, 3rem)', 
              fontWeight: '700',
              marginBottom: '20px'
            }}>
              AI-Enhanced Creative Services
            </h2>
            <p style={{ fontSize: '18px', color: 'var(--text-gray)', maxWidth: '600px', margin: '0 auto' }}>
              From viral reels to complete brand transformations, we blend creativity with cutting-edge AI technology.
            </p>
          </motion.div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '30px' 
          }}>
            {[
              { title: "Viral Reels Creation", desc: "AI-optimized short-form content that captures attention", icon: "🎬" },
              { title: "Brand Strategy", desc: "Data-driven campaigns with creative storytelling", icon: "🚀" },
              { title: "Social Media Management", desc: "Complete digital presence optimization", icon: "📱" },
              { title: "Content Production", desc: "High-quality visuals and video content", icon: "🎨" }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="liquid-glass hover-lift smooth-transition"
                style={{ padding: '40px', borderRadius: '25px', textAlign: 'center' }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '20px' }}>{service.icon}</div>
                <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '15px' }}>
                  {service.title}
                </h3>
                <p style={{ color: 'var(--text-gray)', lineHeight: '1.6' }}>
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ textAlign: 'center', marginTop: '60px' }}
          >
            <Link to="/services" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="gradient-button"
                style={{ fontSize: '18px', padding: '18px 40px' }}
              >
                Explore All Services
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          section > div > div {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            text-align: center;
          }
          
          .floating > div {
            width: 250px !important;
            height: 400px !important;
          }
        }
      `}</style>
    </motion.div>
  )
}

export default HomePage
