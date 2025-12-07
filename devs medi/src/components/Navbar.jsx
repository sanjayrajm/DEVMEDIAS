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
