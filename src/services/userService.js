import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * 🔹 Get all users or filter by username/email
 */
export async function getUsers(query) {
  const { username, email } = query;

  if (username) {
    return await prisma.user.findMany({
      where: { username: username },
    });
  }

  if (email) {
    return await prisma.user.findMany({
      where: { email: email },
    });
  }

  return await prisma.user.findMany();
}

/**
 * 🔹 Get single user by ID
 */
export async function getUserById(id) {
  return await prisma.user.findUnique({
    where: { id: id },
  });
}

/**
 * 🔹 Create new user
 */
export async function createUser(data) {
  return await prisma.user.create({
    data: {
      username: data.username,
      password: data.password,
      name: data.name,
      email: data.email,
      phoneNumber: data.phoneNumber,
      pictureUrl: data.pictureUrl,
    },
  });
}

/**
 * 🔹 Update existing user by ID
 */
export async function updateUser(id, data) {
  return await prisma.user.update({
    where: { id: id },
    data: {
      username: data.username,
      password: data.password,
      name: data.name,
      email: data.email,
      phoneNumber: data.phoneNumber,
      pictureUrl: data.pictureUrl,
    },
  });
}

/**
 * 🔹 Delete user by ID
 */
export async function deleteUser(id) {
  return await prisma.user.delete({
    where: { id: id },
  });
}
