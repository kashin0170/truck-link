import { Router } from 'express';
import auth from './auth.route.js';
import trucks from './truck.route.js';


const route = Router();

route.use('/auth', auth);
route.use('/trucks', trucks);


export default route;
