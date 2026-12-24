"use strict";
'use client';
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = require("react");
const ContactForm = () => {
    const [formData, setFormData] = (0, react_1.useState)({ name: '', email: '', message: '' });
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [sent, setSent] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)('');
    const handleChange = (e) => {
        setFormData(Object.assign(Object.assign({}, formData), { [e.target.name]: e.target.value }));
    };
    const handleSubmit = (e) => __awaiter(void 0, void 0, void 0, function* () {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSent(false);
        try {
            const res = yield fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = yield res.json();
            if (!res.ok)
                throw new Error(data.error || 'Something went wrong');
            setSent(true);
            setFormData({ name: '', email: '', message: '' });
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    });
    return (<form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4">
      {sent && <p className="text-green-600">Message sent successfully!</p>}
      {error && <p className="text-red-600">{error}</p>}
      <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="w-full p-3 border rounded"/>
      <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required className="w-full p-3 border rounded"/>
      <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required rows={5} className="w-full p-3 border rounded"/>
      <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition" disabled={loading}>
        {loading ? 'Sending...' : 'Send Message'}
      </button>
    </form>);
};
exports.default = ContactForm;
