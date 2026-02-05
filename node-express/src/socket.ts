import { Server } from 'socket.io';
import { Server as HttpServer } from 'http';
import { generateRandomPackages, sortPackages } from './package-logic';




export const initSocket = () => {
  const io = new Server(3001, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });

    const interval = setInterval(() => {
      const packages = generateRandomPackages();
      io.emit('packages', { packages });
    }, 5000);
  });

  return io;
};