
import { GoogleGenAI, Type } from "@google/genai";
import { Debris, RemovalPlan } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const removalPlanSchema = {
  type: Type.OBJECT,
  properties: {
    riskAnalysis: {
      type: Type.STRING,
      description: "A detailed analysis of the risks associated with this debris, including collision probability and potential impact."
    },
    removalMethod: {
      type: Type.STRING,
      description: "The recommended primary method for removal (e.g., Net Capture, Harpoon, Laser Ablation, Robotic Arm, Tug to Graveyard Orbit)."
    },
    missionJustification: {
      type: Type.STRING,
      description: "A concise justification for why this specific piece of debris should be prioritized for removal."
    },
    recommendedVessel: {
      type: Type.STRING,
      description: "Suggest a class or type of removal spacecraft best suited for this mission (e.g., 'Heavy-duty robotic tug', 'Agile capture satellite')."
    },
  },
  required: ["riskAnalysis", "removalMethod", "missionJustification", "recommendedVessel"]
};

export const generateRemovalPlan = async (debris: Debris): Promise<RemovalPlan> => {
  const prompt = `
    Analyze the following piece of space debris and generate a concise removal plan.

    Debris Details:
    - ID: ${debris.id}
    - Size (diameter): ${debris.size} meters
    - Orbital Velocity: ${debris.velocity} km/s
    - Assessed Risk Score: ${debris.riskScore}/100
    - Orbit Type: ${debris.orbitType}

    Based on these details, provide a structured removal plan.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: removalPlanSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const plan = JSON.parse(jsonText);
    
    // Type check to be safe
    if (plan && typeof plan.riskAnalysis === 'string' && typeof plan.removalMethod === 'string') {
        return plan as RemovalPlan;
    } else {
        throw new Error("AI response did not match the expected format.");
    }

  } catch (error) {
    console.error("Error generating removal plan:", error);
    throw new Error("Failed to communicate with the Gemini API.");
  }
};
