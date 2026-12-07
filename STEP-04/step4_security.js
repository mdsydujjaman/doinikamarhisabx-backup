// STEP-04 Security
export async function hashPinPBKDF2(pin, saltB64){
  const enc=new TextEncoder();
  const salt=saltB64?Uint8Array.from(atob(saltB64),c=>c.charCodeAt(0)):crypto.getRandomValues(new Uint8Array(16));
  const key=await crypto.subtle.importKey('raw',enc.encode(pin),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:100000,hash:'SHA-256'},key,256);
  const hash=Array.from(new Uint8Array(bits)).map(b=>b.toString(16).padStart(2,'0')).join('');
  const saltOut=btoa(String.fromCharCode(...salt));
  return {hash,salt:saltOut};
}
export async function sha256HexStr(s){
  const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));
  return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('');
}
export async function encryptBackup(obj, password){
  const enc=new TextEncoder();
  const salt=crypto.getRandomValues(new Uint8Array(16));
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const keyMat=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:100000,hash:'SHA-256'},keyMat,{name:'AES-GCM',length:256},false,['encrypt']);
  const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(obj)));
  return JSON.stringify({v:1,enc:'AES-GCM',salt:btoa(String.fromCharCode(...salt)),iv:btoa(String.fromCharCode(...iv)),data:btoa(String.fromCharCode(...new Uint8Array(ct)))});
}
export async function decryptBackup(str, password){
  const j=JSON.parse(str); const enc=new TextEncoder();
  const salt=Uint8Array.from(atob(j.salt),c=>c.charCodeAt(0));
  const iv=Uint8Array.from(atob(j.iv),c=>c.charCodeAt(0));
  const data=Uint8Array.from(atob(j.data),c=>c.charCodeAt(0));
  const keyMat=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:100000,hash:'SHA-256'},keyMat,{name:'AES-GCM',length:256},false,['decrypt']);
  const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,data);
  return JSON.parse(new TextDecoder().decode(pt));
}
export function checkRateLimit(key, max=5, windowMs=60000){
  const now=Date.now(); let arr=[]; try{arr=JSON.parse(localStorage.getItem(key)||'[]')}catch{} arr=arr.filter(x=>now-x<windowMs);
  if(arr.length>=max) return false; arr.push(now); localStorage.setItem(key,JSON.stringify(arr)); return true;
}
export function touchSession(){ localStorage.setItem('hisabx-last-active', String(Date.now())); }
export function isSessionExpired(min=30){ const last=Number(localStorage.getItem('hisabx-last-active')||'0'); return Date.now()-last>min*60*1000; }
