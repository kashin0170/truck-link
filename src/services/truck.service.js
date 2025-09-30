import { prisma } from '../db/client.js';

// Create a truck
export async function createTruck(ownerId, data) {
  return prisma.truck.create({
    data: {
      ownerId,
      verified: false,
      availability: true,
      ...data,
    },
  });
}

// Update an existing truck
export async function updateTruck(ownerId, truckId, data) {
  const truck = await prisma.truck.findFirst({
    where: {
      id: truckId,
      ownerId,
    },
  });

  if (!truck) {
    const error = new Error('Truck not found');
    error.status = 404;
    throw error;
  }

  return prisma.truck.update({
    where: { id: truckId },
    data,
  });
}

// List all trucks owned by a specific user
export async function listMyTrucks(ownerId) {
  return prisma.truck.findMany({
    where: { ownerId },
  });
}

// Set the verified status of a truck
export async function verifyTruck(truckId, verified) {
  return prisma.truck.update({
    where: { id: truckId },
    data: { verified },
  });
}

// Search for available trucks
export async function searchTrucks(params) {
  const { city, type, minCapacity, cursor, limit = 10 } = params;

  const where = {
    // verified: true,
    availability: true,
  };

  if (city) {
    where.currentCity = {
      contains: city,
      mode: 'insensitive',
    };
  }

  if (type) {
    where.type = type;
  }

  if (minCapacity) {
    where.capacityTons = {
      gte: minCapacity,
    };
  }

  const findOptions = {
    where,
    take: limit + 1, // Fetch one extra to check if there's another page
    orderBy: { id: 'asc' }, // Or 'desc' for reverse order
  };

  if (cursor) {
    findOptions.cursor = { id: BigInt(cursor) };
    findOptions.skip = 1; // Skip the cursor item itself
  }

  const results = await prisma.truck.findMany(findOptions);

  const hasNextPage = results.length > limit;
  const items = hasNextPage ? results.slice(0, -1) : results;
  const nextCursor = hasNextPage ? items[items.length - 1].id : null;

  return {
    items,
    nextCursor: nextCursor?.toString() ?? null, // convert BigInt to string for safety
    hasNextPage,
  };
}

