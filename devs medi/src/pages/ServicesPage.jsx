import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Video, 
  Camera, 
  Palette, 
  TrendingUp, 
  Globe, 
  Megaphone, 
  ArrowRight,
  Play,
  Star,
  Clock,
  Users
} from 'lucide-react'

const ServicesPage = () => {
  const [activeService, setActiveService] = useState(0)

  const services = [
    {
      id: 1,
      title: "Viral Reels Creation",
      subtitle: "AI-Optimized Short-Form Content",
      description: "Transform your ideas into viral sensations with our AI-enhanced reel creation process. We analyze trending patterns, optimize for engagement, and create content that captures attention in the first 3 seconds.",
      features: [
        "Trend Analysis & Optimization",
        "AI-Powered Content Strategy",
        "Professional Video Production",
        "Viral Potential Assessment",
        "Multi-Platform Optimization"
      ],
      icon: Video,
      price: "Starting from ₹5,000",
      duration: "3-5 days",
      color: "#ff6b35"
    },
    {
      id: 2,
      title: "Content Strategy & Planning",
      subtitle: "Data-Driven Creative Campaigns",
      description: "Comprehensive content strategies that align with your brand goals. Our AI-powered analytics help identify the best content types, posting schedules, and engagement tactics for your target audience.",
      features: [
        "Audience Analysis & Insights",
        "Content Calendar Planning",
        "Competitor Research",
        "Performance Tracking",
        "ROI Optimization"
      ],
      icon: TrendingUp,
      price: "Starting from ₹15,000",
      duration: "1-2 weeks",
      color: "#ff8c42"
    },
    {
      id: 3,
      title: "Brand Identity & Design",
      subtitle: "Visual Storytelling Excellence",
      description: "Create a distinctive brand presence with our comprehensive design services. From logos to complete brand guidelines, we craft visual identities that resonate with your audience.",
      features: [
        "Logo & Brand Design",
        "Visual Identity Systems",
        "Brand Guidelines",
        "Marketing Collaterals",
        "Digital Asset Creation"
      ],
      icon: Palette,
      price: "Starting from ₹20,000",
      duration: "1-3 weeks",
      color: "#ffab00"
    },
    {
      id: 4,
      title: "Social Media Management",
      subtitle: "Complete Digital Presence",
      description: "End-to-end social media management that builds communities and drives engagement. We handle everything from content creation to community management and performance analytics.",
      features: [
        "Daily Content Creation",
        "Community Management",
        "Engagement Optimization",
        "Analytics & Reporting",
        "Crisis Management"
      ],
      icon: Users,
      price: "Starting from ₹25,000/month",
      duration: "Ongoing",
      color: "#ff6b35"
    },
    {
      id: 5,
      title: "Website Development",
      subtitle: "Modern Digital Experiences",
      description: "Build stunning, responsive websites that convert visitors into customers. Our development team creates fast, SEO-optimized websites with cutting-edge design and functionality.",
      features: [
        "Responsive Web Design",
        "SEO Optimization",
        "E-commerce Integration",
        "Performance Optimization",
        "Maintenance & Support"
      ],
      icon: Globe,
      price: "Starting from ₹30,000",
      duration: "2-4 weeks",
      color: "#ff8c42"
    },
    {
      id: 6,
      title: "Digital Advertising",
      subtitle: "Targeted Campaign Management",
      description: "Maximize your ROI with our data-driven advertising campaigns. We create and manage ads across all major platforms, optimizing for conversions and brand awareness.",
      features: [
        "Campaign Strategy & Setup",
        "Creative Ad Development",
        "Audience Targeting",
        "Performance Optimization",
        "Detailed Analytics"
      ],
      icon: Megaphone,
      price: "Starting from ₹10,000 + ad spend",
      duration: "Ongoing",
      color: "#ffab00"
    }
  ]

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Strategy",
      description: "We dive deep into your brand, audience, and goals to create a tailored strategy."
    },
    {
      step: "02",
      title: "Creative Development",
      description: "Our team brings ideas to life with cutting-edge design and production techniques."
    },
    {
      step: "03",
      title: "AI Enhancement",
      description: "We leverage AI tools to optimize content for maximum engagement and reach."
    },
    {
      step: "04",
      title: "Launch & Optimize",
      description: "We launch your content and continuously optimize based on performance data."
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
                🚀 OUR SERVICES
              </span>
            </motion.div>

            <h1 className="orbitron holographic" style={{ 
              fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
              fontWeight: '900',
              marginBottom: '30px',
              lineHeight: '1.1'
            }}>
              AI-Enhanced <span className="neon-text">Creative</span><br />
              Solutions
            </h1>

            <p style={{ 
              fontSize: '20px', 
              color: 'var(--text-gray)', 
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: '1.6'
            }}>
              From viral reels to complete digital transformations, we offer comprehensive creative services 
              powered by cutting-edge AI technology and youth-driven innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ padding: '0 0 100px 0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
            gap: '30px' 
          }}>
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -10 }}
                className="liquid-glass-strong hover-lift smooth-transition"
                style={{ 
                  padding: '40px', 
                  borderRadius: '25px',
                  background: 'rgba(10, 10, 10, 0.9)',
                  border: `2px solid ${service.color}20`,
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={() => setActiveService(index)}
              >
                {/* Animated background */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: `linear-gradient(135deg, ${service.color}10, transparent)`,
                  opacity: activeService === index ? 1 : 0,
                  transition: 'opacity 0.3s ease',
                  zIndex: 0
                }} />

                <div style={{ position: 'relative', zIndex: 1 }}>
                  {/* Service Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '25px' }}>
                    <div 
                      className="neon-glow"
                      style={{
                        width: '60px',
                        height: '60px',
                        background: `linear-gradient(135deg, ${service.color}, ${service.color}80)`,
                        borderRadius: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: `0 0 20px ${service.color}40`
                      }}
                    >
                      <service.icon size={28} color="var(--matte-black)" />
                    </div>
                    <div>
                      <h3 className="orbitron" style={{ 
                        fontSize: '22px', 
                        fontWeight: '700', 
                        marginBottom: '5px',
                        color: service.color
                      }}>
                        {service.title}
                      </h3>
                      <p style={{ color: 'var(--text-gray)', fontSize: '14px' }}>
                        {service.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p style={{ 
                    color: 'var(--text-gray)', 
                    lineHeight: '1.6', 
                    marginBottom: '25px',
                    fontSize: '15px'
                  }}>
                    {service.description}
                  </p>

                  {/* Features */}
                  <div style={{ marginBottom: '25px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '15px', color: 'var(--text-white)' }}>
                      What's Included:
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {service.features.map((feature, idx) => (
                        <li key={idx} style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '10px', 
                          marginBottom: '8px',
                          color: 'var(--text-gray)',
                          fontSize: '14px'
                        }}>
                          <Star size={12} fill={service.color} color={service.color} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Service Details */}
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '25px',
                    padding: '15px',
                    background: 'rgba(255, 107, 53, 0.1)',
                    borderRadius: '15px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Clock size={16} color={service.color} />
                      <span style={{ fontSize: '14px', color: 'var(--text-gray)' }}>
                        {service.duration}
                      </span>
                    </div>
                    <div className="orbitron" style={{ 
                      fontSize: '16px', 
                      fontWeight: '700',
                      color: service.color
                    }}>
                      {service.price}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link to="/booking" style={{ textDecoration: 'none' }}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        width: '100%',
                        background: `linear-gradient(135deg, ${service.color}, ${service.color}80)`,
                        border: 'none',
                        borderRadius: '15px',
                        padding: '15px',
                        color: 'var(--matte-black)',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Get Started
                      <ArrowRight size={16} />
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section style={{ padding: '100px 0', background: 'rgba(255, 107, 53, 0.05)' }}>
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
              Our Creative Process
            </h2>
            <p style={{ fontSize: '18px', color: 'var(--text-gray)', maxWidth: '600px', margin: '0 auto' }}>
              A proven methodology that combines creativity with data-driven insights for maximum impact.
            </p>
          </motion.div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '30px' 
          }}>
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="liquid-glass hover-lift smooth-transition"
                style={{ 
                  padding: '35px', 
                  borderRadius: '25px',
                  textAlign: 'center',
                  position: 'relative'
                }}
              >
                <div className="orbitron neon-text" style={{ 
                  fontSize: '3rem', 
                  fontWeight: '900', 
                  marginBottom: '20px',
                  opacity: 0.3
                }}>
                  {step.step}
                </div>
                <h3 style={{ 
                  fontSize: '20px', 
                  fontWeight: '700', 
                  marginBottom: '15px',
                  color: 'var(--neon-orange)'
                }}>
                  {step.title}
                </h3>
                <p style={{ color: 'var(--text-gray)', lineHeight: '1.6' }}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '100px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="liquid-glass-strong pulse-glow"
            style={{ 
              padding: '60px', 
              borderRadius: '30px', 
              textAlign: 'center',
              background: 'rgba(10, 10, 10, 0.9)'
            }}
          >
            <h2 className="orbitron holographic" style={{ 
              fontSize: 'clamp(2rem, 4vw, 3rem)', 
              fontWeight: '700',
              marginBottom: '20px'
            }}>
              Ready to Go Viral?
            </h2>
            <p style={{ 
              fontSize: '18px', 
              color: 'var(--text-gray)', 
              maxWidth: '600px', 
              margin: '0 auto 40px',
              lineHeight: '1.6'
            }}>
              Let's transform your ideas into viral content that captures hearts, minds, and market share. 
              Book a consultation today and see the DEV MEDIAS difference.
            </p>
            
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/booking" style={{ textDecoration: 'none' }}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="gradient-button neon-glow"
                  style={{ fontSize: '18px', padding: '18px 35px' }}
                >
                  Book Consultation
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
                  View Portfolio
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 768px) {
          section > div > div {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
          
          .liquid-glass-strong {
            padding: 25px !important;
          }
          
          div[style*="display: flex"] {
            flex-direction: column !important;
            align-items: center !important;
          }
        }
      `}</style>
    </motion.div>
  )
}

export default ServicesPage
