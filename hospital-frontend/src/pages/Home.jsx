import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

const Home = () => {
  const navigate = useNavigate()
  const [selectedService, setSelectedService] = useState(null)
  const [scrollY, setScrollY] = useState(0)
  const [showCall, setShowCall] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const services = [
    { id: 1, icon: "👨‍⚕️", title: "Expert Doctors", short: "50+ Specialists", detail: "Our hospital has 50+ experienced doctors in Cardiology, Neurology, Orthopedics, Pediatrics and more. All doctors are board-certified with years of clinical experience.", color: "#3b82f6" },
    { id: 2, icon: "📅", title: "Easy Appointments", short: "Book Online 24/7", detail: "Book appointments online anytime. Our smart system matches you with the right doctor based on your needs and availability.", color: "#10b981" },
    { id: 3, icon: "🏨", title: "Room Management", short: "200+ Rooms", detail: "200+ rooms including General, Private and ICU with modern facilities, 24/7 nursing care and comfortable environment for quick recovery.", color: "#8b5cf6" },
    { id: 4, icon: "💊", title: "Pharmacy", short: "Open 24/7", detail: "In-house pharmacy open 24/7 with all prescribed medicines at affordable prices. Home delivery available.", color: "#f59e0b" },
    { id: 5, icon: "🧪", title: "Lab Tests", short: "Fast Results", detail: "State-of-the-art laboratory for blood tests, X-rays, MRI, CT scans. Fast and accurate results delivered digitally.", color: "#ef4444" },
    { id: 6, icon: "💳", title: "Easy Billing", short: "Multiple Payments", detail: "Transparent billing with EasyPaisa, JazzCash, Card, and Bank Transfer. Insurance claims also supported.", color: "#06b6d4" },
  ]

  const stats = [
    { value: "50+", label: "Hospital Beds" },
    { value: "30+", label: "Expert Doctors" },
    { value: "1000+", label: "Happy Patients" },
    { value: "15+", label: "Years Experience" },
  ]

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: '#f8faff' }} className="min-h-screen">

      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInLeft { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        .fade-up { animation: fadeInUp 0.7s ease forwards; }
        .fade-left { animation: fadeInLeft 0.7s ease forwards; }
        .float-anim { animation: float 3s ease-in-out infinite; }
        .pulse-anim { animation: pulse 2s ease-in-out infinite; }
        .service-card { transition: all 0.3s ease; }
        .service-card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgba(0,0,0,0.15); }
        .nav-link { transition: all 0.2s ease; position: relative; }
        .nav-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 2px; background: white; transition: width 0.3s ease; }
        .nav-link:hover::after { width: 100%; }
        .btn-primary { background: linear-gradient(135deg, #ffffff, #e0f0ff); transition: all 0.3s ease; }
        .btn-primary:hover { transform: scale(1.05); box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
        .stat-card { transition: all 0.3s ease; }
        .stat-card:hover { transform: scale(1.05); }
        .shimmer-text { background: linear-gradient(90deg, #fff 0%, #93c5fd 50%, #fff 100%); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; animation: shimmer 3s linear infinite; }
        .modal-overlay { animation: fadeInUp 0.3s ease; }
        .call-btn { animation: pulse 2s ease-in-out infinite; }
      `}</style>

      {/* Navbar */}
      <nav style={{
        background: scrollY > 50 ? 'rgba(30, 64, 175, 0.98)' : '#1d4ed8',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s ease',
        boxShadow: scrollY > 50 ? '0 4px 20px rgba(0,0,0,0.3)' : 'none'
      }} className="fixed top-0 w-full z-50 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="text-3xl float-anim">🏥</span>
          <span style={{ fontFamily: 'Georgia, serif', fontSize: '1.5rem', fontWeight: 'bold', color: 'white', letterSpacing: '1px' }}>Hospital MS</span>
        </div>
        <div className="flex items-center gap-8">
          <a href="#services" className="nav-link text-white text-sm font-medium">Services</a>
          <a href="#about" className="nav-link text-white text-sm font-medium">About</a>
          <a href="#contact" className="nav-link text-white text-sm font-medium">Contact</a>
          <button onClick={() => navigate('/login')} style={{ background: 'white', color: '#1d4ed8', padding: '8px 24px', borderRadius: '50px', fontWeight: 'bold', fontSize: '0.9rem', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease' }}
            onMouseOver={e => { e.target.style.background = '#dbeafe'; e.target.style.transform = 'scale(1.05)' }}
            onMouseOut={e => { e.target.style.background = 'white'; e.target.style.transform = 'scale(1)' }}>
            Login
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 40%, #2563eb 70%, #0ea5e9 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px'
      }}>
        {/* Background decorations */}
        <div style={{ position: 'absolute', top: '10%', left: '5%', width: '300px', height: '300px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', filter: 'blur(40px)' }}></div>
        <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '400px', height: '400px', background: 'rgba(14,165,233,0.2)', borderRadius: '50%', filter: 'blur(60px)' }}></div>

        <div className="text-center fade-up" style={{ zIndex: 1, padding: '0 20px' }}>
          <p style={{ color: '#93c5fd', fontSize: '1rem', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '16px' }}>Welcome to</p>
          <h1 className="shimmer-text" style={{ fontSize: '4.5rem', fontWeight: 'bold', marginBottom: '16px', lineHeight: 1.1 }}>Hospital MS</h1>
          <p style={{ color: '#bfdbfe', fontSize: '1.3rem', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
            Your Health Is Our Priority — World-Class Care, Compassionate Hearts
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button onClick={() => navigate('/login')} className="btn-primary" style={{ color: '#1d4ed8', padding: '14px 36px', borderRadius: '50px', fontWeight: 'bold', fontSize: '1rem', border: 'none', cursor: 'pointer' }}>
              🚀 Patient Portal
            </button>
            <button onClick={() => navigate('/signup')} style={{ background: 'transparent', color: 'white', padding: '14px 36px', borderRadius: '50px', fontWeight: 'bold', fontSize: '1rem', border: '2px solid rgba(255,255,255,0.5)', cursor: 'pointer', transition: 'all 0.3s ease' }}
              onMouseOver={e => e.target.style.background = 'rgba(255,255,255,0.1)'}
              onMouseOut={e => e.target.style.background = 'transparent'}>
              📝 Register Now
            </button>
          </div>

          {/* Scroll indicator */}
          <div style={{ marginTop: '60px', color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>
            <div style={{ width: '2px', height: '40px', background: 'rgba(255,255,255,0.3)', margin: '8px auto', borderRadius: '2px' }}></div>
            Scroll Down
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ background: '#1d4ed8', padding: '48px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', textAlign: 'center' }}>
          {stats.map((stat, i) => (
            <div key={i} className="stat-card" style={{ color: 'white', animationDelay: `${i * 0.1}s` }}>
              <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#93c5fd' }}>{stat.value}</h3>
              <p style={{ color: '#bfdbfe', fontSize: '0.9rem', marginTop: '4px' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <div id="services" style={{ padding: '80px 24px', background: '#f8faff' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <p style={{ color: '#3b82f6', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>What We Offer</p>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1e3a8a' }}>Our Services</h2>
          <div style={{ width: '60px', height: '4px', background: '#3b82f6', margin: '16px auto 0', borderRadius: '2px' }}></div>
        </div>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px' }}>
          {services.map((service, i) => (
            <div key={service.id} className="service-card" onClick={() => setSelectedService(service)}
              style={{ background: 'white', borderRadius: '20px', padding: '36px 28px', textAlign: 'center', cursor: 'pointer', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', borderTop: `4px solid ${service.color}`, animationDelay: `${i * 0.1}s` }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{service.icon}</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '8px' }}>{service.title}</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{service.short}</p>
              <div style={{ marginTop: '16px', color: service.color, fontSize: '0.85rem', fontWeight: '600' }}>Learn More →</div>
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <div id="about" style={{ padding: '80px 24px', background: 'white' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'center' }}>
          <div className="fade-left">
            <p style={{ color: '#3b82f6', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Who We Are</p>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '20px', lineHeight: 1.3 }}>Providing Care For Over 15 Years</h2>
            <p style={{ color: '#64748b', lineHeight: 1.8, marginBottom: '16px' }}>Hospital MS has been delivering world-class healthcare with compassion. Our mission is high-quality medical care for every patient who walks through our doors.</p>
            <p style={{ color: '#64748b', lineHeight: 1.8, marginBottom: '32px' }}>State-of-the-art facilities, experienced doctors, and a dedicated nursing staff ensure the best outcomes for our patients.</p>
            <button onClick={() => navigate('/signup')} style={{ background: '#1d4ed8', color: 'white', padding: '12px 32px', borderRadius: '50px', fontWeight: 'bold', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease' }}
              onMouseOver={e => e.target.style.background = '#1e40af'}
              onMouseOut={e => e.target.style.background = '#1d4ed8'}>
              Get Started Today
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {[
              { icon: '🏆', text: 'Award Winning' },
              { icon: '🔬', text: 'Modern Labs' },
              { icon: '🚑', text: '24/7 Emergency' },
              { icon: '❤️', text: 'Patient Care' }
            ].map((item, i) => (
              <div key={i} className="service-card" style={{ background: '#eff6ff', borderRadius: '16px', padding: '28px', textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{item.icon}</div>
                <p style={{ fontWeight: 'bold', color: '#1d4ed8', fontSize: '0.95rem' }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact */}
      <div id="contact" style={{ padding: '80px 24px', background: '#eff6ff' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{ color: '#3b82f6', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>Get In Touch</p>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1e3a8a' }}>Contact Us</h2>
          <div style={{ width: '60px', height: '4px', background: '#3b82f6', margin: '16px auto 0', borderRadius: '2px' }}></div>
        </div>
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {[
            { icon: '📍', title: 'Address', detail: '123 Medical Street, Karachi, Pakistan' },
            { icon: '📧', title: 'Email', detail: 'info@hospitalms.com' },
            { icon: '🕐', title: 'Hours', detail: 'Mon-Sun: 24/7 Open' },
          ].map((item, i) => (
            <div key={i} style={{ background: 'white', borderRadius: '16px', padding: '28px', textAlign: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{item.icon}</div>
              <h3 style={{ fontWeight: 'bold', color: '#1e3a8a', marginBottom: '8px' }}>{item.title}</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background: '#1e3a8a', color: 'white', padding: '48px 24px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '48px', marginBottom: '40px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <span style={{ fontSize: '2rem' }}>🏥</span>
                <span style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>Hospital MS</span>
              </div>
              <p style={{ color: '#93c5fd', lineHeight: 1.8, fontSize: '0.9rem' }}>Providing world-class healthcare with compassion and dedication for over 15 years.</p>
            </div>
            <div>
              <h4 style={{ fontWeight: 'bold', marginBottom: '16px', color: '#93c5fd' }}>Quick Links</h4>
              {['Home', 'Services', 'About', 'Contact'].map(link => (
                <a key={link} href={`#${link.toLowerCase()}`} style={{ display: 'block', color: '#bfdbfe', fontSize: '0.9rem', marginBottom: '8px', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseOver={e => e.target.style.color = 'white'}
                  onMouseOut={e => e.target.style.color = '#bfdbfe'}>
                  {link}
                </a>
              ))}
            </div>
            <div>
              <h4 style={{ fontWeight: 'bold', marginBottom: '16px', color: '#93c5fd' }}>Portal</h4>
              {[
                { label: 'Patient Login', path: '/login' },
                { label: 'Register', path: '/signup' },
              ].map(item => (
                <a key={item.label} onClick={() => navigate(item.path)} style={{ display: 'block', color: '#bfdbfe', fontSize: '0.9rem', marginBottom: '8px', textDecoration: 'none', cursor: 'pointer', transition: 'color 0.2s' }}
                  onMouseOver={e => e.target.style.color = 'white'}
                  onMouseOut={e => e.target.style.color = '#bfdbfe'}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <p style={{ color: '#93c5fd', fontSize: '0.85rem' }}>© 2026 Hospital MS — All Rights Reserved</p>
            <p style={{ color: '#93c5fd', fontSize: '0.85rem' }}>Made with ❤️ for better healthcare</p>
          </div>
        </div>
      </footer>

      {/* Emergency Call Button */}
      <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 100 }}>
        <button className="call-btn" onClick={() => setShowCall(!showCall)}
          style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#ef4444', color: 'white', fontSize: '1.5rem', border: 'none', cursor: 'pointer', boxShadow: '0 4px 20px rgba(239,68,68,0.5)' }}>
          📞
        </button>
        {showCall && (
          <div className="modal-overlay" style={{ position: 'absolute', bottom: '70px', right: '0', background: 'white', borderRadius: '16px', padding: '20px', width: '220px', boxShadow: '0 10px 40px rgba(0,0,0,0.2)' }}>
            <p style={{ fontWeight: 'bold', color: '#1e3a8a', marginBottom: '12px', fontSize: '0.95rem' }}>🚨 Emergency</p>
            {[
              { label: '🚑 Ambulance', number: '1122' },
              { label: '🏥 Hospital', number: '021-111-HMS' },
              { label: '👮 Emergency', number: '115' },
            ].map((item, i) => (
              <a key={i} href={`tel:${item.number}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i < 2 ? '1px solid #f1f5f9' : 'none', textDecoration: 'none' }}>
                <span style={{ color: '#334155', fontSize: '0.85rem' }}>{item.label}</span>
                <span style={{ color: '#ef4444', fontWeight: 'bold', fontSize: '0.85rem' }}>{item.number}</span>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Service Modal */}
      {selectedService && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, backdropFilter: 'blur(4px)' }}>
          <div style={{ background: 'white', borderRadius: '24px', padding: '40px', maxWidth: '440px', width: '90%', boxShadow: '0 25px 60px rgba(0,0,0,0.3)', borderTop: `5px solid ${selectedService.color}` }}>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div style={{ fontSize: '4rem', marginBottom: '12px' }}>{selectedService.icon}</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1e3a8a' }}>{selectedService.title}</h3>
            </div>
            <p style={{ color: '#64748b', textAlign: 'center', lineHeight: 1.8, marginBottom: '28px' }}>{selectedService.detail}</p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => navigate('/login')} style={{ flex: 1, background: '#1d4ed8', color: 'white', padding: '12px', borderRadius: '12px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>
                Login to Access
              </button>
              <button onClick={() => setSelectedService(null)} style={{ flex: 1, background: '#f1f5f9', color: '#475569', padding: '12px', borderRadius: '12px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}     

export default Home