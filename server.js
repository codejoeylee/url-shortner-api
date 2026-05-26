import Fastify from 'fastify';
import cors from '@fastify/cors';
import dotenv from 'dotenv';
import dayjs from 'dayjs';
import { connectDB } from './db/connect.js';
import routes from './routes/urlRoutes.js';

dotenv.config();

// DISPLAY OUTPUT TO SCREEN
console.log('=== URL Shortener API ===');
console.log(`Starting at: ${dayjs().format('YYYY-MM-DD HH:mm:ss')}`);

const fastify = Fastify({ logger: false });
await fastify.register(cors);
await connectDB();

// Global error handler - HANDLING EXCEPTIONS
fastify.setErrorHandler((error, req, reply) => {
  console.log(`ERROR: ${error.message}`); // OUTPUT TO SCREEN
  reply.status(400).send({ error: error.message });
});

await fastify.register(routes);

fastify.listen({ port: process.env.PORT }, () => {
  console.log(`✓ Server running: ${process.env.BASE_URL}`); // OUTPUT TO SCREEN
});