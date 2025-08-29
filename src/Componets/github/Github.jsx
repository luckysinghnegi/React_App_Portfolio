import React from 'react'
import { useEffect, useState } from 'react'

function Github() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://api.github.com/users/luckysinghnegi')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }
                return response.json();
            })
            .then((data) => {
                setData(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div style={{
                minHeight: '100vh',
                background: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px'
            }}>
                <div style={{
                    textAlign: 'center',
                    color: '#6b7280'
                }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        border: '3px solid #e5e7eb',
                        borderTop: '3px solid #3b82f6',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite',
                        margin: '0 auto 20px auto'
                    }}></div>
                    <p style={{ fontSize: '1.1rem', margin: 0 }}>Loading portfolio...</p>
                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{
                minHeight: '100vh',
                background: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px'
            }}>
                <div style={{
                    textAlign: 'center',
                    color: '#6b7280'
                }}>
                    <div style={{ fontSize: '3rem', marginBottom: '20px' }}>⚠️</div>
                    <h2 style={{ marginBottom: '15px', color: '#1a1a1a' }}>Oops! Something went wrong</h2>
                    <p style={{ opacity: 0.8 }}>{error}</p>
                </div>
            </div>
        );
    }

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
                        My Portfolio
                    </h1>
                    <p style={{
                        fontSize: '1.2rem',
                        color: '#6b7280',
                        maxWidth: '600px',
                        margin: '0 auto',
                        lineHeight: '1.6'
                    }}>
                        A showcase of my projects and contributions to the developer community
                    </p>
                </div>

                {/* Profile Card */}
                <div style={{
                    background: '#f8fafc',
                    borderRadius: '12px',
                    padding: '40px',
                    marginBottom: '60px',
                    textAlign: 'center',
                    border: '1px solid #e5e7eb'
                }}>
                    <img 
                        src={data.avatar_url} 
                        alt={`${data.name || data.login}'s avatar`}
                        style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '50%',
                            border: '4px solid #3b82f6',
                            marginBottom: '20px'
                        }}
                    />
                    <h2 style={{
                        fontSize: '1.8rem',
                        fontWeight: '600',
                        color: '#1a1a1a',
                        marginBottom: '10px'
                    }}>
                        {data.name || data.login}
                    </h2>
                    <p style={{
                        color: '#6b7280',
                        fontSize: '1.1rem',
                        marginBottom: '20px'
                    }}>
                        @{data.login}
                    </p>
                    {data.bio && (
                        <p style={{
                            color: '#4b5563',
                            lineHeight: '1.6',
                            maxWidth: '500px',
                            margin: '0 auto 30px auto'
                        }}>
                            {data.bio}
                        </p>
                    )}

                    {/* Stats */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                        gap: '20px',
                        maxWidth: '400px',
                        margin: '0 auto'
                    }}>
                        {[
                            { number: data.public_repos, label: 'Repositories' },
                            { number: data.followers, label: 'Followers' },
                            { number: data.following, label: 'Following' }
                        ].map((stat, index) => (
                            <div key={index} style={{
                                textAlign: 'center'
                            }}>
                                <div style={{
                                    fontSize: '1.8rem',
                                    fontWeight: '700',
                                    color: '#3b82f6',
                                    marginBottom: '5px'
                                }}>
                                    {stat.number}
                                </div>
                                <div style={{
                                    color: '#6b7280',
                                    fontSize: '0.9rem'
                                }}>
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Projects Section */}
                <div style={{
                    marginBottom: '60px'
                }}>
                    <h2 style={{
                        fontSize: '1.8rem',
                        fontWeight: '600',
                        color: '#1a1a1a',
                        marginBottom: '30px',
                        textAlign: 'center'
                    }}>
                        Featured Projects
                    </h2>
                    
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '30px'
                    }}>
                        {[
                            {
                                title: 'E-Commerce Platform',
                                description: 'A full-stack e-commerce application built with React, Node.js, and MongoDB.',
                                tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
                                link: '#'
                            },
                            {
                                title: 'Task Management App',
                                description: 'A collaborative task management tool with real-time updates and team features.',
                                tech: ['React', 'Firebase', 'Material-UI', 'Redux'],
                                link: '#'
                            },
                            {
                                title: 'Weather Dashboard',
                                description: 'A beautiful weather application with location-based forecasts and interactive maps.',
                                tech: ['React', 'OpenWeather API', 'Chart.js', 'CSS3'],
                                link: '#'
                            }
                        ].map((project, index) => (
                            <div key={index} style={{
                                background: '#ffffff',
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
                                <h3 style={{
                                    fontSize: '1.3rem',
                                    fontWeight: '600',
                                    color: '#1a1a1a',
                                    marginBottom: '15px'
                                }}>
                                    {project.title}
                                </h3>
                                <p style={{
                                    color: '#6b7280',
                                    lineHeight: '1.6',
                                    marginBottom: '20px'
                                }}>
                                    {project.description}
                                </p>
                                <div style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '8px',
                                    marginBottom: '20px'
                                }}>
                                    {project.tech.map((tech, techIndex) => (
                                        <span key={techIndex} style={{
                                            background: '#f3f4f6',
                                            color: '#374151',
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            fontSize: '0.8rem',
                                            fontWeight: '500'
                                        }}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <a 
                                    href={project.link}
                                    style={{
                                        color: '#3b82f6',
                                        textDecoration: 'none',
                                        fontWeight: '600',
                                        fontSize: '0.9rem'
                                    }}
                                    onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                                    onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                                >
                                    View Project →
                                </a>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Call to Action */}
                <div style={{
                    background: '#f8fafc',
                    borderRadius: '12px',
                    padding: '40px',
                    textAlign: 'center',
                    border: '1px solid #e5e7eb'
                }}>
                    <h3 style={{
                        fontSize: '1.5rem',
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
                        Let's discuss your project and see how I can help bring your ideas to life.
                    </p>
                    <div style={{
                        display: 'flex',
                        gap: '15px',
                        justifyContent: 'center',
                        flexWrap: 'wrap'
                    }}>
                        <a 
                            href={data.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                background: '#3b82f6',
                                color: 'white',
                                padding: '12px 24px',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                fontWeight: '600',
                                fontSize: '0.95rem',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.background = '#2563eb'}
                            onMouseLeave={(e) => e.target.style.background = '#3b82f6'}
                        >
                            View GitHub Profile
                        </a>
                        <button style={{
                            background: 'transparent',
                            color: '#3b82f6',
                            border: '2px solid #3b82f6',
                            padding: '12px 24px',
                            borderRadius: '8px',
                            fontSize: '0.95rem',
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
                            Get In Touch
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Github;
