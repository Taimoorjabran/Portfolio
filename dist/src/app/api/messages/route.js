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
exports.GET = GET;
const dbConnect_1 = __importDefault(require("@/lib/dbConnect"));
const Chat_1 = __importDefault(require("@/models/Chat"));
function GET(req) {
    return __awaiter(this, void 0, void 0, function* () {
        const { searchParams } = new URL(req.url);
        const userEmail = searchParams.get('userEmail');
        const otherEmail = searchParams.get('otherEmail');
        if (!userEmail || !otherEmail) {
            return new Response(JSON.stringify({ error: 'Missing parameters' }), { status: 400 });
        }
        try {
            yield (0, dbConnect_1.default)();
            const chats = yield Chat_1.default.find({
                $or: [
                    { sender: userEmail, recipient: otherEmail },
                    { sender: otherEmail, recipient: userEmail },
                ],
            })
                .sort({ timestamp: 1 })
                .limit(50)
                .lean();
            return new Response(JSON.stringify(chats), { status: 200 });
        }
        catch (err) {
            console.error(err);
            return new Response(JSON.stringify({ error: 'Server error' }), { status: 500 });
        }
    });
}
