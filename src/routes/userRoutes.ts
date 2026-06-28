import express from "express"
import User from "../models/User"

const router = express.Router()

// CREATE a user
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body

    // Check if user already exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ 
        success: false,
        message: "User already exists!" 
      })
    }

    // Create new user
    const user = await User.create({ name, email, password })

    res.status(201).json({
      success: true,
      message: "User created!",
      data: user
    })

  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: "Server error", 
      error 
    })
  }
})

// GET all users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find()
    res.json({
      success: true,
      count: users.length,
      data: users
    })
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: "Server error", 
      error 
    })
  }
})

export default router