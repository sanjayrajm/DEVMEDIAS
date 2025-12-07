import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  MessageSquare, 
  CheckCircle,
  ArrowRight,
  MapPin,
  CreditCard
} from 'lucide-react'

const BookingPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    date: '',
    time: '',
    message: '',
    urgency: 'normal'
  })

  const [currentStep, setCurrentStep] = useState(1)
  const [estimatedPrice, setEstimatedPrice] = useState(0)

  const services = [
    { name: 'Viral Reels Creation', basePrice: 5000, icon: '🎬' },
    { name: 'Content Strategy & Planning', basePrice: 15000, icon: '📊' },
    { name: 'Brand Identity & Design', basePrice: 20000, icon: '🎨' },
    { name: 'Social Media Management', basePrice: 25000, icon: '📱' },
    { name: 'Website Development', basePrice: 30000, icon: '💻' },
    { name: 'Digital Advertising', basePrice: 10000, icon: '📢' }
  ]

  const budgetRanges = [
    { label: '₹5,000 - ₹15,000', multiplier: 1 },
    { label: '₹15,000 - ₹30,000', multiplier: 1.2 },
    { label: '₹30,000 - ₹50,000', multiplier: 1.5 },
    { label: '₹50,000+', multiplier: 2 }
  ]

  const timeSlots = [
    '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    
    // Calculate estimated price
    if (field === 'service' || field === 'budget') {
      const selectedService = services.find(s => s.name === (field === 'service' ? value : formData.service))
      const selectedBudget = budgetRanges.find(b => b.label === (field === 'budget' ? value : formData.budget))
      
      if (selectedService && selectedBudget) {
        setEstimatedPrice(selectedService.basePrice * selectedBudget.multiplier)
      }
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Create WhatsApp message
    const message = `Hi DEV MEDIAS! I'd like to book a consultation:

📋 Service: ${formData.service}
👤 Name: ${formData.name}
📧 Email: ${formData.email}
📞 Phone: ${formData.phone}
💰 Budget: ${formData.budget}
📅 Preferred Date: ${formData.date}
⏰ Preferred Time: ${formData.time}
🚨 Urgency: ${formData.urgency}

💬 Message: ${formData.message}

Estimated Project Value: ₹${estimatedPrice.toLocaleString()}`

    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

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
                📅 BOOK YOUR PROJECT
              </span>
            </motion.div>

            <h1 className="orbitron holographic" style={{ 
              fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
              fontWeight: '900',
              marginBottom: '30px',
              lineHeight: '1.1'
            }}>
              Let's Create Something <span className="neon-text">Viral</span>
            </h1>

            <p style={{ 
              fontSize: '20px', 
              color: 'var(--text-gray)', 
              maxWidth: '700px',
              margin: '0 auto',
              lineHeight: '1.6'
            }}>
              Ready to transform your brand with AI-enhanced content? Book a consultation and let's discuss 
              how we can make your vision go viral.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section style={{ padding: '0 0 100px 0' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px', alignItems: 'start' }}>
            
            {/* Main Form */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="liquid-glass-strong"
              style={{ padding: '40px', borderRadius: '25px' }}
            >
              {/* Progress Indicator */}
              <div style={{ marginBottom: '40px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                  {[1, 2, 3].map((step) => (
                    <div
                      key={step}
                      style={{
                        width: '30%',
                        height: '4px',
                        background: step <= currentStep ? 'var(--gradient-orange)' : 'rgba(255, 107, 53, 0.2)',
                        borderRadius: '2px',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  ))}
                </div>
                <p style={{ color: 'var(--text-gray)', fontSize: '14px' }}>
                  Step {currentStep} of 3
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Step 1: Service Selection */}
                {currentStep === 1 && (
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h2 className="orbitron" style={{ fontSize: '24px', fontWeight: '700', marginBottom: '30px' }}>
                      Choose Your Service
                    </h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                      {services.map((service) => (
                        <motion.div
                          key={service.name}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleInputChange('service', service.name)}
                          className={`liquid-glass smooth-transition ${formData.service === service.name ? 'neon-glow' : ''}`}
                          style={{
                            padding: '20px',
                            borderRadius: '15px',
                            cursor: 'pointer',
                            border: formData.service === service.name ? '2px solid var(--neon-orange)' : '1px solid rgba(255, 107, 53, 0.2)',
                            background: formData.service === service.name ? 'rgba(255, 107, 53, 0.1)' : 'transparent'
                          }}
                        >
                          <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{service.icon}</div>
                          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '5px' }}>
                            {service.name}
                          </h3>
                          <p className="neon-text" style={{ fontSize: '14px' }}>
                            Starting from ₹{service.basePrice.toLocaleString()}
                          </p>
                        </motion.div>
                      ))}
                    </div>

                    <div style={{ marginBottom: '30px' }}>
                      <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
                        Budget Range
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => handleInputChange('budget', e.target.value)}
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
                        <option value="">Select Budget Range</option>
                        {budgetRanges.map((range) => (
                          <option key={range.label} value={range.label}>
                            {range.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Personal Information */}
                {currentStep === 2 && (
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h2 className="orbitron" style={{ fontSize: '24px', fontWeight: '700', marginBottom: '30px' }}>
                      Your Information
                    </h2>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
                          <User size={16} style={{ display: 'inline', marginRight: '8px' }} />
                          Full Name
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
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
                          <Mail size={16} style={{ display: 'inline', marginRight: '8px' }} />
                          Email Address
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

                    <div style={{ marginBottom: '20px' }}>
                      <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
                        <Phone size={16} style={{ display: 'inline', marginRight: '8px' }} />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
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
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
                        <MessageSquare size={16} style={{ display: 'inline', marginRight: '8px' }} />
                        Project Details
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        rows="4"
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
                        placeholder="Tell us about your project, goals, and any specific requirements..."
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Schedule & Confirmation */}
                {currentStep === 3 && (
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h2 className="orbitron" style={{ fontSize: '24px', fontWeight: '700', marginBottom: '30px' }}>
                      Schedule Consultation
                    </h2>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
                          <Calendar size={16} style={{ display: 'inline', marginRight: '8px' }} />
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          value={formData.date}
                          onChange={(e) => handleInputChange('date', e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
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
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
                          <Clock size={16} style={{ display: 'inline', marginRight: '8px' }} />
                          Preferred Time
                        </label>
                        <select
                          value={formData.time}
                          onChange={(e) => handleInputChange('time', e.target.value)}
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
                          <option value="">Select Time</option>
                          {timeSlots.map((time) => (
                            <option key={time} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div style={{ marginBottom: '30px' }}>
                      <label style={{ display: 'block', marginBottom: '15px', fontWeight: '600' }}>
                        Project Urgency
                      </label>
                      <div style={{ display: 'flex', gap: '15px' }}>
                        {[
                          { value: 'normal', label: 'Normal (2-4 weeks)', color: '#4ade80' },
                          { value: 'urgent', label: 'Urgent (1-2 weeks)', color: '#f59e0b' },
                          { value: 'rush', label: 'Rush (< 1 week)', color: '#ef4444' }
                        ].map((urgency) => (
                          <motion.div
                            key={urgency.value}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleInputChange('urgency', urgency.value)}
                            className="liquid-glass smooth-transition"
                            style={{
                              padding: '15px',
                              borderRadius: '15px',
                              cursor: 'pointer',
                              border: formData.urgency === urgency.value ? `2px solid ${urgency.color}` : '1px solid rgba(255, 107, 53, 0.2)',
                              background: formData.urgency === urgency.value ? `${urgency.color}20` : 'transparent',
                              textAlign: 'center',
                              flex: 1
                            }}
                          >
                            <div style={{ fontSize: '12px', color: urgency.color, fontWeight: '600' }}>
                              {urgency.label}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Navigation Buttons */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
                  {currentStep > 1 && (
                    <motion.button
                      type="button"
                      onClick={prevStep}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="liquid-glass smooth-transition"
                      style={{
                        background: 'transparent',
                        border: '2px solid var(--neon-orange)',
                        borderRadius: '15px',
                        padding: '15px 30px',
                        color: 'var(--neon-orange)',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      Previous
                    </motion.button>
                  )}

                  {currentStep < 3 ? (
                    <motion.button
                      type="button"
                      onClick={nextStep}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="gradient-button"
                      style={{
                        marginLeft: 'auto',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: '16px',
                        padding: '15px 30px'
                      }}
                      disabled={
                        (currentStep === 1 && (!formData.service || !formData.budget)) ||
                        (currentStep === 2 && (!formData.name || !formData.email || !formData.phone))
                      }
                    >
                      Next Step
                      <ArrowRight size={16} />
                    </motion.button>
                  ) : (
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="gradient-button neon-glow"
                      style={{
                        marginLeft: 'auto',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: '16px',
                        padding: '15px 30px'
                      }}
                      disabled={!formData.date || !formData.time}
                    >
                      Book via WhatsApp
                      <MessageSquare size={16} />
                    </motion.button>
                  )}
                </div>
              </form>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}
            >
              {/* Price Estimate */}
              <div className="liquid-glass-strong pulse-glow" style={{ padding: '30px', borderRadius: '25px' }}>
                <h3 className="orbitron" style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px' }}>
                  <CreditCard size={20} style={{ display: 'inline', marginRight: '10px' }} />
                  Price Estimate
                </h3>
                
                {estimatedPrice > 0 ? (
                  <div>
                    <div className="orbitron neon-text" style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '10px' }}>
                      ₹{estimatedPrice.toLocaleString()}
                    </div>
                    <p style={{ color: 'var(--text-gray)', fontSize: '14px', marginBottom: '15px' }}>
                      Estimated project cost based on your selections
                    </p>
                    <div style={{ 
                      background: 'rgba(255, 107, 53, 0.1)', 
                      padding: '15px', 
                      borderRadius: '15px',
                      fontSize: '12px',
                      color: 'var(--text-gray)'
                    }}>
                      💡 Final pricing may vary based on project complexity and requirements
                    </div>
                  </div>
                ) : (
                  <p style={{ color: 'var(--text-gray)' }}>
                    Select a service and budget range to see estimated pricing
                  </p>
                )}
              </div>

              {/* Contact Info */}
              <div className="liquid-glass" style={{ padding: '25px', borderRadius: '20px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>
                  <MapPin size={18} style={{ display: 'inline', marginRight: '10px' }} />
                  Contact Information
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Phone size={16} className="neon-text" />
                    <span style={{ fontSize: '14px' }}>+91 98765 43210</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Mail size={16} className="neon-text" />
                    <span style={{ fontSize: '14px' }}>hello@devmedias.com</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <MapPin size={16} className="neon-text" />
                    <span style={{ fontSize: '14px' }}>Kanchipuram, Tamil Nadu</span>
                  </div>
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="liquid-glass" style={{ padding: '25px', borderRadius: '20px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>
                  Why Choose DEV MEDIAS?
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    'AI-Enhanced Content Creation',
                    'Youth-Driven Creative Team',
                    '500+ Successful Projects',
                    '50M+ Total Views Generated',
                    '24/7 Support & Communication'
                  ].map((feature, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <CheckCircle size={14} className="neon-text" />
                      <span style={{ fontSize: '13px', color: 'var(--text-gray)' }}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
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
          
          div[style*="display: flex"] {
            flex-direction: column !important;
            gap: 15px !important;
          }
        }
      `}</style>
    </motion.div>
  )
}

export default BookingPage
