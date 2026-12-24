"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const react_fontawesome_1 = require("@fortawesome/react-fontawesome");
const free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
const navigation_1 = require("next/navigation");
const Navbar = ({ isMenuOpen, toggleMenu, toggleTheme, isDarkMode, scrollToSection }) => {
    const router = (0, navigation_1.useRouter)();
    return (<nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-white/60">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">
            <span className="cursor-pointer" onClick={() => scrollToSection('hero')}>Taimoor Jabran</span>
          </div>
          <div className="hidden lg:flex space-x-6 items-center">
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer whitespace-nowrap">About</button>
            <button onClick={() => scrollToSection('projects')} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer whitespace-nowrap">Projects</button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer whitespace-nowrap">Services</button>
            <button onClick={() => scrollToSection('demo')} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer whitespace-nowrap">Demo</button>
            <button onClick={() => scrollToSection('skills')} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer whitespace-nowrap">Skills</button>
            <button onClick={() => scrollToSection('experience')} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer whitespace-nowrap">Experience</button>
            <button onClick={() => scrollToSection('contact')} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 !rounded-button cursor-pointer whitespace-nowrap">Contact Me</button>
            <button onClick={() => router.push('/user/login')} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 !rounded-button cursor-pointer whitespace-nowrap">Login</button>
            {/* <button onClick={toggleTheme} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer">
          <FontAwesomeIcon
            icon={isDarkMode ? faSun : faMoon}
            className="mr-2"
          />
        </button> */}
          </div>
          <div className="lg:hidden">
            <button onClick={toggleMenu} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer">
              <react_fontawesome_1.FontAwesomeIcon icon={isMenuOpen ? free_solid_svg_icons_1.faTimes : free_solid_svg_icons_1.faBars} className="text-2xl"/>
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (<div className="lg:hidden bg-white py-4 px-6 shadow-inner">
          <div className="flex flex-col space-y-4">
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 py-2 cursor-pointer whitespace-nowrap">About</button>
            <button onClick={() => scrollToSection('projects')} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 py-2 cursor-pointer whitespace-nowrap">Projects</button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 py-2 cursor-pointer whitespace-nowrap">Services</button>
            <button onClick={() => scrollToSection('demo')} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 py-2 cursor-pointer whitespace-nowrap">Demo</button>
            <button onClick={() => scrollToSection('skills')} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 py-2 cursor-pointer whitespace-nowrap">Skills</button>
            <button onClick={() => scrollToSection('experience')} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 py-2 cursor-pointer whitespace-nowrap">Experience</button>
            <button onClick={() => scrollToSection('contact')} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 !rounded-button cursor-pointer whitespace-nowrap">Contact Me</button>
            <button onClick={toggleTheme} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 py-2 cursor-pointer">
              <react_fontawesome_1.FontAwesomeIcon icon={isDarkMode ? free_solid_svg_icons_1.faSun : free_solid_svg_icons_1.faMoon} className="mr-2"/>
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>)}
    </nav>);
};
exports.default = Navbar;
