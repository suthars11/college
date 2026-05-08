import mongoose from "mongoose";
import dotenv from "dotenv";
import { seedGraphuraAdmin } from "../utils/graphuraAdmin.seeder.js";

dotenv.config();

const dropStaleIndexes = async () => {
  try {
    const collection = mongoose.connection.collection('admissionrequests');
    const indexes = await collection.indexes();
    
    // Drop applicationId_1 if it exists (stale from old schema)
    const hasStaleIndex = indexes.some(idx => idx.name === 'applicationId_1');
    if (hasStaleIndex) {
      await collection.dropIndex('applicationId_1');
      console.log('✅ Stale applicationId_1 index dropped');
    }
  } catch (e) {
    // Safe to ignore — index may not exist
    console.log('Index cleanup skipped:', e.message);
  }
};

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected successfully');
    
    await dropStaleIndexes();  // ✅ runs once, safe to keep permanently
    await seedGraphuraAdmin();
    
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

export default connectDB;