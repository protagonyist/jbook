import * as esbuild from 'esbuild-wasm';
    
export const unpkgPathPlugin = () => {
    return {
        name: 'unpkg-path-plugin',
        setup(build: esbuild.PluginBuild) {
            // handle root entry (user input)
            build.onResolve(
                {filter: /^index\.js$/}, () => ({ path: 'index.js', namespace: 'a' })
            );
            // handle relative path of a module
            build.onResolve(
                {filter: /^\.{1,2}\//}, (args: any) => ({
                    namespace: 'a',
                    path: new URL(args.path, 'https://unpkg.com' + args.resolveDir + '/').href
                })
            )
            // handle index file of a module
            build.onResolve(
                { filter: /.*/ },
                async (args: any) => {

                    return {
                        namespace: 'a',
                        path: `https://unpkg.com/${args.path}`
                    };
                }
            );
        },
    };
};
