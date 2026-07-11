import dotenv from "dotenv"
dotenv.config()

import Groq from "groq-sdk"

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
})

export const generateQuestions = async (role: string, level: string) => {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: "You are an expert technical interviewer. Always respond in valid JSON only, no markdown, no extra text."
      },
      {
        role: "user",
        content: `Generate 5 interview questions for a ${level} ${role} position.
        
        Respond ONLY in this JSON format:
        {
          "questions": [
            {
              "id": 1,
              "question": "question text here",
              "difficulty": "easy/medium/hard",
              "topic": "topic name"
            }
          ]
        }`
      }
    ],
    temperature: 0.7,
    max_tokens: 1000
  })

  const response = completion.choices[0].message.content as string
  const cleaned = response.replace(/```json|```/g, "").trim()
  return JSON.parse(cleaned)
}

export const evaluateAnswer = async (question: string, answer: string, role: string) => {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: "You are an expert technical interviewer. Always respond in valid JSON only, no markdown, no extra text."
      },
      {
        role: "user",
        content: `You are evaluating a ${role} interview answer.
        
        Question: ${question}
        Candidate's Answer: ${answer}
        
        Respond ONLY in this JSON format:
        {
          "score": 8,
          "feedback": "overall feedback here",
          "strengths": ["strength 1", "strength 2"],
          "improvements": ["improvement 1", "improvement 2"],
          "sampleAnswer": "brief ideal answer here"
        }
        
        Score should be out of 10.`
      }
    ],
    temperature: 0.7,
    max_tokens: 1000
  })

  const response = completion.choices[0].message.content as string
  const cleaned = response.replace(/```json|```/g, "").trim()
  return JSON.parse(cleaned)
}