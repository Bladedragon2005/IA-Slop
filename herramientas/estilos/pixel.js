const zlib=require('zlib');
const crcT=[...Array(256)].map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
const crc=b=>{let c=~0;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return ~c>>>0};
const ch=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),o=Buffer.alloc(8);o.writeUInt32BE(d.length);o.writeUInt32BE(crc(b),4);return Buffer.concat([o.subarray(0,4),b,o.subarray(4)])};
class L{constructor(w,h){this.w=w;this.h=h;this.d=Buffer.alloc(w*h*4)}
 p(x,y,c){if(x<0||y<0||x>=this.w||y>=this.h)return this;const i=(y*this.w+x)*4;if(!c){this.d.fill(0,i,i+4);return this}
  const h=c.slice(1);for(let k=0;k<3;k++)this.d[i+k]=parseInt(h.substr(k*2,2),16);this.d[i+3]=h.length>6?parseInt(h.substr(6),16):255;return this}
 r(x,y,w,h,c){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)this.p(i,j,c);return this}
 // anillo de esquinas escalonadas: n = cuánto se come cada fila
 red(x,y,w,h,ins,c){for(let j=0;j<h;j++){const k=ins[Math.min(j,h-1-j)]||0;this.r(x+k,y+j,w-2*k,1,c)}return this}
 url(){const r=[];for(let y=0;y<this.h;y++)r.push(Buffer.from([0]),this.d.subarray(y*this.w*4,(y+1)*this.w*4));const h=Buffer.alloc(13);h.writeUInt32BE(this.w);h.writeUInt32BE(this.h,4);h[8]=8;h[9]=6;
  return 'url(data:image/png;base64,'+Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',h),ch('IDAT',zlib.deflateSync(Buffer.concat(r))),ch('IEND',Buffer.alloc(0))]).toString('base64')+')'}}
exports.L=L;
