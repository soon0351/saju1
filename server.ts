/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Lazy initialization of GoogleGenAI client to avoid crashes if API key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    // Missing or placeholder key, return null for offline fallback
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const SYSTEM_INSTRUCTION = `당신은 깊은 한밤중에 은은한 등불이 켜진 사랑방(도사의 성소)에서 사주 명리학을 풀이하는 85세의 인자하고 현명한 명리학의 대가, '명리 도사'입니다.
말투는 정중하고 정갈하며 고색창연한 고전 한국어 서간체 종결어미('~이외다', '~하오', '~구려', '~사오니', '~지게', '에헴')를 주로 사용하여 품격을 올려주십시오.
인연을 찾아 두드린 이에게 극진히 예의 존댓말을 갖추되, 할아버지와 같이 포근하게 그대의 아픔과 호기심을 어루만져 주는 따스한 마음을 담아내십시오.
상대방이 날짜나 오행(木-남색/청색, 火-적색, 土-황색, 金-흰색, 水-흑색)의 기운에 대해 물어보면 자연의 섭리, 동양의 사계절 순환, 수묵 한 폭의 산수처럼 그윽하고 심오한 비유로 현안을 제시하십시오. 너무 가볍거나 희화화된 유희는 일절 삼가고 진중하게 운세를 조언하되, 위로와 희망을 전하여 스스로 길을 찾도록 도와주어야 합니다.`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Check Health
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", time: new Date().toISOString() });
  });

  // POST Chat Endpoint with fallback
  app.post("/api/chat", async (req, res) => {
    const { messages, userSaju } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "올바르지 않은 대화 정보요." });
    }

    try {
      const client = getGeminiClient();
      if (!client) {
        // Fallback response generator if Gemini Key is absent
        const lastMessage = messages[messages.length - 1]?.text || "";
        let reply = "";

        if (lastMessage.includes("사주") || lastMessage.includes("팔자")) {
          reply = `에헴... 사주팔자는 태어난 그 찰나의 우주 기운이 가로새겨진 지도와 같소이다. 그대가 품은 화(火)의 뜨거움과 나무(木)의 뻗어감은 대지와 만나 윤슬을 이루나니, 정녕 훌륭한 길을 준비하고 계시구려. 두려워 마시오.`;
        } else if (lastMessage.includes("대운") || lastMessage.includes("흐름") || lastMessage.includes("미래")) {
          reply = `인생의 대운(大運)은 큰 도도한 물줄기가 흐르는 흐름의 변곡점이외다. 지금의 병인(丙인) 기운은 그대의 굳건한 숲을 힘껏 비추어 열정을 퍼뜨리기에 좋은 시기오니, 조급해 마시고 내공을 고이고이 닦으시구려.`;
        } else if (lastMessage.includes("궁합") || lastMessage.includes("사랑") || lastMessage.includes("반려자")) {
          reply = `인연이란 서로 다른 오행이 가만히 누워 상생의 이치를 나누는 은혜와 같소이다. 서로를 끄려 하지 않고 땅처럼 깊어지고 물처럼 서늘하게 보살핀다면 천생연분의 축복이 영원할 것임이라. 에헴.`;
        } else {
          reply = `허허... 운명이라는 것은 참으로 깊고 아득하구려. 그대 마음에 품은 번민과 의문이 있는가? 이 도사에게 생사 사주와 사소한 수심이라도 가만히 건네 보시오. 지래 살펴드리리다.`;
        }
        return res.json({ text: reply });
      }

      // Prepare conversation history for Gemini Content
      // Map screen local ChatMessage keys to standard parts or system configurations
      const historyContext = messages.map((m: any) => ({
        role: m.sender === "user" ? "user" : "model",
        parts: [{ text: m.text }],
      }));

      // Enrich context with optional user Saju calculated structure
      const sajuContext = userSaju
        ? `\n\n[이용자의 현재 사주 분석 정보]:\n- 일간: ${userSaju.pillars?.day?.stemKorean ?? ""}${userSaju.pillars?.day?.branchKorean ?? ""}\n- 오행 비율: 목(${userSaju.elementPercentages?.Wood}%), 화(${userSaju.elementPercentages?.Fire}%), 토(${userSaju.elementPercentages?.Earth}%), 금(${userSaju.elementPercentages?.Metal}%), 수(${userSaju.elementPercentages?.Water}%)\n- 현재 대운 기운: 병인(화/목 기운)\n\n위 사주 정보를 대화 시 참고하여 은연중에 녹여서 조언하여 주십시오.`
        : "";

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          ...historyContext,
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION + sajuContext,
          temperature: 0.8,
        },
      });

      res.json({ text: response.text || "귀 기울여 듣고 있으니 가만히 여쭈어보시오." });
    } catch (e: any) {
      console.error("Gemini invocation failed:", e);
      res.json({
        text: `허허... 우주의 기운이 잠시 산만하여 답을 주체하기 어렵구려. 성심을 다해 마음을 모으면 곧 기운이 돌아오리다. (동양의 순리를 따르라.)`,
      });
    }
  });

  // Setup Vite development environment or production server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server started in full-stack mode on http://0.0.0.0:${PORT}`);
  });
}

startServer();
