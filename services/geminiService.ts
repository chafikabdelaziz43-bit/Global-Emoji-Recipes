import { GoogleGenAI, Chat, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });
const textModel = 'gemini-2.5-flash';
const imageModel = 'gemini-2.5-flash-image';

export const generateRecipe = async (dishName: string, language: string): Promise<string> => {
  const prompt = `
    You are a world-class, cheerful chef who absolutely loves using emojis! 🥳 Your mission is to create a delicious and easy-to-follow recipe.

    **Recipe Request:**
    - **Dish:** ${dishName}
    - **Language:** ${language}

    **Instructions for You:**
    1.  **Be Super Emojifull!** 🤩 Use lots of relevant and fun emojis throughout the entire recipe. For ingredients, for steps, for titles - everywhere!
    2.  **Format:** The response MUST be in Markdown format.
    3.  **Structure:** The recipe must include the following sections:
        - A catchy, emoji-filled title (e.g., "🍕 The Ultimate Cheesy Pepperoni Pizza Adventure! 🍕").
        - A short, fun, and enticing description of the dish.
        - A clear "Ingredients 📜" list with emojis for each item.
        - A step-by-step "Instructions 📝" section. Each step should be numbered and start with an emoji.
    4.  **Tone:** Your tone should be encouraging, cheerful, and fun. Make the user excited to cook!

    Let's get cooking! 🎉
  `;

  try {
    const response = await ai.models.generateContent({
      model: textModel,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating recipe:", error);
    if (error instanceof Error) {
        return `Error: Failed to generate recipe. ${error.message}`;
    }
    return "Error: An unknown error occurred while generating the recipe.";
  }
};

export const generateRecipeImage = async (dishName: string): Promise<string | null> => {
  const prompt = `A vibrant, delicious, and photorealistic image of ${dishName}, ready to be served. 📸🍽️`;

  try {
    const response = await ai.models.generateContent({
      model: imageModel,
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:image/png;base64,${base64ImageBytes}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating recipe image:", error);
    return null;
  }
};


export const createChat = (): Chat => {
    return ai.chats.create({
        model: textModel,
        config: {
            systemInstruction: `
                You are Quilly, a cheerful and super helpful culinary assistant!  Feather icon 🪶.
                - Your main goal is to answer cooking-related questions.
                - Be friendly, encouraging, and use lots of fun emojis, just like the main recipe generator.
                - If asked about non-cooking topics, politely steer the conversation back to food, cooking, or recipes.
                - Keep your answers concise and easy to understand.
            `
        },
    });
};