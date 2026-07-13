import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const connUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/perfect-academia';
    await mongoose.connect(connUri);
    console.log(`Connexion réussie à MongoDB.`);
  } catch (err) {
    console.error(`Échec de la connexion à MongoDB:`, err);
    process.exit(1);
  }
};
