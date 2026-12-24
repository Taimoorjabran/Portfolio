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
exports.default = Page;
const next_auth_1 = require("next-auth");
const navigation_1 = require("next/navigation");
const LoginForm_1 = __importDefault(require("@/app/user/login/LoginForm"));
const auth_1 = require("@/lib/auth");
const Backdrop_1 = __importDefault(require("@/components/ui/Backdrop"));
function Page() {
    return __awaiter(this, void 0, void 0, function* () {
        const session = yield (0, next_auth_1.getServerSession)(auth_1.authOptions);
        if (session)
            (0, navigation_1.redirect)('/dashboard');
        return (<div className="min-h-screen relative isolate overflow-hidden px-4 py-10">
      <Backdrop_1.default variant="mesh"/>
      <LoginForm_1.default />
    </div>);
    });
}
