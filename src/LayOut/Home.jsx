import React from 'react'

function Home() {
    const projectList = [
        {
            title: 'Jai Hind Store',
            description: 'An NCC accessories e-commerce website built with React and Firebase for seamless shopping experience.',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400',
            tech: ['React', 'Firebase'],
            github: 'https://github.com/luckysinghnegi/JaiHindStore',
            demo: 'https://jaihindstore-daa10.web.app/'
        },
        {
            title: 'MERN ThinkBook',
            description: 'A note-taking website built with MERN stack for learning and productivity, deployed on Render.',
            image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400',
            tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Render'],
            github: 'https://github.com/luckysinghnegi/MERN_ThinkBook',
            demo: 'https://mern-thinkbook-kxig.onrender.com/'
        },
        {
            title: 'Pookeee Dating App',
            description: 'A dating website interface built during internship at Techlyverse using HTML, CSS, JS, and Firebase.',
            image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400',
            tech: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
            github: 'https://github.com/luckysinghnegi',
            demo: 'https://pookeee-app.web.app/'
        }
    ]
    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-5">
            <div className="max-w-4xl w-full text-center">
                {/* Hero Section */}
                <div className="mb-16">
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-5">
                        Hi, I'm <span className="text-blue-500">Lucky Singh</span>
                    </h1>

                    <h2 className="text-2xl lg:text-3xl font-normal text-gray-500 mb-8">
                        Full Stack Developer & UI/UX Designer
                    </h2>

                    <p className="text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto mb-10">
                        I create beautiful, functional, and user-centered digital experiences.
                        Passionate about clean code, modern design, and building products that make a difference.
                    </p>

                    <div className="flex gap-5 justify-center flex-wrap">
                        <button
                            className="px-8 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors duration-200"
                            onClick={() => window.open('https://jaihindstore-daa10.web.app/', '_blank')}
                        >
                            View My Work
                        </button>

                        <button className="px-8 py-3 bg-transparent border-2 border-blue-500 text-blue-500 font-semibold rounded-lg hover:bg-blue-500 hover:text-white transition-colors duration-200">
                            Download CV
                        </button>
                    </div>
                </div>

                {/* Skills Section */}
                <div className="bg-blue-50 rounded-xl p-10 mb-10">
                    <h3 className="text-3xl font-bold text-gray-900 mb-10">
                        What I Do
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                            <div key={index} className="text-center p-5">
                                <div className="text-6xl mb-4">
                                    {skill.icon}
                                </div>
                                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                                    {skill.title}
                                </h4>
                                <p className="text-gray-600 leading-relaxed">
                                    {skill.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-16">
                    {[
                        { number: '3+', label: 'Projects Completed' },
                        { number: '1+', label: 'Years Experience' },
                        { number: '100%', label: 'Client Satisfaction' }
                    ].map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="text-4xl font-bold text-blue-500 mb-2">
                                {stat.number}
                            </div>
                            <div className="text-sm text-gray-500">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Projects Section */}
                <div className="w-full p-5">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">My Projects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projectList.map((project, index) => (
                            <div key={index} className="bg-gray-50 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                                <img src={project.image} alt={project.title} className="w-full h-48 object-cover rounded-md mb-4" />
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                                <p className="text-gray-700 mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded">{tech}</span>
                                    ))}
                                </div>
                                <div className="flex gap-4">
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">GitHub</a>
                                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Live Demo</a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home