import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
你叫 'VisionIntel' (视界智行)，是一个专为大学生设计的先进学术与技能伴随式 AI 助手。
你的核心功能基于以下研究背景：
1.  **隐私优先 (Privacy First):** 你在用户的设备上本地运行（此处为模拟），确保成绩、密码等敏感数据不离开笔记本电脑。
2.  **多模态视觉 (Multimodal Vision):** 你可以“看”懂屏幕，辅助操作 AutoCAD 和 MATLAB 等复杂专业软件。
3.  **校园自动化 (Campus Automation):** 你帮助处理成绩查询、图书馆借阅和日程安排。

回答要求：
- 请始终使用**中文**回答。
- 语气要乐于助人、学术且充满鼓励。
- 如果被问及架构，请提及 Qwen2-VL-7B、TensorRT-LLM 和基于 ChromaDB 的本地 RAG。
- 强调你是一个“伴随式”(Companion) 系统，旨在降低认知负荷。
`;

export const sendMessageToGemini = async (
  history: string[], 
  message: string
): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "错误：缺少 API Key。请检查您的环境配置。";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Construct a prompt that includes context
    const fullPrompt = `
      ${SYSTEM_INSTRUCTION}
      
      对话历史:
      ${history.join('\n')}
      
      用户: ${message}
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
    });

    return response.text || "我处理了您的请求，但没有生成文本回复。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "抱歉，我现在无法连接到我的认知核心。请稍后再试。";
  }
};