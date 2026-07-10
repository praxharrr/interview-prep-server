import dotenv from "dotenv"
dotenv.config()

import { GoogleGenerativeAI } from "@google/generative-ai"

console.log("Gemini API Key:", process.env.GEMINI_API_KEY)

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string)

const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })

// Generate interview questions
export const generateQuestions = async (role: string, level: string) => {
  const prompt = `
    You are an expert technical interviewer.
    Generate 5 interview questions for a ${level} ${role} position.
    
    Respond ONLY in this JSON format, no extra text:
    {
      "questions": [
        {
          "id": 1,
          "question": "question text here",
          "difficulty": "easy/medium/hard",
          "topic": "topic name"
        }
      ]
    }
  `

  const result = await model.generateContent(prompt)
  const response = result.response.text()
  
  // Clean response and parse JSON
  const cleaned = response.replace(/```json|```/g, "").trim()
  return JSON.parse(cleaned)
}

// Evaluate user's answer
export const evaluateAnswer = async (question: string, answer: string, role: string) => {
  const prompt = `
    You are an expert technical interviewer for ${role} positions.
    
    Question: ${question}
    Candidate's Answer: ${answer}
    
    Evaluate this answer and respond ONLY in this JSON format, no extra text:
    {
      "score": 8,
      "feedback": "overall feedback here",
      "strengths": ["strength 1", "strength 2"],
      "improvements": ["improvement 1", "improvement 2"],
      "sampleAnswer": "brief ideal answer here"
    }
    
    Score should be out of 10.
  `

  const result = await model.generateContent(prompt)
  const response = result.response.text()
  
  const cleaned = response.replace(/```json|```/g, "").trim()
  return JSON.parse(cleaned)
}