/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { ScreenId, SajuAnalysis, ChatMessage } from "../types";
import { Send, Sparkles, Loader2, Castle, Grid, BrainCircuit, RotateCcw, User } from "lucide-react";

interface ConsultationRoomProps {
  onNavigate: (screen: ScreenId) => void;
  userSaju: SajuAnalysis | null;
  onUpdateSaju: (saju: SajuAnalysis, birthdate: string, birthtime: string, cal: "solar" | "lunar", gen: "male" | "female") => void;
  sajuParams: {
    birthdate: string;
    birthtime: string;
    calendar: "solar" | "lunar";
    gender: "male" | "female";
  };
  chatHistory: ChatMessage[];
  onAddChatMessage: (msg: ChatMessage) => void;
}

export default function ConsultationRoom({
  onNavigate,
  userSaju,
  onUpdateSaju,
  sajuParams,
  chatHistory,
  onAddChatMessage,
}: ConsultationRoomProps) {
  // Input form state initialized from parent context
  const [birthdate, setBirthdate] = useState(sajuParams.birthdate);
  const [birthtime, setBirthtime] = useState(sajuParams.birthtime);
  const [calendar, setCalendar] = useState<"solar" | "lunar">(sajuParams.calendar);
  const [gender, setGender] = useState<"male" | "female">(sajuParams.gender);

  const [messageInput, setMessageInput] = useState("");
  const [isBotThinking, setIsBotThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  // Handler for calculating Saju on button click
  const handleSajuView = (e: React.FormEvent) => {
    e.preventDefault();
    if (!birthdate) return alert("태어난 날을 일러 주시구려.");

    // Dynamic Saju evaluation
    import("../utils/saju").then(({ calculateSaju }) => {
      const calculated = calculateSaju(birthdate, birthtime, calendar, gender);
      onUpdateSaju(calculated, birthdate, birthtime, calendar, gender);

      // Add a greeting to chat history
      onAddChatMessage({
        id: Date.now().toString(),
        sender: "user",
        text: `저의 사주는 ${birthdate}생 (${calendar === "solar" ? "양력" : "음력"}), ${birthtime || "시 불명"}에 태어난 ${gender === "male" ? "사내" : "여인"}이올시다.`,
        timestamp: "방금 전",
      });

      onAddChatMessage({
        id: (Date.now() + 1).toString(),
        sender: "dosa",
        text: `허허... 사주팔자의 꽃을 피웠소이다! 그대의 탄생은 천체의 흐름 속에 찬란하게 어우러져 있구려. 어서 운명의 성소에서 그 내용을 자세히 살펴봅시다.`,
        timestamp: "방금 전",
      });

      // Navigate to "운명의 분석 - 사주 풀이" page
      onNavigate("saju_analysis");
    });
  };

  // Handler for custom chatbot questions
  const sendMessage = async () => {
    if (!messageInput.trim() || isBotThinking) return;

    const userText = messageInput.trim();
    setMessageInput("");

    // Add user message to state
    onAddChatMessage({
      id: Date.now().toString(),
      sender: "user",
      text: userText,
      timestamp: "방금 전",
    });

    setIsBotThinking(true);

    try {
      const currentHistory = [
        ...chatHistory,
        { id: "temp", sender: "user", text: userText, timestamp: "now" },
      ];

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: currentHistory.map((m) => ({
            sender: m.sender,
            text: m.text,
          })),
          userSaju: userSaju,
        }),
      });

      const data = await res.json();
      onAddChatMessage({
        id: Date.now().toString(),
        sender: "dosa",
        text: data.text || "귀 기울여 듣고 있으니 가만히 여쭈어보시오.",
        timestamp: "방금 전",
      });
    } catch (e) {
      console.error(e);
      onAddChatMessage({
        id: Date.now().toString(),
        sender: "dosa",
        text: "에헴... 우주 기운의 한기가 깊어 답이 고르지 못하오. 잠시 후 다시 여쭈어주구려.",
        timestamp: "방금 전",
      });
    } finally {
      setIsBotThinking(false);
    }
  };

  return (
    <div className="flex h-full w-full bg-background stars-bg min-h-screen text-on-surface select-none font-sans overflow-hidden">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <nav className="hidden lg:flex flex-col h-full p-6 bg-surface-container-low text-primary border-r border-outline-variant/30 w-72 flex-shrink-0 animate-fade-in relative z-20">
        <div className="mb-8 flex flex-col items-center text-center mt-4">
          <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-primary/40 p-1 relative shadow-[0_0_20px_rgba(242,202,80,0.2)]">
            <img
              alt="Master Dosa Portrait"
              className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJgez-rz0T0HeJYyroJ14Xf23dlB5w0421f5-Gp88E41Ktz2PLje8wmWa3EAgAgEop0mLfbSduxCHWlG1IyUtrudVNgnTF0R3VNvdK-KO7e_VU8rYLurj8s2Oj3jGI35eL1rVrngrXDsMCnr90ihtC0MscNKdiTRtiPnHrzgm8KzsP6LvbZkIuxXL0iT-pq36BycCugtcUka3Sl_96d8YsIN7lzy73OOK7FhKoRKsQig9cX4UF3yzSe4qyU8vlUkh5cX2wz_EayVE"
            />
          </div>
          <h1 className="font-serif font-semibold text-2xl tracking-wide text-primary">도사의 성소</h1>
          <p className="font-sans text-xs text-on-surface-variant font-medium mt-1">명리학 대가</p>
        </div>

        {/* Navigation spec targets */}
        <div className="flex-1 space-y-2 mt-2">
          {/* castle icon inside an element representing Home (DaeunCompat Screen) */}
          <a
            onClick={() => onNavigate("daeun_compat")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
            id="nav-to-home"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <Castle className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">홈</span>
          </a>

          {/* 개인 사주 입력 */}
          <a
            onClick={() => onNavigate("saju_input")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <User className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">개인 사주 입력</span>
          </a>

          {/* grid_view icon inside element / saju_palja text representing Saju Analysis Screen */}
          <a
            onClick={() => onNavigate("saju_analysis")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
            id="nav-to-saju"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <Grid className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">사주팔자</span>
          </a>

          {/* Harmony of Elements (represented as Ohaeng / FatePainting Screen) */}
          <a
            onClick={() => onNavigate("fate_painting")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">오행의 조화</span>
          </a>

          {/* Active Consultation Room */}
          <a
            onClick={() => onNavigate("consultation")}
            className="flex items-center gap-4 bg-primary-container text-background font-semibold px-4 py-3 cursor-pointer rounded-lg shadow-[0_0_15px_rgba(212,175,55,0.3)] duration-300"
          >
            <span className="p-1 rounded-md bg-background/10">
              <BrainCircuit className="w-5 h-5 text-background" />
            </span>
            <span className="text-sm">상담소</span>
          </a>
        </div>

        <div className="mt-auto border-t border-outline-variant/30 pt-4 flex flex-col gap-3">
          <div className="text-[11px] text-center text-on-surface-variant/70 italic font-medium">
            "삼라만상 오행의 순리에 따르라"
          </div>
        </div>
      </nav>

      {/* CHAT/CONSULTATION VIEW AREA */}
      <main className="flex-1 flex flex-col h-screen relative hanji-texture overflow-hidden">
        {/* Mobile Header Tab */}
        <header className="w-full px-6 py-4 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-lowest/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <div className="lg:hidden w-10 h-10 rounded-full overflow-hidden border border-primary/30">
              <img
                alt="Master Dosa Portrait"
                className="w-full h-full object-cover grayscale"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBECoN6LsC9bTJUxZTCY9FNa8Baz2y9-JojycIT4a75Si2mOdH4oK4p_aHAF4hzcE0I8C1b4ELZUrhLLGwgqCuphLSzVnInz-Vr45qJkqbRUYvre6NjORGbfim4LmE6Z3LycttU8Xej5NfDB6yO57_8WBUD7H94hY_X-C1f1H1l5N0QaCQ2e5EPwq0Jy8_YDcyA7zuH9xfPP474aNFtXdlhGTYXgEx_ivjXZIgS4VIuXU7t-854RH3ZEnX_tDCQn4VGC7qizPRpr70"
              />
            </div>
            <div>
              <h2 className="font-serif font-semibold text-lg text-primary tracking-wide">명리학 대가 상담실</h2>
              <p className="text-[11px] text-on-surface-variant lg:block font-medium">은은한 등불 아래, 그대의 사주를 속삭이구려</p>
            </div>
          </div>
        </header>

        {/* Chat log & Form Intake split */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden pb-20 lg:pb-0">
          
          {/* LEFT PANEL: Chat dialogues */}
          <div className="flex-1 flex flex-col h-full bg-surface-container-lowest/40 border-r border-outline-variant/10 overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col custom-scrollbar">
              {chatHistory.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-4 max-w-xl ${msg.sender === "user" ? "self-end flex-row-reverse" : "self-start"}`}
                >
                  {msg.sender === "dosa" && (
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/40 shrink-0 select-none">
                      <img
                        alt="Master Dosa Avatar"
                        className="w-full h-full object-cover grayscale"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd7GC8r5kOt3KRkbWtX6QIaZjcSJ8YCjlvjWTf3R7zwlYOAQeeilUHX8lnWaJFWHX4mNntk1zmmSXfh6M7gYlxBgoQmjNhedKDta-eL7tjk0ggj9_tj8d5x8pBFHOkOhIiqMK3KIBtOnN4dqdY5WtivuT4OwvVdBXQ8NL7zl4hIqaOQJnzmni05vTnnJ62aGRqqGZfi0nI6W_MAFVWgHGrN7QyBBnhrvzXIpU2RpgoHBBAetfz2Qbe97kUqva9I4H20xQsFa9ygrs"
                      />
                    </div>
                  )}
                  <div className="space-y-1">
                    <p className={`text-[10px] text-on-surface-variant font-semibold ${msg.sender === "user" ? "text-right" : ""}`}>
                      {msg.sender === "user" ? "그대" : "명리 도사"} • {msg.timestamp}
                    </p>
                    <div
                      className={`p-4 rounded-xl leading-relaxed text-sm font-sans whitespace-pre-wrap shadow-md ${
                        msg.sender === "dosa"
                          ? "bg-surface-container text-on-surface border border-outline-variant/30 rounded-tl-none font-medium text-justify"
                          : "bg-primary text-background font-semibold rounded-tr-none text-right"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              {isBotThinking && (
                <div className="flex gap-4 max-w-xl self-start">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/40 shrink-0">
                    <img
                      alt="Master Dosa Avatar"
                      className="w-full h-full object-cover grayscale"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd7GC8r5kOt3KRkbWtX6QIaZjcSJ8YCjlvjWTf3R7zwlYOAQeeilUHX8lnWaJFWHX4mNntk1zmmSXfh6M7gYlxBgoQmjNhedKDta-eL7tjk0ggj9_tj8d5x8pBFHOkOhIiqMK3KIBtOnN4dqdY5WtivuT4OwvVdBXQ8NL7zl4hIqaOQJnzmni05vTnnJ62aGRqqGZfi0nI6W_MAFVWgHGrN7QyBBnhrvzXIpU2RpgoHBBAetfz2Qbe97kUqva9I4H20xQsFa9ygrs"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-on-surface-variant font-semibold">명리 도사가 생각 중...</p>
                    <div className="bg-surface-container/60 p-4 rounded-xl rounded-tl-none border border-outline-variant/20 flex items-center justify-center">
                      <Loader2 className="w-4 h-4 animate-spin text-primary mr-2" />
                      <span className="text-xs text-on-surface-variant">우주의 천체를 짚어보고 있소이다...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat bottom bar input */}
            <div className="p-4 border-t border-outline-variant/20 bg-surface-container-low/40">
              <div className="relative flex items-center max-w-3xl mx-auto w-full">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  placeholder="도사에게 여쭐 상담 내용을 입력하시오..."
                  disabled={isBotThinking}
                  className="w-full bg-surface-container/90 border border-outline-variant/40 rounded-full py-3.5 pl-6 pr-14 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-on-surface placeholder:text-on-surface-variant/40 shadow-inner"
                />
                <button
                  onClick={sendMessage}
                  disabled={!messageInput.trim() || isBotThinking}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-primary hover:bg-primary-fixed text-background flex items-center justify-center transition-all duration-200"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Dynamic Intake Form */}
          <div className="w-full lg:w-96 flex flex-col p-6 overflow-y-auto bg-surface-container-lowest/80 border-l border-outline-variant/20">
            <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/30 relative lattice-notch shadow-xl my-auto">
              <div className="flex items-center justify-center mb-4">
                <div className="h-px bg-outline-variant/40 flex-1"></div>
                <div className="mx-3 text-primary opacity-60">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <div className="h-px bg-outline-variant/40 flex-1"></div>
              </div>

              <h3 className="font-serif font-medium text-lg leading-snug text-center text-primary mb-2">운명의 정보를 입력하시오</h3>
              <p className="text-[11px] text-on-surface-variant text-center mb-6 leading-relaxed">
                그대가 탄생한 시점의 공전과 자전 기운을 바탕으로 오행의 기운을 완벽히 계산하리라.
              </p>

              <form onSubmit={handleSajuView} className="space-y-5">
                
                {/* CALENDAR METHOD & GENDER SELECTORS */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant/80">역법 (달력)</label>
                    <div className="flex bg-surface-container-low border border-outline-variant/30 rounded p-0.5">
                      <button
                        type="button"
                        onClick={() => setCalendar("solar")}
                        className={`flex-1 text-center py-1.5 text-xs font-bold rounded transition-all duration-300 ${
                          calendar === "solar" ? "bg-primary text-background shadow-md" : "text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        양력
                      </button>
                      <button
                        type="button"
                        onClick={() => setCalendar("lunar")}
                        className={`flex-1 text-center py-1.5 text-xs font-bold rounded transition-all duration-300 ${
                          calendar === "lunar" ? "bg-primary text-background shadow-md" : "text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        음력
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant/80">성별</label>
                    <div className="flex bg-surface-container-low border border-outline-variant/30 rounded p-0.5">
                      <button
                        type="button"
                        onClick={() => setGender("male")}
                        className={`flex-1 text-center py-1.5 text-xs font-bold rounded transition-all duration-300 ${
                          gender === "male" ? "bg-primary text-background shadow-md" : "text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        남
                      </button>
                      <button
                        type="button"
                        onClick={() => setGender("female")}
                        className={`flex-1 text-center py-1.5 text-xs font-bold rounded transition-all duration-300 ${
                          gender === "female" ? "bg-primary text-background shadow-md" : "text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        여
                      </button>
                    </div>
                  </div>
                </div>

                {/* Date Inputs */}
                <div className="space-y-4 pt-1">
                  <div className="relative border-b border-outline/30 focus-within:border-primary transition-all pb-1.5">
                    <label htmlFor="birthdate" className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant/80 block mb-0.5">
                      태어난 날
                    </label>
                    <input
                      id="birthdate"
                      type="date"
                      value={birthdate}
                      onChange={(e) => setBirthdate(e.target.value)}
                      required
                      className="w-full bg-transparent border-none text-on-surface focus:outline-none p-0 text-sm font-semibold tracking-wide text-center"
                    />
                  </div>

                  <div className="relative border-b border-outline/30 focus-within:border-primary transition-all pb-1.5">
                    <label htmlFor="birthtime" className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant/80 block mb-0.5">
                      태어난 시 (선택)
                    </label>
                    <input
                      id="birthtime"
                      type="time"
                      value={birthtime}
                      onChange={(e) => setBirthtime(e.target.value)}
                      className="w-full bg-transparent border-none text-on-surface focus:outline-none p-0 text-sm font-semibold tracking-wide text-center"
                    />
                  </div>
                </div>

                {/* Submitting button matches xpath //button[contains(., '나의 사주 보기')] */}
                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full bg-primary text-background font-bold text-xs uppercase tracking-widest py-3 rounded hover:bg-primary-fixed duration-300 cursor-pointer shadow-[0_0_15px_rgba(242,202,80,0.35)] hover:shadow-[0_0_25px_rgba(242,202,80,0.55)] transition-all flex items-center justify-center gap-2"
                  >
                    <span>나의 사주 보기</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* BOTTOM NAVIGATION (Mobile bar) */}
        <nav className="lg:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center pt-2 px-4 bg-surface-container-lowest/90 border-t border-outline-variant/30 backdrop-blur-md shadow-lg pb-6">
          <a
            onClick={() => onNavigate("daeun_compat")}
            className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors py-1 px-4 cursor-pointer"
          >
            <Castle className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-bold">홈</span>
          </a>
          <a
            onClick={() => onNavigate("saju_analysis")}
            className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors py-1 px-4 cursor-pointer"
          >
            <Grid className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-bold">사주</span>
          </a>
          <a
            onClick={() => onNavigate("saju_input")}
            className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors py-1 px-4 cursor-pointer"
          >
            <User className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-bold">입력</span>
          </a>
          <a
            onClick={() => onNavigate("consultation")}
            className="flex flex-col items-center justify-center text-primary font-bold scale-115 transition-all py-1 px-4 cursor-pointer"
            id="nav-mobile-active-consult"
          >
            <BrainCircuit className="w-5 h-5 mb-1 text-primary animate-pulse" />
            <span className="text-[10px] font-bold">도사</span>
          </a>
        </nav>
      </main>
    </div>
  );
}
