import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * 🔹 Get all reviews
 */
export async function getReviews() {
  return await prisma.review.findMany({
    include: {
      user: true,
      property: true,
    },
  });
}

/**
 * 🔹 Get review by ID
 */
export async function getReviewById(id) {
  return await prisma.review.findUnique({
    where: { id },
    include: {
      user: true,
      property: true,
    },
  });
}

/**
 * 🔹 Create new review
 */
export async function createReview(data) {
  if (!data.userId || !data.propertyId || !data.rating || !data.comment) {
    throw new Error("userId, propertyId, rating, and comment are required");
  }

  return await prisma.review.create({
    data: {
      userId: data.userId,
      propertyId: data.propertyId,
      rating: parseInt(data.rating),
      comment: data.comment,
    },
    include: {
      user: true,
      property: true,
    },
  });
}

/**
 * 🔹 Update review
 */
export async function updateReview(id, data) {
  return await prisma.review.update({
    where: { id },
    data: {
      rating: data.rating ? parseInt(data.rating) : undefined,
      comment: data.comment,
    },
    include: {
      user: true,
      property: true,
    },
  });
}

/**
 * 🔹 Delete review
 */
export async function deleteReview(id) {
  return await prisma.review.delete({
    where: { id },
  });
}
