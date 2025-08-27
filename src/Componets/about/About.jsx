import React from 'react';

function About() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '40px 20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      {/* Hero Section */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(20px)',
        borderRadius: '24px',
        padding: '60px 40px',
        marginBottom: '40px',
        maxWidth: '900px',
        width: '100%',
        textAlign: 'center',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        transform: 'translateY(0)',
        transition: 'transform 0.3s ease',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => e.target.style.transform = 'translateY(-10px)'}
      onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
        
        <div style={{
          width: '80px',
          height: '80px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2rem',
          margin: '0 auto 30px auto',
          boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
        }}>
          🚀
        </div>

        <h1 style={{
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: '800',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '20px',
          letterSpacing: '-0.02em'
        }}>
          About Our Team
        </h1>

        <p style={{
          fontSize: '1.2rem',
          color: '#64748b',
          lineHeight: '1.7',
          maxWidth: '600px',
          margin: '0 auto 30px auto'
        }}>
          We are a passionate team of developers, designers, and innovators dedicated to creating 
          exceptional digital experiences that make a difference.
        </p>

        <div style={{
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '12px 24px',
            borderRadius: '50px',
            fontSize: '0.9rem',
            fontWeight: '600',
            boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
          }}>
            🎯 Mission Driven
          </div>
          <div style={{
            background: 'rgba(102, 126, 234, 0.1)',
            color: '#667eea',
            padding: '12px 24px',
            borderRadius: '50px',
            fontSize: '0.9rem',
            fontWeight: '600',
            border: '1px solid rgba(102, 126, 234, 0.2)'
          }}>
            💡 Innovative
          </div>
          <div style={{
            background: 'rgba(102, 126, 234, 0.1)',
            color: '#667eea',
            padding: '12px 24px',
            borderRadius: '50px',
            fontSize: '0.9rem',
            fontWeight: '600',
            border: '1px solid rgba(102, 126, 234, 0.2)'
          }}>
            🌟 Quality Focused
          </div>
        </div>
      </div>

      {/* Content Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px',
        maxWidth: '1200px',
        width: '100%'
      }}>
        {[
          {
            icon: '💻',
            title: 'Development Excellence',
            description: 'We build fast, responsive, and SEO-friendly websites using React, HTML, CSS, and modern frameworks. Our code is clean, maintainable, and follows industry best practices.',
            color: '#667eea'
          },
          {
            icon: '🎨',
            title: 'Design Innovation',
            description: 'We craft beautiful, user-friendly interfaces that engage and delight users. Our designs are modern, accessible, and optimized for all devices.',
            color: '#764ba2'
          },
          {
            icon: '☁️',
            title: 'Cloud Solutions',
            description: 'We leverage Firebase, AWS, and other cloud services to build scalable, secure applications that grow with your business needs.',
            color: '#f093fb'
          },
          {
            icon: '📱',
            title: 'Mobile First',
            description: 'We create mobile-first experiences that work seamlessly across all devices, from smartphones to desktops.',
            color: '#4facfe'
          },
          {
            icon: '🔒',
            title: 'Security Focused',
            description: 'Security is built into every application we create, ensuring your data and users are always protected.',
            color: '#43e97b'
          },
          {
            icon: '🚀',
            title: 'Performance Optimized',
            description: 'We optimize for speed and performance, ensuring your applications load quickly and run smoothly.',
            color: '#fa709a'
          }
        ].map((card, index) => (
          <div key={index} style={{
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(15px)',
            borderRadius: '20px',
            padding: '30px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.3s ease',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-8px) scale(1.02)';
            e.target.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0) scale(1)';
            e.target.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
          }}>
            
            <div style={{
              fontSize: '3rem',
              marginBottom: '20px',
              display: 'block'
            }}>
              {card.icon}
            </div>
            
            <h3 style={{
              color: '#1e293b',
              fontSize: '1.4rem',
              fontWeight: '700',
              marginBottom: '15px',
              letterSpacing: '-0.01em'
            }}>
              {card.title}
            </h3>
            
            <p style={{
              color: '#64748b',
              fontSize: '1rem',
              lineHeight: '1.6',
              margin: 0
            }}>
              {card.description}
            </p>

            {/* Gradient overlay on hover */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: `linear-gradient(135deg, ${card.color}20 0%, transparent 100%)`,
              opacity: 0,
              transition: 'opacity 0.3s ease',
              pointerEvents: 'none'
            }}></div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '20px',
        padding: '40px',
        marginTop: '40px',
        textAlign: 'center',
        color: 'white',
        maxWidth: '600px',
        width: '100%',
        boxShadow: '0 20px 40px rgba(102, 126, 234, 0.3)'
      }}>
        <h2 style={{
          fontSize: '2rem',
          fontWeight: '700',
          marginBottom: '15px'
        }}>
          Ready to Get Started?
        </h2>
        <p style={{
          fontSize: '1.1rem',
          opacity: 0.9,
          marginBottom: '30px',
          lineHeight: '1.6'
        }}>
          Let's build something amazing together. Get in touch and let's discuss your project.
        </p>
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
          Contact Us Today
        </button>
      </div>
    </div>
  );
}

export default About;
