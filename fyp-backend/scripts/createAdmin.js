import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

async function createAdmin() {
  const existing = await User.findOne({
    email: process.env.ADMIN_EMAIL,
  });

  if (existing) {
    console.log("Admin already exists");
    process.exit();
  }

  const admin = new User({
    name: process.env.ADMIN_NAME,
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
    isAdmin: true,
  });

  await admin.save();

  console.log("Admin Created");
  process.exit();
}

createAdmin();