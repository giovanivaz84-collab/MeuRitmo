"""Build a source release with explicit allowlist; never include local configuration or QA secrets."""
import hashlib,json,sys,zipfile
from pathlib import Path
root=Path(__file__).resolve().parents[1]
output=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root.parent/'MeuRitmo-candidato.zip'
entries={}
for name in ['index.html','agenda/index.html','mr-core.js','mr-security.js','recovery.html','recovery.js','config.example.js','vercel.json']:
 entries['frontend/'+name]=(root/name).read_bytes()
for name in ['supabase/migrations/20261107033933_security_hardening.sql','db/rollback-security-hardening.sql']:
 entries['database/'+Path(name).name]=(root/name).read_bytes()
for name in ['STATUS.md','PUBLICACAO_SEGURA.md','RECUPERACAO_COMPLETA.md','VALIDACAO_SEGURANCA.md','VALIDACAO_RLS.md','emails/recovery.html','emails/README.md']:
 entries['documentation/'+name]=(root/name).read_bytes()
assert all('config.local' not in n and 'private' not in n and '..' not in n for n in entries)
manifest={name:hashlib.sha256(data).hexdigest() for name,data in entries.items()}
entries['manifest.sha256.json']=(json.dumps(manifest,indent=2)+'\n').encode()
output.parent.mkdir(parents=True,exist_ok=True)
with zipfile.ZipFile(output,'w',compression=zipfile.ZIP_DEFLATED) as z:
 for name,data in entries.items():z.writestr(name,data)
with zipfile.ZipFile(output) as z:
 assert z.testzip() is None
 assert set(z.namelist())==set(entries)
 for name,digest in manifest.items():assert hashlib.sha256(z.read(name)).hexdigest()==digest
print(json.dumps({'artifact':str(output),'files':len(entries),'sha256':hashlib.sha256(output.read_bytes()).hexdigest(),'verified':True}))
