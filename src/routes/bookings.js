import express from "express";
import { PrismaClient } from "@prisma/client";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();
const prisma = new PrismaClient();

// ✅ Protect all routes
router.use(authenticateToken);

// ✅ Get all bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany();
    res.status(200).json(bookings);
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

// ✅ Get booking by ID
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const booking = await prisma.booking.findUnique({ where: { id } });
    if (!booking) return res.status(404).json({ error: "Booking not found" });
    res.status(200).json(booking);
  } catch (error) {
    console.error("Error fetching booking:", error);
    res.status(500).json({ error: "Failed to fetch booking" });
  }
});

// ✅ Create booking
router.post("/", async (req, res) => {
  const { userId, propertyId, startDate, endDate, totalPrice } = req.body;
  try {
    const newBooking = await prisma.booking.create({
      data: { userId, propertyId, startDate, endDate, totalPrice },
    });
    res.status(201).json(newBooking);
  } catch (error) {
    console.error("Error creating booking:", error);
    res.status(500).json({ error: "Failed to create booking" });
  }
});

// ✅ Update booking
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { startDate, endDate, totalPrice } = req.body;
  try {
    const updatedBooking = await prisma.booking.update({
      where: { id },
      data: { startDate, endDate, totalPrice },
    });
    res.status(200).json(updatedBooking);
  } catch (error) {
    console.error("Error updating booking:", error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Booking not found" });
    res.status(500).json({ error: "Failed to update booking" });
  }
});

// ✅ Delete booking
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.booking.delete({ where: { id } });
    res.status(200).json({ message: "Booking deleted successfully" });
  } catch (error) {
    console.error("Error deleting booking:", error);
    if (error.code === "P2025")
      return res.status(404).json({ error: "Booking not found" });
    res.status(500).json({ error: "Failed to delete booking" });
  }
});

export default router;
