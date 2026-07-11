import express from "express"
import { generateQuestions, evaluateAnswer } from "../services/ai"
import Session from "../models/Session"

const router = express.Router()

// Generate questions + create session
router.post("/generate-questions", async (req, res) => {
  try {
    const { role, level, userId } = req.body

    if (!role || !level || !userId) {
      return res.status(400).json({
        success: false,
        message: "Role, level and userId are required!"
      })
    }

    const result = await generateQuestions(role, level)

    // Save session to MongoDB
    const session = await Session.create({
      userId,
      role,
      level,
      questions: result.questions
    })

    res.json({
      success: true,
      sessionId: session._id,
      data: result
    })

  } catch (error) {
    console.error("AI Error:", error)
    res.status(500).json({
      success: false,
      message: "AI generation failed",
      error: error instanceof Error ? error.message : String(error)
    })
  }
})

// Evaluate answer
router.post("/evaluate-answer", async (req, res) => {
  try {
    const { sessionId, questionId, question, answer, role } = req.body

    if (!question || !answer || !role) {
      return res.status(400).json({
        success: false,
        message: "Question, answer and role are required!"
      })
    }

    const result = await evaluateAnswer(question, answer, role)

    // Update session with answer and feedback
    if (sessionId && questionId) {
      await Session.findByIdAndUpdate(
        sessionId,
        {
          $set: {
            "questions.$[q].userAnswer": answer,
            "questions.$[q].score": result.score,
            "questions.$[q].feedback": result.feedback,
            "questions.$[q].strengths": result.strengths,
            "questions.$[q].improvements": result.improvements,
            "questions.$[q].sampleAnswer": result.sampleAnswer
          }
        },
        { arrayFilters: [{ "q.id": questionId }] }
      )
    }

    res.json({
      success: true,
      data: result
    })

  } catch (error) {
    console.error("AI Error:", error)
    res.status(500).json({
      success: false,
      message: "AI evaluation failed",
      error: error instanceof Error ? error.message : String(error)
    })
  }
})

// Get session by ID
router.get("/session/:id", async (req, res) => {
  try {
    const session = await Session.findById(req.params.id)
    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found"
      })
    }
    res.json({ success: true, data: session })
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error })
  }
})

// Get all sessions for a user
router.get("/sessions/:userId", async (req, res) => {
  try {
    const sessions = await Session.find({ userId: req.params.userId })
      .sort({ createdAt: -1 })
    res.json({ success: true, data: sessions })
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error })
  }
})

export default router