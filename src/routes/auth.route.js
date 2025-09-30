import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';


const route = Router();

route.post('/register', authController.register); 
route.post('/login',  authController.login);     //  will ahve to create validate middleware also. 

export default route;
