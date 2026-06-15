/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ScreenId, SajuAnalysis } from "../types";
import { Castle, Grid, BrainCircuit, Sparkles, Download, Share2, Palette, RefreshCw, User } from "lucide-react";

interface FatePaintingProps {
  onNavigate: (screen: ScreenId) => void;
  userSaju: SajuAnalysis | null;
}

export default function FatePainting({ onNavigate, userSaju }: FatePaintingProps) {
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const dominantElem = userSaju?.dominantElement || "Fire";
  const dominantText =
    dominantElem === "Fire"
      ? "강렬한 불기운"
      : dominantElem === "Wood"
      ? "푸르른 나무기운"
      : dominantElem === "Water"
      ? "깊고 투명한 물기운"
      : dominantElem === "Earth"
      ? "두텁고 온화한 흙기운"
      : "서늘하고 곧은 금기운";

  const secondaryText =
    dominantElem === "Fire"
      ? "뿌리 깊은 나무"
      : dominantElem === "Wood"
      ? "영묘한 햇살"
      : dominantElem === "Water"
      ? "곧은 소나무 정기"
      : dominantElem === "Earth"
      ? "맑게 굽이치는 온기"
      : "단단 무거운 화강 바위";

  const showNotification = (msg: string) => {
    setAlertMessage(msg);
    setIsAlertOpen(true);
    setTimeout(() => setIsAlertOpen(false), 2000);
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
          <h1 className="font-serif font-semibold text-xl tracking-wide text-primary">선비의 성소</h1>
          <p className="font-sans text-xs text-on-surface-variant font-medium mt-1">명리의 대가</p>
        </div>

        <div className="flex-grow space-y-2">
          {/* xpath target matching //a[contains(., '본원')] | //a[contains(., '나의 운명')] */}
          <a
            onClick={() => onNavigate("daeun_compat")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
            id="painting-to-home"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <Castle className="w-5 h-5 animate-pulse" />
            </span>
            <span className="font-semibold text-sm">본원(本源)</span>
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

          {/* xpath target matching //a[contains(., '사주팔자')] | //span[contains(text(), 'grid_view')]/.. */}
          <a
            onClick={() => onNavigate("saju_analysis")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
            id="painting-to-saju"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <Grid className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">사주팔자</span>
          </a>

          {/* Harmony of Elements (Active) */}
          <a
            onClick={() => onNavigate("fate_painting")}
            className="flex items-center gap-4 bg-primary-container text-background font-semibold px-4 py-3 cursor-pointer rounded-lg shadow-[0_0_15px_rgba(212,175,55,0.2)]"
          >
            <span className="p-1 rounded-md bg-transparent">
              <Sparkles className="w-5 h-5 text-background" />
            </span>
            <span className="text-sm">오행의 조화</span>
          </a>

          {/* xpath target matching //a[contains(., '도사와의 문답')] | //a[contains(., '도사')] | //span[contains(text(), 'psychiatry')]/.. */}
          <a
            onClick={() => onNavigate("consultation")}
            className="flex items-center gap-4 text-on-surface-variant hover:text-primary hover:bg-surface-container-high px-4 py-3 cursor-pointer transition-all duration-300 rounded-lg group"
            id="painting-to-consult"
          >
            <span className="p-1 rounded-md bg-transparent group-hover:bg-primary/10 transition-colors">
              <BrainCircuit className="w-5 h-5" />
            </span>
            <span className="font-semibold text-sm">도사와의 문답</span>
          </a>
        </div>

        <div className="mt-auto border-t border-outline-variant/30 pt-4">
          <div className="text-[11px] text-center text-on-surface-variant/70 italic font-medium">
            "오행의 형상은 마음에 깃든 비경"
          </div>
        </div>
      </nav>

      {/* DETECTED VIEW AREA */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto pb-24 lg:pb-0 custom-scrollbar">
        
        {/* Top Header */}
        <header className="w-full px-6 py-4 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-low/80 backdrop-blur-md relative z-10 shrink-0">
          <h2 className="font-serif font-semibold text-xl text-primary tracking-wide">기운의 형상 • 운명화</h2>
          <div className="flex gap-4">
            <a
              onClick={() => onNavigate("daeun_compat")}
              className="text-xs text-on-surface-variant hover:text-primary cursor-pointer border border-outline-variant/40 rounded-full px-4 py-1.5 hover:bg-primary/5 transition-all duration-300 font-bold"
            >
              나의 운명 (본원)
            </a>
            <a
              onClick={() => onNavigate("saju_analysis")}
              className="text-xs text-on-surface-variant hover:text-primary cursor-pointer border border-outline-variant/40 rounded-full px-4 py-1.5 hover:bg-primary/5 transition-all duration-300 font-bold"
            >
              사주보기
            </a>
            <a
              onClick={() => onNavigate("consultation")}
              className="text-xs text-primary font-bold border border-primary/30 rounded-full px-4 py-1.5 hover:bg-primary/5 transition-all duration-300 cursor-pointer"
            >
              도사와의 문답
            </a>
          </div>
        </header>

        {/* Outer Grid content layout */}
        <div className="flex-grow p-6 max-w-6xl mx-auto w-full flex flex-col items-center justify-center space-y-8 animate-fade-in relative z-10">
          
          {/* Upper Title */}
          <div className="text-center max-w-2xl">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-primary mb-2">운명의 형상화</h1>
            <p className="text-xs text-on-surface-variant font-semibold tracking-wide">
              보이지 않는 오행의 기운이 한 폭의 장엄한 수묵화로 수놓아진 그대 영혼의 풍경이외다.
            </p>
          </div>

          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* LEFT SIDE: Beautiful Saju Scroll Frame with element-colored sun/lake */}
            <div className="lg:col-span-8 bg-surface-container border border-outline-variant/30 rounded-xl overflow-hidden relative lattice-notch shadow-2xl glow-fire flex flex-col justify-between">
              
              {/* Inner Decorative Wooden Frame Margin */}
              <div className="absolute inset-4 border border-outline/10 z-10 pointer-events-none rounded"></div>

              {/* Landscape Canvas area */}
              <div className="relative w-full aspect-video lg:aspect-[16/10] overflow-hidden bg-background">
                {/* Stunning Red Sun craggy mountains display matching custom user elements */}
                <img
                  alt="Saju Landscape Scroll Painting"
                  className="w-full h-full object-cover transition-transform duration-[20s] hover:scale-110 ease-linear cursor-grab"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmy7KZMickeqeYtMDi0zkAQi3B9TF3siMaDo_Wo1dxZGVtmREOH1czP6BKJWMP5pbC7g12LoCWTCn22Emw7ZBu5FOrSPeEQD3T4vALEsPvtjhxN9dyw53XM1UwvZLszTcsf2go__NBN0XjFb39k57v4n2RzmaA92D2e2my5go5U3teJ9ZvfeUg2fOOErCdUaXzBxq8hshFbtJSlZEZQ18cXNdcV28Z2kyM2psx09eFPSdQhOFXBVAOoBIArWm3iEeg3_Q1UQ7sJbg"
                />
                
                {/* Subtle gradient to dark mode bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-surface-container/10 pointer-events-none z-10"></div>
              </div>

              {/* Elemental tags overlays inside frame */}
              <div className="p-4 border-t border-outline-variant/20 bg-surface-container-high/60 flex items-center justify-between z-20">
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-background/80 backdrop-blur-md border border-error/30 text-error font-bold text-[10px] rounded uppercase tracking-wider">
                    {dominantText}
                  </span>
                  <span className="px-3 py-1 bg-background/80 backdrop-blur-md border border-primary/35 text-primary font-bold text-[10px] rounded uppercase tracking-wider">
                    {secondaryText}
                  </span>
                </div>
                <div className="text-[10px] text-on-surface-variant font-bold italic tracking-wide">
                  "그대의 오행 주기가 묘사한 유려한 풍경"
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Interpretation "도사의 화필" */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              
              {/* Painting analysis card */}
              <div className="flex-1 bg-surface-container border border-outline-variant/30 rounded-xl p-6 relative lattice-notch flex flex-col justify-between shadow-lg">
                <div>
                  <div className="flex items-center gap-3 border-b border-outline-variant/35 pb-3 mb-4">
                    <span className="p-1 rounded bg-primary/10 text-primary">
                      <Palette className="w-5 h-5" />
                    </span>
                    <h3 className="font-serif font-semibold text-base text-primary">도사의 화필</h3>
                  </div>

                  <div className="text-sm text-on-surface-variant leading-relaxed text-justify space-y-4">
                    <p>
                      서쪽 능선을 도도하게 다스리는 저 붉고 형형한 진홍빛 태양을 보시구려. 이는 그대의 주된 천지 기운인{" "}
                      <strong className="text-error font-bold">병화(丙火)</strong>가 찬란히 솟구쳐 대운의 지평을 수놓은 형상이라, 장고한 카리스마가 물결치고 있소이다.
                    </p>
                    <p>
                      수묵의 농담으로 물든 험준한 절벽 소나무들은 그대를 단단하게 지탱해 주는 목(木)의 기운을 상징하는 법. 비록 외롭게 소나무 한 그루 서 있을지라도 뿌리가 무척이나 깊어, 그대의 큰 가치를 묵묵히 지원하는 땔감이 될 것임이라. 에헴.
                    </p>
                    <p className="border-l-2 border-primary/30 pl-3 italic text-xs text-on-surface-variant/80">
                      "골짜기에 피어오르는 찬 서리마저 태양의 열정에 향할 때, 만물이 그대의 따뜻한 품에 귀의하리다."
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    onClick={() => showNotification("그대의 운명 비경이 서첩 보관소에 안전하게 저장되었소.")}
                    className="w-full bg-primary hover:bg-primary-fixed text-background py-3 font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>그림을 서첩에 저장하기</span>
                  </button>

                  <button
                    onClick={() => showNotification("운명의 수작이 천리 교감으로 동지들에게 전달되었소.")}
                    className="w-full border border-primary hover:bg-primary/10 text-primary py-3 font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>운명 공유하기</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Temporary toast alert */}
        {isAlertOpen && (
          <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-surface-container border border-primary text-primary font-bold text-sm px-6 py-3 rounded-lg shadow-[0_0_20px_rgba(242,202,80,0.3)] animate-bounce z-50">
            {alertMessage}
          </div>
        )}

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
