
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import {
  clerkMiddleware,
  clerkClient,
  getAuth,
} from "@clerk/express";
import Medicine from "./models/Medicine.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Clerk authentication middleware
app.use(clerkMiddleware());

// Other middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

app.use(express.json());

// Get the logged-in user's role
const getUserRole = async (req, res, next) => {
  try {
    const { isAuthenticated, userId } = getAuth(req);

    if (!isAuthenticated || !userId) {
      return res.status(401).json({
        success: false,
        message: "Please login first.",
      });
    }

    const user = await clerkClient.users.getUser(userId);
    const email = user.primaryEmailAddress?.emailAddress?.toLowerCase();

    if (!email) {
      return res.status(403).json({
        success: false,
        message: "A primary email address is required.",
      });
    }

    const adminEmails = (process.env.ADMIN_EMAILS || "")
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);

    req.user = {
      id: userId,
      email,
      role: adminEmails.includes(email) ? "Admin" : "Staff",
    };

    next();
  } catch (error) {
    console.error("Authentication error:", error);

    res.status(401).json({
      success: false,
      message: "Authentication failed.",
    });
  }
};

// Admin-only permission
const adminOnly = (req, res, next) => {
  if (req.user.role !== "Admin") {
    return res.status(403).json({
      success: false,
      message: "Only Admin can perform this action.",
    });
  }

  next();
};

// Backend home
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "PharmaCare Backend Running Successfully!",
  });
});

// Get current user and role
app.get("/api/auth/me", getUserRole, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

// Get all medicines and search medicines
app.get("/api/medicines", getUserRole, async (req, res) => {
  try {
    const search = req.query.search?.trim();

    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { genericName: { $regex: search, $options: "i" } },
            { batchNumber: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    const medicines = await Medicine.find(filter).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      count: medicines.length,
      medicines,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Add medicine
app.post("/api/medicines", getUserRole, async (req, res) => {
  try {
    const medicine = await Medicine.create(req.body);

    res.status(201).json({
      success: true,
      message: "Medicine added successfully.",
      medicine,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// Update medicine
app.put("/api/medicines/:id", getUserRole, async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!medicine) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found.",
      });
    }

    res.json({
      success: true,
      message: "Medicine updated successfully.",
      medicine,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// Delete medicine (Admin only)
app.delete(
  "/api/medicines/:id",
  getUserRole,
  adminOnly,
  async (req, res) => {
    try {
      const medicine = await Medicine.findByIdAndDelete(req.params.id);

      if (!medicine) {
        return res.status(404).json({
          success: false,
          message: "Medicine not found.",
        });
      }

      res.json({
        success: true,
        message: "Medicine deleted successfully.",
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
);

// Connect MongoDB and start server
const startServer = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing in server/.env");
    }

    if (!process.env.CLERK_SECRET_KEY) {
      throw new Error("CLERK_SECRET_KEY is missing in server/.env");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB Atlas Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`PharmaCare server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
