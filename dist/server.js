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
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config({ path: '.env.local' });
const express_1 = __importDefault(require("express"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const next_1 = __importDefault(require("next"));
const dbConnect_1 = __importDefault(require("./src/lib/dbConnect"));
const Chat_1 = __importDefault(require("./src/models/Chat"));
const User_1 = __importDefault(require("./src/models/User"));
const dev = process.env.NODE_ENV !== 'production';
const app = (0, next_1.default)({ dev });
const handle = app.getRequestHandler();
const port = parseInt(process.env.PORT || '3000', 10);
app.prepare().then(() => {
    const server = (0, express_1.default)();
    const httpServer = (0, http_1.createServer)(server);
    const io = new socket_io_1.Server(httpServer, {
        path: '/api/socket',
        cors: {
            origin: '*',
            methods: ['GET', 'POST'],
        },
    });
    const onlineUsers = new Map();
    io.on('connection', (socket) => {
        const email = socket.handshake.query.email;
        if (email) {
            console.log(`${email} connected with socket ID: ${socket.id}`);
            onlineUsers.set(email, socket.id);
            io.emit('online_users', Array.from(onlineUsers.keys()));
        }
        // Handle sending messages
        socket.on('send_message', (msg) => __awaiter(void 0, void 0, void 0, function* () {
            try {
                yield (0, dbConnect_1.default)();
                const chat = new Chat_1.default(Object.assign(Object.assign({}, msg), { timestamp: new Date() }));
                yield chat.save();
                const recipientSocketId = onlineUsers.get(msg.recipient);
                const senderSocketId = onlineUsers.get(msg.sender);
                yield User_1.default.findOneAndUpdate({ email: msg.sender }, { lastChattedWith: msg.recipient }, { upsert: true });
                // Send to recipient only if online
                if (recipientSocketId) {
                    io.to(recipientSocketId).emit('receive_message', chat);
                }
                // Also emit to sender to update their UI
                if (senderSocketId) {
                    io.to(senderSocketId).emit('receive_message', chat);
                }
            }
            catch (err) {
                console.error('Message save error:', err);
            }
        }));
        // Handle typing
        socket.on('typing', ({ sender, recipient }) => {
            const recipientSocketId = onlineUsers.get(recipient);
            if (recipientSocketId) {
                io.to(recipientSocketId).emit('typing', sender);
            }
        });
        // Handle disconnect
        socket.on('disconnect', () => {
            if (email) {
                console.log(`${email} disconnected`);
                onlineUsers.delete(email);
                io.emit('online_users', Array.from(onlineUsers.keys()));
            }
        });
    });
    server.use((req, res) => {
        return handle(req, res);
    });
    httpServer.listen(port, () => {
        console.log(`Server ready on http://localhost:${port}`);
    });
});
