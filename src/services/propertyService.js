import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * 🔹 Get all properties or filter by location and/or pricePerNight
 */
export async function getProperties(query) {
  const { location, pricePerNight } = query;

  // Build dynamic filter
  const where = {};

  if (location) {
    where.location = { contains: location, mode: "insensitive" };
  }

  if (pricePerNight) {
    where.pricePerNight = parseFloat(pricePerNight);
  }

  return await prisma.property.findMany({
    where,
    include: {
      host: true, // include host info (optional, can remove)
    },
  });
}

/**
 * 🔹 Get a single property by ID
 */
export async function getPropertyById(id) {
  return await prisma.property.findUnique({
    where: { id },
    include: { host: true },
  });
}

/**
 * 🔹 Create new property
 */
export async function createProperty(data) {
  return await prisma.property.create({
    data: {
      title: data.title,
      description: data.description,
      location: data.location,
      pricePerNight: data.pricePerNight,
      pictureUrl: data.pictureUrl,
      hostId: data.hostId, // must match an existing host ID
    },
  });
}

/**
 * 🔹 Update existing property
 */
export async function updateProperty(id, data) {
  return await prisma.property.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description,
      location: data.location,
      pricePerNight: data.pricePerNight,
      pictureUrl: data.pictureUrl,
      hostId: data.hostId,
    },
  });
}

/**
 * 🔹 Delete property
 */
export async function deleteProperty(id) {
  return await prisma.property.delete({
    where: { id },
  });
}
