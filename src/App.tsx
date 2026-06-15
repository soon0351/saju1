/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ScreenId, SajuAnalysis, ChatMessage } from "./types";
import { getDefaultSaju } from "./utils/saju";
import ConsultationRoom from "./components/ConsultationRoom";
import DaeunCompat from "./components/DaeunCompat";
import SajuAnalysisComp from "./components/SajuAnalysisComp";
import FatePainting from "./components/FatePainting";
import SajuInput from "./components/SajuInput";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>("consultation");
  
  // Initialize with a beautiful Default Saju so that navigation works instantly with premium metrics
  const [userSaju, setUserSaju] = useState<SajuAnalysis | null>(getDefaultSaju());
  const [sajuParams, setSajuParams] = useState({
    birthdate: "1995-02-14",
    birthtime: "11:30",
    calendar: "solar" as const,
    gender: "female" as const,
  });

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "dosa",
      text: "에헴... 어서 오시게나. 삼라만상 대자연 속 그대의 운명 비경을 함께 들여다보는 도사의 사랑방이라네. 뜻하지 않은 수심이나 인연에 관한 정겨운 자문이 있다면 이곳에 가만히 들려주시구려. 태어난 날을 일러 사주를 보아도 좋소이다.",
      timestamp: "방금 전",
    },
  ]);

  const handleUpdateSaju = (
    saju: SajuAnalysis,
    birthdate: string,
    birthtime: string,
    cal: "solar" | "lunar",
    gen: "male" | "female"
  ) => {
    setUserSaju(saju);
    setSajuParams({ birthdate, birthtime, calendar: cal, gender: gen });
  };

  const handleAddChatMessage = (msg: ChatMessage) => {
    setChatHistory((prev) => [...prev, msg]);
  };

  const handleNavigation = (screen: ScreenId) => {
    setCurrentScreen(screen);
  };

  // Screen rendering router with matching transitions
  return (
    <div className="w-full h-full min-h-screen bg-background relative selection:bg-primary/30 selection:text-primary transition-colors duration-500 overflow-hidden">
      
      {currentScreen === "consultation" && (
        <ConsultationRoom
          onNavigate={handleNavigation}
          userSaju={userSaju}
          onUpdateSaju={handleUpdateSaju}
          sajuParams={sajuParams}
          chatHistory={chatHistory}
          onAddChatMessage={handleAddChatMessage}
        />
      )}

      {currentScreen === "daeun_compat" && (
        <DaeunCompat
          onNavigate={handleNavigation}
          userSaju={userSaju}
          sajuParams={sajuParams}
        />
      )}

      {currentScreen === "fate_painting" && (
        <FatePainting
          onNavigate={handleNavigation}
          userSaju={userSaju}
        />
      )}

      {currentScreen === "saju_input" && (
        <SajuInput
          onNavigate={handleNavigation}
          userSaju={userSaju}
          onUpdateSaju={handleUpdateSaju}
          sajuParams={sajuParams}
        />
      )}

      {currentScreen === "saju_analysis" && (
        <SajuAnalysisComp
          onNavigate={handleNavigation}
          userSaju={userSaju}
        />
      )}

    </div>
  );
}
