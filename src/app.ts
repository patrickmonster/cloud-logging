import AutoLoad from '@fastify/autoload';
import helmet from '@fastify/helmet';
import fastify from 'fastify';

import { config } from 'dotenv';
import { existsSync } from 'fs';
import { join } from 'path';
import { env } from 'process';

import { ajvFilePlugin } from '@fastify/multipart';
import Multipart from '@fastify/sensible';

const envDir = join(env.PWD || __dirname, `/.env`);
if (existsSync(envDir)) {
    config({ path: envDir });
} else {
    // 로컬버전 - 운영 환경에서는 빌드시 자동으로 .env 파일을 생성함.
    config({
        path: join(env.PWD || __dirname, `/src/env/.env.${env.NODE_ENV}`),
    });
}

//////////////////////////////////////////////////////////////////////
// 환경변수
import { ParseInt } from 'utils/object';
import 'utils/procesTuning';

const server = fastify({
    logger: { transport: { target: '@fastify/one-line-logger' } },
    ajv: { plugins: [ajvFilePlugin] },
});

// 플러그인
server.register(helmet, { global: true });
server.register(Multipart);

server.register(AutoLoad, {
    dir: join(__dirname, 'plugins'),
    options: {
        templateDir: join(__dirname, 'views'),
    },
});
// 라우터
server.register(AutoLoad, { dir: join(__dirname, 'routes'), ignorePattern: /.*(test|spec|interface).*/ });

server.listen({ port: ParseInt(process.env.PORT || 3000), host: '::' }, (err, address) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    console.log(`Server started in  ${process.uptime()}s`);
    console.log(`Server listening at ${address}`);
});

//////////////////////////////////////////////////////////////////////
// 프로세서 모듈
