// Helper function to convert BigInt fields to strings
export const serializeTruck = (truck) => ({
  ...truck,
  id: truck.id.toString(),
  ownerId: truck.ownerId.toString(),
});

// Helper function to serialize array of trucks
export const serializeTrucks = (trucks) => trucks.map(serializeTruck);

// Validation helper for pagination parameters
export const validatePaginationParams = (cursor, limit) => {
  const parsedLimit = limit ? Number(limit) : 10;
  
  if (parsedLimit < 1 || parsedLimit > 100) {
    throw new Error('Limit must be between 1 and 100');
  }
  
  return {
    cursor: cursor || null,
    limit: parsedLimit,
  };
};