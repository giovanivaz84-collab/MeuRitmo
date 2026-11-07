const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'..');
const hashes=new Set();
for(const file of ['index.html','agenda/index.html']){
 const html=fs.readFileSync(path.join(root,file),'utf8');
 for(const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
  if(!/\bsrc\s*=/i.test(match[1]))hashes.add("'sha256-"+crypto.createHash('sha256').update(match[2]).digest('base64')+"'");
 }
}
const headers=[
 {key:'Content-Security-Policy',value:[
  "default-src 'self'",
  "script-src 'self' https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.89.0 "+[...hashes].sort().join(' '),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "connect-src 'self' https://aecaolbmghqsjxzzhrml.supabase.co wss://aecaolbmghqsjxzzhrml.supabase.co https://qcanceyfwzezvsoimvlc.supabase.co wss://qcanceyfwzezvsoimvlc.supabase.co",
  "object-src 'none'","base-uri 'self'","form-action 'self'","frame-ancestors 'none'"
 ].join('; ')},
 {key:'X-Frame-Options',value:'DENY'},
 {key:'X-Content-Type-Options',value:'nosniff'},
 {key:'Referrer-Policy',value:'no-referrer'},
 {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'}
];
const file=path.join(root,'vercel.json');
const config=JSON.parse(fs.readFileSync(file,'utf8'));
const expected={source:'/(.*)',headers};
if(process.argv.includes('--check')){
 require('node:assert/strict').deepEqual(config.headers?.find(x=>x.source==='/(.*)'),expected,'Run node scripts/security-headers.cjs after changing inline scripts');
 console.log('Security headers and inline script hashes match the HTML.');
}else{
 config.headers=[...(config.headers||[]).filter(x=>x.source!=='/(.*)'),expected];
 fs.writeFileSync(file,JSON.stringify(config,null,2)+'\n');
}
