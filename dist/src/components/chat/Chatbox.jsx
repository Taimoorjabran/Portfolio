"use strict";
'use client';
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
exports.default = ChatBox;
const react_1 = __importStar(require("react"));
const socket_io_client_1 = require("socket.io-client");
const image_1 = __importDefault(require("next/image"));
const react_fontawesome_1 = require("@fortawesome/react-fontawesome");
const free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
let socket = null;
function ChatBox({ currentUser, initialChatWith, users }) {
    const [chatWith, setChatWith] = (0, react_1.useState)(initialChatWith);
    const [message, setMessage] = (0, react_1.useState)('');
    const [messages, setMessages] = (0, react_1.useState)([]);
    const [typingUser, setTypingUser] = (0, react_1.useState)(null);
    const [onlineUsers, setOnlineUsers] = (0, react_1.useState)([]);
    const messagesEndRef = (0, react_1.useRef)(null);
    const typingTimeoutRef = (0, react_1.useRef)(null);
    const scrollToBottom = () => {
        var _a;
        (_a = messagesEndRef.current) === null || _a === void 0 ? void 0 : _a.scrollIntoView({ behavior: 'smooth' });
    };
    const sendMessage = (0, react_1.useCallback)(() => {
        if (!socket || !message.trim())
            return;
        const msgPayload = { sender: currentUser === null || currentUser === void 0 ? void 0 : currentUser.email, recipient: chatWith, message };
        socket.emit('send_message', msgPayload);
        setMessage('');
        scrollToBottom();
    }, [message, currentUser === null || currentUser === void 0 ? void 0 : currentUser.email, chatWith]);
    const handleTyping = (0, react_1.useCallback)(() => {
        if (socket) {
            socket.emit('typing', { sender: currentUser === null || currentUser === void 0 ? void 0 : currentUser.email, recipient: chatWith });
            if (typingTimeoutRef.current) {
                clearTimeout(typingTimeoutRef.current);
            }
            typingTimeoutRef.current = setTimeout(() => {
                setTypingUser(null);
            }, 2500);
        }
    }, [currentUser === null || currentUser === void 0 ? void 0 : currentUser.email, chatWith]);
    (0, react_1.useEffect)(() => {
        if (!socket) {
            socket = (0, socket_io_client_1.io)(process.env.NEXT_PUBLIC_NEXTAUTH_URL, {
                path: '/api/socket',
                query: { email: currentUser === null || currentUser === void 0 ? void 0 : currentUser.email },
            });
            socket.on('connect', () => {
                console.log('Connected to socket:', socket === null || socket === void 0 ? void 0 : socket.id);
            });
            socket.on('receive_message', (msg) => {
                setMessages((prevMessages) => {
                    if (msg._id && prevMessages.some(m => m._id === msg._id)) {
                        return prevMessages;
                    }
                    if ((msg.sender === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.email) && msg.recipient === chatWith) ||
                        (msg.sender === chatWith && msg.recipient === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.email))) {
                        return [...prevMessages, msg];
                    }
                    return prevMessages;
                });
                scrollToBottom();
            });
            socket.on('typing', (senderEmail) => {
                if (senderEmail === chatWith) {
                    setTypingUser(senderEmail);
                    if (typingTimeoutRef.current) {
                        clearTimeout(typingTimeoutRef.current);
                    }
                    typingTimeoutRef.current = setTimeout(() => {
                        setTypingUser(null);
                    }, 2500);
                }
            });
            socket.on('online_users', (emails) => {
                setOnlineUsers(emails);
            });
            socket.on('disconnect', () => {
                console.log('Disconnected');
            });
        }
        return () => {
            if (socket) {
                socket.disconnect();
                socket = null;
            }
            if (typingTimeoutRef.current) {
                clearTimeout(typingTimeoutRef.current);
            }
        };
    }, [currentUser === null || currentUser === void 0 ? void 0 : currentUser.email, chatWith]);
    (0, react_1.useEffect)(() => {
        const fetchMessages = () => __awaiter(this, void 0, void 0, function* () {
            try {
                const res = yield fetch(`/api/messages?userEmail=${currentUser === null || currentUser === void 0 ? void 0 : currentUser.email}&otherEmail=${chatWith}`);
                if (!res.ok) {
                    throw new Error(`Error fetching messages: ${res.statusText}`);
                }
                const data = yield res.json();
                setMessages(data);
                scrollToBottom();
            }
            catch (error) {
                console.error('Failed to fetch messages:', error);
                setMessages([]);
            }
        });
        fetchMessages();
    }, [chatWith, currentUser === null || currentUser === void 0 ? void 0 : currentUser.email]);
    (0, react_1.useEffect)(() => {
        scrollToBottom();
    }, [messages]);
    const enrichedUsers = users.map((user) => (Object.assign(Object.assign({}, user), { online: onlineUsers.includes(user === null || user === void 0 ? void 0 : user.email) })));
    const selectedUser = enrichedUsers.find(u => u.email === chatWith);
    const chatWithDisplayName = (currentUser === null || currentUser === void 0 ? void 0 : currentUser.role) === 'user' ? 'Taimoor Jabran' : ((selectedUser === null || selectedUser === void 0 ? void 0 : selectedUser.name) || (selectedUser === null || selectedUser === void 0 ? void 0 : selectedUser.email));
    return (<div className="flex flex-col max-h-[380px] bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md">
        <div className="flex items-center space-x-3">
          {(selectedUser === null || selectedUser === void 0 ? void 0 : selectedUser.avatarUrl) ? (<image_1.default src={selectedUser.avatarUrl} alt={chatWithDisplayName || 'User'} width={40} height={40} className="rounded-full border-2 border-white"/>) : (<div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-700 font-bold text-lg">
              {chatWithDisplayName ? chatWithDisplayName[0].toUpperCase() : '?'}
            </div>)}
          <div>
            <h2 className="text-xl font-semibold">{chatWithDisplayName}</h2>
            <span className={`text-sm ${(selectedUser === null || selectedUser === void 0 ? void 0 : selectedUser.online) ? 'text-green-300' : 'text-gray-300'}`}>
              {(selectedUser === null || selectedUser === void 0 ? void 0 : selectedUser.online) ? 'Online' : 'Offline'}
            </span>
          </div>
        </div>
        <div className="relative">
          {((currentUser === null || currentUser === void 0 ? void 0 : currentUser.role) === 'admin') ?
            (<select value={chatWith} onChange={(e) => setChatWith(e.target.value)} className="appearance-none bg-blue-700 text-white py-2 pl-4 pr-10 rounded-full cursor-pointer hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.75rem center', backgroundSize: '1.5em 1.5em' }}>
              {enrichedUsers.map((user) => (<option key={user._id || user.email} value={user.email} className="bg-white text-gray-900">
                  {user.name || user.email} {user.online ? '🟢' : '⚪'}
                </option>))}
            </select>)
            :
                (<div className="appearance-none bg-blue-700 text-white py-2 pl-4 pr-10 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors">
              {enrichedUsers.map((user) => (<p>{user.name || user.email} {user.online ? '🟢' : '⚪'}</p>))}
            </div>)}
        </div>
      </div>

      <div className="flex-1 p-4 overflow-y-auto bg-gray-50 chat-messages-container">
        <div className="flex flex-col space-y-4">
          {messages.length === 0 && (<div className="text-center text-gray-500 italic mt-10">
              Start your conversation!
            </div>)}
          {messages.map((msg, idx) => {
            var _a;
            const isSentByCurrentUser = msg.sender === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.email);
            const displaySenderName = isSentByCurrentUser ? 'You' : (((_a = enrichedUsers.find(u => u.email === msg.sender)) === null || _a === void 0 ? void 0 : _a.name) || msg.sender);
            return (<div key={idx} className={`flex ${isSentByCurrentUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] p-3 rounded-lg shadow-md ${isSentByCurrentUser
                    ? 'bg-blue-500 text-white rounded-br-none'
                    : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                  {(currentUser === null || currentUser === void 0 ? void 0 : currentUser.role) === 'admin' && (<strong className="block text-xs font-semibold mb-1">
                        {displaySenderName}
                      </strong>)}
                  <p className="text-sm break-words">{msg.message}</p>
                  <span className={`block text-xs mt-1 ${isSentByCurrentUser ? 'text-blue-100' : 'text-gray-500'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>);
        })}
          <div ref={messagesEndRef}/>
        </div>
      </div>

      {typingUser && typingUser === chatWith && (<div className="p-2 text-sm text-gray-600 italic bg-gray-100 border-t border-gray-200">
          {chatWithDisplayName} is typing...
        </div>)}

      <div className="p-4 bg-gray-100 border-t border-gray-200 flex items-center space-x-3">
        <input type="text" value={message} onChange={(e) => {
            setMessage(e.target.value);
            handleTyping();
        }} onKeyDown={(e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendMessage();
            }
        }} className="flex-1 border border-gray-300 rounded-full px-5 py-2 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200" placeholder="Send a message..."/>
        <button onClick={sendMessage} disabled={!message.trim()} className="bg-blue-600 text-white p-3 rounded-full shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed" title="Send Message">
          <react_fontawesome_1.FontAwesomeIcon icon={free_solid_svg_icons_1.faUpRightFromSquare} className="h-6 w-6"/>
        </button>
      </div>
    </div>);
}
