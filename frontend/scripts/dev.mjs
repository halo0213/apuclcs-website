import {spawn} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const children=[spawn(process.execPath,['server/index.mjs'],{cwd:root,stdio:'inherit',env:process.env}),spawn(process.execPath,['node_modules/vite/bin/vite.js',...process.argv.slice(2)],{cwd:root,stdio:'inherit',env:process.env})];
const stop=()=>{for(const p of children)if(!p.killed)p.kill();};
for(const s of ['SIGINT','SIGTERM'])process.on(s,()=>{stop();process.exit(0)});
for(const p of children)p.on('exit',code=>{stop();process.exit(code||0)});
