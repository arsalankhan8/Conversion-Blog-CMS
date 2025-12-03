import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const { NODE_ENV, MONGO_URI, MONGO_URI_PRODUCTION } = process.env;

const resolveMongoUri = () => {
  if (NODE_ENV === "production") {
    return MONGO_URI_PRODUCTION || MONGO_URI;
  }
  return MONGO_URI || MONGO_URI_PRODUCTION;
};

const connectDB = async () => {
  try {
    const uri = resolveMongoUri();
    if (!uri) throw new Error("Mongo URI is not defined in environment variables.");
    console.log("Connecting to MongoDB:", NODE_ENV === "production" ? "PRODUCTION" : "LOCAL");
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

export default connectDB;
