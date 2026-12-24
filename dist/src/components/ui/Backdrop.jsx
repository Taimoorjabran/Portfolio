"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
/**
 * Decorative section background. The parent needs `relative isolate overflow-hidden`.
 */
const Backdrop = ({ variant = 'mesh' }) => {
    if (variant === 'dark') {
        return (<div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark"/>
        <div className="blob -top-24 -left-24 h-96 w-96 bg-blue-500/40"/>
        <div className="blob blob-delay top-1/3 -right-24 h-[28rem] w-[28rem] bg-violet-600/40"/>
        <div className="blob blob-delay-2 -bottom-32 left-1/3 h-80 w-80 bg-cyan-400/30"/>
      </div>);
    }
    if (variant === 'dots') {
        return (<div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-dots"/>
        <div className="blob top-10 right-0 h-72 w-72 bg-blue-300/40"/>
        <div className="blob blob-delay bottom-0 left-0 h-72 w-72 bg-violet-300/30"/>
      </div>);
    }
    if (variant === 'aurora') {
        return (<div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-slate-50">
        <div className="absolute -top-1/2 left-1/2 h-[60rem] w-[60rem] -translate-x-1/2 rounded-full bg-[conic-gradient(from_180deg_at_50%_50%,#3b82f633,#8b5cf633,#06b6d433,#ec489922,#3b82f633)] blur-3xl"/>
        <div className="absolute inset-0 bg-dots"/>
      </div>);
    }
    return (<div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-mesh">
      <div className="absolute inset-0 bg-dots opacity-70"/>
      <div className="blob -top-20 -left-16 h-80 w-80 bg-blue-300/40"/>
      <div className="blob blob-delay -bottom-24 -right-16 h-96 w-96 bg-violet-300/35"/>
    </div>);
};
exports.default = Backdrop;
