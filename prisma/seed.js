import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data to avoid conflicts
  await prisma.review.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.property.deleteMany();
  await prisma.host.deleteMany();
  await prisma.user.deleteMany();

  // USERS
  const user = await prisma.user.create({
    data: {
      id: "e5678901-23f0-1234-5678-9abcdef01234",
      username: "testuser",
      password: "password123",
      name: "John Doe",
      email: "john@example.com",
      phoneNumber: "123456789",
      pictureUrl: "https://example.com/user.png",
    },
  });

  // HOSTS
  const host = await prisma.host.create({
    data: {
      id: "e2345678-90bc-def0-0123-456789abcdef",
      username: "hostuser",
      password: "hostpass",
      name: "Host One",
      email: "host@example.com",
      phoneNumber: "987654321",
      pictureUrl: "https://example.com/host.png",
      aboutMe: "Friendly host with a love for travel and hospitality.",
    },
  });

  // PROPERTIES
  const property = await prisma.property.create({
    data: {
      id: "a9876543-21dc-4321-ba98-fedcba098765",
      hostId: host.id,
      title: "Luxury Villa in Paris",
      description: "A beautiful villa located in the heart of Paris.",
      location: "Paris, France",
      pricePerNight: 150,
      bedroomCount: 3,
      bathRoomCount: 2,
      maxGuestCount: 6,
      rating: 5,
    },
  });

  // BOOKINGS
  const booking = await prisma.booking.create({
    data: {
      id: "f0123456-78ab-cdef-0123-456789abcdef",
      userId: user.id,
      propertyId: property.id,
      checkinDate: new Date("2025-01-01T15:00:00.000Z"),
      checkoutDate: new Date("2025-01-05T11:00:00.000Z"),
      numberOfGuests: 2,
      totalPrice: 600,
      bookingStatus: "confirmed",
    },
  });

  // REVIEWS
  await prisma.review.create({
    data: {
      id: "j0123456-78f0-1234-5678-9abcdef01234",
      userId: user.id,
      propertyId: property.id,
      rating: 5,
      comment: "Amazing stay! Beautiful villa and great host!",
    },
  });

  console.log("✅ Database seeded successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("❌ Error seeding database:", error);
    await prisma.$disconnect();
    process.exit(1);
  });
