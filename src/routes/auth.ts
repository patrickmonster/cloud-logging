'use strict';
import { FastifyInstance } from 'fastify';

import { ENCRYPT_KEY, sha256 } from 'utils/cryptoPw';

export default async (fastify: FastifyInstance, opts: any) => {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

    fastify.addSchema({
        $id: 'userId',
        type: 'string',
        description: '사용자 아이디',
        enum: ['466950273928134666', '338368635103870977', '206100523621941248', '836072783280209961'],
    });

    fastify.addSchema({
        $id: 'discordUser',
        type: 'object',
        properties: {
            id: { type: 'string', description: '디스코드 사용자 아이디' },
            username: { type: 'string', description: '디스코드 사용자 이름' },
            avatar: { type: 'string', description: '디스코드 사용자 아바타' },
            discriminator: { type: 'string', description: '디스코드 사용자 태그' },
            public_flags: { type: 'number', description: '디스코드 사용자 플래그' },
            flags: { type: 'number', description: '디스코드 사용자 플래그' },
            locale: { type: 'string', description: '디스코드 사용자 언어' },
            banner: { type: 'string', description: '디스코드 사용자 배너' },
            banner_color: { type: 'string', description: '디스코드 사용자 배너 색상' },
            accent_color: { type: 'number', description: '디스코드 사용자 색상' },
            email: { type: 'string', description: '디스코드 사용자 이메일' },
            verified: { type: 'boolean', description: '디스코드 사용자 이메일 인증 여부' },
            avatar_decoration: { type: 'string', description: '디스코드 사용자 아바타 장식' },
            mfa_enabled: { type: 'boolean', description: '디스코드 사용자 2단계 인증 여부' },
            premium_type: { type: 'number', description: '디스코드 사용자 프리미엄 타입' },
            system: { type: 'boolean', description: '디스코드 사용자 시스템 여부' },
        },
    });

    // 인증 모듈 (백도어)
    if (!process.env.MASTER_KEY) {
        fastify.get<{
            Params: { user_id: string };
        }>(
            '/auth/:user_id',
            {
                schema: {
                    description: '디스코드 사용자 인증 - 로컬 테스트용',
                    tags: ['Auth'],
                    deprecated: false, // 비활성화
                    params: {
                        type: 'object',
                        required: ['user_id'],
                        additionalProperties: false,
                        properties: { user_id: { $ref: 'userId' } },
                    },
                },
            },
            async req => fastify.jwt.sign({ access_token: '?', id: req.params.user_id })
        );
    }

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
};
