import fp from 'fastify-plugin';

import type { FastifyReply } from 'fastify';
import HLRU from 'hashlru';

import { join, resolve } from 'path';
import type { ComponentClass } from 'react';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

declare module 'fastify' {
    interface FastifyReply {
        view: <P extends {}>(templateName: string, props: P) => void;
    }
}

const engineOptions = {
    babel: {
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
        presets: [
            '@babel/preset-react',
            '@babel/preset-typescript',
            [
                '@babel/preset-env',
                {
                    targets: {
                        node: 'current',
                    },
                },
            ],
        ],
        plugins: ['@babel/transform-flow-strip-types'],
    },
};

export default fp<{
    templateDir: string;
}>(function (fastify, opts, done) {
    const engineFactory = (templateRoot: string) => {
        const templateDir = resolve(templateRoot);

        require('@babel/register')(Object.assign({ only: ([] as string[]).concat(templateDir) }, engineOptions.babel));

        return <P extends {}>(templateName: string, props: P) => {
            const filePath = join(templateDir, templateName);

            let component: any = require(filePath);
            // Transpiled ES6 may export components as { default: Component }
            component = 'default' in component ? component['default'] : component;

            const markup =
                '<!DOCTYPE html>' + renderToStaticMarkup(createElement(component as ComponentClass<P, {}>, props));

            return markup;
        };
    };

    try {
        const lru = HLRU(100);
        const viewEngine = engineFactory(opts.templateDir);

        const renderFile = <P extends {}>(templateName: string, props: P): string => {
            const hashKey = templateName + '|' + JSON.stringify(props);

            const cached: string | undefined = lru.get(hashKey);
            if (cached) {
                return cached;
            }

            const html = viewEngine(templateName, props);

            lru.set(hashKey, html);

            return html;
        };

        const render = <P extends {}>(res: FastifyReply, templateName: string, props: P) => {
            try {
                const html = renderFile<P>(templateName, props);

                if (!res.getHeader('content-type')) {
                    res.header('Content-Type', 'text/html; charset=utf8');
                }

                return res.send(html);
            } catch (er) {
                console.error(er);
                return res.status(500).send(new Error('template rendering error'));
            }
        };

        fastify.decorateReply('view', function <P extends {}>(templateName: string, props: P) {
            const reply = this as FastifyReply;
            render<P>(reply, templateName, props);
        });

        done();
    } catch (err) {
        done(err as Error);
    }
});
