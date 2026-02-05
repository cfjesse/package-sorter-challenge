import express from 'express';
import http from 'http';
import cors from 'cors'; // Import cors
import { initSocket } from './socket';
import router from './routes/routes'; // Import router

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 3000;

app.use(cors()); // Enable CORS
app.use(express.json());
app.use(router); // Use routes

// Initialize Socket.IO
initSocket();



server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export { app, server, PORT };