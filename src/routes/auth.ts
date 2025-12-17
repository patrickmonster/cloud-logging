'use strict';
import { FastifyInstance } from 'fastify';

import { ENCRYPT_KEY, sha256 } from 'utils/cryptoPw';

export default async (fastify: FastifyInstance, opts: any) => {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

    fastify.patch(
        '/auth/hash',
        {
            onRequest: [fastify.authenticate],
            schema: {
                security: [{ Bearer: [] }],
                description: '해시키 생성',
                summary: '해시키 생성',
                tags: ['Auth'],
                deprecated: false, // 비활성화
            },
        },
        async req => sha256(`${req.user.id}:auth:hash`, ENCRYPT_KEY)
    );

    fastify.get(`/auth/login`, async (req, reply) => reply.view('login.tsx', { user: req.user }));
};
