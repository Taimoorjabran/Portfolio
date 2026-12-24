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
exports.getSession = exports.authOptions = void 0;
const next_auth_1 = require("next-auth");
const credentials_1 = __importDefault(require("next-auth/providers/credentials"));
const mongodb_adapter_1 = require("@next-auth/mongodb-adapter");
const bcryptjs_1 = require("bcryptjs");
const mongodb_1 = __importDefault(require("@/lib/mongodb"));
const dbConnect_1 = __importDefault(require("@/lib/dbConnect"));
const User_1 = __importDefault(require("@/models/User"));
exports.authOptions = {
    adapter: (0, mongodb_adapter_1.MongoDBAdapter)(mongodb_1.default),
    session: {
        strategy: 'jwt',
    },
    providers: [
        (0, credentials_1.default)({
            name: 'Credentials',
            credentials: {
                email: { label: 'Email', type: 'text' },
                password: { label: 'Password', type: 'password' },
            },
            authorize(credentials) {
                return __awaiter(this, void 0, void 0, function* () {
                    if (!(credentials === null || credentials === void 0 ? void 0 : credentials.email) || !(credentials === null || credentials === void 0 ? void 0 : credentials.password)) {
                        throw new Error('Missing email or password');
                    }
                    yield (0, dbConnect_1.default)();
                    const user = yield User_1.default.findOne({ email: credentials.email });
                    if (!user) {
                        throw new Error('No user found');
                    }
                    const isValid = yield (0, bcryptjs_1.compare)(credentials.password, user.password);
                    if (!isValid) {
                        throw new Error('Invalid password');
                    }
                    return {
                        id: user._id.toString(),
                        email: user.email,
                        role: user.role || 'user',
                    };
                });
            },
        }),
    ],
    pages: {
        signIn: '/user/login',
        error: '/user/login',
    },
    secret: process.env.NEXTAUTH_SECRET,
    callbacks: {
        jwt(_a) {
            return __awaiter(this, arguments, void 0, function* ({ token, user }) {
                if (user) {
                    token.role = user.role || 'user';
                }
                return token;
            });
        },
        session(_a) {
            return __awaiter(this, arguments, void 0, function* ({ session, token }) {
                if (session.user && token) {
                    session.user.role = token.role;
                }
                return session;
            });
        },
    },
};
const getSession = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield (0, next_auth_1.getServerSession)(exports.authOptions);
});
exports.getSession = getSession;
