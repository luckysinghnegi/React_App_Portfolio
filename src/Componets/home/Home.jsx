import React from 'react'

function Home() {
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
                maxWidth: '1000px',
                width: '100%',
                textAlign: 'center'
            }}>
                {/* Hero Section */}
                <div style={{
                    marginBottom: '60px'
                }}>
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        fontWeight: '700',
                        color: '#1a1a1a',
                        marginBottom: '20px',
                        lineHeight: '1.2'
                    }}>
                        Hi, I'm <span style={{ color: '#3b82f6' }}>Lucky Singh</span>
                    </h1>

                    <h2 style={{
                        fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                        fontWeight: '400',
                        color: '#6b7280',
                        marginBottom: '30px',
                        lineHeight: '1.4'
                    }}>
                        Full Stack Developer & UI/UX Designer
                    </h2>

                    <p style={{
                        fontSize: '1.1rem',
                        color: '#4b5563',
                        lineHeight: '1.6',
                        maxWidth: '600px',
                        margin: '0 auto 40px auto'
                    }}>
                        I create beautiful, functional, and user-centered digital experiences.
                        Passionate about clean code, modern design, and building products that make a difference.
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
                        onClick={() => window.open('https://pookeee-app.web.app/', '_blank')}
                        >
                            View My Work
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
                                {console.log( e.target.style.background)}
                                e.target.style.background = 'transparent';
                                e.target.style.color = '#3b82f6';
                            }}>
                            Download CV
                        </button>
                    </div>
                </div>

                {/* Skills Section */}
                <div style={{
                    background: '#f8fafc',
                    borderRadius: '12px',
                    padding: '40px',
                    marginBottom: '40px'
                }}>
                    <h3 style={{
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        color: '#1a1a1a',
                        marginBottom: '30px'
                    }}>
                        What I Do
                    </h3>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '30px'
                    }}>
                        {[
                            {
                                icon: '💻',
                                title: 'Web Development',
                                desc: 'Building responsive websites and web applications using modern technologies.'
                            },

                            {
                                icon: '🎨',
                                title: 'UI/UX Design',
                                desc: 'Designing user-friendly interfaces and seamless user experiences.'
                            }
                        ].map((skill, index) => (
                            <div key={index} style={{
                                textAlign: 'center',
                                padding: '20px'
                            }}>
                                <div style={{
                                    fontSize: '2.5rem',
                                    marginBottom: '15px'
                                }}>
                                    {skill.icon}
                                </div>
                                <h4 style={{
                                    fontSize: '1.2rem',
                                    fontWeight: '600',
                                    color: '#1a1a1a',
                                    marginBottom: '10px'
                                }}>
                                    {skill.title}
                                </h4>
                                <p style={{
                                    color: '#6b7280',
                                    lineHeight: '1.5'
                                }}>
                                    {skill.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Stats */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '30px',
                    maxWidth: '600px',
                    margin: '0 auto'
                }}>
                    {[
                        { number: '3+', label: 'Projects Completed' },
                        { number: '1+', label: 'Years Experience' },
                        { number: '100%', label: 'Client Satisfaction' }
                    ].map((stat, index) => (
                        <div key={index} style={{
                            textAlign: 'center'
                        }}>
                            <div style={{
                                fontSize: '2rem',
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
        </div>
    )
}

export default Home