import { FastifyInstance } from 'fastify';

import auth from './auth';

export default async (fastify: FastifyInstance, opts: any) => {
    fastify.register(auth);

    fastify.get('/ping', { schema: { hide: true } }, async (req, res) => 'pong');
    fastify.get('/', { schema: { hide: true } }, (q, r) => r.redirect('https://orefinger.click'));

    fastify.get('/callback', { schema: { hide: true } }, (req, res) => ({
        query: req.query,
        headers: req.headers,
    }));
};
