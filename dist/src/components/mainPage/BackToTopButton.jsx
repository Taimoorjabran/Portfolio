"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
const react_fontawesome_1 = require("@fortawesome/react-fontawesome");
const BackToTopButton = ({ scrollToSection }) => {
    return (<button onClick={() => scrollToSection('hero')} className="fixed bottom-8 right-8 bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors duration-300 z-20 cursor-pointer">
      <react_fontawesome_1.FontAwesomeIcon icon={free_solid_svg_icons_1.faArrowUp}/>  
    </button>);
};
exports.default = BackToTopButton;
