import React from 'react'

function Home() {
    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            position: 'relative',
            overflow: 'hidden',
            width: '100%'
        }}>
            {/* Animated background elements */}
            <div style={{
                position: 'absolute',
                top: '10%',
                left: '10%',
                width: '200px',
                height: '200px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                animation: 'float 6s ease-in-out infinite',
                zIndex: 1
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '20%',
                right: '15%',
                width: '150px',
                height: '150px',
                background: 'rgba(255, 255, 255, 0.08)',
                borderRadius: '50%',
                animation: 'float 8s ease-in-out infinite reverse',
                zIndex: 1
            }}></div>

            {/* Main content */}
            <div style={{
                textAlign: 'center',
                zIndex: 2,
                maxWidth: '1200px',
                width: '100%'
            }}>
                {/* Hero section */}
                <div style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '24px',
                    padding: '60px 40px',
                    marginBottom: '40px',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
                    transform: 'translateY(0)',
                    transition: 'transform 0.3s ease',
                    cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'translateY(-10px)'}
                onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
                    
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        fontWeight: '800',
                        color: '#ffffff',
                        marginBottom: '20px',
                        textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
                        letterSpacing: '-0.02em'
                    }}>
                        Welcome to the Future
                    </h1>
                    
                    <p style={{
                        fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                        color: 'rgba(255, 255, 255, 0.9)',
                        lineHeight: '1.6',
                        marginBottom: '30px',
                        maxWidth: '600px',
                        margin: '0 auto 30px auto'
                    }}>
                        Experience the next generation of web development with our cutting-edge React application. 
                        Built with modern technologies and beautiful design principles.
                    </p>

                    <div style={{
                        display: 'flex',
                        gap: '20px',
                        justifyContent: 'center',
                        flexWrap: 'wrap'
                    }}>
                        <button style={{
                            background: 'linear-gradient(45deg, #ff6b6b, #ee5a24)',
                            color: 'white',
                            border: 'none',
                            padding: '15px 30px',
                            borderRadius: '50px',
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 8px 25px rgba(255, 107, 107, 0.3)',
                            transform: 'translateY(0)'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-3px)';
                            e.target.style.boxShadow = '0 12px 35px rgba(255, 107, 107, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 8px 25px rgba(255, 107, 107, 0.3)';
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
                            transition: 'all 0.3s ease',
                            backdropFilter: 'blur(10px)'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                            e.target.style.borderColor = 'rgba(255, 255, 255, 0.5)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                        }}>
                            Learn More
                        </button>
                    </div>
                </div>

                {/* Features section */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '30px',
                    marginTop: '40px'
                }}>
                    {[
                        { icon: '⚡', title: 'Lightning Fast', desc: 'Optimized for speed and performance' },
                        { icon: '🎨', title: 'Beautiful Design', desc: 'Modern UI with stunning visuals' },
                        { icon: '📱', title: 'Responsive', desc: 'Works perfectly on all devices' },
                        { icon: '🔒', title: 'Secure', desc: 'Built with security best practices' }
                    ].map((feature, index) => (
                        <div key={index} style={{
                            background: 'rgba(255, 255, 255, 0.08)',
                            backdropFilter: 'blur(15px)',
                            borderRadius: '20px',
                            padding: '30px',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            textAlign: 'center',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-8px) scale(1.02)';
                            e.target.style.background = 'rgba(255, 255, 255, 0.12)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0) scale(1)';
                            e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                        }}>
                            <div style={{
                                fontSize: '3rem',
                                marginBottom: '15px'
                            }}>
                                {feature.icon}
                            </div>
                            <h3 style={{
                                color: '#ffffff',
                                fontSize: '1.3rem',
                                fontWeight: '600',
                                marginBottom: '10px'
                            }}>
                                {feature.title}
                            </h3>
                            <p style={{
                                color: 'rgba(255, 255, 255, 0.8)',
                                fontSize: '1rem',
                                lineHeight: '1.5'
                            }}>
                                {feature.desc}
                            </p>
                        </div>
                    ))}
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
    )
}

export default Home