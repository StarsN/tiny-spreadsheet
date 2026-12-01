import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e=v=>v&&typeof v=='object'&&typeof v.e=='string';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},M={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const j=x=>isFinite(x)?x:U;
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){let t=[],m,i=0;K.lastIndex=0;while(m=K.exec(s))t.push(m);
const o=v=>t[i]?.[5]==v;
const B=(n,a)=>()=>{let x=n();while(t[i]?.[5]&&a.includes(t[i][5]))x=['b',t[i++][5],x,n()];return x};
const g=s=>[s.charCodeAt(0)&31,+s.slice(1)];
const p=()=>{let w=t[i++];if(w[1]!=null)return['l',+w[1]];if(w[2]!=null)return['l',w[2].slice(1,-1).replaceAll('""','"')];
if(w[3]!=null){let a=w[3].replaceAll('$','').split(':'),c=g(a[0]),d=a[1]?g(a[1]):c;return a[1]?['g',Math.min(c[0],d[0]),Math.min(c[1],d[1]),Math.max(c[0],d[0]),Math.max(c[1],d[1])]:['r',c[0],c[1]]}
if(w[4]!=null){let u=w[4].toUpperCase();if(o('(')){i++;let g=[];while(!o(')')&&t[i]){g.push(c());if(o(','))i++}i++;return['f',u,g]}return u=='TRUE'?['l',true]:u=='FALSE'?['l',false]:['x']}
let y=c();i++;return y};
const u=()=>{let x=o('-')||o('+')?['n',t[i++][5],u()]:p();while(o('%'))i++,x=['p',x];return x};
let c=u;for(let a of['^','*/','+-','&','=<><=>='])c=B(c,a);
return c()}

function W(s){
let L=new Map(),H=[];
for(let l of s.trim().split('\n')){let a=l.split('\t'),r=a[0],v=a[1],c=r.charCodeAt(0)&31,w=+r.slice(1),x={c,r:w,n:r};
if(v[0]=='='){x.a=P(v.slice(1));H.push(x)}else x.v=v[0]=="'"?v.slice(1):v=='TRUE'?true:v=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(v)?+v:v;
L.set(w<<5|c,x)}
const k=(n,a)=>{if(n[0]=='r'||n[0]=='g')a.push(n);else if(n[0]=='b'){k(n[2],a);k(n[3],a)}else if(n[0]=='n'||n[0]=='p')k(n[n[0]=='n'?2:1],a);else if(n[0]=='f')for(let x of n[2])k(x,a)};
for(let f of H){let a=[];k(f.a,a);let o=new Set();
for(let n of a)if(n[0]=='r'){let y=L.get(n[2]<<5|n[1]);if(y&&y.a)o.add(y)}else for(let y of H)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])o.add(y);
f.p=[...o]}
let y=new Set();
for(let f of H){let n=new Set(),t=[...f.p];while(t.length){let w=t.pop();if(w==f){y.add(f);break}if(n.has(w))continue;n.add(w);for(let z of w.p)t.push(z)}}
const gv=(c,r)=>{let x=L.get(r<<5|c);if(!x)return null;if(!x.a)return x.v;if(y.has(x))return C;if(x.v===undefined){let q=ev(x.a);x.v=q===null?0:q}return x.v};

const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=(v,m)=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?v?1:0:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:V;
const tt=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const tb=v=>typeof v=='boolean'?v:e(v)?v:v==null?false:typeof v=='number'?v!==0:(v=v.toLowerCase())=='true'?true:v=='false'?false:V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,t)=>v==null?[0,'',false][rk(t)]:v;
const od=(a,b)=>{a=z(a,b);b=z(b,a);let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gv(c,r));return o};
const nm=a=>{let o=[];for(let n of a){let q=rc(n),z=q?co(q):[tn(ev(n))];for(let v of z){if(e(v))return v;if(typeof v=='number')o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||v==null||e(x)||e(v)||rk(x)!=rk(v))continue;let o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>e(v)?v:Math.trunc(v);
const gt=a=>wh(tn(ev(a)));
const sd=(a,l)=>{if(a.length<1||a.length>2)return V;let t=tt(ev(a[0]));if(e(t))return t;let n=a.length==2?gt(a[1]):1;if(e(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(a.length!=1)return V;let n=tn(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;let d=new Date((n-25569)*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)};
const mm=(a,h)=>{let x=nm(a);if(e(x))return x;let m=x.length?x[0]:0;for(let y of x)if(h?y>m:y<m)m=y;return m};
const S=x=>x.reduce((s,y)=>s+y,0);
const FN={__proto__:null,
SUM:a=>{let x=nm(a);return e(x)?x:j(S(x))},
AVERAGE:a=>{let x=nm(a);return e(x)?x:x.length?j(S(x)/x.length):D},
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x),z=q?co(q):[ev(x)];for(let v of z)if(typeof v=='number')n++;else if(!q&&(typeof v=='boolean'||(typeof v=='string'&&!e(tn(v)))))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return V;let c=tb(ev(a[0]));return e(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;let v=ev(a[0]);if(e(v))return v;if(v==null)return A;let q=rc(a[1]);if(!q)return V;let c=gt(a[2]);if(e(c))return c;let p=a.length==4?tb(ev(a[3])):true;if(e(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;let k=lk(v,co(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A:gv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return V;let q=rc(a[0]);if(!q)return V;let r=gt(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=gt(a[2]);if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return gv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return V;let v=ev(a[0]);if(e(v))return v;if(v==null)return A;let q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=gt(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return A;let k=lk(v,co(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rc(x),z=q?co(q):[ev(x)];for(let v of z){let t=tt(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!=1)return V;let t=tt(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(a.length!=3)return V;let p=[];for(let x of a){let v=gt(x);if(e(v))return v;p.push(v)}let[y,m,d]=p;if(y<1900||y>9999)return U;let t=Date.UTC(y,m-1,d);if(t!=t)return U;let s=t/864e5+25569;return s<61||s>2958465?U:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bo=(o,a,b)=>{if(o=='&'){let s=tt(a);if(e(s))return s;let t=tt(b);return e(t)?t:s+t}
if(o.length>1||o=='='||o=='<'||o=='>'){if(e(a))return a;if(e(b))return b;let w=od(a,b);return{'=':w==0,'<>':w!=0,'<':w<0,'>':w>0,'<=':w<=0,'>=':w>=0}[o]}
let x=tn(a);if(e(x))return x;let y=tn(b);if(e(y))return y;
if(o=='/'&&y==0)return D;
if(o=='^'){if(x==0&&y==0)return U;if(x==0&&y<0)return D;let p=x**y;return p!=p?U:j(p)}
return j(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y)};
function ev(n){let k=n[0];
if(k=='l')return n[1];
if(k=='r')return gv(n[1],n[2]);
if(k=='g')return V;
if(k=='x')return M;
if(k=='n'){let v=ev(n[2]);if(n[1]=='+')return v;let x=tn(v);return e(x)?x:x==0?0:-x}
if(k=='p'){let x=tn(ev(n[1]));return e(x)?x:x/100}
if(k=='f'){let f=FN[n[1]];return f===undefined?M:f(n[2])}
return bo(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>e(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v;
return H.map(x=>x.n+'\t'+fm(gv(x.c,x.r))+'\n').join('');
}
for(let d of fs.readdirSync(I)){fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',W(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}

