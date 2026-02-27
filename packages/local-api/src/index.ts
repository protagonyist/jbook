import express from "express";
import path from 'path';
import { createRequire } from 'module';
import { createProxyMiddleware } from "http-proxy-middleware";
import { createCellsRouter } from "./routes/cells.js";

const require = createRequire(import.meta.url);


export const serve = (port: number, filename: string, dir: string, useProxy: boolean): Promise<void> => {
    const app = express();

    app.use(express.json());

    const packagePath = require.resolve('@protagonist-jsnote/client/build/index.html');

    app.use(createCellsRouter(filename, dir));
    if (useProxy) {
        app.use(createProxyMiddleware({
            target: 'http://127.0.0.1:3000',
            ws: true
        }))
    } else {
        app.use(express.static(path.dirname(packagePath)));
    }

    return new Promise<void>((resolve, reject) => {
        app.listen(port, reject).on(
            'listening',
            () => { console.log(`Opened ${filename}. Navigate to http://localhost:${port} to edit the file.`); resolve() }
        );
    });
}
