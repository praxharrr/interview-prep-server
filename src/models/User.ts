import mongoose, { Schema, Document } from "mongoose"

// Interface — defines the shape in TypeScript
export interface IUser extends Document {
  name: string
  email: string
  password: string
  createdAt: Date
}

// Schema — defines the shape in MongoDB
const UserSchema = new Schema<IUser>({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  password: { 
    type: String, 
    required: true 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
})

// Model — this is what we use to interact with the database
const User = mongoose.model<IUser>("User", UserSchema)

export default User