import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalInfo } from '../mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="font-mono text-2xl font-bold text-cyan-400 mb-4">{'<FK />'}</div>
            <p className="text-gray-400 text-sm leading-relaxed">
              DevOps Engineer specializing in cloud infrastructure automation and building scalable, reliable systems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <nav className="space-y-2">
              <a href="#home" className="block text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                Home
              </a>
              <a href="#about" className="block text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                About
              </a>
              <a href="#experience" className="block text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                Experience
              </a>
              <a href="#projects" className="block text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                Projects
              </a>
              <a href="#contact" className="block text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                Contact
              </a>
            </nav>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4 mb-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-lg text-gray-400 hover:text-cyan-400 hover:bg-gray-700 transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-3 rounded-lg text-gray-400 hover:text-cyan-400 hover:bg-gray-700 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="bg-gray-800 p-3 rounded-lg text-gray-400 hover:text-cyan-400 hover:bg-gray-700 transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <p className="text-gray-400 text-sm">
              <a href={`mailto:${personalInfo.email}`} className="hover:text-cyan-400 transition-colors">
                {personalInfo.email}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm flex items-center justify-center">
            © {currentYear} <span className="mx-2 text-cyan-400 font-semibold">{personalInfo.name}</span> | 
            Made with <Heart className="w-4 h-4 mx-2 text-red-500 fill-current" /> and passion for DevOps
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
