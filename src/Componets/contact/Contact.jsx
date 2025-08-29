import React from 'react';
import { useNavigate } from 'react-router-dom';

function Contact() {
  const navigate = useNavigate();
  const services = [
    {
      icon: '💻',
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies like React, Node.js, and more.',
      features: ['Responsive Design', 'SEO Optimization', 'Performance Focused', 'Modern Technologies']
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful, user-friendly interfaces designed with the user experience in mind.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems']
    },

  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: '#ffffff',
      padding: '60px 20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Header Section */}
        <div style={{
          textAlign: 'center',
          marginBottom: '60px'
        }}>
          <h1 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '700',
            color: '#1a1a1a',
            marginBottom: '20px'
          }}>
            Services I Offer
          </h1>
          <p style={{
            fontSize: '1.2rem',
            color: '#6b7280',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            I provide comprehensive development and design services to help bring your ideas to life
          </p>
        </div>

        {/* Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px',
          marginBottom: '60px'
        }}>
          {services.map((service, index) => (
            <div key={index} style={{
              background: '#f8fafc',
              borderRadius: '12px',
              padding: '30px',
              border: '1px solid #e5e7eb',
              transition: 'all 0.2s ease',
              cursor: 'pointer'
            }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-5px)';
                e.target.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}>

              <div style={{
                fontSize: '3rem',
                marginBottom: '20px',
                textAlign: 'center'
              }}>
                {service.icon}
              </div>

              <h3 style={{
                fontSize: '1.3rem',
                fontWeight: '600',
                color: '#1a1a1a',
                marginBottom: '15px',
                textAlign: 'center'
              }}>
                {service.title}
              </h3>

              <p style={{
                color: '#6b7280',
                lineHeight: '1.6',
                marginBottom: '20px',
                textAlign: 'center'
              }}>
                {service.description}
              </p>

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
                    color: '#4b5563',
                    fontSize: '0.9rem'
                  }}>
                    <div style={{
                      width: '6px',
                      height: '6px',
                      background: '#3b82f6',
                      borderRadius: '50%'
                    }}></div>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div style={{
          background: '#f8fafc',
          borderRadius: '12px',
          padding: '40px',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: '1.8rem',
            fontWeight: '600',
            color: '#1a1a1a',
            marginBottom: '20px'
          }}>
            Ready to Start Your Project?
          </h2>

          <p style={{
            color: '#6b7280',
            fontSize: '1.1rem',
            marginBottom: '30px',
            lineHeight: '1.6',
            maxWidth: '600px',
            margin: '0 auto 30px auto'
          }}>
            Let's discuss your project requirements and see how I can help bring your vision to life.
            I'm always excited to work on new and challenging projects.
          </p>

          <div style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button style={{
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
              onMouseEnter={(e) => e.target.style.background = '#2563eb'}
              onMouseLeave={(e) => e.target.style.background = '#3b82f6'}
              onClick={() => navigate('/form')}>
              Get In Touch
            </button>

            <button style={{
              background: 'transparent',
              color: '#3b82f6',
              border: '2px solid #3b82f6',
              padding: '15px 30px',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
              onMouseEnter={(e) => {
                e.target.style.background = '#3b82f6';
                e.target.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.color = '#3b82f6';
              }}>
              View Portfolio
            </button>
          </div>
        </div>

        {/* Contact Info */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px',
          marginTop: '60px'
        }}>
          <div style={{
            textAlign: 'center',
            padding: '20px'
          }}>
            <div style={{
              fontSize: '2rem',
              marginBottom: '15px'
            }}>
              📧
            </div>
            <h3 style={{
              fontSize: '1.1rem',
              fontWeight: '600',
              color: '#1a1a1a',
              marginBottom: '10px'
            }}>
              Email
            </h3>
            <p style={{
              color: '#6b7280'
            }}>
              hello@yourname.com
            </p>
          </div>

          <div style={{
            textAlign: 'center',
            padding: '20px'
          }}>
            <div style={{
              fontSize: '2rem',
              marginBottom: '15px'
            }}>
              📱
            </div>
            <h3 style={{
              fontSize: '1.1rem',
              fontWeight: '600',
              color: '#1a1a1a',
              marginBottom: '10px'
            }}>
              Phone
            </h3>
            <p style={{
              color: '#6b7280'
            }}>
              +1 (555) 123-4567
            </p>
          </div>

          <div style={{
            textAlign: 'center',
            padding: '20px'
          }}>
            <div style={{
              fontSize: '2rem',
              marginBottom: '15px'
            }}>
              📍
            </div>
            <h3 style={{
              fontSize: '1.1rem',
              fontWeight: '600',
              color: '#1a1a1a',
              marginBottom: '10px'
            }}>
              Location
            </h3>
            <p style={{
              color: '#6b7280'
            }}>
              San Francisco, CA
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
