import React from 'react';
import { useNavigate } from 'react-router-dom';

function About() {

  return (
    <div style={{
      minHeight: '100vh',
      background: '#ffffff',
      padding: '60px 20px'
    }}>
      <div style={{
        maxWidth: '1000px',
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
            About Me
          </h1>
          <p style={{
            fontSize: '1.2rem',
            color: '#6b7280',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            I'm a passionate frontend developer who loves creating beautiful and functional web experiences
          </p>
        </div>

        {/* Main Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '40px',
          marginBottom: '60px'
        }}>
          {/* About Text */}
          <div>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              color: '#1a1a1a',
              marginBottom: '20px'
            }}>
              My Story
            </h2>
            <p style={{
              color: '#4b5563',
              lineHeight: '1.7',
              marginBottom: '20px'
            }}>
              I'm a dedicated frontend developer with a passion for creating user-friendly and visually appealing web applications.
              I specialize in building responsive websites and interactive user interfaces using modern web technologies.
            </p>
            <p style={{
              color: '#4b5563',
              lineHeight: '1.7',
              marginBottom: '20px'
            }}>
              My journey in web development started with HTML, CSS, and JavaScript, and I've since expanded my skills to include
              React for building dynamic single-page applications. I'm also proficient with Git and GitHub for version control
              and Firebase for backend services and hosting.
            </p>
            <p style={{
              color: '#4b5563',
              lineHeight: '1.7'
            }}>
              I believe in writing clean, maintainable code and staying up-to-date with the latest frontend technologies and best practices.
              I'm always excited to learn new things and take on challenging projects that help me grow as a developer.
            </p>
          </div>

          {/* Skills */}
          <div>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              color: '#1a1a1a',
              marginBottom: '20px'
            }}>
              Skills & Technologies
            </h2>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}>
              {[
                { category: 'Frontend', skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Responsive Design'] },
                { category: 'Tools & Version Control', skills: ['Git', 'GitHub', 'VS Code', 'Chrome DevTools'] },
                { category: 'Backend & Services', skills: ['Firebase', 'Firebase Hosting', 'Firebase Auth', 'Firestore'] }
              ].map((skillGroup, index) => (
                <div key={index}>
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '10px'
                  }}>
                    {skillGroup.category}
                  </h3>
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px'
                  }}>
                    {skillGroup.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} style={{
                        background: '#f3f4f6',
                        color: '#374151',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        fontSize: '0.9rem',
                        fontWeight: '500'
                      }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div style={{
          marginBottom: '60px'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            color: '#1a1a1a',
            marginBottom: '30px',
            textAlign: 'center'
          }}>
            Experience
          </h2>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '30px'
          }}>
            {[
              {
                title: 'Web Developer Intern',
                company: 'Techlyvers',
                period: '19th May 2025 - 19th July 2025',
                description: 'Developed web applications using HTML, CSS, JavaScript, and Firebase. Collaborated with team members, implemented responsive designs, and gained hands-on experience with modern web development practices.'
              }
            ].map((job, index) => (
              <div key={index} style={{
                display: 'flex',
                gap: '20px',
                padding: '20px',
                background: '#f8fafc',
                borderRadius: '8px',
                borderLeft: '4px solid #3b82f6'
              }}>
                <div style={{
                  minWidth: '120px',
                  textAlign: 'right'
                }}>
                  <div style={{
                    color: '#6b7280',
                    fontSize: '0.9rem'
                  }}>
                    {job.period}
                  </div>
                </div>
                <div style={{
                  flex: 1
                }}>
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: '#1a1a1a',
                    marginBottom: '5px'
                  }}>
                    {job.title}
                  </h3>
                  <div style={{
                    color: '#3b82f6',
                    fontWeight: '500',
                    marginBottom: '10px'
                  }}>
                    {job.company}
                  </div>
                  <p style={{
                    color: '#4b5563',
                    lineHeight: '1.6'
                  }}>
                    {job.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What I Do Section */}
        <div style={{
          background: '#f8fafc',
          borderRadius: '12px',
          padding: '40px',
          marginBottom: '60px'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            color: '#1a1a1a',
            marginBottom: '30px',
            textAlign: 'center'
          }}>
            What I Do
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '30px'
          }}>
            {[
              {
                icon: '💻',
                title: 'Frontend Development',
                description: 'Building responsive and interactive user interfaces using HTML, CSS, and JavaScript. Creating modern web applications with React.js.'
              },
              {
                icon: '🎨',
                title: 'UI/UX Design',
                description: 'Designing user-friendly interfaces with focus on responsive design, accessibility, and modern design principles.'
              },
              {
                icon: '🔧',
                title: 'Version Control',
                description: 'Managing code with Git and GitHub, collaborating with teams, and maintaining clean project repositories.'
              },
              {
                icon: '☁️',
                title: 'Backend Integration',
                description: 'Integrating Firebase services for authentication, database management, and hosting web applications.'
              }
            ].map((service, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '20px'
              }}>
                <div style={{
                  fontSize: '2.5rem',
                  marginBottom: '15px'
                }}>
                  {service.icon}
                </div>
                <h3 style={{
                  fontSize: '1.2rem',
                  fontWeight: '600',
                  color: '#1a1a1a',
                  marginBottom: '10px'
                }}>
                  {service.title}
                </h3>
                <p style={{
                  color: '#6b7280',
                  lineHeight: '1.5'
                }}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div style={{
          textAlign: 'center',
          background: '#f8fafc',
          padding: '40px',
          borderRadius: '12px'
        }}>
          <h3 style={{
            fontSize: '1.3rem',
            fontWeight: '600',
            color: '#1a1a1a',
            marginBottom: '15px'
          }}>
            Interested in working together?
          </h3>
          <p style={{
            color: '#6b7280',
            marginBottom: '25px',
            lineHeight: '1.6'
          }}>
            Let's discuss your project and see how I can help bring your ideas to life with modern frontend technologies.
          </p>
          <button style={{
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '6px',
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
        </div>
      </div>
    </div>
  );
}

export default About;
