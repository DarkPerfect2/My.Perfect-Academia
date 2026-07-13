import mongoose, { Schema, Document } from 'mongoose';
import { ILesson } from './Lesson';

export interface IChapter extends Document {
  title: string;
  description: string;
  order: number;
  duration: number; // in minutes
  lessons: mongoose.Types.ObjectId[] | ILesson[];
}

export const ChapterSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  order: { type: Number, required: true },
  duration: { type: Number, required: true },
  lessons: [{ type: Schema.Types.ObjectId, ref: 'Lesson', default: [] }]
});

export const Chapter = mongoose.model<IChapter>('Chapter', ChapterSchema);
export default Chapter;
