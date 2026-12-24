"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ProfilePage;
const navigation_1 = require("next/navigation");
const react_fontawesome_1 = require("@fortawesome/react-fontawesome");
const free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
const DashboardLayout_1 = __importDefault(require("@/components/dashboard/DashboardLayout"));
const ChangePasswordForm_1 = __importDefault(require("@/components/dashboard/ChangePasswordForm"));
const auth_1 = require("@/lib/auth");
const dbConnect_1 = __importDefault(require("@/lib/dbConnect"));
const User_1 = __importDefault(require("@/models/User"));
function ProfilePage() {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        const session = yield (0, auth_1.getSession)();
        if (!((_a = session === null || session === void 0 ? void 0 : session.user) === null || _a === void 0 ? void 0 : _a.email))
            (0, navigation_1.redirect)('/user/login');
        yield (0, dbConnect_1.default)();
        const user = yield User_1.default.findOne({ email: session.user.email })
            .select('name email role createdAt')
            .lean();
        if (!user)
            (0, navigation_1.redirect)('/user/login');
        const initials = (user.name || user.email)
            .split(/[\s@.]+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((p) => { var _a; return (_a = p[0]) === null || _a === void 0 ? void 0 : _a.toUpperCase(); })
            .join('');
        return (<DashboardLayout_1.default>
      <div className="max-w-5xl mx-auto grid gap-6 lg:grid-cols-5">
        <section className="lg:col-span-2 rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl shadow-xl p-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white grid place-items-center text-2xl font-bold shadow-lg">
              {initials}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{user.name || 'Your profile'}</h1>
              <p className="text-sm text-gray-500">Account details</p>
            </div>
          </div>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <react_fontawesome_1.FontAwesomeIcon icon={free_solid_svg_icons_1.faEnvelope} className="h-4 w-4 text-blue-600"/>
              <dt className="sr-only">Email</dt>
              <dd className="text-gray-700 break-all">{user.email}</dd>
            </div>
            <div className="flex items-center gap-3">
              <react_fontawesome_1.FontAwesomeIcon icon={free_solid_svg_icons_1.faUserShield} className="h-4 w-4 text-blue-600"/>
              <dt className="sr-only">Role</dt>
              <dd className="text-gray-700 capitalize">{user.role || 'user'}</dd>
            </div>
            {user.createdAt && (<div className="flex items-center gap-3">
                <react_fontawesome_1.FontAwesomeIcon icon={free_solid_svg_icons_1.faCalendar} className="h-4 w-4 text-blue-600"/>
                <dt className="sr-only">Member since</dt>
                <dd className="text-gray-700">
                  Member since{' '}
                  {new Date(user.createdAt).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                </dd>
              </div>)}
          </dl>
        </section>

        <section className="lg:col-span-3 rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl shadow-xl p-6">
          <h2 className="text-xl font-bold text-gray-900">Reset password</h2>
          <p className="text-sm text-gray-500 mt-1 mb-6">
            Confirm your current password, then choose a new one.
          </p>
          <ChangePasswordForm_1.default />
        </section>
      </div>
    </DashboardLayout_1.default>);
    });
}
