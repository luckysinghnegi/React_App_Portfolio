import React from 'react';
import { NavLink } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-10 px-5 mt-auto w-full">
      <div className="max-w-5xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center text-white font-bold">
                LS
              </div>
              <h3 className="text-xl font-bold text-white">
                Lucky Singh
              </h3>
            </div>
            
            <p className="text-gray-400 leading-relaxed text-sm mb-5">
              Full-stack developer passionate about creating meaningful digital experiences. 
              Let's build something amazing together.
            </p>

            <div className="flex gap-3">
              {['📧', '🐦', '💼', '📱'].map((icon, index) => (
                <div 
                  key={index} 
                  className="w-9 h-9 bg-gray-700 rounded-lg flex items-center justify-center text-lg cursor-pointer hover:bg-blue-500 hover:-translate-y-0.5 transition-all duration-200"
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-5">
              Quick Links
            </h4>
            
            <div className="flex flex-col gap-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About' },
                { to: '/contact', label: 'Services' },
                { to: '/github', label: 'Portfolio' }
              ].map((link, index) => (
                <NavLink
                  key={index}
                  to={link.to}
                  className={({ isActive }) => 
                    isActive 
                      ? 'text-blue-400 text-sm font-medium transition-colors' 
                      : 'text-gray-400 hover:text-blue-400 text-sm font-medium transition-colors'
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-5">
              Services
            </h4>
            
            <div className="flex flex-col gap-3">
              {[
                'Web Development',
                'UI/UX Design',
              ].map((service, index) => (
                <div 
                  key={index} 
                  className="text-gray-400 text-sm font-medium cursor-pointer hover:text-blue-400 transition-colors"
                >
                  {service}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-5">
              Contact
            </h4>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <div className="w-6 h-6 bg-gray-700 rounded flex items-center justify-center text-xs">
                  📧
                </div>
                singh.lucky.tech11@gmail.com
              </div>
              
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <div className="w-6 h-6 bg-gray-700 rounded flex items-center justify-center text-xs">
                  📱
                </div>
                +91 7678455839
              </div>
              
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <div className="w-6 h-6 bg-gray-700 rounded flex items-center justify-center text-xs">
                  📍
                </div>
                New Delhi, India
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-5 text-center">
          <div className="flex justify-between items-center flex-wrap gap-5">
            <p className="text-gray-400 text-sm">
              © 2025 Your Name. All rights reserved.
            </p>
            
            <div className="flex gap-5 flex-wrap">
              {['Privacy Policy', 'Terms of Service'].map((item, index) => (
                <div 
                  key={index} 
                  className="text-gray-400 text-sm cursor-pointer hover:text-blue-400 transition-colors"
                >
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
