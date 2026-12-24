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
exports.default = DashboardPage;
const DashboardLayout_1 = __importDefault(require("@/components/dashboard/DashboardLayout"));
const Connections_1 = __importDefault(require("@/components/chat/Connections"));
const ChatList_1 = __importDefault(require("@/components/chat/ChatList"));
const auth_1 = require("@/lib/auth");
const dbConnect_1 = __importDefault(require("@/lib/dbConnect"));
const User_1 = __importDefault(require("@/models/User"));
const Chat_1 = __importDefault(require("@/models/Chat"));
const navigation_1 = require("next/navigation");
const Chatbox_1 = __importDefault(require("@/components/chat/Chatbox"));
const ContactMessage_1 = __importDefault(require("@/models/ContactMessage"));
function DashboardPage() {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        const session = yield (0, auth_1.getSession)();
        if (!session || !((_a = session.user) === null || _a === void 0 ? void 0 : _a.email))
            (0, navigation_1.redirect)('/user/login');
        const currentUserEmail = session.user.email;
        yield (0, dbConnect_1.default)();
        const currentUser = yield User_1.default.findOne({ email: currentUserEmail }).lean();
        let users = [];
        let recruiterMessages = [];
        let userMessages = [];
        if ((currentUser === null || currentUser === void 0 ? void 0 : currentUser.role) === 'admin') {
            const registeredUsers = yield User_1.default.find({ email: { $ne: currentUserEmail } }).lean();
            users = registeredUsers.map((u) => ({
                email: u.email,
                name: u.name,
                avatarUrl: u.avatarUrl,
                _id: u._id.toString(),
            }));
            const emails = registeredUsers.map((u) => u.email);
            const contactMessages = yield ContactMessage_1.default.find({}).sort({ createdAt: -1 }).lean();
            recruiterMessages = contactMessages.map((msg) => ({
                sender: msg.email,
                message: msg.message,
                timestamp: new Date(msg.createdAt).toISOString(),
            }));
            const rawChats = yield Chat_1.default.find({
                $or: [
                    { sender: currentUserEmail, recipient: { $in: emails } },
                    { sender: { $in: emails }, recipient: currentUserEmail },
                ],
            })
                .sort({ timestamp: -1 })
                .limit(50)
                .lean();
            userMessages = rawChats.map((doc) => ({
                sender: doc.sender,
                recipient: doc.recipient,
                message: doc.message,
                timestamp: doc.timestamp instanceof Date
                    ? doc.timestamp.toISOString()
                    : new Date(doc.timestamp).toISOString(),
            }));
        }
        else {
            const adminList = yield User_1.default.find({ role: 'admin' }).lean();
            if (adminList) {
                users = adminList.map((u) => ({
                    email: u.email,
                    name: u.name,
                    avatarUrl: u.avatarUrl,
                    _id: u._id.toString(),
                }));
                const emails = adminList.map((u) => u.email);
                const rawChats = yield Chat_1.default.find({
                    $or: [
                        { sender: currentUserEmail, recipient: { $in: emails } },
                        { sender: { $in: emails }, recipient: currentUserEmail },
                    ],
                })
                    .sort({ timestamp: -1 })
                    .limit(50)
                    .lean();
                userMessages = rawChats.map((doc) => ({
                    sender: doc.sender,
                    recipient: doc.recipient,
                    message: doc.message,
                    timestamp: doc.timestamp instanceof Date
                        ? doc.timestamp.toISOString()
                        : new Date(doc.timestamp).toISOString(),
                }));
            }
        }
        const lastChatExists = users.find(u => u.email === (currentUser === null || currentUser === void 0 ? void 0 : currentUser.lastChattedWith));
        const chatWithEmail = lastChatExists
            ? currentUser === null || currentUser === void 0 ? void 0 : currentUser.lastChattedWith
            : users.length > 0
                ? users[0].email
                : currentUserEmail;
        return (<DashboardLayout_1.default>
      <div className="flex flex-row md:flex-row gap-6 p-6">
        <div className="flex-1 md:w-1/3">
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Welcome, <span className="text-blue-600">{(currentUser === null || currentUser === void 0 ? void 0 : currentUser.name) || (currentUser === null || currentUser === void 0 ? void 0 : currentUser.email)}</span>!
            </h2>
            <p className="text-gray-600 text-sm mt-1 ml-1">{(currentUser === null || currentUser === void 0 ? void 0 : currentUser.role) === 'admin' ? 'Welcome Taimoor chat will users' : 'Now you can chat with Taimoor directly!'}</p>
          </div>
          {(currentUser === null || currentUser === void 0 ? void 0 : currentUser.role) === 'admin' ? <Connections_1.default users={users}/>
                : (<div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Welcome to My Portfolio</h2>
                <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                  You’re invited to connect directly with <span className="font-semibold text-blue-600">Taimoor Jabran</span>
                </p>
                <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1 text-sm">
                  <li>Have a project idea? Need a developer? Or just exploring? Let’s talk!</li>
                  <li>Open to collaboration, feedback, or freelance opportunities.</li>
                  <li>Tech Stack: <span className="font-medium text-gray-700">React, Next.js, TypeScript, Node.js</span></li>
                  <li>100% response rate — your message matters!</li>
                </ul>
              </div>)}
        </div>
        <div className="flex-1 md:w-1/3">
          <ChatList_1.default recruiterChats={recruiterMessages} userChats={userMessages} role={(currentUser === null || currentUser === void 0 ? void 0 : currentUser.role) || 'user'}/>
        </div>
      </div>
      <div>
        {users.length > 0 ? (<Chatbox_1.default currentUser={currentUser} initialChatWith={chatWithEmail} users={users}/>) : (<div className="bg-white p-8 rounded-lg shadow-md text-center text-gray-600 h-[550px] flex items-center justify-center">
            <p className="text-lg">No one to chat with. Please check your connections.</p>
          </div>)}
      </div>
    </DashboardLayout_1.default>);
    });
}
