import mongoose, { Schema, Document } from 'mongoose';
import { IChapter } from './Chapter';

export interface IFormation extends Document {
  title: string;
  description: string;
  cover: string;
  level: 'débutant' | 'intermédiaire' | 'avancé';
  category: string;
  chapters: mongoose.Types.ObjectId[] | IChapter[];
  duration: number; // in hours
}

export const FormationSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  cover: { type: String, required: true },
  level: { type: String, enum: ['débutant', 'intermédiaire', 'avancé'], required: true },
  category: { type: String, required: true },
  chapters: [{ type: Schema.Types.ObjectId, ref: 'Chapter', default: [] }],
  duration: { type: Number, required: true }
});

export const Formation = mongoose.model<IFormation>('Formation', FormationSchema);
export default Formation;
