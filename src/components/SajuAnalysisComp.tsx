/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ScreenId, SajuAnalysis, SajuPillar } from "../types";
import { Castle, Grid, BrainCircuit, Sparkles, BookOpen, User, Flame, Compass, ChevronDown } from "lucide-react";

interface SajuAnalysisCompProps {
  onNavigate: (screen: ScreenId) => void;
  userSaju: SajuAnalysis | null;
}

export default function SajuAnalysisComp({ onNavigate, userSaju }: SajuAnalysisCompProps) {
  const [activeTab, setActiveTab] = useState<"personality" | "wealth" | "health" | "relationship">("personality");

  if (!userSaju) return null;

  const { pillars, elementPercentages, summary, advice, personality, wealth, health, relationship } = userSaju;

  // Custom styling mappings for five elements
  const getElemStyles = (elem: "Wood" | "Fire" | "Earth" | "Metal" | "Water") => {
    switch (elem) {
      case "Wood":
        return {
          bg: "bg-blue-900/40 border-blue-500/50 text-blue-400 font-bold",
          glow: "glow-wood",
          krName: "목(木/나무)",
        };
      case "Fire":
        return {
          bg: "bg-red-900/40 border-red-500/50 text-red-400 font-bold",
          glow: "glow-fire",
          krName: "화(火/불)",
        };
      case "Earth":
        return {
          bg: "bg-yellow-950/40 border-yellow-600/50 text-yellow-500 font-bold",
          glow: "glow-earth",
          krName: "토(土/흙)",
        };
      case "Metal":
        return {
          bg: "bg-gray-800/50 border-gray-500/50 text-gray-300 font-bold",
          glow: "glow-metal",
          krName: "금(金/쇠)",
        };
      case "Water":
        return {
          bg: "bg-emerald-900/40 border-emerald-500/50 text-emerald-400 font-bold",
          glow: "glow-water",
          krName: "수(水/물)",
        };
    }
  };

  const getEumYangStyles = (ey: "Eum" | "Yang") => {
    return ey === "Yang" ? "text-primary-fixed-dim border-primary/20" : "text-on-surface-variant border-outline-variant/30";
  };

  return (
    <div className="flex h-full w-full bg-background stars-bg min-h-screen text-on-surface select-none font-sans overflow-hidden">
      
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <nav className="hidden lg:flex flex-col h-full p-6 bg-surface-container-low text-primary border-r border-outline-variant/30 w-72 flex-shrink-0 relative z-20 animate-fade-in">
        <div className="mb-8 flex flex-col items-center text-center mt-4">
          <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border border-primary/30 p-0.5">
            <img
              alt="Master Dosa Portrait"
              className="w-full h-full object-cover rounded-full grayscale"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd7GC8r5kOt3KRkbWtX6QIaZjcSJ8YCjlvjWTf3R7zwlYOAQeeilUHX8lnWaJFWHX4mNntk1zmmSXfh6M7gYlxBgoQmjNhedKDta-eL7tjk0ggj9_tj8d5x8pBFHOkOhIiqMK3KIBtOnN4dqdY5WtivuT4OwvVdBXQ8NL7zl4hIqaOQJnzmni05vTnnJ62aGRqqGZfi0nI6W_MAFVWgHGrN7QyBBnhrvzXIpU2RpgoHBBAetfz2Qbe97kUqva9I4H20xQsFa9ygrs"
            />
          </div>
          <h1 className="font-serif font-semibold text-xl tracking-wide text-primary">학자의 처소</h1>
          <p className="font-sans text-xs text-on-surface-variant font-medium mt-1">Saju Archives</p>
        </div>

        <div className="flex-grow space-y-2">
          {/* xpath target matching //a[contains(., '본가')] | //span[contains(text(), 'castle')]/.. */}
          <a
            onClick={() => onNavigate("daeun_compat")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
            id="analysis-to-home"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <Castle className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">본가(本家)</span>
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

          {/* Active: 사주팔자 */}
          <a
            onClick={() => onNavigate("saju_analysis")}
            className="flex items-center gap-4 bg-primary-container text-background font-semibold px-4 py-3 cursor-pointer rounded-lg shadow-[0_0_15px_rgba(212,175,55,0.2)]"
          >
            <span className="p-1 rounded-md bg-transparent">
              <Grid className="w-5 h-5 text-background" />
            </span>
            <span className="text-sm">사주팔자</span>
          </a>

          {/* Element dynamics */}
          <a
            onClick={() => onNavigate("fate_painting")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">오행의 조화</span>
          </a>

          {/* xpath target matching //a[contains(., '도사와 담소')] | //a[contains(., '도사')] | //span[contains(text(), 'psychiatry')]/.. */}
          <a
            onClick={() => onNavigate("consultation")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
            id="analysis-to-consult"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <BrainCircuit className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">도사와 담소</span>
          </a>
        </div>

        <div className="mt-auto border-t border-outline-variant/30 pt-4 flex flex-col gap-3">
          <div className="text-[11px] text-center text-on-surface-variant/70 italic font-medium">
            "천명은 변치 않으나 수양이 길을 내나니"
          </div>
        </div>
      </nav>

      {/* DETECTED VIEW CANVAS */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto pb-24 lg:pb-0 custom-scrollbar">
        
        {/* Top Header */}
        <header className="w-full px-6 py-4 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-low/80 backdrop-blur-md relative z-10 shrink-0">
          <h2 className="font-serif font-semibold text-xl text-primary tracking-wide">운명의 분석 • 사주 풀이</h2>
          <div className="flex gap-4">
            <a
              onClick={() => onNavigate("daeun_compat")}
              className="text-xs text-on-surface-variant hover:text-primary cursor-pointer border border-outline-variant/40 rounded-full px-4 py-1.5 hover:bg-primary/5 transition-all duration-300 font-bold"
            >
              대운본가 가기
            </a>
            <a
              onClick={() => onNavigate("consultation")}
              className="text-xs text-primary font-bold border border-primary/30 rounded-full px-4 py-1.5 hover:bg-primary/5 transition-all duration-300 cursor-pointer"
            >
              도사와 담소
            </a>
          </div>
        </header>

        {/* Content canvas */}
        <div className="flex-grow p-6 max-w-6xl mx-auto w-full space-y-8 animate-fade-in relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* LEFT AREA: Saju grid and Ratios (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              {/* THE TRADITIONAL SAJU GRID (Four Pillars) */}
              <div className="glass-panel p-6 rounded-xl border border-outline-variant/30 relative overflow-hidden shadow-2xl">
                <div className="flex justify-between items-center border-b border-outline-variant/25 pb-3 mb-6">
                  <h3 className="font-serif text-base text-primary font-semibold flex items-center gap-2">
                    <Grid className="w-5 h-5 text-primary" />
                    사주팔자 원국 (四柱八字)
                  </h3>
                  <span className="text-[9px] uppercase font-bold tracking-widest text-on-surface-variant border border-outline/30 px-2.5 py-0.5 rounded bg-surface-container">
                    나의 기틀 상생
                  </span>
                </div>

                {/* Saju Grid Table matches mockup strictly */}
                <div className="grid grid-cols-4 gap-3 text-center border border-outline-variant/20 rounded bg-background/50 p-2.5">
                  {[pillars.hour, pillars.day, pillars.month, pillars.year].map((pil, idx) => {
                    const stemStyles = getElemStyles(pil.stemElement);
                    const branchStyles = getElemStyles(pil.branchElement);

                    return (
                      <div key={pil.name || idx} className="flex flex-col border border-outline-variant/10 rounded overflow-hidden">
                        
                        {/* Name header section */}
                        <div className="bg-surface-container-high py-2 border-b border-outline-variant/20">
                          <span className="text-xs font-bold text-on-surface-variant/90">{pil.name}</span>
                        </div>

                        {/* Celestial Stem (천간) */}
                        <div className={`py-4 border-b border-outline-variant/15 flex flex-col items-center justify-center ${stemStyles.bg} ${stemStyles.glow}`}>
                          <span className="font-serif text-3xl font-bold tracking-wider leading-none mb-1">
                            {pil.stem}
                          </span>
                          <span className="text-[10px] tracking-wide font-extrabold font-sans">
                            {pil.stemKorean} ({pil.stemEumYang === "Yang" ? "양" : "음"})
                          </span>
                        </div>

                        {/* Earthly Branch (지지) */}
                        <div className={`py-4 flex flex-col items-center justify-center ${branchStyles.bg} ${branchStyles.glow}`}>
                          <span className="font-serif text-3xl font-bold tracking-wider leading-none mb-1">
                            {pil.branch}
                          </span>
                          <span className="text-[10px] tracking-wide font-extrabold font-sans">
                            {pil.branchKorean} ({pil.branchEumYang === "Yang" ? "양" : "음"})
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Grid Advice Prompt */}
                <div className="mt-5 p-4 border border-outline-variant/20 rounded bg-surface-container/30 text-justify">
                  <p className="font-serif text-xs leading-relaxed text-on-surface-variant italic">
                    "주체이신 <strong>{pillars.day.stem}{pillars.day.branch} ({pillars.day.stemKorean}{pillars.day.branchKorean})</strong> 일주는 우주 자연 속 그대 본연의 자태를 상징하오. 수려하게 기세가 흐르는 중이니 염려 말고 뜻을 펼치시구려."
                  </p>
                </div>
              </div>

              {/* FIVE ELEMENTS BALANCE METER (오행 밸런스) */}
              <div className="glass-panel p-6 rounded-xl border border-outline-variant/30 shadow-xl">
                <h3 className="font-serif text-base text-primary font-semibold flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                  오행의 기운 비율 (五行比例)
                </h3>

                <div className="space-y-4">
                  {(Object.keys(elementPercentages) as Array<"Wood" | "Fire" | "Earth" | "Metal" | "Water">).map((key) => {
                    const ratio = elementPercentages[key];
                    const meta = getElemStyles(key);

                    return (
                      <div key={key} className="space-y-1">
                        <div className="flex justify-between items-center text-xs font-bold">
                          <span className="text-on-surface">{meta.krName}</span>
                          <span className="text-primary">{ratio}%</span>
                        </div>
                        <div className="w-full bg-surface-container-low h-2.5 rounded-full overflow-hidden border border-outline-variant/20">
                          <div
                            style={{ width: `${ratio}%` }}
                            className={`h-full rounded-full transition-all duration-[1s] ${
                              key === "Fire"
                                ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                                : key === "Wood"
                                ? "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                                : key === "Earth"
                                ? "bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]"
                                : key === "Metal"
                                ? "bg-gray-400 shadow-[0_0_10px_rgba(156,163,175,0.5)]"
                                : "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                            }`}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT AREA: Detailed readings and Action (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              {/* INTERACTIVE DETAILED READINGS DETAIL */}
              <div className="glass-panel p-6 rounded-xl border border-outline-variant/30 shadow-2xl relative flex flex-col justify-between min-h-[350px]">
                <div>
                  <h3 className="font-serif text-base text-primary font-semibold flex items-center gap-2 border-b border-outline-variant/25 pb-2.5 mb-4">
                    <BookOpen className="w-5 h-5 text-primary" />
                    운세 길라잡이
                  </h3>

                  {/* Filter Tabs matching analysis segments */}
                  <div className="flex bg-surface-container-low border border-outline-variant/35 rounded p-0.5 grow-0 mb-4 overflow-x-auto select-none">
                    <button
                      onClick={() => setActiveTab("personality")}
                      className={`flex-1 text-center py-1.5 text-[10px] font-bold rounded shrink-0 px-2 cursor-pointer ${
                        activeTab === "personality" ? "bg-primary text-background" : "text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      성정 (性情)
                    </button>
                    <button
                      onClick={() => setActiveTab("wealth")}
                      className={`flex-1 text-center py-1.5 text-[10px] font-bold rounded shrink-0 px-2 cursor-pointer ${
                        activeTab === "wealth" ? "bg-primary text-background" : "text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      재물 (財物)
                    </button>
                    <button
                      onClick={() => setActiveTab("health")}
                      className={`flex-1 text-center py-1.5 text-[10px] font-bold rounded shrink-0 px-2 cursor-pointer ${
                        activeTab === "health" ? "bg-primary text-background" : "text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      건강 (健康)
                    </button>
                    <button
                      onClick={() => setActiveTab("relationship")}
                      className={`flex-1 text-center py-1.5 text-[10px] font-bold rounded shrink-0 px-2 cursor-pointer ${
                        activeTab === "relationship" ? "bg-primary text-background" : "text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      인연 (因緣)
                    </button>
                  </div>

                  {/* Interactive Tab contents */}
                  <div className="p-4 bg-surface-container-high/40 border border-outline-variant/15 rounded text-justify text-sm leading-relaxed text-on-surface-variant font-medium">
                    {activeTab === "personality" && <p>{personality}</p>}
                    {activeTab === "wealth" && <p>{wealth}</p>}
                    {activeTab === "health" && <p>{health}</p>}
                    {activeTab === "relationship" && <p>{relationship}</p>}
                  </div>
                </div>

                {/* CALL TO ACTION: Draw destiny picture inside this element */}
                {/* Matches xpath //button[contains(., '나의 기운 그려보기')] */}
                <div className="pt-6">
                  <button
                    onClick={() => onNavigate("fate_painting")}
                    className="w-full bg-primary hover:bg-primary-fixed text-background py-3.5 rounded font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_0_20px_rgba(242,202,80,0.35)] hover:shadow-[0_0_30px_rgba(242,202,80,0.55)] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-background animate-pulse" />
                    <span>나의 기운 그려보기</span>
                  </button>
                </div>
              </div>

              {/* SAGE DOSA ADVICE CORNER */}
              <div className="glass-panel p-5 rounded-xl border border-outline-variant/25 bg-surface-container-high/20">
                <h4 className="font-serif text-sm text-primary font-bold mb-3 border-b border-outline-variant/20 pb-1.5 uppercase tracking-wide">
                  도사의 사주 비망록
                </h4>
                <div className="space-y-3.5 text-xs text-on-surface-variant leading-relaxed text-justify">
                  <p className="border-l-2 border-red-500/50 pl-2.5">
                    <strong>불길 조절:</strong> {advice.fire}
                  </p>
                  <p className="border-l-2 border-gray-500/50 pl-2.5">
                    <strong>마무리 수련:</strong> {advice.metal}
                  </p>
                  <p className="border-l-2 border-blue-500/50 pl-2.5">
                    <strong>배움 증진:</strong> {advice.wood}
                  </p>
                </div>
              </div>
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
            className="flex flex-col items-center justify-center text-primary font-bold scale-110 py-1 px-4 cursor-pointer"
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
