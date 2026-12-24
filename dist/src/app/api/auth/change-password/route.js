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
exports.POST = POST;
const server_1 = require("next/server");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const zod_1 = require("zod");
const auth_1 = require("@/lib/auth");
const dbConnect_1 = __importDefault(require("@/lib/dbConnect"));
const User_1 = __importDefault(require("@/models/User"));
const schema = zod_1.z
    .object({
    currentPassword: zod_1.z.string().min(1, 'Enter your current password'),
    newPassword: zod_1.z
        .string()
        .min(8, 'Use at least 8 characters')
        .max(128, 'Use at most 128 characters')
        .regex(/[A-Za-z]/, 'Include at least one letter')
        .regex(/[0-9]/, 'Include at least one number'),
    confirmPassword: zod_1.z.string(),
})
    .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'The new passwords do not match',
    path: ['confirmPassword'],
})
    .refine((d) => d.newPassword !== d.currentPassword, {
    message: 'Choose a password different from your current one',
    path: ['newPassword'],
});
function POST(req) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        const session = yield (0, auth_1.getSession)();
        if (!((_a = session === null || session === void 0 ? void 0 : session.user) === null || _a === void 0 ? void 0 : _a.email)) {
            return server_1.NextResponse.json({ message: 'Please sign in again' }, { status: 401 });
        }
        let body;
        try {
            body = yield req.json();
        }
        catch (_b) {
            return server_1.NextResponse.json({ message: 'Invalid request' }, { status: 400 });
        }
        const parsed = schema.safeParse(body);
        if (!parsed.success) {
            const issue = parsed.error.issues[0];
            return server_1.NextResponse.json({ message: issue.message, field: issue.path[0] }, { status: 400 });
        }
        yield (0, dbConnect_1.default)();
        const user = yield User_1.default.findOne({ email: session.user.email });
        if (!user) {
            return server_1.NextResponse.json({ message: 'Account not found' }, { status: 404 });
        }
        const matches = yield bcryptjs_1.default.compare(parsed.data.currentPassword, user.password);
        if (!matches) {
            return server_1.NextResponse.json({ message: 'Your current password is incorrect', field: 'currentPassword' }, { status: 400 });
        }
        user.password = yield bcryptjs_1.default.hash(parsed.data.newPassword, 10);
        yield user.save();
        return server_1.NextResponse.json({ message: 'Password updated' });
    });
}
