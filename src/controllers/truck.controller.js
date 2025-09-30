import * as truckService from '../services/truck.service.js';
import { serializeTruck,serializeTrucks } from '../utils/utils.helper.js';

/**
 * @swagger
 * /trucks:
 *   post:
 *     summary: Create a new truck
 *     tags:
 *       - Trucks
 *     security:
 *       - Bearer: [] 
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - truckNumber
 *               - type
 *               - capacityTons
 *               - currentCity
 *             properties:
 *               truckNumber:
 *                 type: string
 *                 example: "TRK-12345"
 *               type:
 *                 type: string
 *                 enum: [open, container, refrigerated, trailer, tanker, Tyre_22, Tyre_16, Tyre_12, Tyre_10, Tyre_6, other]
 *                 example: "container"
 *               capacityTons:
 *                 type: number
 *                 format: float
 *                 example: 15.5
 *               lengthFt:
 *                 type: number
 *                 format: float
 *                 example: 20.0
 *               widthFt:
 *                 type: number
 *                 format: float
 *                 example: 8.5
 *               heightFt:
 *                 type: number
 *                 format: float
 *                 example: 7.0
 *               currentCity:
 *                 type: string
 *                 example: "New York"
 *     responses:
 *       201:
 *         description: Truck created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Truck'
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized (if auth fails)
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Truck:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: "1"
 *         ownerId:
 *           type: string
 *           example: "1"
 *         truckNumber:
 *           type: string
 *           example: "TRK-12345"
 *         type:
 *           type: string
 *           example: "container"
 *         capacityTons:
 *           type: number
 *           format: float
 *           example: 15.5
 *         lengthFt:
 *           type: number
 *           format: float
 *           example: 20.0
 *         widthFt:
 *           type: number
 *           format: float
 *           example: 8.5
 *         heightFt:
 *           type: number
 *           format: float
 *           example: 7.0
 *         availability:
 *           type: boolean
 *           example: true
 *         currentCity:
 *           type: string
 *           example: "New York"
 *         verified:
 *           type: boolean
 *           example: false
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2024-01-01T12:00:00Z"
 */
export const create = async (req, res, next) => {
  try {
    const ownerId = BigInt(req.user.id);
    const truck = await truckService.createTruck(ownerId, req.body);
    res.status(201).json(serializeTruck(truck));
  } catch (e) {
    next(e);
  }
};

/**
 * @swagger
 * /trucks/{id}:
 *   put:
 *     summary: Update an existing truck
 *     tags:
 *       - Trucks
 *     security:
 *       - Bearer: [] 
 *     parameters:
 *       - name: id
 *         in: path
 *         description: Truck ID to update
 *         required: true
 *         schema:
 *           type: string
 *           example: "1"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               truckNumber:
 *                 type: string
 *                 example: "TRK-12345"
 *               type:
 *                 type: string
 *                 enum: [open, container, refrigerated, trailer, tanker, Tyre_22, Tyre_16, Tyre_12, Tyre_10, Tyre_6, other]
 *                 example: "container"
 *               capacityTons:
 *                 type: number
 *                 format: float
 *                 example: 15.5
 *               lengthFt:
 *                 type: number
 *                 format: float
 *                 example: 20.0
 *               widthFt:
 *                 type: number
 *                 format: float
 *                 example: 8.5
 *               heightFt:
 *                 type: number
 *                 format: float
 *                 example: 7.0
 *               availability:
 *                 type: boolean
 *                 example: true
 *               currentCity:
 *                 type: string
 *                 example: "New York"
 *               verified:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Truck updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Truck'
 *       404:
 *         description: Truck not found
 *       401:
 *         description: Unauthorized
 */
export const update = async (req, res, next) => {
  try {
    const ownerId = BigInt(req.user.id);
    const truckId = BigInt(req.params.id);
    const truck = await truckService.updateTruck(ownerId, truckId, req.body);
    res.json(serializeTruck(truck));
  } catch (e) {
    next(e);
  }
};

/**
 * @swagger
 * /trucks/mine:
 *   get:
 *     summary: Get all trucks owned by the logged-in user
 *     tags: [Trucks]
 *     security:
 *       - Bearer: []
 *     responses:
 *       200:
 *         description: A list of trucks owned by the user
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   ownerId:
 *                     type: string
 *                   name:
 *                     type: string
 *                   type:
 *                     type: string
 *                   capacityTons:
 *                     type: number
 *                   currentCity:
 *                     type: string
 *                   verified:
 *                     type: boolean
 *                   availability:
 *                     type: boolean
 *       401:
 *         description: Unauthorized
 */
export const mine = async (req, res, next) => {
  try {
    const ownerId = BigInt(req.user.id);
    const trucks = await truckService.listMyTrucks(ownerId);
    res.json(serializeTrucks(trucks));
  } catch (e) {
    next(e);
  }
};

/**
 * @swagger
 * /trucks/search:
 *   get:
 *     summary: Search for available trucks with filters and pagination
 *     tags:
 *       - Trucks
 *     parameters:
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *         description: Filter by current city (case insensitive)
 *         example: "New York"
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [open, container, refrigerated, trailer, tanker, Tyre_22, Tyre_16, Tyre_12, Tyre_10, Tyre_6, other]
 *         description: Filter by truck type
 *         example: "container"
 *       - in: query
 *         name: minCapacity
 *         schema:
 *           type: number
 *           format: float
 *         description: Minimum capacity in tons
 *         example: 10
 *       - in: query
 *         name: cursor
 *         schema:
 *           type: string
 *         description: Cursor for pagination, the last truck id from previous result
 *         example: "15"
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of results to return (max page size)
 *         example: 5
 *     responses:
 *       200:
 *         description: List of trucks matching filters, paginated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Truck'
 *                 nextCursor:
 *                   type: string
 *                   nullable: true
 *                   description: Cursor to use for next page, null if no more pages
 *                   example: "20"
 *                 hasNextPage:
 *                   type: boolean
 *                   description: True if there are more results after this page
 *                   example: true
 */
export const search = async (req, res, next) => {
  try {
    const { city, type, minCapacity, availableOn } = req.query;
    
    // The cursor will be passed for pagination (the ID of the last truck returned from previous page)
    const cursor = req.query.cursor || null; 
    
    // Limit the number of results returned, default to 10 or from the query param
    const limit = req.query.limit ? Number(req.query.limit) : 10;

    // Call the service with the updated params
    const result = await truckService.searchTrucks({
      city,
      type,
      minCapacity: minCapacity ? Number(minCapacity) : undefined,
      cursor,  // Pass the cursor for pagination
      limit,   // Number of items to fetch
    });

    // Send the response, include the items and pagination information
    res.json({
      items: serializeTrucks(result.items),
      nextCursor: result.nextCursor,
      hasNextPage: result.hasNextPage,
    });
  } catch (e) {
    next(e);
  }
};

