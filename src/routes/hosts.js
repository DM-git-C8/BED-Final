import express from "express";
import { PrismaClient } from "@prisma/client";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();
const prisma = new PrismaClient();

// ✅ Protect all routes
router.use(authenticateToken);

// ✅ Get all hosts
router.get("/", async (req, res) => {
  try {
    const hosts = await prisma.host.findMany();
    res.status(200).json(hosts);
  } catch (error) {
    console.error("Error fetching hosts:", error);
    res.status(500).json({ error: "Failed to fetch hosts" });
  }
});

// ✅ Get a host by ID
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const host = await prisma.host.findUnique({ where: { id } });
    if (!host) return res.status(404).json({ error: "Host not found" });
    res.status(200).json(host);
  } catch (error) {
    console.error("Error fetching host:", error);
    res.status(500).json({ error: "Failed to fetch host" });
  }
});

// ✅ Create a new host
router.post("/", async (req, res) => {
  const { name, email, phoneNumber, pictureUrl } = req.body;
  try {
    const newHost = await prisma.host.create({
      data: { name, email, phoneNumber, pictureUrl },
    });
    res.status(201).json(newHost);
  } catch (error) {
    console.error("Error creating host:", error);
    res.status(500).json({ error: "Failed to create host" });
  }
});

// ✅ Update host
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, phoneNumber, pictureUrl } = req.body;
  try {
    const updatedHost = await prisma.host.update({
      where: { id },
      data: { name, email, phoneNumber, pictureUrl },
    });
    res.status(200).json(updatedHost);
  } catch (error) {
    console.error("Error updating host:", error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Host not found" });
    res.status(500).json({ error: "Failed to update host" });
  }
});

// ✅ Delete host
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.host.delete({ where: { id } });
    res.status(200).json({ message: "Host deleted successfully" });
  } catch (error) {
    console.error("Error deleting host:", error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Host not found" });
    res.status(500).json({ error: "Failed to delete host" });
  }
});

export default router;
