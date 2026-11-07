/* Shared security helpers. No credentials or application state. */
(function(root){
 'use strict';
 const MAX_IMAGE_BYTES=3*1024*1024;
 function rasterDataURL(value){
  if(typeof value!=='string'||value.length>Math.ceil(MAX_IMAGE_BYTES/3)*4+64)return '';
  const match=/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/i.exec(value);
  if(!match||match[2].length%4!==0)return '';
  const padding=match[2].endsWith('==')?2:match[2].endsWith('=')?1:0;
  if(match[2].length/4*3-padding>MAX_IMAGE_BYTES)return '';
  let bytes;
  try{bytes=atob(match[2].slice(0,16));}catch(_){return '';}
  const type=match[1].toLowerCase();
  const png=bytes.startsWith('\x89PNG\r\n\x1a\n');
  const jpeg=bytes.startsWith('\xff\xd8\xff');
  const webp=bytes.startsWith('RIFF')&&bytes.slice(8,12)==='WEBP';
  return (type==='png'&&png||type==='jpeg'&&jpeg||type==='webp'&&webp)?value:'';
 }
 function logoHTML(value,alt='Logo do negócio',doc=root.document){
  const src=rasterDataURL(value);
  if(!src||!doc)return '';
  const image=doc.createElement('img');
  image.setAttribute('src',src);
  image.setAttribute('alt',String(alt));
  return image.outerHTML;
 }
 const api={MAX_IMAGE_BYTES,rasterDataURL,logoHTML};
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.MR_SECURITY=api;
})(typeof window==='object'?window:globalThis);
