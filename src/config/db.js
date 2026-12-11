import mongoose from "mongoose";

export const connectDB = async () => {
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("Missing MongoDB connection string. Set MONGO_URI.");
  }

  await mongoose.connect(uri);
  console.log("✅ Database connected successfully!");
};