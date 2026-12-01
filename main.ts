import{mkdirSync as M,readdirSync as R,readFileSync as D,writeFileSync as W}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const isE=v=>v&&typeof v.e=='string',BF={TRUE:true,FALSE:false};
const a={e:'#DIV/0!'},b={e:'#VALUE!'},c={e:'#REF!'},d={e:'#NAME?'},e={e:'#N/A'},f={e:'#NUM!'},g={e:'#CIRC!'};
const fin=x=>{if(!isFinite(x))throw f;return x;},wh=v=>Math.trunc(v),th=v=>{if(isE(v))throw v;return v;};
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const T=[];let m;RX.lastIndex=0;while(m=RX.exec(s))T.push(m);
let i=0;const op=v=>T[i]?.[5]==v;
const bn=(n,o)=>()=>{let q=n();while(o.includes(T[i]?.[5]))q=['b',T[i++][5],q,n()];return q;};
const pr=()=>{const t=T[i++];if(t[1]!==undefined)return['l',+t[1]];
if(t[2]!==undefined)return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]!==undefined){const p=t[3].replaceAll('$','').split(':'),u=at(p[0]),v=p[1]===undefined?u:at(p[1]);return['g',u[0]<v[0]?u[0]:v[0],u[1]<v[1]?u[1]:v[1],u[0]>v[0]?u[0]:v[0],u[1]>v[1]?u[1]:v[1],p[1]===undefined?1:0];}
if(t[4]!==undefined){const w=t[4].toUpperCase();if(op('(')){i++;const A=[];while(!op(')')){A.push(cm());if(op(','))i++;else break;}i++;return['f',w,A];}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['d',w];}
if(t[5]=='('){const q=cm();i++;return q;}throw 0;};
const un=()=>{let q=op('-')||op('+')?['u',T[i++][5],un()]:pr();while(op('%')){i++;q=['p',q];}return q;};
const cm=bn(bn(bn(bn(bn(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cm();}
const EP=Date.UTC(1899,11,30);
function wb(text){const C=[];
for(const ln of text.split('\n'))if(ln){const[rf,s]=ln.split('\t'),[u,v]=at(rf),x={c:u,r:v,ref:rf};
if(s[0]=='=')x.a=P(s.slice(1));else x.v=s[0]=="'"?s.slice(1):BF[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
C[v*32+u]=x;}
const fm=C.filter(x=>x.a);
for(const q of fm){const ou=new Set();
const wk=n=>{if(!Array.isArray(n))return;const k=n[0];
if(k=='g'){for(const y of fm)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])ou.add(y);}
else for(const y of n)wk(y);};
wk(q.a);q.dp=ou;}
const ci=new Set();
for(const q of fm){const sn=new Set([q]),st=[...q.dp];let w;while(w=st.pop()){if(w===q){ci.add(q);break;}if(sn.has(w))continue;sn.add(w);st.push(...w.dp);}}
const get=(u,v)=>{const x=C[v*32+u];if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return g;if(x.v==null){try{x.v=ev(x.a)??0;}catch(_){x.v=isE(_)?_:b;}}return x.v;};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let Y;
const tN=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?(v?1:0):((Y=NT.exec(v))===null?th(b):Y[2]=='%'?+Y[1]/100:+Y[1]);
const tT=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':`${+v.toPrecision(15)}`;
const tB=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:BF[v.toUpperCase()]??th(b);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const ord=(p,q)=>{p=nz(p,q);q=nz(q,p);const z=rk(p),y=rk(q);if(z!==y)return z<y?-1:1;if(z==1){const m=p.toLowerCase(),n=q.toLowerCase();return(m>n)-(m<n);}return(p>q)-(p<q);};
const rc=n=>n[0]=='g'?n:null;
const cO=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let u=q[1];u<=q[3];u++)o.push(get(u,r));return o;};
const nm=A=>{const o=[];for(const n of A){const q=rc(n);for(const v of q!==null?cO(q):[tN(th(ev(n)))]){th(v);if(q===null||typeof v=='number')o.push(v);}}return o;};
const lk=(v,l,t)=>{let q=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);
if(t===0){if(o===0)return k;}else if(o*t<=0)q=k;else break;}return q;};
const cn=(A,l,h)=>A.length>=l&&A.length<=h,sw=n=>{let v;try{v=ev(n);}catch(_){}return v;};
const pt=(A,k)=>{if(!cn(A,1,1))return b;let n=tN(th(ev(A[0])));n=Math.floor(n);if(n<61||n>2958465)return f;const z=new Date(n*864e5+EP);return[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate()][k];};
const sd=(A,l)=>{if(!cn(A,1,2))return b;const t=tT(th(ev(A[0])));const n=A.length==2?wh(tN(th(ev(A[1])))):1;if(n<0)return b;return l?t.slice(0,n):t.substring(t.length-n);};
const N2=(A,z)=>z(nm(A));
const F={
SUM:A=>N2(A,x=>fin(x.reduce((s,v)=>s+v,0))),
AVERAGE:A=>N2(A,x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):a),
MIN:A=>N2(A,x=>x.length?x.reduce((s,v)=>v<s?v:s):0),
MAX:A=>N2(A,x=>x.length?x.reduce((s,v)=>v>s?v:s):0),
COUNT:A=>{let n=0;for(const x of A){const q=rc(x);for(const v of q!==null?cO(q):[sw(x)]){if(typeof v=='number')n++;else if(q===null&&(typeof v=='boolean'||(typeof v=='string'&&NT.test(v))))n++;}}return n;},
IF:A=>{if(!cn(A,2,3))return b;const q=tB(th(ev(A[0])));return q?ev(A[1]):A.length==3?ev(A[2]):false;},
VLOOKUP:A=>{if(!cn(A,3,4))return b;const v=th(ev(A[0]));if(v===null)return e;const q=rc(A[1]);if(q===null)return b;const y=wh(tN(th(ev(A[2]))));const p=A.length==4?tB(th(ev(A[3]))):true;if(y<1)return b;if(y>q[3]-q[1]+1)return c;const k=lk(v,cO([0,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?e:get(q[1]+y-1,q[2]+k);},
INDEX:A=>{if(!cn(A,2,3))return b;const q=rc(A[0]);if(q===null)return b;let r=wh(tN(th(ev(A[1]))));let y=1;if(A.length==3){y=wh(tN(th(ev(A[2]))));}else if(q[2]==q[4]&&q[3]>q[1]){y=r;r=1;}if(r<1||y<1)return b;if(r>q[4]-q[2]+1||y>q[3]-q[1]+1)return c;return get(q[1]+y-1,q[2]+r-1);},
MATCH:A=>{if(!cn(A,2,3))return b;const v=th(ev(A[0]));if(v===null)return e;const q=rc(A[1]);if(q===null)return b;let t=1;if(A.length==3){t=wh(tN(th(ev(A[2]))));t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return e;const k=lk(v,cO(q),t);return k<0?e:k+1;},
CONCAT:A=>{let s='';for(const x of A){const q=rc(x);for(const v of q!==null?cO(q):[ev(x)]){s+=tT(th(v));}}return s;},
LEFT:A=>sd(A,true),RIGHT:A=>sd(A,false),
LEN:A=>{if(!cn(A,1,1))return b;return tT(th(ev(A[0]))).length;},
DATE:A=>{if(!cn(A,3,3))return b;const p=A.map(x=>wh(tN(th(ev(x)))));const y=p[0];if(y<1900||y>9999)return f;const s=(Date.UTC(y,p[1]-1,p[2])-EP)/864e5;return s<61||s>2958465?f:s;},
YEAR:A=>pt(A,0),MONTH:A=>pt(A,1),DAY:A=>pt(A,2)};
function bi(o,p,q){p=th(p);q=th(q);if(o=='&')return tT(p)+tT(q);
if('=<>'.includes(o[0])){const r=ord(p,q);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0;}
const x=tN(p),y=tN(q);
if(o=='+'||o=='-'||o=='*')return fin(o=='+'?x+y:o=='-'?x-y:x*y);
if(o=='/')return y==0?a:fin(x/y);
const s=x**y;return x==0?(y==0?f:y<0?a:0):s!=s?f:fin(s);}
function ev(n){const k=n[0];
if(k=='l')return n[1];if(k=='g')return n[5]?get(n[1],n[2]):b;if(k=='d')return d;
if(k=='u'){if(n[1]=='+')return ev(n[2]);const x=tN(th(ev(n[2])));return x==0?0:-x;}
if(k=='p')return tN(th(ev(n[1])))/100;
if(k=='f'){const q=F[n[1]];return q?q(n[2]):d;}
return bi(n[1],ev(n[2]),ev(n[3]));}
const fo=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):`${v}`;
return fm.map(x=>`${x.ref}\t${fo(get(x.c,x.r))}\n`).join('');}
for(const id of R(I))M(O+'/'+id,{recursive:true}),W(O+'/'+id+'/values.txt',wb(D(I+'/'+id+'/workbook.txt','utf8')));
