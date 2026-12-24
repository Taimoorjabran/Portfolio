"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const ContactForm_1 = __importDefault(require("./ContactForm"));
const Backdrop_1 = __importDefault(require("@/components/ui/Backdrop"));
const ContactSection = () => (<section id="contact" className="py-20 relative isolate overflow-hidden">
      <Backdrop_1.default variant="aurora"/>
    <div className="container mx-auto px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800">
        Get In <span className="text-blue-600">Touch</span>
      </h2>
      <ContactForm_1.default />
    </div>
  </section>);
exports.default = ContactSection;
