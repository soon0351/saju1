/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SajuPillar {
  name: string; // e.g. "시(時)", "일(日)", "월(月)", "년(年)"
  stem: string; // Celestial stem (Hanja, e.g. "丙")
  stemKorean: string; // Celestial stem (Korean, e.g. "병")
  stemElement: "Wood" | "Fire" | "Earth" | "Metal" | "Water";
  stemEumYang: "Eum" | "Yang";
  branch: string; // Earthly branch (Hanja, e.g. "午")
  branchKorean: string; // Earthly branch (Korean, e.g. "오")
  branchElement: "Wood" | "Fire" | "Earth" | "Metal" | "Water";
  branchEumYang: "Eum" | "Yang";
}

export interface SajuAnalysis {
  pillars: {
    year: SajuPillar;
    month: SajuPillar;
    day: SajuPillar;
    hour: SajuPillar;
  };
  elementPercentages: {
    Wood: number;
    Fire: number;
    Earth: number;
    Metal: number;
    Water: number;
  };
  dominantElement: "Wood" | "Fire" | "Earth" | "Metal" | "Water";
  summary: string;
  advice: {
    fire: string;
    metal: string;
    wood: string;
    earth: string;
  };
  personality: string;
  wealth: string;
  health: string;
  relationship: string;
}

export interface DaeunCycle {
  age: number;
  stemBranch: string; // e.g. "병인"
  elements: string; // e.g. "화/목"
  isActive: boolean;
}

export interface CompatResult {
  score: number;
  grade: "천생연분" | "금상첨화" | "상생화합" | "조율필요" | "주의요망";
  description: string;
  harmonyText: string;
}

export interface ChatMessage {
  id: string;
  sender: "dosa" | "user";
  text: string;
  timestamp: string;
}

export type ScreenId =
  | "consultation"  // 명리학 대가 - 상담실
  | "daeun_compat"  // 대운과 궁합 - 흐름의 변화
  | "fate_painting" // 기운의 형상 - 운명화
  | "saju_analysis" // 운명의 분석 - 사주 풀이
  | "saju_input";   // 개인 사주 직접 입력
