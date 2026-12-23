import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [{name:'protect-private-local-data',configureServer(server){
    server.middlewares.use((req,res,next)=>{
      let url='';try{url=decodeURIComponent((req.url||'').split('?')[0]).replaceAll('\\','/')}catch{res.statusCode=400;res.end();return}
      if(/(?:^|\/)private(?:\/|$)|(?:^|\/)\.env(?:[./]|$)/i.test(url)){res.statusCode=403;res.end('Forbidden');return}next();
    })
  }},react(),tailwindcss()],
  server: { host:'127.0.0.1', fs:{deny:['.env','.env.*','*.{crt,pem}','**/.git/**','**/private/**']}, proxy: {'/api': {target:'http://127.0.0.1:8787',changeOrigin:false}} },
})
