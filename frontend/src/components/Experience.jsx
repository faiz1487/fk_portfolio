import React from 'react';
import { experience, education } from '../mock';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Work <span className="text-cyan-400">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Building scalable infrastructure and optimizing cloud deployments
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gray-800"></div>

          {experience.map((exp, index) => (
            <div key={exp.id} className={`relative mb-12 ${index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:text-right'}`}>
              {/* Timeline dot */}
              <div className="hidden md:block absolute left-1/2 top-8 transform -translate-x-1/2 w-4 h-4 bg-cyan-400 rounded-full border-4 border-gray-900 z-10"></div>

              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:ml-auto'}`}>
                <Card className="bg-gray-800 border-gray-700 hover:border-cyan-400 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={index % 2 !== 0 ? 'md:text-right md:ml-auto' : ''}>
                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                          {exp.title}
                        </h3>
                        <p className="text-cyan-400 font-medium">{exp.company}</p>
                        <div className="flex items-center text-gray-400 text-sm mt-2">
                          <Calendar className="w-4 h-4 mr-2" />
                          {exp.period}
                        </div>
                      </div>
                      <Briefcase className="w-8 h-8 text-cyan-400 flex-shrink-0" />
                    </div>

                    <ul className="space-y-3">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start text-gray-300 text-sm">
                          <span className="text-cyan-400 mr-3 mt-1 flex-shrink-0">▹</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>

        {/* Education Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">
            <span className="text-cyan-400">Education</span>
          </h3>
          {education.map((edu) => (
            <Card key={edu.id} className="bg-gray-800 border-gray-700 max-w-3xl mx-auto">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-cyan-400 p-3 rounded-lg">
                    <GraduationCap className="w-8 h-8 text-gray-900" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold text-white mb-2">{edu.degree}</h4>
                    <p className="text-cyan-400 text-lg mb-2">{edu.field}</p>
                    <p className="text-gray-400 mb-2">{edu.institution}</p>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      {edu.period}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
