import { urlController } from '../controller/urlController.js';

export default async function routes(fastify) {
  fastify.post('/shorten', urlController.shorten);  
  fastify.get('/urls', urlController.getAllShortened);
  fastify.get('/stats/:code', urlController.getStats);
  fastify.get('/', urlController.listAll);
  fastify.get('/:code', urlController.redirect); 
}