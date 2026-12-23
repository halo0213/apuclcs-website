import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SHEETS } from './database.mjs';
export const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const privateDir=path.resolve(root,process.env.CLCS_PRIVATE_DIR||'private');
export async function config(){
 const defaults={source:'demo',spreadsheetId:'1aKFnBrHLSWlwPKGgP82laokkGzlW_a-t6liykkdw5d0',credentialsFile:'private/google-service-account.json',excelJson:'private/workbook.json',refreshSeconds:30,adminPassword:'',publicStudentNumbers:true,roleOverrides:{}};
 let settings=defaults;
 try { const raw=await fs.readFile(path.join(privateDir,'config.json'),'utf8'); const parsed=JSON.parse(raw.replace(/^\uFEFF/,'')); if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw Error('Invalid config'); settings={...defaults,...parsed}; } catch(e) { if(e.code!=='ENOENT')throw Object.assign(Error('无法读取私有 config.json，请检查 JSON 格式与文件编码。 / Invalid private configuration.'),{status:503}); }
 return {...settings,
  source:process.env.CLCS_SOURCE||settings.source,
  spreadsheetId:process.env.CLCS_SPREADSHEET_ID||settings.spreadsheetId,
  adminPassword:process.env.CLCS_ADMIN_PASSWORD||settings.adminPassword,
  publicStudentNumbers:process.env.CLCS_PUBLIC_STUDENT_NUMBERS==='false'?false:settings.publicStudentNumbers};
}
const titles=[SHEETS.members,SHEETS.events,SHEETS.certificates,...SHEETS.annual];
const range=t=>"'"+t.replaceAll("'","''")+"'!A:U";
export async function loadBook(cfg){
 if(cfg.source==='demo')return JSON.parse(await fs.readFile(path.join(root,'server/demo.json'),'utf8'));
 if(cfg.source==='excel')return JSON.parse(await fs.readFile(path.resolve(root,cfg.excelJson),'utf8'));
 if(cfg.source!=='google')throw Error('未知数据库模式');
 // Server-side OAuth with read-only permission; browser never receives credentials.
 const {GoogleAuth}=await import('google-auth-library');
 const auth=new GoogleAuth({keyFile:process.env.GOOGLE_APPLICATION_CREDENTIALS||path.resolve(root,cfg.credentialsFile),scopes:['https://www.googleapis.com/auth/spreadsheets.readonly']});
 const client=await auth.getClient();
 const endpoint='https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(cfg.spreadsheetId);
 const meta=(await client.request({url:endpoint+'?fields=sheets.properties.title'})).data;
 const existing=new Set(meta.sheets.map(s=>s.properties.title));
 for(const t of titles.slice(0,3))if(!existing.has(t))throw Error('Google Sheets missing sheet: '+t);
 const used=titles.filter(t=>existing.has(t));
 const q=new URLSearchParams({valueRenderOption:'FORMATTED_VALUE',majorDimension:'ROWS'});
 used.forEach(t=>q.append('ranges',range(t)));
 const res=(await client.request({url:endpoint+'/values:batchGet?'+q})).data;
 return Object.fromEntries(used.map((t,i)=>[t,res.valueRanges[i]?.values??[]]));
}
