"use strict";
'use client';
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ChangePasswordForm;
const react_1 = require("react");
const react_fontawesome_1 = require("@fortawesome/react-fontawesome");
const free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
const LABELS = {
    currentPassword: 'Current password',
    newPassword: 'New password',
    confirmPassword: 'Confirm new password',
};
function strength(pw) {
    let score = 0;
    if (pw.length >= 8)
        score++;
    if (pw.length >= 12)
        score++;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw))
        score++;
    if (/[0-9]/.test(pw))
        score++;
    if (/[^A-Za-z0-9]/.test(pw))
        score++;
    return Math.min(score, 4);
}
const STRENGTH = [
    { label: 'Too weak', color: 'bg-red-500' },
    { label: 'Weak', color: 'bg-orange-500' },
    { label: 'Fair', color: 'bg-yellow-500' },
    { label: 'Good', color: 'bg-blue-500' },
    { label: 'Strong', color: 'bg-green-500' },
];
function ChangePasswordForm() {
    const [values, setValues] = (0, react_1.useState)({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [show, setShow] = (0, react_1.useState)(false);
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)(null);
    const [done, setDone] = (0, react_1.useState)(false);
    const score = strength(values.newPassword);
    function onSubmit(e) {
        return __awaiter(this, void 0, void 0, function* () {
            e.preventDefault();
            setError(null);
            setDone(false);
            if (values.newPassword !== values.confirmPassword) {
                setError({ message: 'The new passwords do not match', field: 'confirmPassword' });
                return;
            }
            setLoading(true);
            try {
                const res = yield fetch('/api/auth/change-password', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(values),
                });
                const data = yield res.json().catch(() => ({}));
                if (!res.ok) {
                    setError({ message: data.message || 'Could not update the password', field: data.field });
                    return;
                }
                setDone(true);
                setValues({ currentPassword: '', newPassword: '', confirmPassword: '' });
            }
            catch (_a) {
                setError({ message: 'Network error, please try again' });
            }
            finally {
                setLoading(false);
            }
        });
    }
    return (<form onSubmit={onSubmit} className="space-y-5" noValidate>
      {Object.keys(LABELS).map((field) => (<div key={field}>
          <label htmlFor={field} className="block text-sm font-medium text-gray-700 mb-1">
            {LABELS[field]}
          </label>
          <div className="relative">
            <react_fontawesome_1.FontAwesomeIcon icon={free_solid_svg_icons_1.faLock} className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"/>
            <input id={field} name={field} type={show ? 'text' : 'password'} autoComplete={field === 'currentPassword' ? 'current-password' : 'new-password'} required value={values[field]} onChange={(e) => setValues((v) => (Object.assign(Object.assign({}, v), { [field]: e.target.value })))} aria-invalid={(error === null || error === void 0 ? void 0 : error.field) === field} className={`w-full pl-10 pr-3 py-2.5 rounded-lg border bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 ${(error === null || error === void 0 ? void 0 : error.field) === field ? 'border-red-400' : 'border-gray-300'}`}/>
          </div>
          {field === 'newPassword' && values.newPassword && (<div className="mt-2">
              <div className="flex gap-1">
                {[0, 1, 2, 3].map((i) => (<span key={i} className={`h-1.5 flex-1 rounded-full ${i < score ? STRENGTH[score].color : 'bg-gray-200'}`}/>))}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {STRENGTH[score].label} · at least 8 characters with a letter and a number
              </p>
            </div>)}
        </div>))}

      <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
        <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)}/>
        <react_fontawesome_1.FontAwesomeIcon icon={show ? free_solid_svg_icons_1.faEyeSlash : free_solid_svg_icons_1.faEye} className="h-4 w-4"/>
        Show passwords
      </label>

      {error && (<p role="alert" className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error.message}
        </p>)}
      {done && (<p role="status" className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2 flex items-center gap-2">
          <react_fontawesome_1.FontAwesomeIcon icon={free_solid_svg_icons_1.faCircleCheck} className="h-4 w-4"/>
          Password updated. Use your new password next time you sign in.
        </p>)}

      <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 rounded-lg shadow-md transition disabled:opacity-60">
        {loading ? 'Updating…' : 'Reset password'}
      </button>
    </form>);
}
