/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SajuAnalysis, SajuPillar, DaeunCycle, CompatResult } from "../types";

// Dictionary of Celestial Stems (천간)
export const CELESTIAL_STEMS: Record<
  string,
  { hanja: string; elem: "Wood" | "Fire" | "Earth" | "Metal" | "Water"; eumyang: "Eum" | "Yang" }
> = {
  갑: { hanja: "甲", elem: "Wood", eumyang: "Yang" },
  을: { hanja: "乙", elem: "Wood", eumyang: "Eum" },
  병: { hanja: "丙", elem: "Fire", eumyang: "Yang" },
  정: { hanja: "丁", elem: "Fire", eumyang: "Eum" },
  무: { hanja: "戊", elem: "Earth", eumyang: "Yang" },
  기: { hanja: "己", elem: "Earth", eumyang: "Eum" },
  경: { hanja: "庚", elem: "Metal", eumyang: "Yang" },
  신: { hanja: "辛", elem: "Metal", eumyang: "Eum" },
  임: { hanja: "壬", elem: "Water", eumyang: "Yang" },
  계: { hanja: "癸", elem: "Water", eumyang: "Eum" },
};

// Dictionary of Earthly Branches (지지)
export const EARTHLY_BRANCHES: Record<
  string,
  { hanja: string; elem: "Wood" | "Fire" | "Earth" | "Metal" | "Water"; eumyang: "Eum" | "Yang" }
> = {
  자: { hanja: "子", elem: "Water", eumyang: "Yang" }, // (Actually body is Eum, use is Yang, but standard Water)
  축: { hanja: "丑", elem: "Earth", eumyang: "Eum" },
  인: { hanja: "寅", elem: "Wood", eumyang: "Yang" },
  묘: { hanja: "卯", elem: "Wood", eumyang: "Eum" },
  진: { hanja: "辰", elem: "Earth", eumyang: "Yang" },
  사: { hanja: "巳", elem: "Fire", eumyang: "Eum" }, // (Body is Yang, use is Eum, but standard Fire)
  오: { hanja: "午", elem: "Fire", eumyang: "Yang" },
  미: { hanja: "未", elem: "Earth", eumyang: "Eum" },
  신: { hanja: "申", elem: "Metal", eumyang: "Yang" },
  유: { hanja: "酉", elem: "Metal", eumyang: "Eum" },
  술: { hanja: "戌", elem: "Earth", eumyang: "Yang" },
  해: { hanja: "亥", elem: "Water", eumyang: "Eum" },
};

const STEMS_LIST = ["갑", "을", "병", "정", "무", "기", "경", "신", "임", "계"];
const BRANCHES_LIST = ["자", "축", "인", "묘", "진", "사", "오", "미", "신", "유", "술", "해"];

/**
 * Derives a deterministic index based on a string input key
 */
function getDeterministicIndex(key: string, max: number): number {
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = key.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % max;
}

/**
 * Calculates Saju based on birthday & birthtime
 */
export function calculateSaju(
  birthdate: string,
  birthtime: string = "",
  calendar: "solar" | "lunar" = "solar",
  _gender: "male" | "female" = "female"
): SajuAnalysis {
  // If no birthdate is supplied, or on default load, return the EXACT mockup Saju configuration
  if (!birthdate) {
    return getDefaultSaju();
  }

  // Derive pillars deterministically based on input date to ensure consistency
  const dateSeed = `${calendar}_${birthdate}_${birthtime}`;
  
  // Year Pillar
  const yearStemIdx = getDeterministicIndex(dateSeed + "_year_stem", 10);
  const yearBranchIdx = getDeterministicIndex(dateSeed + "_year_branch", 12);
  const yearStem = STEMS_LIST[yearStemIdx];
  const yearBranch = BRANCHES_LIST[yearBranchIdx];

  // Month Pillar
  const monthStemIdx = (yearStemIdx * 2 + getDeterministicIndex(dateSeed + "_month_stem", 5)) % 10;
  const monthBranchIdx = getDeterministicIndex(dateSeed + "_month_branch", 12);
  const monthStem = STEMS_LIST[monthStemIdx];
  const monthBranch = BRANCHES_LIST[monthBranchIdx];

  // Day Pillar
  const dayStemIdx = getDeterministicIndex(dateSeed + "_day_stem", 10);
  const dayBranchIdx = getDeterministicIndex(dateSeed + "_day_branch", 12);
  const dayStem = STEMS_LIST[dayStemIdx];
  const dayBranch = BRANCHES_LIST[dayBranchIdx];

  // Hour Pillar
  let hourStem = "임";
  let hourBranch = "자";
  if (birthtime) {
    const [hours] = birthtime.split(":").map(Number);
    // Map hour to branch
    const branchHourIndex = Math.floor(((hours + 1) % 24) / 2) % 12;
    hourBranch = BRANCHES_LIST[branchHourIndex];
    hourStem = STEMS_LIST[(dayStemIdx * 2 + branchHourIndex) % 10];
  } else {
    // Deterministic fallback
    const hourStemIdx = getDeterministicIndex(dateSeed + "_hour_stem", 10);
    const hourBranchIdx = getDeterministicIndex(dateSeed + "_hour_branch", 12);
    hourStem = STEMS_LIST[hourStemIdx];
    hourBranch = BRANCHES_LIST[hourBranchIdx];
  }

  const makePillar = (name: string, stemKey: string, branchKey: string): SajuPillar => {
    const s = CELESTIAL_STEMS[stemKey] || CELESTIAL_STEMS["병"];
    const b = EARTHLY_BRANCHES[branchKey] || EARTHLY_BRANCHES["오"];
    return {
      name,
      stem: s.hanja,
      stemKorean: stemKey,
      stemElement: s.elem,
      stemEumYang: s.eumyang,
      branch: b.hanja,
      branchKorean: branchKey,
      branchElement: b.elem,
      branchEumYang: b.eumyang,
    };
  };

  const yearPillar = makePillar("년(年)", yearStem, yearBranch);
  const monthPillar = makePillar("월(月)", monthStem, monthBranch);
  const dayPillar = makePillar("일(日) - 나", dayStem, dayBranch);
  const hourPillar = makePillar("시(時)", hourStem, hourBranch);

  // Compute percentages of 5 elements in Saju (8 parts total, 12.5% each)
  const pillarsList = [yearPillar, monthPillar, dayPillar, hourPillar];
  const elementsCount = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  
  pillarsList.forEach((p) => {
    elementsCount[p.stemElement]++;
    elementsCount[p.branchElement]++;
  });

  const totalPoints = 8;
  const percentages = {
    Wood: Math.round((elementsCount.Wood / totalPoints) * 100),
    Fire: Math.round((elementsCount.Fire / totalPoints) * 100),
    Earth: Math.round((elementsCount.Earth / totalPoints) * 100),
    Metal: Math.round((elementsCount.Metal / totalPoints) * 100),
    Water: Math.round((elementsCount.Water / totalPoints) * 100),
  };

  // Ensure sum is exactly 100
  const sum = percentages.Wood + percentages.Fire + percentages.Earth + percentages.Metal + percentages.Water;
  if (sum !== 100) {
    percentages.Fire += (100 - sum); // Adjust Fire slightly to keep it mathematically correct
  }

  // Find dominant elements
  let maxElem: "Wood" | "Fire" | "Earth" | "Metal" | "Water" = "Fire";
  let maxVal = -1;
  (Object.keys(percentages) as Array<"Wood" | "Fire" | "Earth" | "Metal" | "Water">).forEach((k) => {
    if (percentages[k] > maxVal) {
      maxVal = percentages[k];
      maxElem = k;
    }
  });

  // Dynamic readings generation based on dominant element
  let summary = "";
  let advice = { fire: "", metal: "", wood: "", earth: "" };
  let personality = "";
  let wealth = "";
  let health = "";
  let relationship = "";

  if (maxElem === "Fire") {
    summary = `그대의 사주는 뜨거운 타오름이 만연하는 형국이외다. 주변을 환히 밝히는 밝은 힘은 타인으로 하여금 감탄을 자아내며 수많은 인연을 이끄는 카리스마가 가득하오.`;
    advice = {
      fire: "불길을 다스리라: 넘치는 열정이 때론 그대 자신을 소진할 수 있으니 쉼을 아끼지 마시오.",
      metal: "쇠를 단련하라: 맺고 끊음을 신중히 하여 일을 구상할 때는 정교한 지혜로 마무리를 다듬으라.",
      wood: "뿌리를 기르라: 지식을 축적하고 학문에 끊임없이 문을 두드려 내면의 땔감을 비축하시오.",
      earth: "조화를 이루라: 대지처럼 묵직하고 서늘한 이성으로 뜨거운 본원을 조절하시구려."
    };
    personality = `${dayStem}화(${dayPillar.stemKorean}火)의 기운을 담고 태어났으니, 하늘 높이 솟구치는 기개가 찬란하오. 솔직담백하며 뒤끝이 없고, 대의를 향해 담대하게 나아가는 영웅적인 성향이라네.`;
    wealth = `재물은 금(金)인데 사주의 뜨거움에 녹아내리기 쉬우니, 기분에 휩쓸린 즉흥적인 투자나 화려한 지출을 각별히 경계해야 안식을 얻으리오.`;
    health = `화(火)의 왕성함은 호쾌한 기운을 주나 심장과 혈관, 가슴 깊이 차오르는 노여움을 내리는 데 집중하고 서늘한 바람을 가까이해야 건강을 지킬 터요.`;
    relationship = `주변의 열광적인 연정이 밀려올 터이나, 성급한 불길은 쉽게 꺼질 수도 있으리라. 흙(土)처럼 인내해 주고 물(水)처럼 고요히 안아줄 짝을 찾으시오.`;
  } else if (maxElem === "Wood") {
    summary = `그대의 사주는 곧고 깊은 늘푸른 숲의 풍경이외다. 어떤 역경 속에서도 하늘을 향해 자라나는 나무처럼 생명력과 추진력이 넘치는 군자(君子)의 격이라오.`;
    advice = {
      fire: "불꽃을 지피라: 그대의 지혜와 재능을 널리 알리고 세상 속으로 찬란하게 퍼뜨리시구려.",
      metal: "가지치기를 하라: 불필요한 고집과 욕심을 단호히 쳐내야 더 크고 곧은 거목이 되리라.",
      wood: "뿌리를 굳건히 삼으라: 기본에 집중하고 초심의 겸손을 잃지 않는 한 실패는 없으리라.",
      earth: "대지를 비옥하게 세우라: 포용력을 가지고 만인에게 너른 마당을 펼쳐주시오."
    };
    personality = `목(木)의 강직함을 지니고 태어난 이여, 옳고 그름을 깊이 고민하는 선비와 같소. 배움을 좋아하며 늘 새로운 일을 도모하여 세상을 번영으로 이끌고자 노력하네.`;
    wealth = `재물은 토(土)이니 단단한 땅을 가꾸듯 적금과 문서로 재산을 축적하는 것이 바람직하지요. 섣부른 투자는 뿌리가 약한 나무를 뽑아낼 수 있으니 절대 삼가게.`;
    health = `목(木)이 성하면 간과 피로의 누적이 극심할 수 있으니 푸르른 채소를 아끼지 말고 대자연 속에 머물며 피로를 시급히 다스려야 하오.`;
    relationship = `따뜻한 눈빛으로 다정다감함을 품고 있으나 고집이 때로 성가실 수 있지요. 불(火)처럼 지혜롭고 흙(土)처럼 그대를 품는 연인을 아끼시오.`;
  } else if (maxElem === "Water") {
    summary = `그대의 사주는 깊은 밤 고요히 흘러 마침내 바다에 이르는 물결과 같구려. 유연한 지혜와 깊이를 헤아리기 힘든 기품이 세상을 정화시키도다.`;
    advice = {
      fire: "따스함을 지피라: 고요함 속에 갇히지 말고 빛을 향해 문을 열어 본원의 신명을 피워내시오.",
      metal: "맑은 원천을 지키라: 불필요한 잡념을 씻어내어 맑고 곧은 순리를 추구하시길 원하오.",
      wood: "흐름을 인도하라: 재능이라는 긴 수레바퀴를 굴려 배움과 가르침을 끊임없이 실천하구려.",
      earth: "제방을 세우라: 흘러넘치는 생각을 가두는 정갈한 규칙과 원칙의 기둥을 확고히 세우시오."
    };
    personality = `수(水)의 깊은 심연을 품고 태어났으니, 직관력과 유연함은 하늘 아래 으뜸이오. 주변 환경에 잘 동화하되 결코 본래의 깊고 맑은 자태를 잃지 않는 장점이 있구려.`;
    wealth = `그대에게 재물은 화(火)이니, 뜨거운 동력을 만들어 적극적으로 도전할 때 커지거늘. 안주하지 말고 과감하게 실현 가능한 목표에 투자하면 성취를 이루리라.`;
    health = `신기(腎氣)가 지나치기 쉬우니 하반신의 피로를 부단히 살피고, 마음의 한기나 우울한 서릿발을 온정 어린 긍정으로 녹여야 기력이 보존될 것이오.`;
    relationship = `강제로 상대를 지배하려 하지 않고 스며들듯 마음을 훔치오. 다정한 대화와 단단한 신념을 지닌 목(木)과 금(金)의 기운을 지닌 짝과 좋은 합을 이룰 터요.`;
  } else if (maxElem === "Earth") {
    summary = `그대의 사주는 거대하고 온화하여 모든 생명을 먹여 기르는 신령스러운 토지와 같소. 묵묵히 자리를 지키며 타인의 고통을 쓸어안아 주는 듬직함이 있구려.`;
    advice = {
      fire: "태양을 비추라: 고결한 배움과 예술적 심미안을 통하여 정체된 기운을 환하게 깨우시오.",
      metal: "보석을 깎아내라: 깊은 땅속에 묻어둔 그대의 진짜 재능을 세상 밖으로 드러낼 수 있게 가꾸시오.",
      wood: "밭을 갈러 나가라: 게으름과 요행을 멀리하고 행동력과 기민함을 통해 대지에 길을 내시오.",
      earth: "포용하되 중심을 잡으라: 고집에 빠지지 말고 너른 포용의 큰 강물을 흘려보내시오."
    };
    personality = `토(土)의 은혜를 받들고 태어나, 신의(信義)를 생명처럼 무겁게 여기는 묵묵한 사람이오. 말수가 적고 듬직하여 누구나 믿고 의지하는 높은 산과 같소이다.`;
    wealth = `그대에게 재물은 수(水)이니, 끊임없이 흐르는 현금의 흐름을 잘 설계해야 장엄한 소출을 얻으리라. 소극적인 저축보다 안전한 자산의 틈을 넓혀라.`;
    health = `위장과 비장 등 소화계의 열과 습을 다스려야 기운이 멈추지 않고 흘러가오. 식단을 소박하고 성스럽게 조절하고 자주 걸으시구려.`;
    relationship = `모성애와 묵직한 신뢰로 상대방을 감복시키니 만인의 귀감이 되오. 목(木)의 기개가 상생의 자극을 주고 금(金)의 정확함이 길을 터줄 것이오.`;
  } else { // Metal
    summary = `그대의 사주는 단단한 바위에서 서늘하게 우러나오는 서릿발의 칼날 같소이다. 정의롭고 정교하며, 불의를 참지 못하고 정돈된 지식을 우러르게 하오.`;
    advice = {
      fire: "틀을 녹이시오: 너무 차가운 냉기를 다정한 가슴과 은은한 미소로 따스하게 녹여야 길이 보이오.",
      metal: "날카로움을 벼리라: 정밀한 한 분야의 정점에 서 성현의 법도를 따르고 세우라.",
      wood: "온기를 탐하라: 넉넉한 인심과 포장하지 않은 진심 어린 베풂을 통해 공덕의 숲을 쌓으시오.",
      earth: "토양을 넉넉히 가꾸라: 단단함을 거두고 부드러운 순응을 배워 풍유로운 지혜를 입구려."
    };
    personality = `금(金)의 서릿발 정기를 타 타고난 그대, 맺고 끊음이 칼로 벤 듯 명확하오. 약속을 천금같이 지키며 융통성이 부족해 보일 정도로 올바른 기품을 풍기도다.`;
    wealth = `재물은 목(木)이니, 창조적이고 활력 넘치는 도전을 성사시켜 얻는 격이오. 기회를 포착했다면 서두르지 말고 정돈된 계획으로 수확에 만전을 기하시오.`;
    health = `기관지나 폐 건강 등 호흡기 질환과 대장 기능의 조화를 유의해야 피로가 무겁지 않소. 서늘한 공기를 피하고 한방차를 곁에 두고 달여 마시게.`;
    relationship = `한번 마음을 열면 목숨이 다할 때까지 충직함을 다하오. 화(火)의 열정이 그대의 매력의 문을 정답게 열어줄 것이며, 수(水)의 지혜가 화답하리라.`;
  }

  return {
    pillars: {
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: hourPillar,
    },
    elementPercentages: percentages,
    dominantElement: maxElem,
    summary,
    advice,
    personality,
    wealth,
    health,
    relationship,
  };
}

/**
 * Returns the exact default Saju configuration matching the luxury dashboard mockup (Imperial Sage)
 */
export function getDefaultSaju(): SajuAnalysis {
  const pList = {
    hour: {
      name: "시(時)",
      stem: "癸",
      stemKorean: "계",
      stemElement: "Water" as const,
      stemEumYang: "Eum" as const,
      branch: "亥",
      branchKorean: "해",
      branchElement: "Water" as const,
      branchEumYang: "Eum" as const,
    },
    day: {
      name: "일(日) - 나",
      stem: "丙",
      stemKorean: "병",
      stemElement: "Fire" as const,
      stemEumYang: "Yang" as const,
      branch: "午",
      branchKorean: "오",
      branchElement: "Fire" as const,
      branchEumYang: "Yang" as const,
    },
    month: {
      name: "월(月)",
      stem: "甲",
      stemKorean: "갑",
      stemElement: "Wood" as const,
      stemEumYang: "Yang" as const,
      branch: "寅",
      branchKorean: "인",
      branchElement: "Wood" as const,
      branchEumYang: "Yang" as const,
    },
    year: {
      name: "년(年)",
      stem: "戊",
      stemKorean: "무",
      stemElement: "Earth" as const,
      stemEumYang: "Yang" as const,
      branch: "辰",
      branchKorean: "진",
      branchElement: "Earth" as const,
      branchEumYang: "Yang" as const,
    },
  };

  return {
    pillars: pList,
    elementPercentages: {
      Wood: 25,
      Fire: 35,
      Earth: 20,
      Metal: 0,
      Water: 20,
    },
    dominantElement: "Fire",
    summary: `강렬한 불의 기운(火)이 지배적이니 열정과 지혜가 가득하고 타인에게 밝은 기운을 나누어 중심에서 활동하는 영웅적 매력이 우뚝 솟아 있소이다.`,
    advice: {
      fire: "그대의 밝은 불기운이 사람들을 끌어모으오. 이 타고난 카리스마를 지도력으로 삼되, 스스로 뜨겁게 타버리지 않도록 휴식과 명상을 경계 삼으시오.",
      metal: "의식적으로 기율과 마무리를 연습하시오. 체계와 정확성 같은 '금(金)'의 서늘하고 묵직한 기운이 그대의 불꽃을 조화롭게 갈고닦을 것이오.",
      wood: "그대의 불을 지피는 나무(木) 기운이 고서의 지혜처럼 튼튼하오. 계속해서 배우고 전적으로 성장하시오. 그대의 뿌리는 가물지 않고 굳건하다네.",
      earth: "힘든 시기에는 푸르른 물가에 조용히 어우러져 머물거나 서늘하고 담백한 색을 곁에 두고 가까이하여 내면의 활활 타는 뜨거움을 안락하게 식히시구려."
    },
    personality: "병화(丙火)의 날에 태어났으니 그대는 드넓은 대지 위에 찬란하게 빛나는 태양과 같소. 눈부시고 너그러우며 타인에게 따스함을 주고 자연스럽게 무리의 지배적인 중심이 되지요. 허나 강렬한 빛이 때론 타인을 지치게 함도 알아야 하오.",
    wealth: "그대에게 재물은 단단한 금(金)의 정기인데, 현재 사주에서는 조금 약하거나 숨어 있는 형국이오. 이는 돈이 메마른 게 아니요 기틀과 마무리의 정밀함이 수련되어야 큰 복이 쏟아진다는 뜻이라네. 성급한 투자보다는 정밀한 계산에 매진하시오.",
    health: "불 같은 왕성함이 활력을 부어주나 과열(過熱)하여 머리로 피가 쏠리는 현상을 경계해야 하오. 심혈관계와 안진(눈)을 소중히 보살피고 역동적인 낮 뒤에 깊은 밤의 수면으로 고요한 음양의 조화를 수호하시오.",
    relationship: "따스함으로 누구에게나 귀인(貴人)이 되어 사람들을 쉽게 끌어당기나 고집 어린 주도권을 부단히 경계해야 훌륭하네. 반려자로는 그대의 불씨를 소중히 품는 기름진 흙(土)이나 차가움을 씻는 물(水)의 성향을 지닌 파트너가 만복의 조화를 이끌 터요.",
  };
}

/**
 * Calculates a list of Dae-un (Major Luck) 10-year timelines based on birth year
 */
export function getDaeunTimeline(birthdate: string, _calendar: "solar" | "lunar" = "solar"): DaeunCycle[] {
  let birthYear = 1995;
  if (birthdate && birthdate.includes("-")) {
    const parts = birthdate.split("-");
    const parsed = parseInt(parts[0], 10);
    if (!isNaN(parsed)) {
      birthYear = parsed;
    }
  } else if (birthdate === "정보 직접 입력") {
    birthYear = 1992;
  }

  const currentYear = new Date().getFullYear(); // 2026
  const age = Math.max(0, currentYear - birthYear);

  // Default Daeun start age (대운수) is usually between 1 to 10.
  // We determine it deterministically based on the birth date seed so that it remains stable yet unique.
  let daeunStart = 4; // match original mockup default
  if (birthdate && birthdate !== "1995-02-14" && birthdate !== "정보 직접 입력") {
    let hash = 0;
    for (let i = 0; i < birthdate.length; i++) {
      hash = birthdate.charCodeAt(i) + ((hash << 5) - hash);
    }
    daeunStart = (Math.abs(hash) % 10) + 1; // 1 to 10
  }

  // Generate 6 stages starting from daeunStart
  const stemList = ["갑", "을", "병", "정", "무", "기", "경", "신", "임", "계"];
  const branchList = ["자", "축", "인", "묘", "진", "사", "오", "미", "신", "유", "술", "해"];

  // Deterministic starting indices for Daeun stems/branches
  let stemIdx = 0; // '갑'
  let branchIdx = 0; // '자'
  if (birthdate && birthdate !== "1995-02-14" && birthdate !== "정보 직접 입력") {
    let hash = 0;
    for (let i = 0; i < birthdate.length; i++) {
      hash = birthdate.charCodeAt(i) + ((hash << 5) - hash);
    }
    stemIdx = Math.abs(hash) % 10;
    branchIdx = Math.abs(hash) % 12;
  } else if (birthdate === "1995-02-14" || birthdate === "정보 직접 입력") {
    // Keep exact mockup values for default: 갑자(4), 을축(14), 병인(24), 정묘(34), 무진(44), 기사(54)
    stemIdx = 0;
    branchIdx = 0;
  }

  const cycles: DaeunCycle[] = [];
  for (let i = 0; i < 6; i++) {
    const cycleAge = daeunStart + (i * 10);
    const s = stemList[(stemIdx + i) % 10];
    const b = branchList[(branchIdx + i) % 12];
    const stemBranch = s + b;

    const sElem = CELESTIAL_STEMS[s]?.elem || "Fire";
    const bElem = EARTHLY_BRANCHES[b]?.elem || "Wood";
    const elemMap: Record<string, string> = {
      Wood: "목",
      Fire: "화",
      Earth: "토",
      Metal: "금",
      Water: "수",
    };
    const elements = `${elemMap[sElem]}/${elemMap[bElem]}`;

    cycles.push({
      age: cycleAge,
      stemBranch,
      elements,
      isActive: false,
    });
  }

  // Determine active index based on current age matching:
  // e.g. if age is 34, and cycles has ages 4, 14, 24, 34, 44, 54, then index 3 is active since 34 >= 34 and < 44.
  let activeIndex = 0;
  if (age < daeunStart) {
    activeIndex = 0;
  } else {
    for (let i = 0; i < cycles.length; i++) {
      if (age >= cycles[i].age && (i === cycles.length - 1 || age < cycles[i + 1].age)) {
        activeIndex = i;
        break;
      }
    }
  }

  return cycles.map((c, idx) => ({
    ...c,
    isActive: idx === activeIndex,
  }));
}

/**
 * Calculates compatibility (궁합) deterministically between user and partner
 */
export function calculateCompatibility(
  userName: string,
  _userBirth: string,
  partnerName: string,
  _partnerBirth: string,
  _partnerGender: "male" | "female"
): CompatResult {
  if (!userName || !partnerName) {
    return {
      score: 88,
      grade: "상생화합",
      description: "그대들과 짝의 운명 속 오행들이 단단하게 교감하며 은은한 화합을 부르고 있소이다.",
      harmonyText: "나무(木)와 불(火)의 결합처럼 서로 자극을 주고 성장의 원동력이 되나, 과열을 낮추려 신중히 대화하기를 요구하오."
    };
  }

  const combinedSeed = `${userName}_vs_${partnerName}`;
  const scoreRaw = 65 + getDeterministicIndex(combinedSeed + "_score", 31); // 65 ~ 95
  const score = Math.min(scoreRaw, 99);

  let grade: "천생연분" | "금상첨화" | "상생화합" | "조율필요" | "주의요망" = "상생화합";
  let description = "";
  let harmonyText = "";

  if (score >= 90) {
    grade = "천생연분";
    description = `하늘이 짝지어 준 수려한 인연이라 일컫소! 두 분의 기운이 한몸처럼 흘러, 가물어 마른 땅에 단비가 마르지 않고 대지가 부활하는 듯한 찬란한 만남이외다.`;
    harmonyText = `${userName}의 따뜻한 화(火) 기운과 ${partnerName}의 깊고 융통성 있는 수(水) 혹은 토(土) 기운이 서로의 단점을 지혜롭게 덮고, 함께 있을 때 세상을 호령할 대운이 터지도다.`;
  } else if (score >= 80) {
    grade = "금상첨화";
    description = `두 눈을 의심할 정도의 훌륭한 조화로다. 서로가 서로의 운 성정에 윤기 흐르는 풍요를 배가시키는 짝이니 더없이 아름다운 궁합이외다.`;
    harmonyText = `${userName}와 ${partnerName}은 하나가 불을 지피면 다른 하나가 아름다운 가마를 데우듯, 창조적 활력과 성실한 문서운이 함께 맞물려 부귀를 축적하기 매매 돋보이는 궁합이외다.`;
  } else if (score >= 75) {
    grade = "상생화합";
    description = `서로 아끼고 배려하며 은은한 덕택을 누릴 상생의 기운이 매우 건장하구려. 무난하며 다투어도 금방 화해의 길이 열리는 축복의 자리이외다.`;
    harmonyText = `${userName}과 ${partnerName}의 오행은 서로 상충(沖)하는 살을 피하고 있으며, 부드럽게 지탱하여 인생 역경에서도 손을 맞잡고 인내의 열매를 성취해 내는 견고함이 있소이다.`;
  } else {
    grade = "조율필요";
    description = `기운의 성정이 서로 드세어 상호 조율과 깊은 대화가 요구되는 살얼음판의 합이로다. 마음의 태세를 유연히 가져야 관계가 지속되리오.`;
    harmonyText = `한쪽의 강한 불기운과 한쪽의 완강한 쇠(金)가 서로 타협을 거치지 않고 직접 부딪칠 수 있으니, 함께 서늘한 서고에 모여 교양의 숨결로 대화하는 훈련을 부단히 행해야 하오.`;
  }

  return {
    score,
    grade,
    description,
    harmonyText,
  };
}

/**
 * Generates a complete SajuAnalysis object from custom user selected pillars directly
 */
export function generateSajuFromPillars(
  yearStem: string,
  yearBranch: string,
  monthStem: string,
  monthBranch: string,
  dayStem: string,
  dayBranch: string,
  hourStem: string,
  hourBranch: string
): SajuAnalysis {
  const makePillar = (name: string, stemKey: string, branchKey: string): SajuPillar => {
    const s = CELESTIAL_STEMS[stemKey] || CELESTIAL_STEMS["병"];
    const b = EARTHLY_BRANCHES[branchKey] || EARTHLY_BRANCHES["오"];
    return {
      name,
      stem: s.hanja,
      stemKorean: stemKey,
      stemElement: s.elem,
      stemEumYang: s.eumyang,
      branch: b.hanja,
      branchKorean: branchKey,
      branchElement: b.elem,
      branchEumYang: b.eumyang,
    };
  };

  const yearPillar = makePillar("년(年)", yearStem, yearBranch);
  const monthPillar = makePillar("월(月)", monthStem, monthBranch);
  const dayPillar = makePillar("일(日) - 나", dayStem, dayBranch);
  const hourPillar = makePillar("시(時)", hourStem, hourBranch);

  const pillarsList = [yearPillar, monthPillar, dayPillar, hourPillar];
  const elementsCount = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  
  pillarsList.forEach((p) => {
    elementsCount[p.stemElement]++;
    elementsCount[p.branchElement]++;
  });

  const totalPoints = 8;
  const percentages = {
    Wood: Math.round((elementsCount.Wood / totalPoints) * 100),
    Fire: Math.round((elementsCount.Fire / totalPoints) * 100),
    Earth: Math.round((elementsCount.Earth / totalPoints) * 100),
    Metal: Math.round((elementsCount.Metal / totalPoints) * 100),
    Water: Math.round((elementsCount.Water / totalPoints) * 100),
  };

  // Ensure sum is exactly 100
  const sum = percentages.Wood + percentages.Fire + percentages.Earth + percentages.Metal + percentages.Water;
  if (sum !== 100) {
    percentages.Fire += (100 - sum);
  }

  // Find dominant elements
  let maxElem: "Wood" | "Fire" | "Earth" | "Metal" | "Water" = "Fire";
  let maxVal = -1;
  (Object.keys(percentages) as Array<"Wood" | "Fire" | "Earth" | "Metal" | "Water">).forEach((k) => {
    if (percentages[k] > maxVal) {
      maxVal = percentages[k];
      maxElem = k;
    }
  });

  const dayStemHanja = CELESTIAL_STEMS[dayStem]?.hanja || "丙";

  let summary = "";
  let advice = { fire: "", metal: "", wood: "", earth: "" };
  let personality = "";
  let wealth = "";
  let health = "";
  let relationship = "";

  if (maxElem === "Fire") {
    summary = `그대의 사주는 뜨거운 타오름이 만연하는 형국이외다. 주변을 환히 밝히는 밝은 힘은 타인으로 하여금 감탄을 자아내며 수많은 인연을 이끄는 카리스마가 가득하오.`;
    advice = {
      fire: "불길을 다스리라: 넘치는 열정이 때론 그대 자신을 소진할 수 있으니 쉼을 아끼지 마시오.",
      metal: "쇠를 단련하라: 맺고 끊음을 신중히 하여 일을 구상할 때는 정교한 지혜로 마무리를 다듬으라.",
      wood: "뿌리를 기르라: 지식을 축적하고 학문에 끊임없이 문을 두드려 내면의 땔감을 비축하시오.",
      earth: "조화를 이루라: 대지처럼 묵직하고 서늘한 이성으로 뜨거운 본원을 조절하시구려."
    };
    personality = `${dayStemHanja}화(${dayStem}火)의 기운을 담고 태어났으니, 하늘 높이 솟구치는 기개가 찬란하오. 솔직담백하며 뒤끝이 없고, 대의를 향해 담대하게 나아가는 영웅적인 성향이라네.`;
    wealth = `재물은 금(金)인데 사주의 뜨거움에 녹아내리기 쉬우니, 기분에 휩쓸린 즉흥적인 투자나 화려한 지출을 각별히 경계해야 안식을 얻으리오.`;
    health = `화(火)의 왕성함은 호쾌한 기운을 주나 심장과 혈관, 가슴 깊이 차오르는 노여움을 내리는 데 집중하고 서늘한 바람을 가까이해야 건강을 지킬 터요.`;
    relationship = `주변의 열광적인 연정이 밀려올 터이나, 성급한 불길은 쉽게 꺼질 수도 있으리라. 흙(土)처럼 인내해 주고 물(水)처럼 고요히 안아줄 짝을 찾으시오.`;
  } else if (maxElem === "Wood") {
    summary = `그대의 사주는 곧고 깊은 늘푸른 숲의 풍경이외다. 어떤 역경 속에서도 하늘을 향해 자라나는 나무처럼 생명력과 추진력이 넘치는 군자(君子)의 격이라오.`;
    advice = {
      fire: "불꽃을 지피라: 그대의 지혜와 재능을 널리 알리고 세상 속으로 찬란하게 퍼뜨리시구려.",
      metal: "가지치기를 하라: 불필요한 고집과 욕심을 단호히 쳐내야 더 크고 곧은 거목이 되리라.",
      wood: "뿌리를 굳건히 삼으라: 기본에 집중하고 초심의 겸손을 잃지 않는 한 실패는 없으리라.",
      earth: "대지를 비옥하게 세우라: 포용력을 가지고 만인에게 너른 마당을 펼쳐주시오."
    };
    personality = `목(木)의 강직함을 지니고 태어난 이여, 옳고 그름을 깊이 고민하는 선비와 같소. 배움을 좋아하며 늘 새로운 일을 도모하여 세상을 번영으로 이끌고자 노력하네.`;
    wealth = `재물은 토(土)이니 단단한 땅을 가꾸듯 적금과 문서로 재산을 축적하는 것이 바람직하지요. 섣부른 투자는 뿌리가 약한 나무를 뽑아낼 수 있으니 절대 삼가게.`;
    health = `목(木)이 성하면 간과 피로의 누적이 극심할 수 있으니 푸르른 채소를 아끼지 말고 대자연 속에 머물며 피로를 시급히 다스려야 하오.`;
    relationship = `따뜻한 눈빛으로 다정다감함을 품고 있으나 고집이 때로 성가실 수 있지요. 불(火)처럼 지혜롭고 흙(土)처럼 그대를 품는 연인을 아끼시오.`;
  } else if (maxElem === "Water") {
    summary = `그대의 사주는 깊은 밤 고요히 흘러 마침내 바다에 이르는 물결과 같구려. 유연한 지혜와 깊이를 헤아리기 힘든 기품이 세상을 정화시키도다.`;
    advice = {
      fire: "따스함을 지피라: 고요함 속에 갇히지 말고 빛을 향해 문을 열어 본원의 신명을 피워내시오.",
      metal: "맑은 원천을 지키라: 불필요한 잡념을 씻어내어 맑고 곧은 순리를 추구하시길 원하오.",
      wood: "흐름을 인도하라: 재능이라는 긴 수레바퀴를 굴려 배움과 가르침을 끊임없이 실천하구려.",
      earth: "제방을 세우라: 흘러넘치는 생각을 가두는 정갈한 규칙과 원칙의 기둥을 확고히 세우시오."
    };
    personality = `수(水)의 깊은 심연을 품고 태어났으니, 직관력과 유연함은 하늘 아래 으뜸이오. 주변 환경에 잘 동화하되 결코 본래의 깊고 맑은 자태를 잃지 않는 장점이 있구려.`;
    wealth = `그대에게 재물은 화(火)이니, 뜨거운 동력을 만들어 적극적으로 도전할 때 커지거늘. 안주하지 말고 과감하게 실현 가능한 목표에 투자하면 성취를 이루리라.`;
    health = `신기(腎氣)가 지나치기 쉬우니 하반신의 피로를 부단히 살피고, 마음의 한기나 우울한 서릿발을 온정 어린 긍정으로 녹여야 기력이 보존될 것이오.`;
    relationship = `강제로 상대를 지배하려 하지 않고 스며들듯 마음을 훔치오. 다정한 대화와 단단한 신념을 지닌 목(木)과 금(金)의 기운을 지닌 짝과 좋은 합을 이룰 터요.`;
  } else if (maxElem === "Earth") {
    summary = `그대의 사주는 거대하고 온화하여 모든 생명을 먹여 기르는 신령스러운 토지와 같소. 묵묵히 자리를 지키며 타인의 고통을 쓸어안아 주는 듬직함이 있구려.`;
    advice = {
      fire: "태양을 비추라: 고결한 배움과 예술적 심미안을 통하여 정체된 기운을 환하게 깨우시오.",
      metal: "보석을 깎아내라: 깊은 땅속에 묻어둔 그대의 진짜 재능을 세상 밖으로 드러낼 수 있게 가꾸시오.",
      wood: "밭을 갈러 나가라: 게으름과 요행을 멀리하고 행동력과 기민함을 통해 대지에 길을 내시오.",
      earth: "포용하되 중심을 잡으라: 고집에 빠지지 말고 너른 포용의 큰 강물을 흘려보내시오."
    };
    personality = `토(土)의 은혜를 받들고 태어나, 신의(信義)를 생명처럼 무겁게 여기는 묵묵한 사람이오. 말수가 적고 듬직하여 누구나 믿고 의지하는 높은 산과 같소이다.`;
    wealth = `그대에게 재물은 수(水)이니, 끊임없이 흐르는 현금의 흐름을 잘 설계해야 장엄한 소출을 얻으리라. 소극적인 저축보다 안전한 자산의 틈을 넓혀라.`;
    health = `위장과 비장 등 소화계의 열과 습을 다스려야 기운이 멈추지 않고 흘러가오. 식단을 소박하고 성스럽게 조절하고 자주 걸으시구려.`;
    relationship = `모성애와 묵직한 신뢰로 상대방을 감복시키니 만인의 귀감이 되오. 목(木)의 기개가 상생의 자극을 주고 금(金)의 정확함이 길을 터줄 것이오.`;
  } else { // Metal
    summary = `그대의 사주는 단단한 바위에서 서늘하게 우러나오는 서릿발의 칼날 같소이다. 정의롭고 정교하며, 불의를 참지 못하고 정돈된 지식을 우러르게 하오.`;
    advice = {
      fire: "틀을 녹이시오: 너무 차가운 냉기를 다정한 가슴과 은은한 미소로 따스하게 녹여야 길이 보이오.",
      metal: "날카로움을 벼리라: 정밀한 한 분야의 정점에 서 성현의 법도를 따르고 세우라.",
      wood: "온기를 탐하라: 넉넉한 인심과 포장하지 않은 진심 어린 베풂을 통해 공덕의 숲을 쌓으시오.",
      earth: "토양을 넉넉히 가꾸라: 단단함을 거두고 부드러운 순응을 배워 풍유로운 지혜를 입구려."
    };
    personality = `금(金)의 서릿발 정기를 타 타고난 그대, 맺고 끊음이 칼로 벤 듯 명확하오. 약속을 천금같이 지키며 융통성이 부족해 보일 정도로 올바른 기품을 풍기도다.`;
    wealth = `재물은 목(木)이니, 창조적이고 활력 넘치는 도전을 성사시켜 얻는 격이오. 기회를 포착했다면 서두르지 말고 정돈된 계획으로 수확에 만전을 기하시오.`;
    health = `기관지나 폐 건강 등 호흡기 질환과 대장 기능의 조화를 유의해야 피로가 무겁지 않소. 서늘한 공기를 피하고 한방차를 곁에 두고 달여 마시게.`;
    relationship = `한번 마음을 열면 목숨이 다할 때까지 충직함을 다하오. 화(火)의 열정이 그대의 매력의 문을 정답게 열어줄 것이며, 수(水)의 지혜가 화답하리라.`;
  }

  return {
    pillars: {
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: hourPillar,
    },
    elementPercentages: percentages,
    dominantElement: maxElem,
    summary,
    advice,
    personality,
    wealth,
    health,
    relationship,
  };
}
