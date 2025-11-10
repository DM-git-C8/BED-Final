import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * 🔹 Get all hosts or filter by name
 */
export async function getHosts(query) {
  const { name } = query;

  if (name) {
    return await prisma.host.findMany({
      where: { name: { contains: name, mode: "insensitive" } },
    });
  }

  return await prisma.host.findMany();
}

/**
 * 🔹 Get single host by ID
 */
export async function getHostById(id) {
  return await prisma.host.findUnique({
    where: { id },
  });
}

/**
 * 🔹 Create new host
 */
export async function createHost(data) {
  return await prisma.host.create({
    data: {
      name: data.name,
      email: data.email,
      phoneNumber: data.phoneNumber,
      pictureUrl: data.pictureUrl,
    },
  });
}

/**
 * 🔹 Update host by ID
 */
export async function updateHost(id, data) {
  return await prisma.host.update({
    where: { id },
    data: {
      name: data.name,
      email: data.email,
      phoneNumber: data.phoneNumber,
      pictureUrl: data.pictureUrl,
    },
  });
}

/**
 * 🔹 Delete host by ID
 */
export async function deleteHost(id) {
  return await prisma.host.delete({
    where: { id },
  });
}
