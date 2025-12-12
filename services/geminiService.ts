import { GoogleGenAI, Type } from "@google/genai";
import { Forklift, Task } from "../types";

const apiKey = process.env.API_KEY || '';

// Safely initialize GenAI only if key exists, though typically we assume it does in this env
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getFleetOptimizationAdvice = async (
  forklifts: Forklift[],
  tasks: Task[]
): Promise<string> => {
  if (!ai) return "API Key not found.";

  const prompt = `
    作为一名资深仓储物流调度专家，请根据以下当前叉车车队状态和待办任务，给出简短、可操作的优化建议。
    
    重点关注：
    1. 哪些紧急任务应该分配给哪辆叉车（考虑电量和距离/状态）。
    2. 是否有叉车需要立即充电或维护。
    3. 整体效率提升建议。

    车队数据: ${JSON.stringify(forklifts)}
    待办任务: ${JSON.stringify(tasks.filter(t => t.status === '待分配'))}

    请用中文回复，条理清晰，不超过300字。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a professional industrial logistics assistant.",
      }
    });

    return response.text || "无法获取建议，请稍后再试。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "智能分析服务暂时不可用。";
  }
};

export const analyzeMaintenanceImage = async (base64Image: string, issueDescription: string): Promise<string> => {
    if (!ai) return "API Key not found.";

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    {
                        inlineData: {
                            mimeType: 'image/jpeg',
                            data: base64Image
                        }
                    },
                    {
                        text: `这张图片是关于叉车报修的：${issueDescription}。请分析可能的原因，并给出初步的维修建议。`
                    }
                ]
            }
        });
        return response.text || "无法分析图片。";
    } catch (error) {
        console.error("Image analysis error:", error);
        return "图片分析失败。";
    }
}