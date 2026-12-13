
require("dotenv").config();
const mongoose = require("mongoose");

async function testConnection() {
  try {
    console.log("Testing MongoDB connection...");

    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from .env");
    }

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB Connected Successfully!");
    console.log("Database:", mongoose.connection.name);

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.log("\nConnection failed!");
    console.log("Error:", error.name);
    console.log("Message:", error.message);

    if (error.reason?.servers) {
      for (const [address, server] of error.reason.servers) {
        console.log("\nServer:", address);
        console.log("Status:", server.type);
        console.log("Server error:", server.error?.message || "No additional details");
      }
    }

    await mongoose.disconnect().catch(() => {});
    process.exit(1);
  }
}

testConnection();
