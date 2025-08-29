import React from 'react';
import { Link, NavLink } from 'react-router-dom';

function Footer() {
  return (
    <footer style={{
      background: '#1f2937',
      color: '#ffffff',
      padding: '40px 20px 20px 20px',
      marginTop: 'auto',
      width: '100%'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '40px'
        }}>
          
          {/* Brand Section */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '20px'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                background: '#3b82f6',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                color: 'white',
                fontWeight: 'bold'
              }}>
                LS
              </div>
              <h3 style={{
                fontSize: '1.3rem',
                fontWeight: '700',
                color: '#ffffff',
                margin: 0
              }}>
                Lucky Singh
              </h3>
            </div>
            
            <p style={{
              color: '#9ca3af',
              lineHeight: '1.6',
              fontSize: '0.95rem',
              marginBottom: '20px'
            }}>
              Full-stack developer passionate about creating meaningful digital experiences. 
              Let's build something amazing together.
            </p>

            <div style={{
              display: 'flex',
              gap: '15px'
            }}>
              {['📧', '🐦', '💼', '📱'].map((icon, index) => (
                <div key={index} style={{
                  width: '36px',
                  height: '36px',
                  background: '#374151',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#3b82f6';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#374151';
                  e.target.style.transform = 'translateY(0)';
                }}>
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontSize: '1.1rem',
              fontWeight: '600',
              color: '#ffffff',
              marginBottom: '20px'
            }}>
              Quick Links
            </h4>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About' },
                { to: '/contact', label: 'Services' },
                { to: '/github', label: 'Portfolio' }
              ].map((link, index) => (
                <NavLink
                  key={index}
                  to={link.to}
                  style={({ isActive }) => ({
                    color: isActive ? '#3b82f6' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: '500',
                    transition: 'color 0.2s ease'
                  })}
                  onMouseEnter={(e) => {
                    if (!e.target.classList.contains('active')) {
                      e.target.style.color = '#3b82f6';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!e.target.classList.contains('active')) {
                      e.target.style.color = '#9ca3af';
                    }
                  }}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              fontSize: '1.1rem',
              fontWeight: '600',
              color: '#ffffff',
              marginBottom: '20px'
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
                'UI/UX Design',
              ].map((service, index) => (
                <div key={index} style={{
                  color: '#9ca3af',
                  fontSize: '0.95rem',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = '#3b82f6'}
                onMouseLeave={(e) => e.target.style.color = '#9ca3af'}>
                  {service}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{
              fontSize: '1.1rem',
              fontWeight: '600',
              color: '#ffffff',
              marginBottom: '20px'
            }}>
              Contact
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
                color: '#9ca3af',
                fontSize: '0.95rem'
              }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  background: '#374151',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem'
                }}>
                  📧
                </div>
                singh.lucky.tech11@gmail.com
              </div>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                color: '#9ca3af',
                fontSize: '0.95rem'
              }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  background: '#374151',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem'
                }}>
                  📱
                </div>
                +91 7678455839
              </div>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                color: '#9ca3af',
                fontSize: '0.95rem'
              }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  background: '#374151',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem'
                }}>
                  📍
                </div>
                New Delhi, India
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid #374151',
          paddingTop: '20px',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px'
          }}>
            <p style={{
              color: '#9ca3af',
              fontSize: '0.9rem',
              margin: 0
            }}>
              © 2025 Your Name. All rights reserved.
            </p>
            
            <div style={{
              display: 'flex',
              gap: '20px',
              flexWrap: 'wrap'
            }}>
              {['Privacy Policy', 'Terms of Service'].map((item, index) => (
                <div key={index} style={{
                  color: '#9ca3af',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = '#3b82f6'}
                onMouseLeave={(e) => e.target.style.color = '#9ca3af'}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
