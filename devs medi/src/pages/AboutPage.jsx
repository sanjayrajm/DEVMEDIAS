import React from 'react'
import { motion } from 'framer-motion'
import { Users, Target, Eye, Award, MapPin, Calendar } from 'lucide-react'

const AboutPage = () => {
  const teamMembers = [
    { name: "Dev Kumar", role: "Creative Director & Founder", expertise: "Content Strategy, Video Production" },
    { name: "Priya Sharma", role: "Lead Designer", expertise: "Visual Design, Brand Identity" },
    { name: "Arjun Patel", role: "Video Editor", expertise: "Motion Graphics, Post-Production" },
    { name: "Sneha Reddy", role: "Social Media Manager", expertise: "Community Management, Analytics" }
  ]

  const achievements = [
    { number: "500+", label: "Projects Completed", icon: Award },
    { number: "150+", label: "Happy Clients", icon: Users },
    { number: "50M+", label: "Total Views Generated", icon: Eye },
    { number: "3", label: "Years of Excellence", icon: Calendar }
  ]

  const values = [
    {
      title: "Innovation First",
      description: "We embrace cutting-edge AI technology and creative techniques to stay ahead of trends.",
      icon: "🚀"
    },
    {
      title: "Youth Energy",
      description: "Our young team brings fresh perspectives and understands what resonates with modern audiences.",
      icon: "⚡"
    },
    {
      title: "Cultural Roots",
      description: "Based in Kanchipuram, we blend traditional storytelling with contemporary digital narratives.",
      icon: "🏛️"
    },
    {
      title: "Quality Excellence",
      description: "Every project receives our full attention, ensuring premium quality and client satisfaction.",
      icon: "✨"
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{ paddingTop: '100px' }}
    >
      {/* Hero Section */}
      <section style={{ padding: '80px 0', position: 'relative' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '80px' }}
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
                🎯 OUR STORY
              </span>
            </motion.div>

            <h1 className="orbitron holographic" style={{ 
              fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
              fontWeight: '900',
              marginBottom: '30px',
              lineHeight: '1.1'
            }}>
              Crafting Digital <span className="neon-text">Dreams</span><br />
              From Kanchipuram
            </h1>

            <p style={{ 
              fontSize: '20px', 
              color: 'var(--text-gray)', 
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: '1.6'
            }}>
              Born from the cultural richness of Kanchipuram, DEV MEDIAS is a youth-driven creative agency 
              that transforms ideas into viral content. We're not just content creators – we're digital storytellers 
              who understand the pulse of modern audiences.
            </p>
          </motion.div>

          {/* Story Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
            gap: '40px',
            marginBottom: '100px'
          }}>
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="liquid-glass-strong floating"
              style={{ padding: '40px', borderRadius: '25px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                <div className="neon-glow" style={{
                  width: '50px',
                  height: '50px',
                  background: 'var(--gradient-orange)',
                  borderRadius: '15px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Target size={24} color="var(--matte-black)" />
                </div>
                <h3 className="orbitron" style={{ fontSize: '24px', fontWeight: '700' }}>Our Mission</h3>
              </div>
              <p style={{ color: 'var(--text-gray)', lineHeight: '1.6', fontSize: '16px' }}>
                To democratize high-quality content creation by making professional-grade reels and digital campaigns 
                accessible to businesses of all sizes. We believe every brand has a story worth telling, and we're here 
                to amplify those voices through innovative, AI-enhanced creative solutions.
              </p>
            </motion.div>

            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="liquid-glass-strong floating"
              style={{ padding: '40px', borderRadius: '25px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                <div className="neon-glow" style={{
                  width: '50px',
                  height: '50px',
                  background: 'var(--gradient-orange)',
                  borderRadius: '15px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Eye size={24} color="var(--matte-black)" />
                </div>
                <h3 className="orbitron" style={{ fontSize: '24px', fontWeight: '700' }}>Our Vision</h3>
              </div>
              <p style={{ color: 'var(--text-gray)', lineHeight: '1.6', fontSize: '16px' }}>
                To become India's leading youth-centric creative agency, setting new standards in digital content creation. 
                We envision a future where creativity meets technology seamlessly, enabling brands to connect authentically 
                with their audiences through compelling visual narratives.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section style={{ padding: '80px 0', background: 'rgba(255, 107, 53, 0.05)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="orbitron holographic"
            style={{ 
              fontSize: 'clamp(2rem, 4vw, 3rem)', 
              fontWeight: '700',
              textAlign: 'center',
              marginBottom: '60px'
            }}
          >
            Our Achievements
          </motion.h2>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '30px' 
          }}>
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="liquid-glass hover-lift smooth-transition pulse-glow"
                style={{ 
                  padding: '40px', 
                  borderRadius: '25px', 
                  textAlign: 'center',
                  background: 'rgba(10, 10, 10, 0.8)'
                }}
              >
                <achievement.icon size={40} className="neon-text" style={{ marginBottom: '20px' }} />
                <div className="orbitron neon-text" style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '10px' }}>
                  {achievement.number}
                </div>
                <p style={{ color: 'var(--text-gray)', fontSize: '16px', fontWeight: '500' }}>
                  {achievement.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section style={{ padding: '100px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '80px' }}
          >
            <h2 className="orbitron holographic" style={{ 
              fontSize: 'clamp(2rem, 4vw, 3rem)', 
              fontWeight: '700',
              marginBottom: '20px'
            }}>
              Our Core Values
            </h2>
            <p style={{ fontSize: '18px', color: 'var(--text-gray)', maxWidth: '600px', margin: '0 auto' }}>
              The principles that drive our creative process and client relationships.
            </p>
          </motion.div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '30px' 
          }}>
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="liquid-glass hover-lift smooth-transition"
                style={{ padding: '35px', borderRadius: '25px' }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '20px' }}>{value.icon}</div>
                <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '15px', color: 'var(--neon-orange)' }}>
                  {value.title}
                </h3>
                <p style={{ color: 'var(--text-gray)', lineHeight: '1.6' }}>
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section style={{ padding: '100px 0', background: 'rgba(255, 107, 53, 0.03)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '80px' }}
          >
            <h2 className="orbitron holographic" style={{ 
              fontSize: 'clamp(2rem, 4vw, 3rem)', 
              fontWeight: '700',
              marginBottom: '20px'
            }}>
              Meet Our Creative Team
            </h2>
            <p style={{ fontSize: '18px', color: 'var(--text-gray)', maxWidth: '600px', margin: '0 auto' }}>
              Young, passionate, and driven by creativity – our team brings diverse skills and fresh perspectives.
            </p>
          </motion.div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '30px' 
          }}>
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="liquid-glass-strong hover-lift smooth-transition floating"
                style={{ padding: '35px', borderRadius: '25px', textAlign: 'center' }}
              >
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: 'var(--gradient-orange)',
                  borderRadius: '50%',
                  margin: '0 auto 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  boxShadow: 'var(--shadow-glow)'
                }}>
                  👤
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '10px' }}>
                  {member.name}
                </h3>
                <p className="neon-text" style={{ fontSize: '16px', fontWeight: '600', marginBottom: '15px' }}>
                  {member.role}
                </p>
                <p style={{ color: 'var(--text-gray)', fontSize: '14px', lineHeight: '1.5' }}>
                  {member.expertise}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section style={{ padding: '80px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="liquid-glass-strong"
            style={{ 
              padding: '60px', 
              borderRadius: '30px', 
              textAlign: 'center',
              background: 'rgba(10, 10, 10, 0.9)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '30px' }}>
              <MapPin size={40} className="neon-text" />
              <h2 className="orbitron holographic" style={{ fontSize: '2.5rem', fontWeight: '700' }}>
                Based in Kanchipuram
              </h2>
            </div>
            <p style={{ 
              fontSize: '18px', 
              color: 'var(--text-gray)', 
              maxWidth: '700px', 
              margin: '0 auto',
              lineHeight: '1.6'
            }}>
              From the temple city of Kanchipuram, we draw inspiration from our rich cultural heritage while 
              creating content that resonates globally. Our location gives us a unique perspective that blends 
              traditional storytelling with modern digital narratives.
            </p>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 768px) {
          section > div > div {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
          
          .floating {
            animation-duration: 8s !important;
          }
        }
      `}</style>
    </motion.div>
  )
}

export default AboutPage
import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X, Zap } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' }
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'liquid-glass-strong' : 'bg-transparent'
      }`}
      style={{ padding: '15px 0' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none' }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
            >
              <div className="neon-glow" style={{
                width: '40px',
                height: '40px',
                background: 'var(--gradient-orange)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Zap size={24} color="var(--matte-black)" />
              </div>
              <span className="orbitron holographic" style={{ fontSize: '24px', fontWeight: '700' }}>
                DEV MEDIAS
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
            <div style={{ display: 'flex', gap: '25px' }}>
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  style={{ textDecoration: 'none' }}
                >
                  <motion.span
                    whileHover={{ scale: 1.1 }}
                    className={`smooth-transition ${
                      location.pathname === item.path ? 'neon-text' : ''
                    }`}
                    style={{
                      color: location.pathname === item.path ? 'var(--neon-orange)' : 'var(--text-white)',
                      fontWeight: '500',
                      fontSize: '16px',
                      cursor: 'pointer'
                    }}
                  >
                    {item.name}
                  </motion.span>
                </Link>
              ))}
            </div>

            <Link to="/booking" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="gradient-button pulse-glow"
              >
                Book Now
              </motion.button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                color: 'var(--neon-orange)',
                cursor: 'pointer'
              }}
              className="mobile-menu-btn"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="liquid-glass"
            style={{
              marginTop: '20px',
              padding: '20px',
              borderRadius: '15px'
            }}
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                style={{ textDecoration: 'none' }}
              >
                <div
                  style={{
                    padding: '15px 0',
                    borderBottom: '1px solid rgba(255, 107, 53, 0.1)',
                    color: location.pathname === item.path ? 'var(--neon-orange)' : 'var(--text-white)',
                    fontWeight: '500'
                  }}
                >
                  {item.name}
                </div>
              </Link>
            ))}
            <Link to="/booking" onClick={() => setIsOpen(false)} style={{ textDecoration: 'none' }}>
              <button className="gradient-button" style={{ marginTop: '15px', width: '100%' }}>
                Book Now
              </button>
            </Link>
          </motion.div>
        )}
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: block !important;
          }
          
          nav > div > div:last-child > div:first-child {
            display: none !important;
          }
          
          nav > div > div:last-child > a:nth-last-child(2) {
            display: none !important;
          }
        }
      `}</style>
    </motion.nav>
  )
}

export default Navbar
