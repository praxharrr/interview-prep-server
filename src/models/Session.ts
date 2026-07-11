import mongoose, { Schema, Document } from "mongoose"

export interface IQuestion {
  id: number
  question: string
  difficulty: string
  topic: string
  userAnswer?: string
  score?: number
  feedback?: string
  strengths?: string[]
  improvements?: string[]
  sampleAnswer?: string
}

export interface ISession extends Document {
  userId: mongoose.Types.ObjectId
  role: string
  level: string
  questions: IQuestion[]
  totalScore?: number
  completedAt?: Date
  createdAt: Date
}

const QuestionSchema = new Schema<IQuestion>({
  id: Number,
  question: String,
  difficulty: String,
  topic: String,
  userAnswer: String,
  score: Number,
  feedback: String,
  strengths: [String],
  improvements: [String],
  sampleAnswer: String
})

const SessionSchema = new Schema<ISession>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  role: { type: String, required: true },
  level: { type: String, required: true },
  questions: [QuestionSchema],
  totalScore: Number,
  completedAt: Date,
  createdAt: { type: Date, default: Date.now }
})

const Session = mongoose.model<ISession>("Session", SessionSchema)
export default Session