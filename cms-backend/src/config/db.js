import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const resolveMongoUri = () => {
  const {
    NODE_ENV,
    MONGO_URI,
    MONGO_URI_LOCAL,
    MONGO_URI_PROD
  } = process.env;

  if (NODE_ENV === "production") {
    return MONGO_URI_PROD || MONGO_URI;
  }

  return MONGO_URI_LOCAL || MONGO_URI || MONGO_URI_PROD;
};

const connectDB = async () => {
  try {
    const uri = resolveMongoUri();
    if (!uri) throw new Error("Mongo URI is not defined in environment variables.");
    await mongoose.connect(uri);
    console.log("MongoDB connected");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

export default connectDB;
