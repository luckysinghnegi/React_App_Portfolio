import React from 'react';

function Contact() {
  const services = [
    {
      icon: '🚀',
      title: 'Web Development',
      description: 'We build fast, responsive, and SEO-friendly websites using React, HTML, CSS, and Tailwind.',
      features: ['React & Next.js', 'Responsive Design', 'SEO Optimization', 'Performance Focused'],
      color: '#667eea'
    },
    {
      icon: '📱',
      title: 'App Development',
      description: 'We create mobile-first UIs using React Native and Progressive Web Apps.',
      features: ['React Native', 'PWA Development', 'Cross-platform', 'Native Performance'],
      color: '#764ba2'
    },
    {
      icon: '☁️',
      title: 'Cloud & Firebase',
      description: 'We use Firebase Auth, Firestore, and Hosting to deploy secure and scalable apps.',
      features: ['Firebase Auth', 'Cloud Firestore', 'Hosting', 'Real-time Database'],
      color: '#f093fb'
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'We craft clean, modern, and user-friendly interfaces for better engagement.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
      color: '#4facfe'
    },
    {
      icon: '💼',
      title: 'Portfolio Projects',
      description: 'We help you build strong portfolios that attract jobs and clients.',
      features: ['Project Planning', 'Code Review', 'Documentation', 'Deployment'],
      color: '#43e97b'
    },
    {
      icon: '🔧',
      title: 'Consulting',
      description: 'Expert guidance on technology choices, architecture, and best practices.',
      features: ['Architecture Review', 'Code Audits', 'Performance Optimization', 'Security Assessment'],
      color: '#fa709a'
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
      position: 'relative',
      overflow: 'hidden',
      width: '100%'
    }}>
      {/* Background decorative elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '5%',
        width: '200px',
        height: '200px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '10%',
        width: '150px',
        height: '150px',
        background: 'rgba(255, 255, 255, 0.08)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite reverse'
      }}></div>

      {/* Header Section */}
      <div style={{
        textAlign: 'center',
        marginBottom: '60px',
        position: 'relative',
        zIndex: 2
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          padding: '40px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          maxWidth: '800px',
          margin: '0 auto',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
        }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: '800',
            color: '#ffffff',
            marginBottom: '20px',
            textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)'
          }}>
            Our Services
          </h1>
          <p style={{
            fontSize: '1.2rem',
            color: 'rgba(255, 255, 255, 0.9)',
            lineHeight: '1.6',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            We offer comprehensive web development and design services to help bring your ideas to life. 
            From concept to deployment, we're here to make your vision a reality.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '30px',
        maxWidth: '1400px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2
      }}>
        {services.map((service, index) => (
          <div key={index} style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            borderRadius: '24px',
            padding: '40px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-12px) scale(1.02)';
            e.target.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0) scale(1)';
            e.target.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.1)';
          }}>
            
            {/* Service Icon */}
            <div style={{
              width: '80px',
              height: '80px',
              background: `linear-gradient(135deg, ${service.color} 0%, ${service.color}80 100%)`,
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.5rem',
              marginBottom: '25px',
              boxShadow: `0 10px 30px ${service.color}40`
            }}>
              {service.icon}
            </div>

            {/* Service Title */}
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              color: '#1e293b',
              marginBottom: '15px',
              letterSpacing: '-0.01em'
            }}>
              {service.title}
            </h3>

            {/* Service Description */}
            <p style={{
              color: '#64748b',
              fontSize: '1rem',
              lineHeight: '1.6',
              marginBottom: '25px'
            }}>
              {service.description}
            </p>

            {/* Features List */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              {service.features.map((feature, featureIndex) => (
                <div key={featureIndex} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  color: '#475569',
                  fontSize: '0.9rem'
                }}>
                  <div style={{
                    width: '6px',
                    height: '6px',
                    background: service.color,
                    borderRadius: '50%'
                  }}></div>
                  {feature}
                </div>
              ))}
            </div>

            {/* Hover overlay */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: `linear-gradient(135deg, ${service.color}10 0%, transparent 100%)`,
              opacity: 0,
              transition: 'opacity 0.3s ease',
              pointerEvents: 'none'
            }}></div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div style={{
        textAlign: 'center',
        marginTop: '60px',
        position: 'relative',
        zIndex: 2
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          padding: '40px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          maxWidth: '600px',
          margin: '0 auto',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{
            fontSize: '2rem',
            fontWeight: '700',
            color: '#ffffff',
            marginBottom: '15px'
          }}>
            Ready to Start Your Project?
          </h2>
          <p style={{
            fontSize: '1.1rem',
            color: 'rgba(255, 255, 255, 0.9)',
            marginBottom: '30px',
            lineHeight: '1.6'
          }}>
            Let's discuss your ideas and create something amazing together.
          </p>
          <div style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button style={{
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              padding: '15px 30px',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.3)';
              e.target.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.2)';
              e.target.style.transform = 'translateY(0)';
            }}>
              Get Started
            </button>
            <button style={{
              background: 'transparent',
              color: 'white',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              padding: '15px 30px',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
              e.target.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.transform = 'translateY(0)';
            }}>
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}

export default Contact;
