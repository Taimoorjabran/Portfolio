import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faScrewdriverWrench } from '@fortawesome/free-solid-svg-icons';
import { ADDITIONAL_SKILLS, SKILL_GROUPS, SKILL_RADAR } from '@/app/constants';
import Backdrop from '@/components/ui/Backdrop';
import SectionHeading from '@/components/site/SectionHeading';



const SkillsSection: React.FC = () => {
  const skillChartRef = useRef<HTMLDivElement>(null);

  // Initialize chart
  useEffect(() => {
    if (skillChartRef.current) {
      const chart = echarts.init(skillChartRef.current);
      const option = {
        animation: false,
        radar: {
          indicator: SKILL_RADAR.map((s) => ({ name: s.name, max: 100 })),
          radius: '70%',
          splitNumber: 5,
          axisName: {
            color: '#333',
            fontSize: 14,
            fontWeight: 500
          }
        },
        series: [{
          type: 'radar',
          data: [{
            value: SKILL_RADAR.map((s) => s.level),
            name: 'Skills',
            areaStyle: {
              color: 'rgba(59, 130, 246, 0.6)'
            },
            lineStyle: {
              color: 'rgba(59, 130, 246, 0.8)',
              width: 2
            },
            itemStyle: {
              color: '#3b82f6'
            }
          }]
        }]
      };
      chart.setOption(option);
      const handleResize = () => {
        chart.resize();
      };
      window.addEventListener('resize', handleResize);
      return () => {
        chart.dispose();
        window.removeEventListener('resize', handleResize);
      };
    }
  }, []);

  return (
    <section id="skills" className="py-20 relative isolate overflow-hidden">
      <Backdrop variant="mesh" />
      <div className="container mx-auto px-6">
        <SectionHeading eyebrow="Capabilities" title="Technical" accent="skills" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div ref={skillChartRef} className="w-full h-96 lg:sticky lg:top-24"></div>
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title}>
                  <h3 className="text-xl font-semibold mb-6 text-gray-800 flex items-center">
                    <FontAwesomeIcon icon={group.icon} className="text-blue-600 mr-3" />
                    {group.title}
                  </h3>
                  <ul className="space-y-4">
                    {group.skills.map((skill) => (
                      <li key={skill.name}>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-700">{skill.name}</span>
                          <span className="text-gray-500">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-12">
              <h3 className="text-xl font-semibold mb-6 text-gray-800 flex items-center">
                <FontAwesomeIcon icon={faScrewdriverWrench} className="text-blue-600 mr-3" />
                Additional Skills
              </h3>
              <div className="flex flex-wrap gap-4">
                {ADDITIONAL_SKILLS.map((skill, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-md px-4 py-3 flex items-center space-x-2"
                  >
                    <FontAwesomeIcon icon={skill.icon} className="text-blue-600" />
                    <span className="text-gray-700">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;