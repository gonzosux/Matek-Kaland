/* Pure JS reference-sheet PNG extractor; RGB 8-bit noninterlaced PNG. */
const B64="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function dec(s){let out=new Uint8Array(Math.floor(s.length*.75)),v=0,n=0,j=0;for(let i=0;i<s.length;i++){let k=B64.indexOf(s[i]);if(k<0)continue;v=(v<<6)|k;n+=6;if(n>=8){n-=8;out[j++]=v>>n&255}}return out.subarray(0,j)}
function enc(a){let out=[];for(let i=0;i<a.length;i+=3){let x=(a[i]<<16)|((a[i+1]||0)<<8)|(a[i+2]||0);out.push(B64[x>>18&63]+B64[x>>12&63]+(i+1<a.length?B64[x>>6&63]:"=")+(i+2<a.length?B64[x&63]:"="))}return out.join("")}
function cat(a){let n=a.reduce((s,x)=>s+x.length,0),b=new Uint8Array(n),p=0;for(let x of a){b.set(x,p);p+=x.length}return b}
function u32(b,p){return (b[p]*16777216+b[p+1]*65536+b[p+2]*256+b[p+3])>>>0}
function be(x){return Uint8Array.of(x>>>24,x>>>16,x>>>8,x)}
function inflate(a,cap){let p=16,o=0,out=new Uint8Array(cap);function bits(n){let v=0;for(let i=0;i<n;i++,p++)v|=((a[p>>3]>>(p&7))&1)<<i;return v}
function huff(l){let cnt=new Uint32Array(16),next=new Uint32Array(16),maps=Array.from({length:16},()=>new Map());for(let n of l)if(n)cnt[n]++;for(let n=1;n<16;n++)next[n]=(next[n-1]+cnt[n-1])<<1;for(let i=0;i<l.length;i++)if(l[i])maps[l[i]].set(next[l[i]]++,i);return maps}
function symbol(h){let c=0;for(let n=1;n<16;n++){c=(c<<1)|bits(1);if(h[n].has(c))return h[n].get(c)}throw Error("bad huffman at "+p)}
const lb=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],le=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],db=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],de=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];let end=0;
while(!end){end=bits(1);let typ=bits(2),lh,dh;if(typ===0){p=(p+7)&~7;let n=bits(16);bits(16);for(let i=0;i<n;i++)out[o++]=bits(8);continue}
if(typ===1){lh=huff(Array.from({length:288},(_,i)=>i<144?8:i<256?9:i<280?7:8));dh=huff(Array(32).fill(5))}
else if(typ===2){let nl=bits(5)+257,nd=bits(5)+1,nc=bits(4)+4,order=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],cl=Array(19).fill(0);for(let i=0;i<nc;i++)cl[order[i]]=bits(3);let ch=huff(cl),l=[];while(l.length<nl+nd){let s=symbol(ch);if(s<16)l.push(s);else{let k=s===16?bits(2)+3:s===17?bits(3)+3:bits(7)+11,v=s===16?l[l.length-1]:0;while(k--)l.push(v)}}lh=huff(l.slice(0,nl));dh=huff(l.slice(nl))}
else throw Error("block type");while(true){let s=symbol(lh);if(s<256)out[o++]=s;else if(s===256)break;else{let i=s-257,n=lb[i]+bits(le[i]),d=symbol(dh),dist=db[d]+bits(de[d]);for(let k=0;k<n;k++){out[o]=out[o-dist];o++}}if(o>cap)throw Error("overflow")}}
if(o!==cap)throw Error("inflate size "+o+" != "+cap);return out}
function readPng(b){let w=u32(b,16),h=u32(b,20),c=b[25]===6?4:3,ids=[];if(b[24]!==8||b[28]!==0||![2,6].includes(b[25]))throw Error("unsupported PNG");for(let p=8;p+12<=b.length;){let n=u32(b,p),t=String.fromCharCode(...b.subarray(p+4,p+8));if(t==="IDAT")ids.push(b.subarray(p+8,p+8+n));p+=n+12}let st=w*c,raw=inflate(cat(ids),(st+1)*h),out=new Uint8Array(st*h);for(let y=0;y<h;y++){let f=raw[y*(st+1)];for(let x=0;x<st;x++){let q=y*st+x,a=x>=c?out[q-c]:0,b=y?out[q-st]:0,d=y&&x>=c?out[q-st-c]:0,k=0;if(f===1)k=a;else if(f===2)k=b;else if(f===3)k=(a+b)>>1;else if(f===4){let p=a+b-d,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-d);k=pa<=pb&&pa<=pc?a:pb<=pc?b:d}out[q]=(raw[y*(st+1)+1+x]+k)&255}}return{w,h,c,pix:out}}
const CR=Uint32Array.from({length:256},(_,i)=>{let v=i;for(let j=0;j<8;j++)v=(v>>>1)^((v&1)?0xedb88320:0);return v>>>0});
function crc(a){let v=-1;for(let x of a)v=(v>>>8)^CR[(v^x)&255];return(v^-1)>>>0}
function chunk(t,b){let a=cat([Uint8Array.from(t.split("").map(c=>c.charCodeAt(0))),b]);return cat([be(b.length),a,be(crc(a))])}
function zstore(a){let ar=[Uint8Array.of(0x78,0x01)],s=1,t=0;for(let p=0;p<a.length;){let n=Math.min(65535,a.length-p),q=(~n)&65535;ar.push(Uint8Array.of(p+n===a.length?1:0,n&255,n>>8,q&255,q>>8),a.subarray(p,p+n));p+=n}for(let x of a){s=(s+x)%65521;t=(t+s)%65521}ar.push(be((t<<16)|s));return cat(ar)}
function png(w,h,rgba){let a=new Uint8Array((w*4+1)*h);for(let y=0;y<h;y++)a.set(rgba.subarray(y*w*4,(y+1)*w*4),y*(w*4+1)+1);return cat([Uint8Array.of(137,80,78,71,13,10,26,10),chunk("IHDR",cat([be(w),be(h),Uint8Array.of(8,6,0,0,0)])),chunk("IDAT",zstore(a)),chunk("IEND",new Uint8Array())])}
function maskCrop(im,box,kind="paper",ground=true){let [x0,y0,x1,y1]=box,w=x1-x0,h=y1-y0,n=w*h,rgba=new Uint8Array(n*4),fg=new Uint8Array(n);
for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x,j=((y+y0)*im.w+x+x0)*im.c,R=im.pix[j],G=im.pix[j+1],B=im.pix[j+2];rgba.set([R,G,B,255],i*4);let ink=kind==="white"?(R<215||G<195||B<180||R-B>55):(R<205||G<182||B<135||R-G>52||G-B>75||B>R+4);if(ground&&y>h*.87&&G>R*.89&&G>B*1.16&&G>92&&R-G<33)ink=false;fg[i]=ink?1:0}
function morph(a,dilate){let b=new Uint8Array(n);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let z=dilate?0:1;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){let X=x+dx,Y=y+dy,v=X>=0&&X<w&&Y>=0&&Y<h?a[Y*w+X]:0;z=dilate?Math.max(z,v):Math.min(z,v)}b[y*w+x]=z}return b}
let core=morph(morph(fg,true),false),seen=new Uint8Array(n),q=new Int32Array(n),best=[];
function neigh(i,fn){let x=i%w;if(x>0)fn(i-1);if(x<w-1)fn(i+1);if(i>=w)fn(i-w);if(i<n-w)fn(i+w)}
for(let i=0;i<n;i++)if(core[i]&&!seen[i]){let a=0,b=1;q[0]=i;seen[i]=1;while(a<b){neigh(q[a++],j=>{if(core[j]&&!seen[j]){seen[j]=1;q[b++]=j}})}if(b>best.length)best=Array.from(q.subarray(0,b))}
let component=new Uint8Array(n);for(let i of best)component[i]=1;component=morph(component,true);
let outside=new Uint8Array(n),a=0,b=0;function add(i){if(!component[i]&&!outside[i]){outside[i]=1;q[b++]=i}}for(let x=0;x<w;x++){add(x);add((h-1)*w+x)}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1)}while(a<b)neigh(q[a++],add);
let mask=new Uint8Array(n);for(let i=0;i<n;i++)mask[i]=outside[i]?0:1;let inner=morph(mask,false),xMin=w,yMin=h,xMax=-1,yMax=-1;
for(let i=0;i<n;i++){let j=i*4;if(!mask[i])rgba.fill(0,j,j+4);else{if(!inner[i]&&!fg[i])rgba[j+3]=120;let x=i%w,y=Math.floor(i/w);xMin=Math.min(xMin,x);xMax=Math.max(xMax,x);yMin=Math.min(yMin,y);yMax=Math.max(yMax,y)}}
if(xMax<0)throw Error("empty mask");let ww=xMax-xMin+5,hh=yMax-yMin+5,out=new Uint8Array(ww*hh*4);for(let y=yMin;y<=yMax;y++)out.set(rgba.subarray((y*w+xMin)*4,(y*w+xMax+1)*4),((y-yMin+2)*ww+2)*4);return{w:ww,h:hh,rgba:out,coverage:best.length/n,sourceBox:box}}
