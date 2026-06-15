/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ScreenId, SajuAnalysis, DaeunCycle, CompatResult } from "../types";
import { Castle, Grid, BrainCircuit, Heart, Sparkles, HelpCircle, Loader2, User } from "lucide-react";
import { calculateCompatibility, getDaeunTimeline } from "../utils/saju";

interface DaeunCompatProps {
  onNavigate: (screen: ScreenId) => void;
  userSaju: SajuAnalysis | null;
  sajuParams: {
    birthdate: string;
    calendar: "solar" | "lunar";
  };
}

export default function DaeunCompat({ onNavigate, userSaju, sajuParams }: DaeunCompatProps) {
  // Compatibility State
  const [partnerName, setPartnerName] = useState("");
  const [partnerBirth, setPartnerBirth] = useState("");
  const [partnerGender, setPartnerGender] = useState<"male" | "female">("female");
  const [compatResult, setCompatResult] = useState<CompatResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Dae-un timeline data based on user params
  const daeunTimeline = getDaeunTimeline(sajuParams.birthdate, sajuParams.calendar);
  const [selectedAge, setSelectedAge] = useState<number | null>(null);

  // Find the dynamically determined active cycle in the timeline
  const activeCycle = daeunTimeline.find((d) => d.isActive) || daeunTimeline[2];

  // The currently selected cycle is either the user-selected age, or the active cycle by default
  const selectedDaeun = (selectedAge !== null ? daeunTimeline.find((d) => d.age === selectedAge) : undefined) || activeCycle;

  const handleCompatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerName.trim() || !partnerBirth) {
      return alert("인연의 성명과 태어난 해를 모두 밝혀 주시구려.");
    }

    setIsAnalyzing(true);
    setTimeout(() => {
      const parentSajuName = "그대";
      const result = calculateCompatibility(
        parentSajuName,
        sajuParams.birthdate,
        partnerName.trim(),
        partnerBirth,
        partnerGender
      );
      setCompatResult(result);
      setIsAnalyzing(false);
    }, 1000); // Aesthetic delay to simulate deep analysis
  };

  return (
    <div className="flex h-full w-full bg-background stars-bg min-h-screen text-on-surface select-none font-sans overflow-hidden">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <nav className="hidden lg:flex flex-col h-full p-6 bg-surface-container-low text-primary border-r border-outline-variant/30 w-72 flex-shrink-0 relative z-20">
        <div className="mb-8 flex flex-col items-center text-center mt-4">
          <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border border-primary/30 p-0.5">
            <img
              alt="Master Dosa Portrait"
              className="w-full h-full object-cover rounded-full grayscale"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd7GC8r5kOt3KRkbWtX6QIaZjcSJ8YCjlvjWTf3R7zwlYOAQeeilUHX8lnWaJFWHX4mNntk1zmmSXfh6M7gYlxBgoQmjNhedKDta-eL7tjk0ggj9_tj8d5x8pBFHOkOhIiqMK3KIBtOnN4dqdY5WtivuT4OwvVdBXQ8NL7zl4hIqaOQJnzmni05vTnnJ62aGRqqGZfi0nI6W_MAFVWgHGrN7QyBBnhrvzXIpU2RpgoHBBAetfz2Qbe97kUqva9I4H20xQsFa9ygrs"
            />
          </div>
          <h1 className="font-serif font-semibold text-xl tracking-wide text-primary">선비의 처소</h1>
          <p className="font-sans text-xs text-on-surface-variant font-medium mt-1">명리학 대가</p>
        </div>

        {/* Navigation list containing precise paths */}
        <div className="flex-grow space-y-2">
          {/* Active: "홈" */}
          <a
            onClick={() => onNavigate("daeun_compat")}
            className="flex items-center gap-4 bg-primary-container text-background font-semibold px-4 py-3 cursor-pointer rounded-lg shadow-[0_0_15px_rgba(212,175,55,0.2)]"
          >
            <span className="p-1 rounded-md bg-transparent">
              <Castle className="w-5 h-5 text-background" />
            </span>
            <span className="text-sm">사랑방 (홈)</span>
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

          {/* grid_view selector mapping to "운명의 분석" (Saju analysis compiled screen) */}
          <a
            onClick={() => onNavigate("saju_analysis")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
            id="daeun-to-saju"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <Grid className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">사주팔자</span>
          </a>

          {/* Element/Ohaeng mapping */}
          <a
            onClick={() => onNavigate("fate_painting")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">오행의 조화</span>
          </a>

          {/* psychiatry target representing Consultation room */}
          <a
            onClick={() => onNavigate("consultation")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
            id="daeun-to-consult"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <BrainCircuit className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">도사와의 상담</span>
          </a>
        </div>

        <div className="mt-auto border-t border-outline-variant/30 pt-4 flex flex-col gap-3">
          <div className="text-[11px] text-center text-on-surface-variant/70 italic font-medium">
            "인간의 대운은 우주에 귀정하느니"
          </div>
        </div>
      </nav>

      {/* MAIN VIEW AREA */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto pb-24 lg:pb-0 custom-scrollbar">
        
        {/* Top Header */}
        <header className="w-full px-6 py-4 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-low/80 backdrop-blur-md relative z-10 shrink-0">
          <h2 className="font-serif font-semibold text-xl text-primary tracking-wide">대운과 궁합</h2>
          <div className="flex gap-4">
            {/* Saju link inside top nav (matches '사주팔자') */}
            <a
              onClick={() => onNavigate("saju_analysis")}
              className="text-xs text-on-surface-variant hover:text-primary cursor-pointer border border-outline-variant/40 rounded-full px-4 py-1.5 hover:bg-primary/5 transition-all duration-300 font-bold"
            >
              사주팔자 보기
            </a>
            {/* Dosa link inside top nav (matches '도사와의 상담' / '도사') */}
            <a
              onClick={() => onNavigate("consultation")}
              className="text-xs text-xs text-primary font-bold border border-primary/30 rounded-full px-4 py-1.5 hover:bg-primary/5 transition-all duration-300 cursor-pointer"
            >
              도사와의 상담
            </a>
          </div>
        </header>

        {/* Content canvas */}
        <div className="flex-1 p-6 max-w-6xl mx-auto w-full space-y-8 animate-fade-in relative z-10">
          
          {/* Master Opening Insight */}
          <div className="flex items-start gap-4 max-w-3xl mb-4">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-primary/30 shrink-0 shadow-lg">
              <img
                alt="Master Dosa Avatar"
                className="w-full h-full object-cover grayscale"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd7GC8r5kOt3KRkbWtX6QIaZjcSJ8YCjlvjWTf3R7zwlYOAQeeilUHX8lnWaJFWHX4mNntk1zmmSXfh6M7gYlxBgoQmjNhedKDta-eL7tjk0ggj9_tj8d5x8pBFHOkOhIiqMK3KIBtOnN4dqdY5WtivuT4OwvVdBXQ8NL7zl4hIqaOQJnzmni05vTnnJ62aGRqqGZfi0nI6W_MAFVWgHGrN7QyBBnhrvzXIpU2RpgoHBBAetfz2Qbe97kUqva9I4H20xQsFa9ygrs"
              />
            </div>
            <div className="glass-panel p-5 rounded-2xl rounded-tl-none relative lattice-notch shadow-lg text-justify flex-1">
              <p className="font-serif italic text-base leading-relaxed text-on-surface">
                "인생의 큰 흐름은 비와 구름처럼 끝없이 변하는 우주의 숨결이외다. 대운을 살피고자 하오? 아니면 가슴 아리게 이끌리는 짝과의 인연을 점치고자 하오? 가만히 일러보시구려."
              </p>
              <p className="text-xs text-on-surface-variant font-semibold mt-1">
                (그대의 삶의 주기와 짝과의 궁합지수가 이 한마당에 가득 펼쳐지오니 가감 없이 즐기시오.)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* LUCK TIMELINE (Daeun Timeline) - 8 Cols */}
            <section className="lg:col-span-8 glass-panel p-6 rounded-xl border border-outline-variant/30 lattice-notch shadow-2xl relative glow-earth">
              <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4 mb-6">
                <h3 className="font-serif font-semibold text-lg text-primary flex items-center gap-2">
                  <span className="p-1.5 rounded-md bg-primary/10">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </span>
                  인생의 큰 물줄기 (10년 대운)
                </h3>
                <span className="text-[10px] uppercase font-bold tracking-widest border border-outline/30 px-3 py-1 rounded bg-surface-container">
                  10년 주기 운세
                </span>
              </div>

              {/* Horizonal scrollable timeline container */}
              <div className="relative py-12 px-4 overflow-x-auto select-none">
                {/* Horizontal ruler line */}
                <div className="absolute top-[76px] left-0 right-0 h-0.5 bg-outline-variant/40"></div>

                <div className="flex justify-between min-w-[550px] relative z-10">
                  {daeunTimeline.map((item) => (
                    <div
                      key={item.age}
                      onClick={() => setSelectedAge(item.age)}
                      className="flex flex-col items-center cursor-pointer group shrink-0"
                    >
                      {/* Interactive Age cycle button */}
                      <div
                        className={`w-10 h-10 rounded-full border flex items-center justify-center text-xs font-bold transition-all duration-300 shadow-md ${
                          selectedDaeun.age === item.age
                            ? "bg-primary text-background border-primary scale-110 shadow-[0_0_15px_rgba(242,202,80,0.5)]"
                            : "bg-surface-container border-outline-variant text-on-surface hover:border-primary hover:text-primary"
                        }`}
                      >
                        {item.age}
                      </div>

                      <div className="text-center mt-4">
                        <span
                          className={`text-sm font-semibold transition-colors ${
                            selectedDaeun.age === item.age ? "text-primary font-bold" : "text-on-surface"
                          }`}
                        >
                          {item.stemBranch}
                        </span>
                        <p className="text-[10px] text-on-surface-variant font-bold mt-0.5 uppercase tracking-wider">
                          {item.elements}
                        </p>
                        {item.isActive && (
                          <span className="mt-2 inline-block px-1.5 py-0.5 border border-primary/30 rounded text-[9px] text-primary bg-primary/5 font-extrabold animate-pulse">
                            현재
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Luck description cards */}
              <div className="mt-4 p-5 bg-surface-container-high/40 border border-outline-variant/20 rounded">
                <h4 className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">
                  대운 분석 • 만 {selectedDaeun.age}세 대운 대길성
                </h4>
                <p className="text-sm text-on-surface-variant leading-relaxed text-justify">
                  {selectedDaeun.isActive ? (
                    `지금 그대가 머물고 있는 대운(大運)은 ${selectedDaeun.stemBranch} (${selectedDaeun.elements})의 기운이 인생 전반의 방향을 이끄는 아주 중요하고 찬란한 시기이외다. 이는 그대의 재능과 본성이 세상 겉으로 시원하게 드러나고 귀인을 만나 단단하게 발돋움할 수 있는 가장 복 높은 주기라 할 수 있지요. 기어이 큰 원을 이룩하려 하시거든 서두르지 말고 대장정의 기틀을 착실히 마련하시오.`
                  ) : (
                    `만 ${selectedDaeun.age}세 주기는 ${selectedDaeun.stemBranch} (${selectedDaeun.elements}) 기운이 깃든 과도기적 운세이외다. 주변 환경에 부드럽게 순응하며, 스스로의 성정을 돌보고 수양하는 자세가 길운을 안전하게 보호하오니 조급해마시고 내실을 기하시길 바라오.`
                  )}
                </p>
              </div>
            </section>

            {/* RELATIONSHIP COMPATIBILITY CALCULATOR - 4 Cols */}
            <section className="lg:col-span-4 flex flex-col gap-6">
              <div className="glass-panel p-6 rounded-xl border border-outline-variant/30 relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent pointer-events-none"></div>

                <h3 className="font-serif font-semibold text-lg text-primary flex items-center gap-2 mb-4">
                  <span className="p-1.5 rounded-md bg-primary/10">
                    <Heart className="w-5 h-5 text-primary" />
                  </span>
                  인연의 합 (궁합)
                </h3>
                <p className="text-[11px] text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/35 pb-2 mb-6 font-bold">
                  서로 다른 운명이 얽히는 지혜
                </p>

                <form onSubmit={handleCompatSubmit} className="space-y-5">
                  <div className="relative border-b border-outline/35 focus-within:border-primary pb-1 transition-all">
                    <label htmlFor="partner_name" className="text-[10px] font-bold text-on-surface-variant block mb-1 uppercase tracking-wider">
                      짝의 성명
                    </label>
                    <input
                      id="partner_name"
                      type="text"
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                      placeholder="짝의 함자를 여쭈어보시오"
                      className="w-full bg-transparent border-none text-sm font-semibold focus:outline-none p-0 text-on-surface placeholder:text-on-surface-variant/30 text-center"
                    />
                  </div>

                  <div className="relative border-b border-outline/35 focus-within:border-primary pb-1 transition-all">
                    <label htmlFor="partner_birth" className="text-[10px] font-bold text-on-surface-variant block mb-1 uppercase tracking-wider">
                      태어난 생년월일
                    </label>
                    <input
                      id="partner_birth"
                      type="date"
                      value={partnerBirth}
                      onChange={(e) => setPartnerBirth(e.target.value)}
                      className="w-full bg-transparent border-none text-sm font-semibold focus:outline-none p-0 [color-scheme:dark] text-center"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-on-surface-variant block uppercase tracking-wider">기운의 음양</label>
                    <div className="flex bg-surface-container-low border border-outline-variant/30 rounded p-0.5">
                      <button
                        type="button"
                        onClick={() => setPartnerGender("male")}
                        className={`flex-1 text-center py-1 text-[11px] font-bold rounded transition-all ${
                          partnerGender === "male" ? "bg-primary text-background shadow-md" : "text-on-surface-variant"
                        }`}
                      >
                        양 (남)
                      </button>
                      <button
                        type="button"
                        onClick={() => setPartnerGender("female")}
                        className={`flex-1 text-center py-1 text-[11px] font-bold rounded transition-all ${
                          partnerGender === "female" ? "bg-primary text-background shadow-md" : "text-on-surface-variant"
                        }`}
                      >
                        음 (여)
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isAnalyzing}
                    className="w-full bg-primary hover:bg-primary-fixed text-background py-3 font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 shadow-[0_0_15px_rgba(242,202,80,0.25)] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-background" />
                        <span>기운을 합치는 중...</span>
                      </>
                    ) : (
                      <span>인연 분석하기</span>
                    )}
                  </button>
                </form>

                {/* Compatibility result outputs */}
                {compatResult && (
                  <div className="mt-6 p-4 bg-surface-container-high/50 border border-primary/20 rounded-lg animate-fade-in text-center relative">
                    <div className="absolute top-2 right-2 text-primary opacity-30 select-none">
                      <Heart className="w-12 h-12 fill-primary" />
                    </div>
                    <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">궁합 분석 결과</p>
                    <h4 className="font-serif text-2xl text-primary font-bold mt-1 tracking-wide">
                      {compatResult.score}점 <span className="text-sm font-sans font-semibold text-on-surface">({compatResult.grade})</span>
                    </h4>
                    <p className="text-xs text-on-surface mt-2 text-justify leading-relaxed font-semibold">
                      {compatResult.description}
                    </p>
                    <p className="text-[11px] text-on-surface-variant mt-2 text-justify italic leading-relaxed border-t border-outline-variant/20 pt-2">
                      {compatResult.harmonyText}
                    </p>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* BOTTOM NAVIGATION (Mobile bar) */}
        <nav className="lg:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center pt-2 px-4 bg-surface-container-lowest/90 border-t border-outline-variant/30 backdrop-blur-md shadow-lg pb-6">
          <a
            onClick={() => onNavigate("daeun_compat")}
            className="flex flex-col items-center justify-center text-primary font-bold scale-110 py-1 px-4 cursor-pointer"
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
          {/* Psychiatry target mapping */}
          <a
            onClick={() => onNavigate("consultation")}
            className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors py-1 px-4 cursor-pointer"
          >
            <BrainCircuit className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-bold">도사</span>
          </a>
        </nav>
      </main>
    </div>
  );
}
