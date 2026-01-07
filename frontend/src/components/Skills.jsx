import React from 'react';
import { skills } from '../mock';
import { Card, CardContent } from './ui/card';

const Skills = () => {
  const categories = {
    cloud: { name: 'Cloud & Infrastructure', color: 'cyan' },
    devops: { name: 'DevOps & CI/CD', color: 'blue' },
    containers: { name: 'Containers & Orchestration', color: 'purple' },
    automation: { name: 'Automation & IaC', color: 'green' },
    system: { name: 'System Administration', color: 'yellow' },
    tools: { name: 'Tools & Version Control', color: 'red' }
  };

  const groupedSkills = skills.reduce((acc, skill) => {
    const category = skill.category;
    if (!acc[category]) acc[category] = [];
    acc[category].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" className="py-20 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Expertise across cloud platforms, automation tools, and modern DevOps practices
          </p>
        </div>

        {/* Skills Grid */}
        <div className="space-y-12">
          {Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <div key={category}>
              <h3 className="text-xl font-semibold text-cyan-400 mb-6 flex items-center">
                <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></span>
                {categories[category]?.name || category}
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {categorySkills.map((skill) => (
                  <Card key={skill.name} className="bg-gray-900 border-gray-800 hover:border-cyan-400 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-white font-medium">{skill.name}</span>
                        <span className="text-cyan-400 font-mono text-sm">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white mb-6">Certifications & Learning</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="px-6 py-3 bg-gray-900 border border-gray-800 rounded-lg text-gray-300">
              AWS Cloud Practitioner (In Progress)
            </div>
            <div className="px-6 py-3 bg-gray-900 border border-gray-800 rounded-lg text-gray-300">
              Linux System Administration
            </div>
            <div className="px-6 py-3 bg-gray-900 border border-gray-800 rounded-lg text-gray-300">
              Docker & Kubernetes Fundamentals
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
