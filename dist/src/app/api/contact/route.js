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
// app/api/contact/route.ts
const server_1 = require("next/server");
const dbConnect_1 = __importDefault(require("@/lib/dbConnect"));
const ContactMessage_1 = __importDefault(require("@/models/ContactMessage"));
function POST(req) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            console.log('Attempting to connect to DB...');
            yield (0, dbConnect_1.default)();
            console.log('DB Connected.');
            const { name, email, message } = yield req.json();
            console.log('Received data:', { name, email, message });
            if (!name || !email || !message) {
                console.error('Validation error: All fields are required');
                return server_1.NextResponse.json({ error: 'All fields are required' }, { status: 400 });
            }
            const newMessage = new ContactMessage_1.default({ name, email, message });
            console.log('New message instance created.');
            yield newMessage.save();
            console.log('Message saved successfully.');
            return server_1.NextResponse.json({ message: 'Message sent successfully' }, { status: 200 });
        }
        catch (err) {
            console.error('Server error in API route:', err);
            return server_1.NextResponse.json({ error: 'Server error' }, { status: 500 });
        }
    });
}
