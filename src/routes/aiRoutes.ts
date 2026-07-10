import express from "express"
import { generateQuestions, evaluateAnswer } from "../services/gemini"

const router = express.Router()

// Generate questions
router.post("/generate-questions", async (req, res) => {
  try {
    const { role, level } = req.body

    if (!role || !level) {
      return res.status(400).json({
        success: false,
        message: "Role and level are required!"
      })
    }

    const result = await generateQuestions(role, level)

    res.json({
      success: true,
      data: result
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "AI generation failed",
      error
    })
  }
})

// Evaluate answer
router.post("/evaluate-answer", async (req, res) => {
  try {
    const { question, answer, role } = req.body

    if (!question || !answer || !role) {
      return res.status(400).json({
        success: false,
        message: "Question, answer and role are required!"
      })
    }

    const result = await evaluateAnswer(question, answer, role)

    res.json({
      success: true,
      data: result
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "AI evaluation failed",
      error
    })
  }
})

export default router