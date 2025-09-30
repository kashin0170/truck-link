import express from 'express';
import cors from 'cors';
import routes from './routes/index.js';
import { errorHandler } from './middleware/error.js';
import dotenv from 'dotenv';
import { swaggerSpec, swaggerUi } from './config/swagger.js'; 

dotenv.config(); 
const app = express();


app.use(cors());
app.use(express.json());

// Swagger UI setup
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (_req, res) => res.json({ ok: true }));

app.use('/api', routes);
app.use(errorHandler);

export default app;
