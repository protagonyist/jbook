import path from "node:path";
import { Command } from "commander";
import { serve } from '@protagonist-jsnote/api';


interface LocalApiError {
    code: string;
}

const isProduction = process.env.NODE_ENV === 'production';


export const serveCommand = new Command()
    .command('serve [filename]')
    .description('Open a file for editing')
    .option('-p, --port <number>', 'port to run server on', '4005')
    .action((filename = 'notebook.json', options: { port: string }) => {
        const dir = path.join(process.cwd(), path.dirname(filename));
        const isLocalApiError = (err: any): err is LocalApiError => {
            return err != null && typeof err.code === "string";
        };

        serve(parseInt(options.port), path.basename(filename), dir, !isProduction)
            .catch(
                (err) => {
                    if (isLocalApiError(err) && err.code === 'EADDRINUSE') {
                        console.error('Port in use. Try running on a different port');
                        process.exit(1);
                    } else if (err instanceof Error) {
                        throw err;
                    }
                }
            );
    });
