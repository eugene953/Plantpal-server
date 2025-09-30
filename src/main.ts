import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv'
import usersRoutes from './routes/users';
import { swaggerUiHandler, swaggerDocHandler } from './swagger';
import plantRoutes from './routes/plant';
import wateringRoutes from './routes/watering';
import notificationRoutes from './routes/notification';
import './utils/cronJob';
import http from 'http';
import { wss } from './utils/websocket'; 

dotenv.config();

const app = express();
const PORT = process.env.PORT;

// HTTP server
const server = http.createServer(app);

// Attach WebSocket server to the HTTP server
wss.options.server = server;


app.use(express.json());
app.use(cors())

app.use('/api', usersRoutes);
app.use('/api', plantRoutes);
app.use('/api', wateringRoutes);
app.use('/api', notificationRoutes);

app.use('/api-docs', swaggerUiHandler, swaggerDocHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger docs at http://localhost:${PORT}/api-docs`);
});
