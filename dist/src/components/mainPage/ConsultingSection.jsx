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
const react_fontawesome_1 = require("@fortawesome/react-fontawesome");
const free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
const Backdrop_1 = __importDefault(require("@/components/ui/Backdrop"));
const consulting_1 = require("@/app/constants/consulting");
const ConsultingSection = ({ scrollToSection }) => {
    const [industryId, setIndustryId] = (0, react_1.useState)(consulting_1.INDUSTRIES[0].id);
    const [goalId, setGoalId] = (0, react_1.useState)(consulting_1.GOALS[0].id);
    const industry = (0, react_1.useMemo)(() => consulting_1.INDUSTRIES.find((i) => i.id === industryId), [industryId]);
    const goal = (0, react_1.useMemo)(() => consulting_1.GOALS.find((g) => g.id === goalId), [goalId]);
    return (<section id="services" className="py-24 relative isolate overflow-hidden bg-gradient-to-br from-gray-950 via-slate-900 to-indigo-950 text-white">
      <Backdrop_1.default variant="dark"/>
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"/>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"/>
            </span>
            Available for consulting &amp; freelance projects
          </span>
          <h2 className="mt-6 text-3xl md:text-5xl font-bold">
            AI Solutions &amp; <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">Consulting</span>
          </h2>
          <p className="mt-5 text-lg text-slate-300">
            I help businesses add practical AI to their products and workflows, and ship the full-stack software around it.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {consulting_1.CONSULTING_SERVICES.map((s) => (<div key={s.title} className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/10">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-900/40">
                <react_fontawesome_1.FontAwesomeIcon icon={s.icon} className="h-5 w-5 text-white"/>
              </div>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.description}</p>
            </div>))}
        </div>

        {/* AI solution finder */}
        <div className="mt-16 rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-10 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <react_fontawesome_1.FontAwesomeIcon icon={free_solid_svg_icons_1.faLightbulb} className="h-6 w-6 text-amber-300"/>
            <h3 className="text-2xl font-bold">AI solution finder</h3>
          </div>
          <p className="mt-2 text-slate-300">Pick your industry and goal to see AI ideas that fit your business.</p>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <fieldset>
              <legend className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">Industry</legend>
              <div className="flex flex-wrap gap-2">
                {consulting_1.INDUSTRIES.map((i) => (<button key={i.id} type="button" onClick={() => setIndustryId(i.id)} aria-pressed={i.id === industryId} className={`rounded-full px-4 py-2 text-sm font-medium transition ${i.id === industryId
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-900/40'
                : 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'}`}>
                    {i.label}
                  </button>))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">Goal</legend>
              <div className="flex flex-wrap gap-2">
                {consulting_1.GOALS.map((g) => (<button key={g.id} type="button" onClick={() => setGoalId(g.id)} aria-pressed={g.id === goalId} className={`rounded-full px-4 py-2 text-sm font-medium transition ${g.id === goalId
                ? 'bg-violet-500 text-white shadow-lg shadow-violet-900/40'
                : 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'}`}>
                    {g.label}
                  </button>))}
              </div>
            </fieldset>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3" aria-live="polite">
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-violet-700 p-6 shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-100">Idea for {industry.label}</p>
              <p className="mt-3 text-lg font-medium leading-relaxed">{industry.idea}</p>
            </div>
            {goal.solutions.map((s) => (<div key={s.title} className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
                <h4 className="text-lg font-semibold">{s.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.description}</p>
                <dl className="mt-4 space-y-1 text-xs">
                  <div className="flex gap-2">
                    <dt className="text-slate-400">Stack:</dt>
                    <dd className="text-cyan-300">{s.stack}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-slate-400">Start with:</dt>
                    <dd className="text-emerald-300">{s.start}</dd>
                  </div>
                </dl>
              </div>))}
          </div>
        </div>

        {/* Process */}
        <ol className="mt-16 grid gap-6 md:grid-cols-4">
          {consulting_1.CONSULTING_STEPS.map((step, i) => (<li key={step.title} className="relative rounded-2xl border border-white/10 bg-white/5 p-6">
              <span className="text-4xl font-black text-white/10">0{i + 1}</span>
              <h4 className="mt-1 font-semibold">{step.title}</h4>
              <p className="mt-1 text-sm text-slate-300">{step.description}</p>
            </li>))}
        </ol>

        <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button type="button" onClick={() => scrollToSection('contact')} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-8 py-3 font-semibold shadow-lg shadow-blue-900/40 transition hover:from-blue-600 hover:to-violet-700">
            Book a free intro call
            <react_fontawesome_1.FontAwesomeIcon icon={free_solid_svg_icons_1.faArrowRight}/>
          </button>
          <a href="mailto:taimoorjabran@gmail.com?subject=Consulting%20enquiry" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-8 py-3 font-semibold text-slate-100 transition hover:bg-white/10">
            <react_fontawesome_1.FontAwesomeIcon icon={free_solid_svg_icons_1.faEnvelope}/>
            Email me
          </a>
        </div>
      </div>
    </section>);
};
exports.default = ConsultingSection;
