import { GoogleGenAI, Modality } from "@google/genai";
import type { CourseOutlineData, LessonContentData } from "../types";

const apiKey = import.meta.env.VITE_GOOGLE_AI_API_KEY;

let client: GoogleGenAI | null = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const setApiKey = (key: string) => {
  client = new GoogleGenAI({ apiKey: key });
};




export const generateCourseOutline = async (topic: string, audience: string): Promise<CourseOutlineData> => {
  if (!client) throw new Error("API Key not set");

  const prompt = `You are an expert curriculum designer.
  Create a complete course outline for the topic: "${topic}"
  Target Audience: "${audience}"

  Return ONLY valid JSON with this structure.
  IMPORTANT: All string values (descriptions, titles, outcomes, bio) must be PLAIN TEXT. Do NOT use Markdown formatting (no **, *, #, etc.).

  {
    "title": "Course Title",
    "category": "Category",
    "description": "Brief description",
    "thumbnailEmoji": "🎓",
    "learningOutcomes": ["Outcome 1", "Outcome 2", "Outcome 3"],
    "prerequisites": ["Prereq 1", "Prereq 2"],
    "instructor": {
        "name": "Expert Name",
        "bio": "Expert Bio",
        "avatarEmoji": "👤"
    },
    "modules": [
      {
        "title": "Module Title",
        "description": "Module Description",
        "lessons": [
          { "title": "Lesson Title" }
        ]
      }
    ]
  }`;

  const response = await client.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  const text = response.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("No text returned");
  return JSON.parse(text);
};



export const generateLessonContent = async (courseTitle: string, moduleTitle: string, lessonTitle: string): Promise<LessonContentData> => {
  if (!client) throw new Error("API Key not set");

  const prompt = `Write a comprehensive lesson for the course "${courseTitle}".
   Module: "${moduleTitle}"
   Lesson: "${lessonTitle}"

   1. Write the lesson content in engaging, educational Markdown format. Use emojis, clear headings, and bullet points.
   2. Create a mini-quiz with 3 questions.
   
   Return ONLY valid JSON:
   {
     "content": "Markdown content string...",
     "quiz": [
       { "question": "...", "options": ["A","B","C","D"], "correctAnswer": 0 }
     ]
   }`;

  const response = await client.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  const text = response.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("No content returned");
  return JSON.parse(text);
};

export const generateSpeech = async (text: string, voiceName: string = "Puck"): Promise<string> => {
  if (!client) throw new Error("API Key not set");

  const response = await client.models.generateContent({
    model: "gemini-2.5-pro-preview-tts",
    contents: [{ parts: [{ text: text }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: voiceName },
        },
      },
    },
  });

  const audioData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!audioData) throw new Error("No audio returned");
  return audioData; // Base64
};

export const generateExplainerImage = async (topic: string, contentSummary: string): Promise<string> => {
  if (!client) throw new Error("API Key not set");

  const prompt = `Create a "Kawaii Educational Art" poster summarizing this topic: ${topic}.
  Key points: ${contentSummary.slice(0, 500)}...
  Style: Anime-style educational infographic, vibrant colors, clean layout.`;

  const response = await client.models.generateContent({
    model: "gemini-3-pro-image-preview",
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      responseModalities: ["IMAGE" as Modality],
    }
  });

  const part = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData?.data);
  if (!part?.inlineData?.data) {
    const text = response.candidates?.[0]?.content?.parts?.find(p => p.text)?.text;
    if (text) throw new Error(text);
    throw new Error("No image returned");
  }

  return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
};
