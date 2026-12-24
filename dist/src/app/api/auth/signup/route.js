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
const dbConnect_1 = __importDefault(require("@/lib/dbConnect"));
const User_1 = __importDefault(require("@/models/User"));
function POST(req) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield (0, dbConnect_1.default)();
            const { name, email, password, role = 'user' } = yield req.json();
            const userExists = yield User_1.default.findOne({ email });
            if (userExists) {
                return server_1.NextResponse.json({ message: 'User already exists' }, { status: 400 });
            }
            const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
            const newUser = yield User_1.default.create({ name, email, password: hashedPassword, role });
            return server_1.NextResponse.json({
                message: 'User created successfully',
                userId: newUser._id,
                role: newUser.role,
            });
        }
        catch (error) {
            console.error('Signup error:', error);
            return server_1.NextResponse.json({ message: 'Internal server error' }, { status: 500 });
        }
    });
}
