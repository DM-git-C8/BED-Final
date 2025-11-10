import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * 🔹 Get all bookings or filter by userId
 */
export async function getBookings(query) {
  const { userId } = query;

  const where = {};
  if (userId) where.userId = userId;

  return await prisma.booking.findMany({
    where,
    include: {
      user: true,
      property: true,
    },
  });
}

/**
 * 🔹 Get booking by ID
 */
export async function getBookingById(id) {
  return await prisma.booking.findUnique({
    where: { id },
    include: {
      user: true,
      property: true,
    },
  });
}

/**
 * 🔹 Create booking
 */
export async function createBooking(data) {
  // Validate required fields
  if (!data.userId || !data.propertyId || !data.startDate || !data.endDate) {
    throw new Error("userId, propertyId, startDate, and endDate are required");
  }

  return await prisma.booking.create({
    data: {
      userId: data.userId,
      propertyId: data.propertyId,
      startDate: new Date(data.startDate),
      endDate: new Date(data.endDate),
      totalPrice: data.totalPrice ?? 0,
    },
    include: {
      user: true,
      property: true,
    },
  });
}

/**
 * 🔹 Update booking
 */
export async function updateBooking(id, data) {
  return await prisma.booking.update({
    where: { id },
    data: {
      startDate: data.startDate ? new Date(data.startDate) : undefined,
      endDate: data.endDate ? new Date(data.endDate) : undefined,
      totalPrice: data.totalPrice,
    },
    include: {
      user: true,
      property: true,
    },
  });
}

/**
 * 🔹 Delete booking
 */
export async function deleteBooking(id) {
  return await prisma.booking.delete({
    where: { id },
  });
}
