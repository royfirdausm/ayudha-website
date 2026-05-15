import { useState } from "react";
import { Bot, Send, Sparkles, MessageSquare, DollarSign, Calendar } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

export function AyudhaAI() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Halo! Saya Ayudha AI, asisten virtual Anda. Saya siap membantu Anda dengan informasi harga peralatan dan konsultasi event. Ada yang bisa saya bantu?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");

  const quickQuestions = [
    {
      icon: DollarSign,
      text: "Berapa harga sewa tenda 10x10m?",
      category: "Harga",
    },
    {
      icon: Calendar,
      text: "Paket lengkap untuk pernikahan 200 tamu?",
      category: "Paket",
    },
    {
      icon: MessageSquare,
      text: "Konsultasi perencanaan acara korporat",
      category: "Konsultasi",
    },
    {
      icon: Sparkles,
      text: "Rekomendasi lighting untuk outdoor event",
      category: "Rekomendasi",
    },
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newUserMessage: Message = {
      id: messages.length + 1,
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages([...messages, newUserMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        text: "Terima kasih atas pertanyaan Anda. Untuk informasi lebih detail dan penawaran terbaik, silakan hubungi tim kami melalui halaman kontak atau WhatsApp di +62 xxx xxxx xxxx. Tim kami akan segera membantu Anda!",
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);

    setInputMessage("");
  };

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
  };

  return (
    <div className="py-16 bg-gradient-to-b from-white via-[#FEF2F2] to-white min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Page Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#F87171] mb-6">
            <Bot className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F3C] mb-4">
            Ayudha AI Assistant
          </h1>
          <p className="text-[#0A1F3C]/70 text-lg max-w-2xl mx-auto">
            Asisten virtual pintar untuk membantu Anda menemukan harga peralatan dan konsultasi event
          </p>
        </div>

        {/* Main Chat Interface */}
        <div className="max-w-4xl mx-auto">
          {/* Quick Questions */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-[#0A1F3C] mb-4">Pertanyaan Cepat:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(question.text)}
                  className="flex items-start gap-3 p-4 bg-white border border-[#DC2626]/10 rounded-xl hover:shadow-lg hover:shadow-[#DC2626]/10 transition-all hover:-translate-y-1 text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#DC2626] to-[#F87171] flex items-center justify-center flex-shrink-0">
                    <question.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-[#F87171] font-medium mb-1">{question.category}</div>
                    <div className="text-sm text-[#0A1F3C] font-medium">{question.text}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Box */}
          <div className="bg-white rounded-2xl shadow-lg border border-[#DC2626]/10 overflow-hidden">
            {/* Messages Area */}
            <div className="h-[500px] overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex gap-3 max-w-[80%] ${message.sender === "user" ? "flex-row-reverse" : ""}`}>
                    {/* Avatar */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.sender === "ai"
                          ? "bg-gradient-to-br from-[#DC2626] to-[#F87171]"
                          : "bg-[#FEF2F2]"
                      }`}
                    >
                      {message.sender === "ai" ? (
                        <Bot className="w-5 h-5 text-white" />
                      ) : (
                        <span className="text-[#0A1F3C] text-sm font-medium">U</span>
                      )}
                    </div>

                    {/* Message Bubble */}
                    <div>
                      <div
                        className={`rounded-2xl p-4 ${
                          message.sender === "ai"
                            ? "bg-[#FEF2F2] text-[#0A1F3C]"
                            : "bg-gradient-to-br from-[#DC2626] to-[#F87171] text-white"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.text}</p>
                      </div>
                      <p className="text-xs text-[#0A1F3C]/40 mt-1 px-2">
                        {message.timestamp.toLocaleTimeString("id-ID", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="border-t border-[#DC2626]/10 p-4 bg-[#FEF2F2]">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Ketik pertanyaan Anda di sini..."
                  className="flex-1 px-4 py-3 bg-white border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent transition-all"
                />
                <button
                  onClick={handleSendMessage}
                  className="px-6 py-3 bg-gradient-to-br from-[#DC2626] to-[#F87171] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-[#DC2626]/30 transition-all flex items-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  <span className="hidden sm:inline">Kirim</span>
                </button>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="text-center p-6 bg-white rounded-xl border border-[#DC2626]/10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F87171] flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-[#0A1F3C] mb-2">Cek Harga Cepat</h3>
              <p className="text-sm text-[#0A1F3C]/70">
                Dapatkan informasi harga peralatan secara instan
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl border border-[#DC2626]/10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F87171] flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-[#0A1F3C] mb-2">Konsultasi Event</h3>
              <p className="text-sm text-[#0A1F3C]/70">
                Dapatkan saran untuk perencanaan acara Anda
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl border border-[#DC2626]/10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F87171] flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-[#0A1F3C] mb-2">Rekomendasi Pintar</h3>
              <p className="text-sm text-[#0A1F3C]/70">
                AI memberikan rekomendasi peralatan yang tepat
              </p>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 p-4 bg-[#F87171]/10 rounded-xl border border-[#F87171]/20">
            <p className="text-xs text-[#0A1F3C]/70 text-center">
              <strong>Catatan:</strong> Ayudha AI adalah asisten virtual untuk memudahkan pencarian informasi.
              Untuk penawaran resmi dan detail lebih lanjut, silakan hubungi tim kami langsung.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
