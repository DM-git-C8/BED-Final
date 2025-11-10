import express from "express";
import { PrismaClient } from "@prisma/client";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();
const prisma = new PrismaClient();

// ✅ Protect all routes
router.use(authenticateToken);

// ✅ Get all reviews
router.get("/", async (req, res) => {
  try {
    const reviews = await prisma.review.findMany();
    res.status(200).json(reviews);
  } catch (error) {
    console.error("Error fetching reviews:", error);
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
});

// ✅ Get review by ID
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const review = await prisma.review.findUnique({ where: { id } });
    if (!review) return res.status(404).json({ error: "Review not found" });
    res.status(200).json(review);
  } catch (error) {
    console.error("Error fetching review:", error);
    res.status(500).json({ error: "Failed to fetch review" });
  }
});

// ✅ Create a new review
router.post("/", async (req, res) => {
  const { userId, propertyId, rating, comment } = req.body;
  try {
    const newReview = await prisma.review.create({
      data: { userId, propertyId, rating, comment },
    });
    res.status(201).json(newReview);
  } catch (error) {
    console.error("Error creating review:", error);
    res.status(500).json({ error: "Failed to create review" });
  }
});

// ✅ Update review
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { rating, comment } = req.body;
  try {
    const updatedReview = await prisma.review.update({
      where: { id },
      data: { rating, comment },
    });
    res.status(200).json(updatedReview);
  } catch (error) {
    console.error("Error updating review:", error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Review not found" });
    res.status(500).json({ error: "Failed to update review" });
  }
});

// ✅ Delete review
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.review.delete({ where: { id } });
    res.status(200).json({ message: "Review deleted successfully" });
  } catch (error) {
    console.error("Error deleting review:", error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Review not found" });
    res.status(500).json({ error: "Failed to delete review" });
  }
});

export default router;
