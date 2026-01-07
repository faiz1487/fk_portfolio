import React from 'react';
import { Mail, Phone, MapPin, Briefcase, Calendar, GraduationCap } from 'lucide-react';
import { personalInfo, stats } from '../mock';
import { Card, CardContent } from './ui/card';

const About = () => {
  const iconMap = {
    briefcase: Briefcase,
    code: Briefcase,
    cloud: Briefcase,
    activity: Briefcase
  };

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            <span className="text-cyan-400">About</span> Me
          </h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto"></div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = iconMap[stat.icon];
            return (
              <Card key={index} className="bg-gray-800 border-gray-700 hover:border-cyan-400 transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <Icon className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Column - Image & Info */}
          <div>
            <div className="relative mb-8 group">
              <div className="absolute inset-0 bg-cyan-400 rounded-lg transform rotate-3 group-hover:rotate-6 transition-transform"></div>
              <img
                src={personalInfo.image}
                alt={personalInfo.name}
                className="relative rounded-lg shadow-xl w-full object-cover aspect-square"
              />
            </div>

            {/* Quick Info Cards */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 bg-gray-800 p-4 rounded-lg hover:bg-gray-750 transition-colors">
                <Mail className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <a href={`mailto:${personalInfo.email}`} className="text-gray-300 hover:text-cyan-400 transition-colors">
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center space-x-3 bg-gray-800 p-4 rounded-lg hover:bg-gray-750 transition-colors">
                <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <a href={`tel:${personalInfo.phone}`} className="text-gray-300 hover:text-cyan-400 transition-colors">
                  {personalInfo.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3 bg-gray-800 p-4 rounded-lg">
                <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <span className="text-gray-300">{personalInfo.city}</span>
              </div>
            </div>
          </div>

          {/* Right Column - Bio & Details */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-4">
              {personalInfo.title} & <span className="text-cyan-400">Cloud Architect</span>
            </h3>
            
            <p className="text-gray-400 leading-relaxed mb-6">
              {personalInfo.bio}
            </p>

            <p className="text-gray-400 leading-relaxed mb-8">
              {personalInfo.tagline}
            </p>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-start space-x-3">
                <Calendar className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-gray-500 text-sm">Birthday</div>
                  <div className="text-white">{personalInfo.birthday}</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <GraduationCap className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-gray-500 text-sm">Degree</div>
                  <div className="text-white">{personalInfo.degree}</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Briefcase className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-gray-500 text-sm">Freelance</div>
                  <div className="text-white">{personalInfo.freelance}</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Calendar className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-gray-500 text-sm">Age</div>
                  <div className="text-white">{personalInfo.age}</div>
                </div>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-block px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-gray-900 font-semibold rounded-lg transition-all duration-200 hover:scale-105"
            >
              Hire Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
