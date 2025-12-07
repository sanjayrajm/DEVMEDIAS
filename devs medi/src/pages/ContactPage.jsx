import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Send, 
  Instagram, 
  Youtube, 
  Linkedin,
  Clock,
  CheckCircle
} from 'lucide-react'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
    
    // Create WhatsApp message
    const message = `Hi DEV MEDIAS! New contact form submission:

👤 Name: ${formData.name}
📧 Email: ${formData.email}
📞 Phone: ${formData.phone}
📋 Subject: ${formData.subject}

💬 Message: ${formData.message}`

    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: ["+91 98765 43210", "+91 87654 32109"],
      description: "Available 24/7 for urgent projects"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["hello@devmedias.com", "projects@devmedias.com"],
      description: "We respond within 2 hours"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["Kanchipuram, Tamil Nadu", "India - 631501"],
      description: "Schedule an appointment"
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Mon - Sat: 9:00 AM - 8:00 PM", "Sun: 10:00 AM - 6:00 PM"],
      description: "Emergency support available"
    }
  ]

  const socialLinks = [
    { icon: Instagram, name: "Instagram", handle: "@dev.medias", url: "https://instagram.com/dev.medias", color: "#E4405F" },
    { icon: Youtube, name: "YouTube", handle: "DEV MEDIAS", url: "#", color: "#FF0000" },
    { icon: Linkedin, name: "LinkedIn", handle: "DEV MEDIAS", url: "#", color: "#0077B5" }
  ]

  const faqs = [
    {
      question: "How long does it take to create a viral reel?",
      answer: "Typically 3-5 days for a single reel, including concept development, filming, editing, and optimization."
    },
    {
      question: "Do you provide content for all social media platforms?",
      answer: "Yes! We create optimized content for Instagram, YouTube, Facebook, LinkedIn, and TikTok."
    },
    {
      question: "What's included in your branding packages?",
      answer: "Logo design, brand guidelines, color palette, typography, business cards, and social media templates."
    },
    {
      question: "Can you help with urgent projects?",
      answer: "Absolutely! We offer rush delivery options for urgent projects with 24-48 hour turnaround."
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
      <section style={{ padding: '80px 0 60px 0' }}>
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
                💬 GET IN TOUCH
              </span>
            </motion.div>

            <h1 className="orbitron holographic" style={{ 
              fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
              fontWeight: '900',
              marginBottom: '30px',
              lineHeight: '1.1'
            }}>
              Let's Create <span className="neon-text">Magic</span><br />
              Together
            </h1>

            <p style={{ 
              fontSize: '20px', 
              color: 'var(--text-gray)', 
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: '1.6'
            }}>
              Ready to transform your brand with viral content? Get in touch with our creative team 
              and let's discuss how we can bring your vision to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section style={{ padding: '0 0 80px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '30px' 
          }}>
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="liquid-glass-strong hover-lift smooth-transition floating"
                style={{ padding: '35px', borderRadius: '25px', textAlign: 'center' }}
              >
                <div className="neon-glow" style={{
                  width: '60px',
                  height: '60px',
                  background: 'var(--gradient-orange)',
                  borderRadius: '15px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px'
                }}>
                  <info.icon size={28} color="var(--matte-black)" />
                </div>
                
                <h3 className="orbitron" style={{ 
                  fontSize: '20px', 
                  fontWeight: '700', 
                  marginBottom: '15px',
                  color: 'var(--neon-orange)'
                }}>
                  {info.title}
                </h3>
                
                <div style={{ marginBottom: '15px' }}>
                  {info.details.map((detail, idx) => (
                    <p key={idx} style={{ 
                      fontSize: '16px', 
                      fontWeight: '600', 
                      marginBottom: '5px',
                      color: 'var(--text-white)'
                    }}>
                      {detail}
                    </p>
                  ))}
                </div>
                
                <p style={{ 
                  fontSize: '14px', 
                  color: 'var(--text-gray)',
                  lineHeight: '1.5'
                }}>
                  {info.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Social */}
      <section style={{ padding: '0 0 100px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '60px', alignItems: 'start' }}>
            
            {/* Contact Form */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="liquid-glass-strong"
              style={{ padding: '40px', borderRadius: '25px' }}
            >
              <h2 className="orbitron" style={{ 
                fontSize: '28px', 
                fontWeight: '700', 
                marginBottom: '30px',
                color: 'var(--neon-orange)'
              }}>
                Send Us a Message
              </h2>

              {isSubmitted ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="liquid-glass"
                  style={{ 
                    padding: '40px', 
                    borderRadius: '20px', 
                    textAlign: 'center',
                    background: 'rgba(76, 175, 80, 0.1)',
                    border: '2px solid #4CAF50'
                  }}
                >
                  <CheckCircle size={48} color="#4CAF50" style={{ marginBottom: '20px' }} />
                  <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '10px', color: '#4CAF50' }}>
                    Message Sent Successfully!
                  </h3>
                  <p style={{ color: 'var(--text-gray)' }}>
                    We'll get back to you within 2 hours. Check your WhatsApp for immediate response!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                        style={{
                          width: '100%',
                          padding: '15px',
                          borderRadius: '15px',
                          border: '1px solid rgba(255, 107, 53, 0.3)',
                          background: 'rgba(10, 10, 10, 0.8)',
                          color: 'var(--text-white)',
                          fontSize: '16px'
                        }}
                        placeholder="Enter your name"
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                        style={{
                          width: '100%',
                          padding: '15px',
                          borderRadius: '15px',
                          border: '1px solid rgba(255, 107, 53, 0.3)',
                          background: 'rgba(10, 10, 10, 0.8)',
                          color: 'var(--text-white)',
                          fontSize: '16px'
                        }}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '15px',
                          borderRadius: '15px',
                          border: '1px solid rgba(255, 107, 53, 0.3)',
                          background: 'rgba(10, 10, 10, 0.8)',
                          color: 'var(--text-white)',
                          fontSize: '16px'
                        }}
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
                        Subject *
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        required
                        style={{
                          width: '100%',
                          padding: '15px',
                          borderRadius: '15px',
                          border: '1px solid rgba(255, 107, 53, 0.3)',
                          background: 'rgba(10, 10, 10, 0.8)',
                          color: 'var(--text-white)',
                          fontSize: '16px'
                        }}
                      >
                        <option value="">Select Subject</option>
                        <option value="Viral Reels Creation">Viral Reels Creation</option>
                        <option value="Brand Identity Design">Brand Identity Design</option>
                        <option value="Social Media Management">Social Media Management</option>
                        <option value="Website Development">Website Development</option>
                        <option value="Digital Advertising">Digital Advertising</option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ marginBottom: '30px' }}>
                    <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
                      Message *
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      required
                      rows="5"
                      style={{
                        width: '100%',
                        padding: '15px',
                        borderRadius: '15px',
                        border: '1px solid rgba(255, 107, 53, 0.3)',
                        background: 'rgba(10, 10, 10, 0.8)',
                        color: 'var(--text-white)',
                        fontSize: '16px',
                        resize: 'vertical'
                      }}
                      placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="gradient-button neon-glow"
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      fontSize: '18px',
                      padding: '18px'
                    }}
                  >
                    <Send size={20} />
                    Send Message
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}
            >
              {/* Social Media */}
              <div className="liquid-glass-strong" style={{ padding: '30px', borderRadius: '25px' }}>
                <h3 className="orbitron" style={{ 
                  fontSize: '20px', 
                  fontWeight: '700', 
                  marginBottom: '25px',
                  color: 'var(--neon-orange)'
                }}>
                  Follow Our Journey
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, x: 10 }}
                      className="liquid-glass smooth-transition"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '15px',
                        padding: '15px',
                        borderRadius: '15px',
                        textDecoration: 'none',
                        border: `1px solid ${social.color}40`
                      }}
                    >
                      <div style={{
                        width: '40px',
                        height: '40px',
                        background: social.color,
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <social.icon size={20} color="white" />
                      </div>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-white)' }}>
                          {social.name}
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text-gray)' }}>
                          {social.handle}
                        </div>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Quick Contact */}
              <div className="liquid-glass pulse-glow" style={{ padding: '25px', borderRadius: '20px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>
                  <MessageSquare size={20} style={{ display: 'inline', marginRight: '10px' }} />
                  Quick Contact
                </h3>
                
                <p style={{ color: 'var(--text-gray)', marginBottom: '20px', fontSize: '14px' }}>
                  Need immediate assistance? Chat with us directly on WhatsApp for instant support.
                </p>
                
                <motion.a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="gradient-button"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    textDecoration: 'none',
                    width: '100%',
                    padding: '15px'
                  }}
                >
                  <MessageSquare size={18} />
                  Chat on WhatsApp
                </motion.a>
              </div>

              {/* FAQ */}
              <div className="liquid-glass" style={{ padding: '25px', borderRadius: '20px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>
                  Quick Answers
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {faqs.slice(0, 2).map((faq, index) => (
                    <div key={index}>
                      <h4 style={{ 
                        fontSize: '14px', 
                        fontWeight: '600', 
                        marginBottom: '8px',
                        color: 'var(--neon-orange)'
                      }}>
                        {faq.question}
                      </h4>
                      <p style={{ 
                        fontSize: '12px', 
                        color: 'var(--text-gray)', 
                        lineHeight: '1.4'
                      }}>
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section style={{ padding: '0 0 100px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="liquid-glass-strong"
            style={{ 
              padding: '40px', 
              borderRadius: '25px',
              textAlign: 'center'
            }}
          >
            <h2 className="orbitron holographic" style={{ 
              fontSize: '2.5rem', 
              fontWeight: '700',
              marginBottom: '20px'
            }}>
              Visit Our Creative Hub
            </h2>
            <p style={{ 
              fontSize: '18px', 
              color: 'var(--text-gray)', 
              maxWidth: '600px', 
              margin: '0 auto 40px',
              lineHeight: '1.6'
            }}>
              Located in the heart of Kanchipuram, our studio is where creativity meets technology. 
              Schedule a visit to see our team in action!
            </p>
            
            <div style={{
              width: '100%',
              height: '300px',
              background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.1), rgba(255, 140, 66, 0.05))',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid rgba(255, 107, 53, 0.3)'
            }}>
              <div style={{ textAlign: 'center' }}>
                <MapPin size={48} className="neon-text" style={{ marginBottom: '20px' }} />
                <h3 className="orbitron" style={{ fontSize: '24px', fontWeight: '700', marginBottom: '10px' }}>
                  Kanchipuram, Tamil Nadu
                </h3>
                <p style={{ color: 'var(--text-gray)' }}>
                  Interactive map coming soon
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 768px) {
          section > div > div {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
          }
          
          .liquid-glass-strong {
            padding: 25px !important;
          }
          
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </motion.div>
  )
}

export default ContactPage
