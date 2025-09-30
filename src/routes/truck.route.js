import { Router } from 'express';
import * as truckController from '../controllers/truck.controller.js';
import { authenticate, authorize } from '../middleware/auth.js';

const route = Router();

route.get('/search', truckController.search);

route.use(authenticate);

route.get('/mine', authorize('truck_owner'), truckController.mine);

route.post('/', authorize('truck_owner'), truckController.create);

route.patch('/:id', authorize('truck_owner'), truckController.update);

export default route;
