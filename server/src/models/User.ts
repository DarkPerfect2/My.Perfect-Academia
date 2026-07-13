import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  clerkId: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'student' | 'admin';
  xp: number;
  badges: string[];
  streak: number;
  progression: Map<string, number>; // courseId -> percentage
  favorites: string[]; // courseIds
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  clerkId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  avatar: { type: String },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  xp: { type: Number, default: 0 },
  badges: { type: [String], default: [] },
  streak: { type: Number, default: 0 },
  progression: { type: Map, of: Number, default: {} },
  favorites: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now }
});

export const User = mongoose.model<IUser>('User', UserSchema);
export default User;
