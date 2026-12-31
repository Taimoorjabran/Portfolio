import React from 'react';
import ProjectCard from './ProjectCard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { PROJECT_DATA } from '@/app/constants';
import Backdrop from '@/components/ui/Backdrop';
import SectionHeading from '@/components/site/SectionHeading';

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-20 relative isolate overflow-hidden">
      <Backdrop variant="dots" />
      <div className="container mx-auto px-6">
        <SectionHeading eyebrow="Selected work" title="Featured" accent="projects" subtitle="AI products, SaaS platforms and commerce builds, from idea to production." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECT_DATA.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
        <div className="text-center mt-12">
          <a
            href="https://github.com/Taimoorjabran?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300 !rounded-button cursor-pointer whitespace-nowrap"
          >
            View All Projects on GitHub
            <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
