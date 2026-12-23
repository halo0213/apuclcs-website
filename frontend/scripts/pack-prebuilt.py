"""Developer-only: after npm run build, regenerate the compact production release."""
from pathlib import Path
import hashlib, json, shutil
root=Path(__file__).resolve().parents[1]
out=root/'prebuilt'
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
if not (root/'dist/index.html').is_file():raise SystemExit('请先 npm run build')
source={}
for name in ('public','src'):
 for p in sorted((root/name).rglob('*')):
  if p.is_file():source.setdefault(digest(p),p.relative_to(root).as_posix())
if out.is_dir():shutil.rmtree(out)
out.mkdir()
manifest={'version':json.loads((root/'package.json').read_text())['version'],'files':[]}
for p in sorted((root/'dist').rglob('*')):
 if not p.is_file():continue
 rel=p.relative_to(root/'dist').as_posix();sha=digest(p);found=source.get(sha)
 manifest['files'].append({'to':rel,'from':found or 'payload/'+rel,'sha256':sha,'local':bool(found)})
 if not found:
  dst=out/'payload'/rel;dst.parent.mkdir(exist_ok=True,parents=True);shutil.copyfile(p,dst)
(out/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
print('Precompiled files:',len(manifest['files']),'reused original media:',sum(f['local'] for f in manifest['files']))
