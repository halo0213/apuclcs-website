import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import './design-system.css'
import './neo-chinese.css'
import './user/features/leaderboard-stage.css'

// Missing optional proprietary font files should never request an HTML fallback.
void fetch('/api/site/status',{cache:'no-store'}).then(async r=>{
  if(!r.ok)return;
  const data=await r.json();
  if(!data.bangshu)return;
  const font=new FontFace('CLCS Bangshu Web','url("/fonts/KEHUA-BANGSHU.woff2") format("woff2")',{display:'swap',unicodeRange:'U+2E80-2FFF,U+3000-303F,U+31C0-31EF,U+3400-4DBF,U+4E00-9FFF,U+F900-FAFF,U+FF00-FFEF,U+20000-2FA1F'});
  await font.load();(document.fonts as FontFaceSet & { add: (font: FontFace) => FontFaceSet }).add(font);
}).catch(()=>{/* use the already bundled calligraphy fallback */});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
