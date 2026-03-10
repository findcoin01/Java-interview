import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function askGemini(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "你是一个资深的Java面试官。请简洁、专业地回答Java面试相关问题。如果是代码题，请提供清晰的示例代码。",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "抱歉，AI助手暂时无法回答，请稍后再试。";
  }
}

export async function evaluateAnswer(question: string, standardAnswer: string, userAnswer: string) {
  const prompt = `
    你是一个资深的Java面试官。请评价面试者的回答。
    
    面试题：${question}
    标准答案：${standardAnswer}
    面试者回答：${userAnswer}
    
    请从以下几个维度评价：
    1. 准确性：回答是否正确。
    2. 完整性：是否涵盖了关键点。
    3. 建议：如何改进回答。
    
    最后给出一个综合评分（0-100分）。
    请用Markdown格式输出。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "你是一个专业的Java面试评价官。请给出客观、专业且有建设性的评价。",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "评价失败，请稍后再试。";
  }
}
