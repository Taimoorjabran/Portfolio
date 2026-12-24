"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const ProjectCard_1 = __importDefault(require("./ProjectCard"));
const react_fontawesome_1 = require("@fortawesome/react-fontawesome");
const free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
const constants_1 = require("@/app/constants");
const Backdrop_1 = __importDefault(require("@/components/ui/Backdrop"));
const ProjectsSection = () => {
    return (<section id="projects" className="py-20 relative isolate overflow-hidden">
      <Backdrop_1.default variant="dots"/>
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800">
          Featured <span className="text-blue-600">Projects</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {constants_1.PROJECT_DATA.map((project, index) => (<ProjectCard_1.default key={index} {...project}/>))}
        </div>
        <div className="text-center mt-12">
          <a href="https://github.com/Taimoorjabran?tab=repositories" target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300 !rounded-button cursor-pointer whitespace-nowrap">
            View All Projects on GitHub
            <react_fontawesome_1.FontAwesomeIcon icon={free_solid_svg_icons_1.faArrowRight} className="ml-2"/>
          </a>
        </div>
      </div>
    </section>);
};
exports.default = ProjectsSection;
