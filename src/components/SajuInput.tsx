/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ScreenId, SajuAnalysis } from "../types";
import { CELESTIAL_STEMS, EARTHLY_BRANCHES, calculateSaju, generateSajuFromPillars } from "../utils/saju";
import { Castle, Grid, BrainCircuit, Sparkles, User, Sliders, Calendar, AlertCircle } from "lucide-react";

interface SajuInputProps {
  onNavigate: (screen: ScreenId) => void;
  userSaju: SajuAnalysis | null;
  onUpdateSaju: (
    saju: SajuAnalysis,
    birthdate: string,
    birthtime: string,
    cal: "solar" | "lunar",
    gen: "male" | "female"
  ) => void;
  sajuParams: {
    birthdate: string;
    birthtime: string;
    calendar: "solar" | "lunar";
    gender: "male" | "female";
  };
}

export default function SajuInput({
  onNavigate,
  userSaju,
  onUpdateSaju,
  sajuParams,
}: SajuInputProps) {
  // Tab within the screen: "birth" or "manual"
  const [inputMode, setInputMode] = useState<"birth" | "manual">("manual");

  // MODE 1: Birth Information State
  const [birthdate, setBirthdate] = useState(sajuParams.birthdate);
  const [birthtime, setBirthtime] = useState(sajuParams.birthtime);
  const [calendar, setCalendar] = useState<"solar" | "lunar">(sajuParams.calendar);
  const [gender, setGender] = useState<"male" | "female">(sajuParams.gender);

  // MODE 2: Manual Saju Pillars Selection State
  // Initial states set to realistic values matching default Saju (丙午일, 甲寅월, 戊辰년, 癸亥시)
  const [hourStem, setHourStem] = useState("계");
  const [hourBranch, setHourBranch] = useState("해");
  const [dayStem, setDayStem] = useState("병");
  const [dayBranch, setDayBranch] = useState("오");
  const [monthStem, setMonthStem] = useState("갑");
  const [monthBranch, setMonthBranch] = useState("인");
  const [yearStem, setYearStem] = useState("무");
  const [yearBranch, setYearBranch] = useState("진");

  // Helper lists
  const STEM_LIST = Object.keys(CELESTIAL_STEMS);
  const BRANCH_LIST = Object.keys(EARTHLY_BRANCHES);

  // Styled helper for showing element background/borders for manual inputs
  const getElemStyles = (elem: "Wood" | "Fire" | "Earth" | "Metal" | "Water") => {
    switch (elem) {
      case "Wood":
        return "bg-blue-950/40 border-blue-500/40 text-blue-400";
      case "Fire":
        return "bg-red-950/40 border-red-500/40 text-red-400";
      case "Earth":
        return "bg-yellow-950/40 border-yellow-700/40 text-yellow-500";
      case "Metal":
        return "bg-gray-800/40 border-gray-500/40 text-gray-300";
      case "Water":
        return "bg-emerald-950/40 border-emerald-500/40 text-emerald-400";
    }
  };

  const getElementBadgeColor = (elem: "Wood" | "Fire" | "Earth" | "Metal" | "Water") => {
    switch (elem) {
      case "Wood":
        return "bg-blue-500/20 text-blue-300 border border-blue-500/30";
      case "Fire":
        return "bg-red-500/20 text-red-300 border border-red-500/30";
      case "Earth":
        return "bg-yellow-600/20 text-yellow-300 border border-yellow-600/30";
      case "Metal":
        return "bg-gray-500/20 text-gray-200 border border-gray-500/30";
      case "Water":
        return "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30";
    }
  };

  const translateElement = (elem: "Wood" | "Fire" | "Earth" | "Metal" | "Water") => {
    switch (elem) {
      case "Wood": return "나무 (木)";
      case "Fire": return "불 (火)";
      case "Earth": return "흙 (土)";
      case "Metal": return "쇠 (金)";
      case "Water": return "물 (水)";
    }
  };

  // Submitting Birth Info form
  const handleBirthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!birthdate) return alert("태어난 날짜를 올바르게 선택해 주시구려.");

    const computedSaju = calculateSaju(birthdate, birthtime, calendar, gender);
    onUpdateSaju(computedSaju, birthdate, birthtime, calendar, gender);
    onNavigate("saju_analysis");
  };

  // Submitting Manual Pillars form
  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const computedSaju = generateSajuFromPillars(
      yearStem,
      yearBranch,
      monthStem,
      monthBranch,
      dayStem,
      dayBranch,
      hourStem,
      hourBranch
    );

    // Save as current user saju
    onUpdateSaju(
      computedSaju,
      "정보 직접 입력", // Birthdate label representation
      hourBranch + "시", // Birthtime label representation
      "solar",
      "female"
    );

    onNavigate("saju_analysis");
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
          <h1 className="font-serif font-semibold text-xl tracking-wide text-primary">도사의 처소</h1>
          <p className="font-sans text-xs text-on-surface-variant font-medium mt-1">Saju Sanctuary</p>
        </div>

        <div className="flex-grow space-y-2">
          {/* 홈 Navigation */}
          <a
            onClick={() => onNavigate("daeun_compat")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <Castle className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">홈 (사랑방)</span>
          </a>

          {/* Active: 개인 사주 입력 */}
          <a
            onClick={() => onNavigate("saju_input")}
            className="flex items-center gap-4 bg-primary-container text-background font-semibold px-4 py-3 cursor-pointer rounded-lg shadow-[0_0_15px_rgba(212,175,55,0.2)]"
          >
            <span className="p-1 rounded-md bg-transparent">
              <User className="w-5 h-5 text-background" />
            </span>
            <span className="text-sm">개인 사주 입력</span>
          </a>

          {/* 사주팔자 분석 */}
          <a
            onClick={() => onNavigate("saju_analysis")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <Grid className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">사주팔자</span>
          </a>

          {/* 오행의 조화 */}
          <a
            onClick={() => onNavigate("fate_painting")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">오행의 조화</span>
          </a>

          {/* 도사 상담방 */}
          <a
            onClick={() => onNavigate("consultation")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <BrainCircuit className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">상담소</span>
          </a>
        </div>

        <div className="mt-auto border-t border-outline-variant/30 pt-4 flex flex-col gap-3">
          <div className="text-[11px] text-center text-on-surface-variant/70 italic font-medium">
            "스스로 운명의 기둥을 짚어 가라"
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-screen relative hanji-texture overflow-y-auto pb-24 lg:pb-8">
        
        {/* Header bar */}
        <header className="w-full px-6 py-5 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-lowest/80 backdrop-blur-md sticky top-0 z-10 shadow-sm">
          <div>
            <h2 className="font-serif font-bold text-2xl text-primary tracking-wide">개인 사주 입력</h2>
            <p className="text-[11px] text-on-surface-variant mt-1 font-medium">
              직접 그대의 일주와 닻을 내릴 사주팔자를 입력하여 운명을 탐독하시오.
            </p>
          </div>
        </header>

        {/* Outer Container with elegant margins */}
        <div className="max-w-4xl mx-auto w-full p-6 md:p-8 space-y-8 animate-fade-in">
          
          {/* Entry Selection Option Row */}
          <div className="flex bg-surface-container-low p-1.5 rounded-full border border-outline-variant/30 max-w-sm mx-auto shadow-inner">
            <button
              onClick={() => setInputMode("manual")}
              className={`flex-1 py-2 px-4 rounded-full text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                inputMode === "manual"
                  ? "bg-primary text-background shadow-md scale-102"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>간지 직접 입력 (추천)</span>
            </button>
            <button
              onClick={() => setInputMode("birth")}
              className={`flex-1 py-2 px-4 rounded-full text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                inputMode === "birth"
                  ? "bg-primary text-background shadow-md scale-102"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>생년월일로 입력</span>
            </button>
          </div>

          {/* CARD CONTAINER */}
          <div className="bg-surface-container/60 border border-outline-variant/30 rounded-2xl p-6 md:p-8 backdrop-blur-sm shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <User className="w-48 h-48 text-primary" />
            </div>

            {/* TAB 1: MANUAL DIRECT PILLARS EDITOR */}
            {inputMode === "manual" && (
              <form onSubmit={handleManualSubmit} className="space-y-8 relative z-10">
                <div className="text-center space-y-2">
                  <h3 className="font-serif text-lg text-primary font-medium">
                    천간과 지지 조율 (四柱八字)
                  </h3>
                  <p className="text-xs text-on-surface-variant max-w-lg mx-auto">
                    사주 간지를 직접 알고 계신다면, 아래 시주, 일주, 월주, 년주를 알맞게 선택해 주시구려.
                    선택에 따라 오행의 원소가 실시간으로 변화하여 그 빛을 냅니다.
                  </p>
                </div>

                {/* 4 pillars card selector grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                  
                  {/* HOUR PILLAR (시주) */}
                  <div className={`p-4 rounded-xl border flex flex-col items-center gap-4 transition-all duration-500 shadow-md ${getElemStyles(CELESTIAL_STEMS[hourStem]?.elem)}`}>
                    <div className="text-center">
                      <span className="text-[10px] uppercase font-bold tracking-widest block opacity-70 mb-1">시주 (時柱)</span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-black/20 text-on-surface">태어난 시각</span>
                    </div>

                    <div className="flex flex-col gap-2 w-full text-center">
                      {/* Stem */}
                      <div className="space-y-1">
                        <label className="text-[10px] opacity-60 block">천간 (하늘)</label>
                        <select
                          value={hourStem}
                          onChange={(e) => setHourStem(e.target.value)}
                          className="w-full bg-background/50 text-on-surface border border-outline-variant/40 rounded px-2 py-1.5 text-sm font-bold text-center focus:outline-none focus:border-primary cursor-pointer"
                        >
                          {STEM_LIST.map((stem) => (
                            <option key={stem} value={stem}>
                              {stem} ({CELESTIAL_STEMS[stem].hanja})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Branch */}
                      <div className="space-y-1">
                        <label className="text-[10px] opacity-60 block">지지 (땅)</label>
                        <select
                          value={hourBranch}
                          onChange={(e) => setHourBranch(e.target.value)}
                          className="w-full bg-background/50 text-on-surface border border-outline-variant/40 rounded px-2 py-1.5 text-sm font-bold text-center focus:outline-none focus:border-primary cursor-pointer"
                        >
                          {BRANCH_LIST.map((branch) => (
                            <option key={branch} value={branch}>
                              {branch} ({EARTHLY_BRANCHES[branch].hanja})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Miniature element pill info */}
                    <div className="flex flex-wrap gap-1 justify-center mt-1">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${getElementBadgeColor(CELESTIAL_STEMS[hourStem]?.elem)}`}>
                        {translateElement(CELESTIAL_STEMS[hourStem]?.elem)}
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${getElementBadgeColor(EARTHLY_BRANCHES[hourBranch]?.elem)}`}>
                        {translateElement(EARTHLY_BRANCHES[hourBranch]?.elem)}
                      </span>
                    </div>
                  </div>

                  {/* DAY PILLAR (일주) */}
                  <div className={`p-4 rounded-xl border flex flex-col items-center gap-4 transition-all duration-500 shadow-md ${getElemStyles(CELESTIAL_STEMS[dayStem]?.elem)}`}>
                    <div className="text-center">
                      <span className="text-[10px] uppercase font-bold tracking-widest block opacity-70 mb-1">일주 (日柱)</span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary/20 text-primary border border-primary/30">본인의 본질</span>
                    </div>

                    <div className="flex flex-col gap-2 w-full text-center">
                      {/* Stem */}
                      <div className="space-y-1">
                        <label className="text-[10px] opacity-60 block">천간 (하늘)</label>
                        <select
                          value={dayStem}
                          onChange={(e) => setDayStem(e.target.value)}
                          className="w-full bg-background/50 text-on-surface border border-outline-variant/40 rounded px-2 py-1.5 text-sm font-bold text-center focus:outline-none focus:border-primary cursor-pointer"
                        >
                          {STEM_LIST.map((stem) => (
                            <option key={stem} value={stem}>
                              {stem} ({CELESTIAL_STEMS[stem].hanja})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Branch */}
                      <div className="space-y-1">
                        <label className="text-[10px] opacity-60 block">지지 (땅)</label>
                        <select
                          value={dayBranch}
                          onChange={(e) => setDayBranch(e.target.value)}
                          className="w-full bg-background/50 text-on-surface border border-outline-variant/40 rounded px-2 py-1.5 text-sm font-bold text-center focus:outline-none focus:border-primary cursor-pointer"
                        >
                          {BRANCH_LIST.map((branch) => (
                            <option key={branch} value={branch}>
                              {branch} ({EARTHLY_BRANCHES[branch].hanja})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Miniature element pill info */}
                    <div className="flex flex-wrap gap-1 justify-center mt-1">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${getElementBadgeColor(CELESTIAL_STEMS[dayStem]?.elem)}`}>
                        {translateElement(CELESTIAL_STEMS[dayStem]?.elem)}
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${getElementBadgeColor(EARTHLY_BRANCHES[dayBranch]?.elem)}`}>
                        {translateElement(EARTHLY_BRANCHES[dayBranch]?.elem)}
                      </span>
                    </div>
                  </div>

                  {/* MONTH PILLAR (월주) */}
                  <div className={`p-4 rounded-xl border flex flex-col items-center gap-4 transition-all duration-500 shadow-md ${getElemStyles(CELESTIAL_STEMS[monthStem]?.elem)}`}>
                    <div className="text-center">
                      <span className="text-[10px] uppercase font-bold tracking-widest block opacity-70 mb-1">월주 (月柱)</span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-black/20 text-on-surface">사회적 성패</span>
                    </div>

                    <div className="flex flex-col gap-2 w-full text-center">
                      {/* Stem */}
                      <div className="space-y-1">
                        <label className="text-[10px] opacity-60 block">천간 (하늘)</label>
                        <select
                          value={monthStem}
                          onChange={(e) => setMonthStem(e.target.value)}
                          className="w-full bg-background/50 text-on-surface border border-outline-variant/40 rounded px-2 py-1.5 text-sm font-bold text-center focus:outline-none focus:border-primary cursor-pointer"
                        >
                          {STEM_LIST.map((stem) => (
                            <option key={stem} value={stem}>
                              {stem} ({CELESTIAL_STEMS[stem].hanja})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Branch */}
                      <div className="space-y-1">
                        <label className="text-[10px] opacity-60 block">지지 (땅)</label>
                        <select
                          value={monthBranch}
                          onChange={(e) => setMonthBranch(e.target.value)}
                          className="w-full bg-background/50 text-on-surface border border-outline-variant/40 rounded px-2 py-1.5 text-sm font-bold text-center focus:outline-none focus:border-primary cursor-pointer"
                        >
                          {BRANCH_LIST.map((branch) => (
                            <option key={branch} value={branch}>
                              {branch} ({EARTHLY_BRANCHES[branch].hanja})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Miniature element pill info */}
                    <div className="flex flex-wrap gap-1 justify-center mt-1">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${getElementBadgeColor(CELESTIAL_STEMS[monthStem]?.elem)}`}>
                        {translateElement(CELESTIAL_STEMS[monthStem]?.elem)}
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${getElementBadgeColor(EARTHLY_BRANCHES[monthBranch]?.elem)}`}>
                        {translateElement(EARTHLY_BRANCHES[monthBranch]?.elem)}
                      </span>
                    </div>
                  </div>

                  {/* YEAR PILLAR (년주) */}
                  <div className={`p-4 rounded-xl border flex flex-col items-center gap-4 transition-all duration-500 shadow-md ${getElemStyles(CELESTIAL_STEMS[yearStem]?.elem)}`}>
                    <div className="text-center">
                      <span className="text-[10px] uppercase font-bold tracking-widest block opacity-70 mb-1">년주 (年柱)</span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-black/20 text-on-surface">조상의 토대</span>
                    </div>

                    <div className="flex flex-col gap-2 w-full text-center">
                      {/* Stem */}
                      <div className="space-y-1">
                        <label className="text-[10px] opacity-60 block">천간 (하늘)</label>
                        <select
                          value={yearStem}
                          onChange={(e) => setYearStem(e.target.value)}
                          className="w-full bg-background/50 text-on-surface border border-outline-variant/40 rounded px-2 py-1.5 text-sm font-bold text-center focus:outline-none focus:border-primary cursor-pointer"
                        >
                          {STEM_LIST.map((stem) => (
                            <option key={stem} value={stem}>
                              {stem} ({CELESTIAL_STEMS[stem].hanja})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Branch */}
                      <div className="space-y-1">
                        <label className="text-[10px] opacity-60 block">지지 (땅)</label>
                        <select
                          value={yearBranch}
                          onChange={(e) => setYearBranch(e.target.value)}
                          className="w-full bg-background/50 text-on-surface border border-outline-variant/40 rounded px-2 py-1.5 text-sm font-bold text-center focus:outline-none focus:border-primary cursor-pointer"
                        >
                          {BRANCH_LIST.map((branch) => (
                            <option key={branch} value={branch}>
                              {branch} ({EARTHLY_BRANCHES[branch].hanja})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Miniature element pill info */}
                    <div className="flex flex-wrap gap-1 justify-center mt-1">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${getElementBadgeColor(CELESTIAL_STEMS[yearStem]?.elem)}`}>
                        {translateElement(CELESTIAL_STEMS[yearStem]?.elem)}
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${getElementBadgeColor(EARTHLY_BRANCHES[yearBranch]?.elem)}`}>
                        {translateElement(EARTHLY_BRANCHES[yearBranch]?.elem)}
                      </span>
                    </div>
                  </div>

                </div>

                {/* Submitting Manual */}
                <div className="pt-6 flex justify-center">
                  <button
                    type="submit"
                    className="w-full max-w-md bg-primary text-background font-bold text-sm tracking-wide py-4 px-8 rounded-xl hover:bg-primary-fixed hover:scale-101 duration-300 cursor-pointer shadow-[0_0_20px_rgba(242,202,80,0.3)] hover:shadow-[0_0_30px_rgba(242,202,80,0.5)] transition-all flex items-center justify-center gap-2"
                  >
                    <Sliders className="w-4 h-4" />
                    <span>입력한 사주팔자로 자문 구하기</span>
                  </button>
                </div>
              </form>
            )}

            {/* TAB 2: BIRTHDATE FORM ENTRY */}
            {inputMode === "birth" && (
              <form onSubmit={handleBirthSubmit} className="space-y-6 relative z-10 max-w-xl mx-auto">
                <div className="text-center space-y-2 mb-4">
                  <h3 className="font-serif text-lg text-primary font-medium">
                    생년월일 정보 수집
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    그대가 태어난 우주의 정각(正刻)과 날짜를 일러주시면 도인의 만세력 기법으로 간지를 산출하겠소이다.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Calendar and Gender Toggles */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant block">역법 (달력)</label>
                      <div className="grid grid-cols-2 bg-background/60 p-1 rounded-lg border border-outline-variant/30">
                        <button
                          type="button"
                          onClick={() => setCalendar("solar")}
                          className={`py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                            calendar === "solar" ? "bg-primary text-background shadow" : "text-on-surface-variant hover:text-primary"
                          }`}
                        >
                          양력 (太陽曆)
                        </button>
                        <button
                          type="button"
                          onClick={() => setCalendar("lunar")}
                          className={`py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                            calendar === "lunar" ? "bg-primary text-background shadow" : "text-on-surface-variant hover:text-primary"
                          }`}
                        >
                          음력 (太陰曆)
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant block">성별 (性別)</label>
                      <div className="grid grid-cols-2 bg-background/60 p-1 rounded-lg border border-outline-variant/30">
                        <button
                          type="button"
                          onClick={() => setGender("female")}
                          className={`py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                            gender === "female" ? "bg-primary text-background shadow" : "text-on-surface-variant hover:text-primary"
                          }`}
                        >
                          여성 (陰)
                        </button>
                        <button
                          type="button"
                          onClick={() => setGender("male")}
                          className={`py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                            gender === "male" ? "bg-primary text-background shadow" : "text-on-surface-variant hover:text-primary"
                          }`}
                        >
                          남성 (陽)
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Date Picker Input */}
                  <div className="space-y-2">
                    <label htmlFor="birthdate-field" className="text-xs font-bold uppercase tracking-widest text-on-surface-variant block">태어난 날짜</label>
                    <input
                      id="birthdate-field"
                      type="date"
                      value={birthdate}
                      onChange={(e) => setBirthdate(e.target.value)}
                      required
                      className="w-full bg-background/60 border border-outline-variant/40 focus:border-primary rounded-xl p-3 text-sm font-semibold text-on-surface focus:outline-none tracking-wider text-center cursor-pointer transition-all"
                    />
                  </div>

                  {/* Time Picker Input */}
                  <div className="space-y-2">
                    <label htmlFor="birthtime-field" className="text-xs font-bold uppercase tracking-widest text-on-surface-variant block">태어난 시각 (선택)</label>
                    <input
                      id="birthtime-field"
                      type="time"
                      value={birthtime}
                      onChange={(e) => setBirthtime(e.target.value)}
                      className="w-full bg-background/60 border border-outline-variant/40 focus:border-primary rounded-xl p-3 text-sm font-semibold text-on-surface focus:outline-none tracking-wider text-center cursor-pointer transition-all"
                    />
                    <p className="text-[10px] text-on-surface-variant/70 text-center font-medium mt-1">시각을 공백으로 두면 일간 기준으로 정각을 유추합니다.</p>
                  </div>
                </div>

                {/* Submitting Birth Form */}
                <div className="pt-6 flex justify-center">
                  <button
                    type="submit"
                    className="w-full bg-primary text-background font-bold text-sm tracking-wide py-4 px-8 rounded-xl hover:bg-primary-fixed hover:scale-101 duration-300 cursor-pointer shadow-[0_0_20px_rgba(242,202,80,0.3)] hover:shadow-[0_0_30px_rgba(242,202,80,0.5)] transition-all flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>만세력 기력 산출하여 풀이 보기</span>
                  </button>
                </div>
              </form>
            )}

          </div>

          {/* Quick Informational Notice beneath */}
          <div className="bg-surface-container-low/40 rounded-xl p-4 border border-outline-variant/20 flex gap-4 items-start max-w-2xl mx-auto">
            <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-primary font-serif">도사의 일구비경 (一口秘境)</h4>
              <p className="text-[11px] text-on-surface-variant leading-relaxed">
                전통 명리학에서는 탄생의 날을 기준으로 네 개의 우주적 기둥(사주)과 여덟 개의 문자(팔자)를 통해 평생의 조화를 짚어봅니다. 
                이 사주 입력 기능을 통해 그대에 특화된 1인 단독 명궁 구조가 전체 명리학 보관소(사랑방, 도사상담, 오행조화)에 즉시 적용될 터이니, 
                진정한 수호를 위해 단단히 조율해 주시구려!
              </p>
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
            className="flex flex-col items-center justify-center text-primary font-bold scale-110 transition-colors py-1 px-4 cursor-pointer"
          >
            <User className="w-5 h-5 mb-1 text-primary animate-pulse" />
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
