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
    <div className="min-h-screen bg-white py-20 px-5">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-5">
            Services I Offer
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            I provide comprehensive development and design services to help bring your ideas to life
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-blue-50 rounded-lg p-8 border border-gray-200 hover:shadow-lg hover:translate-y-[-5px] transition-all duration-200 cursor-pointer"
            >
              <div className="text-5xl text-center mb-5">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold text-gray-900 text-center mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-relaxed text-center mb-5">
                {service.description}
              </p>

              <div className="space-y-3">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-3 text-gray-700 text-sm">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="bg-blue-50 rounded-lg p-10 text-center mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 mb-5">
            Ready to Start Your Project?
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Let's discuss your project requirements and see how I can help bring your vision to life.
            I'm always excited to work on new and challenging projects.
          </p>

          <div className="flex gap-5 justify-center flex-wrap">
            <button 
              className="px-8 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors duration-200"
              onClick={() => navigate('/form')}
            >
              Get In Touch
            </button>

            <button className="px-8 py-3 border-2 border-blue-500 text-blue-500 font-semibold rounded-lg hover:bg-blue-500 hover:text-white transition-colors duration-200">
              View Portfolio
            </button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: '📧', title: 'Email', text: 'singh.lucky.tech11@gmail.com' },
            { icon: '📱', title: 'Phone', text: '+91 7678455839' },
            { icon: '📍', title: 'Location', text: 'New Delhi, India' }
          ].map((info, index) => (
            <div key={index} className="text-center p-5">
              <div className="text-4xl mb-4">
                {info.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {info.title}
              </h3>
              <p className="text-gray-600">
                {info.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Contact;
