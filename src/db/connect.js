const mongoose = require("mongoose");

// دالة للاتصال بـ MongoDB
const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI is missing in .env");

  try {
    await mongoose.connect(uri);
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ Mongo connection error:", err);
    throw err; // لإيقاف التنفيذ إذا فشل الاتصال
  }
};

module.exports = connectDB;