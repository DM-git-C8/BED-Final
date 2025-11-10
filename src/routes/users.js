import express from "express";
import { PrismaClient } from "@prisma/client";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();
const prisma = new PrismaClient();

/**
 * ✅ Apply authentication to all routes in this file
 */
router.use(authenticateToken);

/**
 * ✅ GET all users
 */
router.get("/", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

/**
 * ✅ GET a single user by ID
 */
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

/**
 * ✅ CREATE a new user
 */
router.post("/", async (req, res) => {
  const { username, password, name, email, phoneNumber, pictureUrl } = req.body;

  try {
    const newUser = await prisma.user.create({
      data: { username, password, name, email, phoneNumber, pictureUrl },
    });

    res.status(201).json(newUser);
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ error: "Failed to create user" });
  }
});

/**
 * ✅ UPDATE a user by ID
 */
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { username, password, name, email, phoneNumber, pictureUrl } = req.body;

  try {
    const updatedUser = await prisma.user.update({
      where: { id },
      data: { username, password, name, email, phoneNumber, pictureUrl },
    });

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error updating user:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(500).json({ error: "Failed to update user" });
  }
});

/**
 * ✅ DELETE a user by ID
 */
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.user.delete({
      where: { id },
    });

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(500).json({ error: "Failed to delete user" });
  }
});

export default router;
