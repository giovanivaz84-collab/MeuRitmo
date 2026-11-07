const {test}=require('node:test');
const assert=require('node:assert/strict');
const security=require('../mr-security.js');
const png='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=';
test('existing PNG logo remains usable',()=>assert.equal(security.rasterDataURL(png),png));
test('stored HTML/event injection cannot become a logo',()=>{
 for(const value of [
  'data:image/png;base64,AA" onerror="window.__auditLogo=true',
  png+'" onload="alert(1)',
  'data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9ImFsZXJ0KDEpIj4=',
  'javascript:alert(1)',
  '<img src=x onerror=alert(1)>',
  png+'\n',
  'data:image/png;base64,not-an-image',
  'data:image/jpeg;base64,'+png.split(',')[1]
 ])assert.equal(security.rasterDataURL(value),'');
});
test('missing, malformed and over-limit images are rejected',()=>{
 for(const value of [null,{},123,'','data:image/png;base64,AAAA=','data:image/png;base64,'+'A'.repeat(4*1024*1024+4)]){
  assert.equal(security.rasterDataURL(value),'');
 }
});
test('logo renderer does not create a DOM element for rejected input',()=>{
 assert.equal(security.logoHTML(png+'" onerror="alert(1)','logo',{createElement(){throw Error('must not create an image');}}),'');
});
