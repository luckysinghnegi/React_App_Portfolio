import React from 'react';
import { Link, NavLink } from 'react-router-dom';

function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
      color: '#ffffff',
      padding: '60px 20px 30px 20px',
      marginTop: 'auto',
      position: 'relative',
      overflow: 'hidden',
      width : '100%',
    }}>
      {/* Background decorative elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '10%',
        width: '100px',
        height: '100px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '50%'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '5%',
        width: '80px',
        height: '80px',
        background: 'rgba(255, 255, 255, 0.03)',
        borderRadius: '50%'
      }}></div>

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '40px',
        position: 'relative',
        zIndex: 2
      }}>
        
        {/* Brand Section */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              color: 'white',
              fontWeight: 'bold'
            }}>
              🚀
            </div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              margin: 0
            }}>
              MyApp
            </h3>
          </div>
          
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            lineHeight: '1.6',
            fontSize: '0.95rem',
            maxWidth: '300px'
          }}>
            Building the future of web development with modern technologies and beautiful design. 
            Let's create something amazing together.
          </p>

          <div style={{
            display: 'flex',
            gap: '15px'
          }}>
            {['📧', '🐦', '💼', '📱'].map((icon, index) => (
              <div key={index} style={{
                width: '40px',
                height: '40px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                e.target.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                e.target.style.transform = 'translateY(0)';
              }}>
                {icon}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
          <h4 style={{
            fontSize: '1.2rem',
            fontWeight: '700',
            color: '#ffffff',
            marginBottom: '10px'
          }}>
            Quick Links
          </h4>
          
          <nav style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About Us' },
              { to: '/contact', label: 'Services' },
              { to: '/github', label: 'Portfolio' }
            ].map((link, index) => (
              <NavLink
                key={index}
                to={link.to}
                style={({ isActive }) => ({
                  color: isActive ? '#667eea' : 'rgba(255, 255, 255, 0.8)',
                  textDecoration: 'none',
                  fontSize: '0.95rem',
                  fontWeight: '500',
                  transition: 'all 0.3s ease',
                  padding: '8px 0',
                  borderBottom: '1px solid transparent'
                })}
                onMouseEnter={(e) => {
                  e.target.style.color = '#667eea';
                  e.target.style.borderBottomColor = '#667eea';
                }}
                onMouseLeave={(e) => {
                  if (!e.target.classList.contains('active')) {
                    e.target.style.color = 'rgba(255, 255, 255, 0.8)';
                    e.target.style.borderBottomColor = 'transparent';
                  }
                }}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Services */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
          <h4 style={{
            fontSize: '1.2rem',
            fontWeight: '700',
            color: '#ffffff',
            marginBottom: '10px'
          }}>
            Services
          </h4>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            {[
              'Web Development',
              'Mobile Apps',
              'UI/UX Design',
              'Cloud Solutions',
              'Consulting'
            ].map((service, index) => (
              <div key={index} style={{
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '0.95rem',
                fontWeight: '500',
                padding: '8px 0',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                borderBottom: '1px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#667eea';
                e.target.style.borderBottomColor = '#667eea';
              }}
              onMouseLeave={(e) => {
                e.target.style.color = 'rgba(255, 255, 255, 0.8)';
                e.target.style.borderBottomColor = 'transparent';
              }}>
                {service}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
          <h4 style={{
            fontSize: '1.2rem',
            fontWeight: '700',
            color: '#ffffff',
            marginBottom: '10px'
          }}>
            Contact Info
          </h4>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '0.95rem'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(102, 126, 234, 0.2)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem'
              }}>
                📧
              </div>
              hello@myapp.com
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '0.95rem'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(102, 126, 234, 0.2)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem'
              }}>
                📱
              </div>
              +1 (555) 123-4567
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '0.95rem'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(102, 126, 234, 0.2)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem'
              }}>
                📍
              </div>
              San Francisco, CA
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        marginTop: '40px',
        paddingTop: '30px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 2
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <p style={{
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: '0.9rem',
            margin: 0
          }}>
            © 2025 MyApp. All rights reserved.
          </p>
          
          <div style={{
            display: 'flex',
            gap: '20px',
            flexWrap: 'wrap'
          }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item, index) => (
              <div key={index} style={{
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.color = '#667eea'}
              onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.7)'}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
