import mongoose, { Schema, Document } from 'mongoose';

export interface ILesson extends Document {
  title: string;
  content: string;
  codeExamples: string[];
  resources: string[]; // urls / descriptions
  order: number;
}

export const LessonSchema: Schema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  codeExamples: { type: [String], default: [] },
  resources: { type: [String], default: [] },
  order: { type: Number, required: true }
});

export const Lesson = mongoose.model<ILesson>('Lesson', LessonSchema);
export default Lesson;
