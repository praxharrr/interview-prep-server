import aiRoutes from "./routes/aiRoutes"
import dotenv from "dotenv"
dotenv.config()

import express from "express"
import cors from "cors"
import connectDB from "./db"
import userRoutes from "./routes/userRoutes"
import authRoutes from "./routes/authRoutes"
console.log("authRoutes loaded:", authRoutes)
connectDB()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use("/api/auth", authRoutes)
app.use("/api", userRoutes)
app.use("/api/ai", aiRoutes)
app.get("/", (req, res) => {
  res.json({ message: "Interview Prep Server is running! 🚀" })
})

app.get("/api/test", (req, res) => {
  res.json({ 
    success: true,
    message: "API is working!",
    data: {
      name: "Interview Prep",
      version: "1.0.0"
    }
  })
})

app.post("/api/submit-answer", (req, res) => {
  const { question, answer } = req.body

  if (!question || !answer) {
    return res.status(400).json({ 
      success: false,
      message: "Question and answer are required!" 
    })
  }

  res.json({
    success: true,
    message: "Answer received!",
    data: {
      question,
      answer,
      receivedAt: new Date().toISOString()
    }
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`)
})