import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  level: 'débutant' | 'intermédiaire' | 'avancé';
  technologies: string[];
  screenshots: string[];
  steps: string[];
}

export const ProjectSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  level: { type: String, enum: ['débutant', 'intermédiaire', 'avancé'], required: true },
  technologies: { type: [String], default: [] },
  screenshots: { type: [String], default: [] },
  steps: { type: [String], default: [] }
});

export const Project = mongoose.model<IProject>('Project', ProjectSchema);
export default Project;
