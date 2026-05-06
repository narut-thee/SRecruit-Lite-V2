import { useState } from "react";
import { ChevronLeft, Send } from "lucide-react";

interface ContactFormPageProps {
  onBack: () => void;
}

const TOPICS = [
  "แพ็คเกจและโปรโมชั่น",
  "แจ้งปัญหาการใช้งาน",
  "ปรึกษาการใช้งานแนะนำเพิ่มเติม",
  "แจ้งปัญหาการใช้งานระบบก้างปลา",
  "อื่นๆ",
];

export default function ContactFormPage({ onBack }: ContactFormPageProps) {
  const [topic, setTopic] = useState("");
  const [description, setDescription] = useState("");
  const [fullName, setFullName] = useState("นรุตม์ ธีรดิษฐ์ฐากุล");
  const [phone, setPhone] = useState("0829979993");
  const [email, setEmail] = useState("narut@topgunthailand.com");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      alert("ส่งคำขอติดต่อกลับเรียบร้อยแล้ว");
      onBack();
    }, 300);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F0F2F5]">
      <div className="max-w-2xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[#1A1A2E] hover:border-gray-200 transition-all shadow-sm"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div>
            <p className="text-[13px] font-bold text-[#0DC2FF] uppercase tracking-widest mb-0.5">Super Recruit</p>
            <h1 className="text-[22px] font-bold text-[#1A1A2E]">ติดต่อทีมงาน</h1>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Topic */}
            <div>
              <label className="block text-[14px] font-semibold text-[#1A1A2E] mb-1.5">
                เรื่องที่ต้องการติดต่อ
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className={`w-full px-3.5 py-2.5 text-[15px] bg-[#F0F2F5] border border-transparent rounded-xl focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all appearance-none cursor-pointer ${topic === "" ? "text-gray-400" : "text-[#1A1A2E]"}`}
              >
                <option value="" disabled>กรุณาเลือก</option>
                {TOPICS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-[14px] font-semibold text-[#1A1A2E] mb-1.5">
                คำอธิบายเพิ่มเติม <span className="text-gray-400 font-normal">(ถ้ามี)</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="ระบุรายละเอียดที่ต้องการ..."
                className="w-full px-3.5 py-2.5 text-[15px] bg-[#F0F2F5] border border-transparent rounded-xl focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400 resize-none"
              />
            </div>

            {/* Name */}
            <div>
              <label className="block text-[14px] font-semibold text-[#1A1A2E] mb-1.5">
                ชื่อ
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="ชื่อ-นามสกุล"
                className="w-full px-3.5 py-2.5 text-[15px] bg-[#F0F2F5] border border-transparent rounded-xl focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-[14px] font-semibold text-[#1A1A2E] mb-1.5">
                เบอร์ติดต่อ
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="081-234-5678"
                className="w-full px-3.5 py-2.5 text-[15px] bg-[#F0F2F5] border border-transparent rounded-xl focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-[14px] font-semibold text-[#1A1A2E] mb-1.5">
                อีเมล
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@company.co.th"
                className="w-full px-3.5 py-2.5 text-[15px] bg-[#F0F2F5] border border-transparent rounded-xl focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-1">
              <button
                type="button"
                onClick={onBack}
                className="flex-1 py-2.5 border border-gray-200 text-[15px] font-semibold text-gray-500 rounded-xl hover:border-gray-300 hover:text-[#1A1A2E] transition-all"
              >
                กลับ
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-[#01BFF9] to-[#019EFC] hover:opacity-90 text-white text-[15px] font-semibold rounded-xl transition-all shadow-sm shadow-[#019EFC]/20 disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                ส่ง
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
