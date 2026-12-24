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
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dbConnect_1 = __importDefault(require("@/lib/dbConnect"));
const User_1 = __importDefault(require("@/models/User"));
function POST(req) {
    return __awaiter(this, void 0, void 0, function* () {
        yield (0, dbConnect_1.default)();
        let email, password;
        try {
            const body = yield req.json();
            email = body.email;
            password = body.password;
            if (!email || !password) {
                return server_1.NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
            }
        }
        catch (error) {
            console.error('Error parsing request body:', error);
            return server_1.NextResponse.json({ message: 'Invalid JSON in request body' }, { status: 400 });
        }
        const user = yield User_1.default.findOne({ email });
        if (!user)
            return server_1.NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
        const isMatch = yield bcryptjs_1.default.compare(password, user.password);
        if (!isMatch)
            return server_1.NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
        const token = jsonwebtoken_1.default.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        return server_1.NextResponse.json({ token });
    });
}
