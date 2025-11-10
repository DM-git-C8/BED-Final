import express from "express";
import { PrismaClient } from "@prisma/client";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();
const prisma = new PrismaClient();

// ✅ Protect all routes
router.use(authenticateToken);

// ✅ Get all properties
router.get("/", async (req, res) => {
  try {
    const properties = await prisma.property.findMany();
    res.status(200).json(properties);
  } catch (error) {
    console.error("Error fetching properties:", error);
    res.status(500).json({ error: "Failed to fetch properties" });
  }
});

// ✅ Get property by ID
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const property = await prisma.property.findUnique({ where: { id } });
    if (!property) return res.status(404).json({ error: "Property not found" });
    res.status(200).json(property);
  } catch (error) {
    console.error("Error fetching property:", error);
    res.status(500).json({ error: "Failed to fetch property" });
  }
});

// ✅ Create a new property
router.post("/", async (req, res) => {
  const { title, description, location, pricePerNight, maxGuestCount, hostId } =
    req.body;
  try {
    const newProperty = await prisma.property.create({
      data: {
        title,
        description,
        location,
        pricePerNight,
        maxGuestCount,
        hostId,
      },
    });
    res.status(201).json(newProperty);
  } catch (error) {
    console.error("Error creating property:", error);
    res.status(500).json({ error: "Failed to create property" });
  }
});

// ✅ Update property
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, description, location, pricePerNight, maxGuestCount, hostId } =
    req.body;
  try {
    const updatedProperty = await prisma.property.update({
      where: { id },
      data: {
        title,
        description,
        location,
        pricePerNight,
        maxGuestCount,
        hostId,
      },
    });
    res.status(200).json(updatedProperty);
  } catch (error) {
    console.error("Error updating property:", error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Property not found" });
    res.status(500).json({ error: "Failed to update property" });
  }
});

// ✅ Delete property
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.property.delete({ where: { id } });
    res.status(200).json({ message: "Property deleted successfully" });
  } catch (error) {
    console.error("Error deleting property:", error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Property not found" });
    res.status(500).json({ error: "Failed to delete property" });
  }
});

export default router;
