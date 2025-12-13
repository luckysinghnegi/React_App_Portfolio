import React from 'react';
import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white py-20 px-5">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-5">
            About Me
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            I'm a passionate frontend developer who loves creating beautiful and functional web experiences
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          {/* About Text */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-5">
              My Story
            </h2>
            <p className="text-gray-700 leading-relaxed mb-5">
              I'm a dedicated frontend developer with a passion for creating user-friendly and visually appealing web applications.
              I specialize in building responsive websites and interactive user interfaces using modern web technologies.
            </p>
            <p className="text-gray-700 leading-relaxed mb-5">
              My journey in web development started with HTML, CSS, and JavaScript, and I've since expanded my skills to include
              React for building dynamic single-page applications, Node.js and Express.js for backend development, and MongoDB for database management.
              I'm proficient with Firebase for authentication and real-time services, and Git/GitHub for version control.
            </p>
            <p className="text-gray-700 leading-relaxed">
              I believe in writing clean, maintainable code and staying up-to-date with the latest frontend technologies and best practices.
              I'm always excited to learn new things and take on challenging projects that help me grow as a developer.
            </p>
          </div>

          {/* Skills */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-5">
              Skills & Technologies
            </h2>

            <div className="space-y-5">
              {[
                { category: 'Frontend', skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS'] },
                { category: 'Backend & Database', skills: ['Node.js', 'Express.js', 'MongoDB', 'Firebase'] },
                { category: 'Tools & Version Control', skills: ['Git', 'GitHub', 'VS Code', 'Chrome DevTools'] }
              ].map((skillGroup, index) => (
                <div key={index}>
                  <h3 className="text-lg font-semibold text-gray-700 mb-3">
                    {skillGroup.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-md text-sm font-medium">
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
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
            Experience
          </h2>

          <div className="space-y-5">
            {[
              {
                title: 'Web Developer Intern',
                company: 'Techlyvers',
                period: '19th May 2025 - 19th July 2025',
                description: 'Developed web applications using HTML, CSS, JavaScript, and Firebase. Collaborated with team members, implemented responsive designs, and gained hands-on experience with modern web development practices.'
              }
            ].map((job, index) => (
              <div key={index} className="flex gap-5 p-5 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <div className="min-w-fit">
                  <div className="text-gray-600 text-sm">
                    {job.period}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {job.title}
                  </h3>
                  <div className="text-blue-600 font-semibold mb-3">
                    {job.company}
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {job.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What I Do Section */}
        <div className="bg-blue-50 rounded-lg p-10 mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
            What I Do
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
              <div key={index} className="text-center p-5">
                <div className="text-5xl mb-3">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-blue-50 p-10 rounded-lg">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            Interested in working together?
          </h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Let's discuss your project and see how I can help bring your ideas to life with modern frontend technologies.
          </p>
          <button 
            className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors duration-200"
            onClick={() => navigate('/form')}
          >
            Get In Touch
          </button>
        </div>
      </div>
    </div>
  );
}

export default About;
