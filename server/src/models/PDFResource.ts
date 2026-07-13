import mongoose, { Schema, Document } from 'mongoose';

export interface IPDFResource extends Document {
  title: string;
  fileUrl: string;
  category: string;
}

export const PDFResourceSchema: Schema = new Schema({
  title: { type: String, required: true },
  fileUrl: { type: String, required: true },
  category: { type: String, required: true }
});

export const PDFResource = mongoose.model<IPDFResource>('PDFResource', PDFResourceSchema);
export default PDFResource;
