"use strict";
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
const echarts = __importStar(require("echarts"));
const react_fontawesome_1 = require("@fortawesome/react-fontawesome");
const constants_1 = require("@/app/constants");
const Backdrop_1 = __importDefault(require("@/components/ui/Backdrop"));
const SkillsSection = () => {
    const skillChartRef = (0, react_1.useRef)(null);
    // Initialize chart
    (0, react_1.useEffect)(() => {
        if (skillChartRef.current) {
            const chart = echarts.init(skillChartRef.current);
            const option = {
                animation: false,
                radar: {
                    indicator: constants_1.SKILL_RADAR.map((s) => ({ name: s.name, max: 100 })),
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
                                value: constants_1.SKILL_RADAR.map((s) => s.level),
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
    return (<section id="skills" className="py-20 relative isolate overflow-hidden">
      <Backdrop_1.default variant="mesh"/>
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800">
          Technical <span className="text-blue-600">Skills</span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div ref={skillChartRef} className="w-full h-96 lg:sticky lg:top-24"></div>
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {constants_1.SKILL_GROUPS.map((group) => (<div key={group.title}>
                  <h3 className="text-xl font-semibold mb-6 text-gray-800 flex items-center">
                    <react_fontawesome_1.FontAwesomeIcon icon={group.icon} className="text-blue-600 mr-3"/>
                    {group.title}
                  </h3>
                  <ul className="space-y-4">
                    {group.skills.map((skill) => (<li key={skill.name}>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-700">{skill.name}</span>
                          <span className="text-gray-500">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${skill.level}%` }}></div>
                        </div>
                      </li>))}
                  </ul>
                </div>))}
            </div>
            <div className="mt-12">
              <h3 className="text-xl font-semibold mb-6 text-gray-800 flex items-center">
                <i className="fas fa-tools text-blue-600 mr-3"></i>
                Additional Skills
              </h3>
              <div className="flex flex-wrap gap-4">
                {constants_1.ADDITIONAL_SKILLS.map((skill, index) => (<div key={index} className="bg-white rounded-lg shadow-md px-4 py-3 flex items-center space-x-2">
                    <react_fontawesome_1.FontAwesomeIcon icon={skill.icon} className="text-blue-600"/>
                    <span className="text-gray-700">{skill.name}</span>
                  </div>))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);
};
exports.default = SkillsSection;
