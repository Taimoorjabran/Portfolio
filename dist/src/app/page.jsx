"use strict";
'use client';
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const Navbar_1 = __importDefault(require("../components/mainPage/Navbar"));
const HeroSection_1 = __importDefault(require("../components/mainPage/HeroSection"));
const AboutSection_1 = __importDefault(require("../components/mainPage/AboutSection"));
const ProjectSection_1 = __importDefault(require("../components/mainPage/ProjectSection"));
const SkillsSection_1 = __importDefault(require("../components/mainPage/SkillsSection"));
const BackToTopButton_1 = __importDefault(require("../components/mainPage/BackToTopButton"));
const ContactSection_1 = __importDefault(require("@/components/mainPage/ContactSection"));
const Footer_1 = __importDefault(require("@/components/mainPage/Footer"));
const ExperienceSection_1 = __importDefault(require("@/components/mainPage/ExperienceSection"));
const ConsultingSection_1 = __importDefault(require("@/components/mainPage/ConsultingSection"));
const DemoSection_1 = __importDefault(require("@/components/mainPage/DemoSection"));
const Home = () => {
    const [isMenuOpen, setIsMenuOpen] = (0, react_1.useState)(false);
    const [isDarkMode, setIsDarkMode] = (0, react_1.useState)(false);
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMenuOpen(false);
    };
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };
    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };
    return (<div className={`min-h-screen ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <Navbar_1.default isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} toggleTheme={toggleTheme} isDarkMode={isDarkMode} scrollToSection={scrollToSection}/>
      <HeroSection_1.default scrollToSection={scrollToSection}/>
      <AboutSection_1.default />
      <ProjectSection_1.default />
      <ConsultingSection_1.default scrollToSection={scrollToSection}/>
      <DemoSection_1.default scrollToSection={scrollToSection}/>
      <SkillsSection_1.default />
      <ExperienceSection_1.default />
      <ContactSection_1.default />
      <Footer_1.default />
      <BackToTopButton_1.default scrollToSection={scrollToSection}/>
    </div>);
};
exports.default = Home;
