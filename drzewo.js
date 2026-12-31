const mini=n=>`zdjecia/${IMG[n][2]?'m/':''}${n}.webp`;
document.documentElement.style.setProperty('--hk',(matchMedia('(pointer:coarse)').matches?194:158)+'px');
const $=s=>document.querySelector(s),PEW={d:'potwierdzone',a:'artykuł lub cudze drzewo',r:'od rodziny',h:'domysł'},KL={d:'zd',a:'za',r:'zr_',h:'zh'};
/* przypisy: {KOD} i {@ARK} */
function zrodlo(k){if(k[0]=='@')return ['FamilySearch, księgi Bojszów i Tychów, '+k.slice(1),'https://www.familysearch.org/ark:/61903/1:1:'+k.slice(1),'z indeksu'];return Z[k]}
function przyp(html,L){return html.replace(/ ?\{(@[\w-]+|\w+)\}/g,(m,k)=>{if(k=='R')return '<span class="rd">od rodziny</span>';const z=zrodlo(k);if(!z)return m;let i=L.indexOf(k);if(i<0){L.push(k);i=L.length-1}
const o=(z[0]||z[2])+(z[0]&&z[2]?' ('+z[2]+')':'');return `<sup class="p">${z[1]?`<a href="${encodeURI(z[1])}" target="_blank" rel="noopener" title="${o}">[${i+1}]</a>`:`<a title="${o}">[${i+1}]</a>`}</sup>`}).replace(/<\/sup>\s*(?=[A-ZŻŹĆŁŚÓ„])/g,'</sup> ')}
function lista(L,otw){return L.length?`<details class="zr"${otw?' open':''}><summary>Źródła (${L.length})</summary><ol>${L.map(k=>{const z=zrodlo(k);return `<li>${z[1]?`<a href="${encodeURI(z[1])}" target="_blank" rel="noopener">${z[0]}</a>`:(z[0]||z[2])}${z[0]&&z[2]?` <small>${z[2]}</small>`:''}</li>`}).join('')}</ol></details>`:''}
const fig=(d,L)=>`<figure><button type="button" data-lupa="${d[0]}" aria-label="Powiększ: ${d[2]}"><img src="${mini(d[0])}" width="${IMG[d[0]][0]}" height="${IMG[d[0]][1]}" alt="${d[2]}" loading="lazy" decoding="async"></button><figcaption>${przyp(d[2]+' {'+d[1]+'}',L)}</figcaption>${d[4]?`<p class="cie"><b>Szczegół:</b> ${przyp(d[4],L)}</p>`:''}</figure>`;
/* relacje */
const PAR={},DZI={},MAL={},dodM=(a,b,q,w)=>{const L=MAL[a]=MAL[a]||[];if(!L.some(x=>x[0]==b))L[w?'unshift':'push']([b,q])};RO.forEach(([r,q,k])=>{Object.entries(k).forEach(([c,v])=>PAR[c]={r,q,v,s:Object.keys(k).filter(x=>x!=c)});if(r.length<3)r.forEach(x=>{DZI[x]={...DZI[x],...k};const m=r.find(y=>y!=x);if(m)dodM(x,m,q)})});
dodM('sy','co',0);dodM('co','sy',0);for(const k in MZ)MZ[k].forEach(([m,q,w])=>{dodM(k,m,q,w);dodM(m,k,q)});
/* rodzeństwo przyrodnie: wspólny tylko jeden rodzic */
const POL=k=>!PAR[k]||PAR[k].r.length>2?[]:RO.filter(([r])=>r!==PAR[k].r&&r.length<3&&r.some(x=>PAR[k].r.includes(x))).flatMap(([r,,d])=>Object.keys(d).map(x=>[x,d[x],r]));
const daty=o=>`${o.b=='?'?'':'ur. '+o.b}${o.b!='?'&&o.d!='?'?', ':''}${o.d=='?'?'':'zm. '+o.d}`||(o==OS.sy||o==OS.co?'daty pominięte':'daty nieznane'),kn=k=>OS[k].k||OS[k].n;
/* układ drzewa */
/* na ekranie dotykowym karty są wyższe, bo mają większe przyciski */
const W=196,H=matchMedia('(pointer:coarse)').matches?194:158,LG=22,V=74,otR=new Set(),otS=new Set(),otD=new Set(),glowni=['sy','co'],DZIAD=['fl','mt','be','hi'];
const stan={dom(){otR.clear();otS.clear();otD.clear();['sy','co',...DZIAD].forEach(k=>otR.add(k))},
wsz(){Object.keys(PAR).forEach(k=>{otR.add(k);if(PAR[k].s.length+POL(k).length)otS.add(k)});BOCZ().forEach(k=>otD.add(k))},min(){otR.clear();otS.clear();otD.clear();otR.add('sy');otR.add('co')},przod(){otS.clear();otD.clear();Object.keys(PAR).forEach(k=>otR.add(k))}};
stan.dom();
const przes=(b,dx)=>({n:b.n.map(o=>({...o,x:o.x+dx})),l:b.l.map(o=>({...o,x:o.x+dx})),c:Object.fromEntries(Object.entries(b.c).map(([l,[a,z]])=>[l,[a+dx,z+dx]]))});
function scal(t,b){t.n.push(...b.n);t.l.push(...b.l);for(const l in b.c){const [a,z]=b.c[l];t.c[l]=t.c[l]?[Math.min(t.c[l][0],a),Math.max(t.c[l][1],z)]:[a,z]}}
const KO=W+LG,BOCZ=()=>Object.keys(DZI).filter(k=>!glownaLinia(k)),przeD=(d,dx)=>Object.fromEntries(Object.entries(d).map(([l,[a,z]])=>[l,[a+dx,z+dx]]));
/* boczna gałąź: osoba w punkcie 0, małżonkowie po stronie st, niżej rozwinięte dzieci */
function gal(id,l,st){const g={n:[{id,x:0,l,g:1}],l:[],c:{},k:0},M=MZ[id]||[];let x=0;
M.forEach(([m,q],i)=>{x+=st*KO;g.n.push({id:m,x,l});g.l.push(i?{t:'n',x:0,dx:x,i,l,q}:{t:'m',x:Math.min(0,x)+W/2,w:LG,l,q})});g.k=x;g.c[l]=[Math.min(0,x)-W/2,Math.max(0,x)+W/2];
if(!otD.has(id))return g;const ro=RO.filter(q=>q[0].length&&q[0].length<3&&q[0].includes(id));const kd=ro.flatMap(([,,d])=>Object.keys(d));if(!kd.length)return g;if(st<0)kd.reverse();
const K={n:[],l:[],c:{}},px={};kd.forEach((k,j)=>{const b=gal(k,l+1,st);let dx=0;if(j){dx=null;for(const p in b.c)if(K.c[p]){const v=st>0?K.c[p][1]+LG-b.c[p][0]:K.c[p][0]-LG-b.c[p][1];dx=dx==null?v:st>0?Math.max(dx,v):Math.min(dx,v)}}px[k]=dx;scal(K,przes(b,dx))});
const sh=x/2-(K.c[l+1][0]+K.c[l+1][1])/2;scal(g,przes(K,sh));
ro.forEach(([rr,,d],i)=>{const o=rr.find(y=>y!=id),n=M.findIndex(y=>y[0]==o),ax=n==0?st*KO/2:n>0?st*KO*(n+1):0;g.l.push({t:'d',x:ax,l,sr:n==0,ni:i*14,k:Object.keys(d).map(k=>({dx:px[k]+sh-ax,v:d[k]}))})});return g}
/* st: strona, w którą odkładane jest rodzeństwo; dol: miejsce zajęte już na niższych poziomach */
function osoba(id,st,poz,dol={}){const t={n:[{id,x:0,l:poz}],l:[],c:{[poz]:[-W/2,W/2]}},p=PAR[id]||{s:[],r:[]};let rz=[[id,0]],ph=[],x=0;const ku={};for(const l in dol)if(+l>poz)ku[l]=dol[l][st>0?1:0];
const malz=(s,l=poz)=>{const z=x;(MZ[s]||[]).forEach(([m,q],i)=>{x+=st*KO;t.n.push({id:m,x,l});if(l==poz&&PAR[m]&&PAR[m].r.length&&!glownaLinia(m))TE.push([m,x]);t.l.push(i?{t:'n',x:z,dx:x-z,i,l,q}:{t:'m',x:Math.min(z,x)+W/2,w:LG,l,q})})};
/* osoba z boku razem z małżonkami i, gdy rozwinięte, z kolejnymi pokoleniami pod spodem */
const bok=(s,pol)=>{const g=gal(s,poz,st);let x0=x+st*KO;for(const l in g.c)if(+l>poz&&ku[l]!=null){const br=ku[l]+st*LG-(x0+g.c[l][st>0?0:1]);if(st*br>0)x0+=br}
g.n[0].pol=pol;const c=przeD(g.c,x0);for(const l in c)if(+l>poz)ku[l]=c[l][st>0?1:0];delete c[poz];
scal(t,{n:g.n.map(o=>({...o,x:o.x+x0})),l:g.l.map(o=>({...o,x:o.x+x0})),c});
(MZ[s]||[]).forEach(([m],i)=>{if(PAR[m]&&PAR[m].r.length&&!glownaLinia(m))TE.push([m,x0+st*KO*(i+1)])});x=x0+g.k;return x0};
const TE=[];malz(id);
if(otS.has(id)){p.s.slice()[st<0?'reverse':'slice']().forEach(s=>rz.push([s,bok(s)]));POL(id).forEach(([s,v,r])=>ph.push([s,bok(s,v==2?2:1),v,r]))}
t.c[poz]=[Math.min(-W/2,x-W/2),Math.max(W/2,x+W/2)];
if(!p.r.length&&rz.length>1){const k=rz.map(r=>r[1]);t.l.push({t:'r',x:0,l:poz,k})}
if(p.r.length&&otR.has(id)){const m=(Math.min(...rz.map(r=>r[1]))+Math.max(...rz.map(r=>r[1])))/2,dd=przeD(t.c,-m),u=p.r.length==2?para(p.r[SW.has(id)?1:0],p.r[SW.has(id)?0:1],poz-1,p.q,dd):p.r.length==1?osoba(p.r[0],st,poz-1,dd):troje(p.r,poz-1);
const dz=RO.find(r=>r[0]===p.r)[2];const b=przes(u,m);b.l.push({t:'d',x:m,l:poz-1,sr:p.r.length==2,tr:p.r.length==3?p.r.map((_,i)=>(i-1)*KO):0,k:rz.map(([k,x])=>({dx:x-m,v:dz[k]}))});
const gr=new Map();ph.forEach(f=>{const q=f[3].join();gr.set(q,[...(gr.get(q)||[]),f])});let gi=0;gr.forEach(F=>{gi++;const xs=F[0][3].map(k=>(b.n.find(n=>n.id==k&&n.l==poz-1)||{}).x);if(xs.every(v=>v!=null)){const mx=(xs[0]+xs[xs.length-1])/2;b.l.push({t:'d',x:mx,l:poz-1,sr:xs.length==2,ni:14*gi,k:F.map(([k,x,v])=>({dx:x-mx,v}))})}});
scal(t,b)}
TE.forEach(([m,x])=>{const R=PAR[m].r,h=(R.length*KO-LG)/2,l=poz-1,k=t.c[l];let c=x;if(k&&c+h+LG>k[0]&&c-h-LG<k[1])c=st>0?k[1]+LG+h:k[0]-LG-h;
R.forEach((q,i)=>t.n.push({id:q,x:c-h+W/2+i*KO,l}));if(R.length==2)t.l.push({t:'m',x:c-LG/2,w:LG,l,q:PAR[m].q});t.l.push({t:'d',x:c,l,sr:R.length==2,ni:34,k:[{dx:x-c,v:PAR[m].v}]});t.c[l]=k?[Math.min(k[0],c-h),Math.max(k[1],c+h)]:[c-h,c+h]});
return t}
function troje(r,poz){return {n:r.map((id,i)=>({id,x:(i-1)*KO,l:poz})),l:[],c:{[poz]:[-1.5*W-LG,1.5*W+LG]}}}
function para(a,b,poz,q,dol={}){const A=osoba(a,-1,poz,przeD(dol,KO/2)),B=osoba(b,1,poz,przeD(dol,-KO/2));let d=KO;for(const l in A.c)if(B.c[l])d=Math.max(d,A.c[l][1]-B.c[l][0]+LG);for(const l in dol){if(A.c[l])d=Math.max(d,2*(A.c[l][1]+LG-dol[l][0]));if(B.c[l])d=Math.max(d,2*(dol[l][1]+LG-B.c[l][0]))}const t={n:[],l:[],c:{}};scal(t,przes(A,-d/2));scal(t,przes(B,d/2));t.l.push({t:'m',x:-d/2+W/2,w:d-W,l:poz,q});return t}
let skala=1,uk={},ods=0,start=0;
/* SW: osoby, których rodzice stoją zamienieni miejscami. Zamiana odsuwa rozwinięte rodzeństwo na zewnątrz, żeby cudze karty nie rozdzielały małżonków */
const SW=new Set();
function koszt(t){let k=0,a=1e9,z=-1e9;for(const l in t.c){a=Math.min(a,t.c[l][0]);z=Math.max(z,t.c[l][1])}
const P={};t.n.forEach(n=>(P[n.l]=P[n.l]||[]).push(n.x));t.l.forEach(o=>{if(o.t!='m'||o.w<W)return;const n=P[o.l].filter(x=>x-W/2>o.x+1&&x+W/2<o.x+o.w-1).length;if(n)k+=(1000+o.w)*Math.pow(2,o.l+4)});return k+(z-a)*.1+SW.size*200}
function uloz(){SW.clear();let t=para('sy','co',0,0);if(!otS.size)return t;let k=koszt(t);
const kd=[];(function f(id){const p=PAR[id];if(!p||!otR.has(id))return;if(p.r.length==2)kd.push(id);p.r.forEach(f)}).call(0,'sy');(function f(id){const p=PAR[id];if(!p||!otR.has(id))return;if(p.r.length==2)kd.push(id);p.r.forEach(f)})('co');
for(let r=0;r<3;r++){let zm=0;for(const id of kd){SW.has(id)?SW.delete(id):SW.add(id);const t2=para('sy','co',0,0),k2=koszt(t2);if(k2<k-1){k=k2;t=t2;zm=1}else SW.has(id)?SW.delete(id):SW.add(id)}if(!zm)break}return t}
let tryb='dom';
function rysuj(kot){document.querySelectorAll('[data-st]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.st==tryb));const r=$('#ramka'),pl=$('#plansza');let st;if(kot&&uk[kot])st=[uk[kot].x*skala+ods-r.scrollLeft,uk[kot].y*skala-r.scrollTop];
const t=uloz();let x0=1e9,x1=-1e9,l0=0;for(const l in t.c){x0=Math.min(x0,t.c[l][0]);x1=Math.max(x1,t.c[l][1]);l0=Math.min(l0,+l)}
const X=x=>x-x0+30,Y=l=>(l-l0)*(H+V)+24;const sz=x1-x0+60,wy=Y(Math.max(...t.n.map(n=>n.l)))+H+24;uk={};
let s='',tx='';const li=(d,q)=>s+=`<path class="q${q}" d="${d}"/>`,zn=(x,y,q)=>{if(q)tx+=`<text class="t${q}" x="${x}" y="${y}">${q==2?'??':'?'}</text>`};
const OBJ=t.l.filter(o=>o.t=='m'&&t.n.some(n=>n.l==o.l&&n.x-W/2>o.x+1&&n.x+W/2<o.x+o.w-1)),DOL=20,pod=(x,l)=>OBJ.some(o=>o.l==l&&x>o.x&&x<o.x+o.w);
t.l.forEach(o=>{if(o.t=='n'){const y=Y(o.l)+H,h=8+5*o.i;li(`M${X(o.x)+16*Math.sign(o.dx)*o.i} ${y}v${h}H${X(o.x+o.dx)}v${-h}`,o.q);zn(X(o.x+o.dx)+14,y+13,o.q)}else if(o.t=='r'){const y=Y(o.l);li(`M${X(o.x+o.k[0])} ${y}V${y-14}H${X(o.x+o.k[o.k.length-1])}`+o.k.slice(1).map(k=>`M${X(o.x+k)} ${y}V${y-14}`).join(''),1);zn((X(o.x+o.k[0])+X(o.x+o.k[1]))/2,y-19,1)}else if(o.t=='m'){const y=Y(o.l)+H/2;if(OBJ.includes(o)){const yd=Y(o.l)+H+DOL;li(`M${X(o.x)} ${y}h${LG/2}V${yd}H${X(o.x+o.w)-LG/2}V${y}h${LG/2}`,o.q);zn(X(o.x)+26,yd-6,o.q)}else{li(`M${X(o.x)} ${y}h${o.w}`,o.q);zn(X(o.x)+o.w/2,y-6,o.q)}}else{if(o.ni==34){const xx=X(o.x+o.k[0].dx),yy=Y(o.l)+H;s+=`<path style="stroke:var(--pow);stroke-width:14px" d="M${xx} ${yy+18}V${Y(o.l+1)-16}"/>`}const y0=o.sr?(pod(o.x,o.l)?Y(o.l)+H+DOL:Y(o.l)+H/2):Y(o.l)+H,bus=Y(o.l)+H+30+(o.ni||0),top=Y(o.l+1);
if(o.tr)o.tr.forEach(dx=>li(`M${X(o.x+dx)} ${Y(o.l)+H}V${bus}H${X(o.x)}`,2));
o.k.slice().sort((a,b)=>b.v-a.v||Math.abs(b.dx)-Math.abs(a.dx)).forEach(k=>{li(`M${X(o.x)} ${o.tr?bus:y0}V${bus}H${X(o.x+k.dx)}V${top}`,k.v);zn(X(o.x+k.dx),top-14,k.v)})}});
pl.innerHTML=`<svg width="${sz}" height="${wy}" aria-hidden="true">${s}${tx}</svg>`+t.n.map(({id,x,l,pol,g})=>{const o=OS[id],p=PAR[id];uk[id]={x:X(x)-W/2,y:Y(l)};const rodz=p&&p.r.length?`<button type="button" data-r="${id}" aria-expanded="${otR.has(id)}">${otR.has(id)?'− rodzice':'+ rodzice'}</button>`:'',rs=p&&p.s.length+POL(id).length?`<button type="button" data-s="${id}" aria-expanded="${otS.has(id)}">${otS.has(id)?'− rodzeństwo':'+ rodzeństwo ('+(p.s.length+POL(id).length)+')'}</button>`:'';
const gl=glownaLinia(id),dz=Object.keys(DZI[id]||{}),g1=gl&&dz.find(k=>glownaLinia(k)),ot=g1?otS.has(g1):otD.has(id),prz=gl?rodz+rs:p&&p.r.length&&!t.l.some(q=>q.t=='d'&&q.l==l-1&&q.k.some(k=>Math.abs(q.x+k.dx-x)<1))?`<button type="button" data-o="${id}" title="${p.r.map(kn).join(', ')}">rodzice: ${p.r.map(k=>/nieznan|pominię/.test(OS[k].n)?'?':kn(k).split(' ')[0]).join(' i ')}</button>`:'',
prd=(gl?dz.length>1&&g1:dz.length&&g)?`<div class="prz"><button type="button" data-d="${id}" aria-expanded="${ot}">${ot?(gl?'− pozostałe dzieci':'− dzieci'):gl?`+ wszystkie dzieci (${dz.length})`:`+ dzieci (${dz.length})`}</button></div>`:'';return `<div data-k="${id}" class="os k${o.g}${glowni.includes(id)?' gl':''}${p&&p.v==2?' hi':''}" style="left:${X(x)-W/2}px;top:${Y(l)}px"><button type="button" class="im" data-o="${id}"><b>${kn(id)}</b>${o.b=='?'&&o.d=='?'?`<small>${glowni.includes(id)?'daty pominięte':'daty nieznane'}</small>`:`${o.b=='?'?'':`<small>ur. ${o.b}</small>`}${o.d=='?'?'':`<small>zm. ${o.d}</small>`}`}</button>${pol?`<div class="prz pol">${pol==2?'możliwe rodzeństwo':'przyrodnie rodzeństwo'}</div>`:''}${prz?`<div class="prz">${prz}</div>`:''}${prd}</div>`}).join('');
pl.style.width=sz+'px';pl.style.height=wy+'px';pl.dataset.w=sz;pl.dataset.h=wy;sk();if(st){r.scrollLeft=uk[kot].x*skala+ods-st[0];r.scrollTop=uk[kot].y*skala-st[1]}else srodek()}
const LINIA=new Set();(function f(k){LINIA.add(k);if(PAR[k])PAR[k].r.forEach(f)})('sy');(function f(k){LINIA.add(k);if(PAR[k])PAR[k].r.forEach(f)})('co');const glownaLinia=k=>LINIA.has(k);
/* ods: odstęp z lewej, gdy drzewo jest węższe od ramki */
function sk(){const p=$('#plansza'),r=$('#ramka');ods=Math.max(0,(r.clientWidth-p.dataset.w*skala)/2);p.style.zoom=skala;p.style.marginLeft=ods/skala+'px'}
function srodek(){const r=$('#ramka'),a=uk.sy.x,b=uk.co.x+W;r.scrollLeft=((b-a)*skala>r.clientWidth?a+W/2:(a+b)/2)*skala+ods-r.clientWidth/2;r.scrollTop=1e6}
/* zoomDo: powiększa tak, żeby punkt (px,py) ramki został pod kursorem lub palcami; zwraca, czy skala się zmieniła */
const minSk=()=>{const r=$('#ramka'),p=$('#plansza');return Math.min(.6,Math.max(.08,Math.min((r.clientWidth-8)/p.dataset.w,(r.clientHeight-8)/p.dataset.h)))};
function zoomDo(n,px,py,qx=px,qy=py){const r=$('#ramka'),s0=skala,a=(r.scrollLeft+px-ods)/skala,b=(r.scrollTop+py)/skala;skala=Math.min(2.5,Math.max(minSk(),n));if(skala!=s0)sk();r.scrollLeft=a*skala+ods-qx;r.scrollTop=b*skala-qy;return Math.abs(skala-s0)>1e-4}
function zoom(n){const r=$('#ramka');zoomDo(n,r.clientWidth/2,r.clientHeight/2)}
function calosc(){const r=$('#ramka'),p=$('#plansza');skala=Math.min(1.25,Math.max(.25,Math.min((r.clientWidth-8)/p.dataset.w,(r.clientHeight-8)/p.dataset.h)));sk();srodek()}
/* widok startowy: cała szerokość strony, ale nigdy mniej niż czytelne 0,9 */
function czytelnie(){const r=$('#ramka');if(!r.clientWidth)return;start=1;skala=Math.min(1.25,Math.max(.9,(r.clientWidth-8)/$('#plansza').dataset.w));sk();srodek()}
addEventListener('resize',()=>{if($('#ramka').clientWidth)sk()});addEventListener('hashchange',()=>setTimeout(()=>start||czytelnie()));
/* okno osoby */
const okno=$('#okno');let hist=[],widok='drzewo';
function rodz(t,L){return L.length?`<dt>${t}</dt><dd>${L.map(([k,v])=>`<button type="button" data-o="${k}">${OS[k].n}${v?` <i>${v==2?'??':'?'}</i>`:''}</button>`).join('')}</dd>`:''}
function pokaz(k){const o=OS[k],L=[],p=PAR[k];if(!o)return;okno.className='k'+o.g;
const ev=o.e.map(([d,t,c])=>`<li class="${KL[c]}"><span class="da">${d}<span class="pe">${PEW[c]}</span></span>${przyp(t,L)}</li>`).join('');
const r=rodz(p&&p.r.length==3?'Możliwy przodek':'Rodzice',p?p.r.map(x=>[x,p.v]):[])+rodz((MAL[k]||[]).length>1?'Małżonkowie':'Małżonek',MAL[k]||[])+rodz('Dzieci',Object.entries(DZI[k]||{}))+rodz('Rodzeństwo',p?p.s.map(x=>[x,Math.max(p.v,RO.find(q=>q[0]===p.r)[2][x])]):[])+rodz('Rodzeństwo przyrodnie',POL(k).map(([x,v])=>[x,v]));
const zd=DOK.filter(d=>d[3].split(' ').includes(k)).map(d=>fig(d,L)).join('');
const uw=o.q.map(x=>`<li>${przyp(x,L)}</li>`).join('');
okno.innerHTML=`<div class="og"><div><h2 id="okt" tabindex="-1">${o.n}</h2><p>${daty(o)}. ${o.o}.</p></div>${hist.length?'<button type="button" class="kn" data-w>Wstecz</button>':''}<button type="button" class="kn" data-z>Zamknij</button></div><div class="ot"><p class="dzi"><button type="button" class="kn" data-nd="${k}">Pokaż na drzewie</button></p><h3>Życie w datach</h3><ol class="os2">${ev}</ol>${o.l?`<p><a href="#${o.l[0]}">${o.l[1]}</a></p>`:''}${r?`<h3>Rodzina</h3><dl class="ro">${r}</dl>`:''}${uw?`<h3>Do wyjaśnienia</h3><ul>${uw}</ul>`:''}${zd?`<h3>Zdjęcia i dokumenty</h3><div class="dok">${zd}</div>`:''}${lista(L)}</div>`;
if(!okno.open)okno.showModal();okno.scrollTop=0;okno.dataset.k=k;$('#okt').focus({preventScroll:true})}
function otworz(k){if(okno.open&&okno.dataset.k&&okno.dataset.k!=k)hist.push(okno.dataset.k);history.replaceState(null,'','#osoba-'+k);pokaz(k)}
okno.addEventListener('close',()=>{hist=[];okno.dataset.k='';if(location.hash.startsWith('#osoba-'))history.replaceState(null,'','#'+widok)});
/* lista osób i zadania */
const RD={j:'Jakubiec i Lisok',c:'Czarnynoga',b:'Bula',l:'Blacha',m:'Miś, Grzywa i Krzykawski'};
const bez=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/Ł/g,'L').toLowerCase();
function osoby(){const q=bez($('#szo').value),f=$('#fro').value;const R=POR.filter(k=>(!f||OS[k].g==f)&&bez(OS[k].n+' '+OS[k].o+' '+OS[k].b+' '+OS[k].d).includes(q));$('#lio').innerHTML=R.map(k=>`<tr class="k${OS[k].g}"><td><span class="kr" title="${RD[OS[k].g]}"></span><button type="button" class="li" data-o="${k}">${OS[k].n}</button></td><td>${OS[k].b}</td><td>${OS[k].d}</td><td>${OS[k].o}</td></tr>`).join('')||'<tr><td colspan="4">Nikt nie pasuje. Skróć wpisane słowo albo wybierz „Wszystkie rodziny”.</td></tr>';$('#ilo').textContent=`Pokazano ${R.length} z ${POR.length}`}
const DO=['Bez konta','Darmowe konto','Głównie płatne','Wniosek lub na miejscu'],SZ={3:'duża',2:'średnia',1:'mała'},RZ={cz:'Czarnynoga',ja:'Jakubiec i Lisok',bu:'Bula',bl:'Blacha',mi:'Miś, Grzywa i Krzykawski'};
function zadania(){const a=$('#fd').value,f=$('#fr').value;const R=ZA.filter(z=>(a===''||z[5]==a)&&(!f||z[1]==f)).sort((x,y)=>y[0]-x[0]);$('#liz').innerHTML=R.map(z=>`<li><div><h4>${z[2]}</h4><p>${z[6]}</p><p><a href="${encodeURI(z[4])}" target="_blank" rel="noopener">${z[3]}</a></p></div><div class="bk"><b>${DO[z[5]]}</b>Szansa: ${SZ[z[0]]}<br>Rodzina: ${RZ[z[1]]}${z[7]||z[5]==3?'':'<br>Zawartości jeszcze nie sprawdzono'}</div></li>`).join('')||'<li>Brak pozycji dla tych filtrów. Zmień jeden z nich.</li>';$('#ilz').textContent=`Pokazano ${R.length} z ${ZA.length}`}
/* wysokość drzewa: reszta ekranu pod paskiem, żeby nie trzeba było przewijać strony */
function wysokosc(){const r=$('#rama');if(!r.offsetParent||$('.pom').open)return;document.documentElement.style.setProperty('--gt',Math.ceil(r.getBoundingClientRect().top+scrollY)+'px')}
/* szukanie na drzewie: rozwija tylko gałęzie prowadzące do osoby */
function sciezka(k,byl=new Set()){if(byl.has(k))return false;byl.add(k);
if(glownaLinia(k)){const c=Object.keys(DZI[k]||{}).find(glownaLinia);if(!c)return true;otR.add(c);return sciezka(c,byl)}
if(PAR[k]){const s=[...PAR[k].s,...POL(k).map(q=>q[0])].find(glownaLinia);if(s&&sciezka(s,new Set(byl))){otS.add(s);return true}
for(const p of PAR[k].r)if(!glownaLinia(p)&&sciezka(p,new Set(byl))){otD.add(p);return true}}
for(const m in MZ)if(MZ[m].some(q=>q[0]==k)&&sciezka(m,new Set(byl)))return true;
for(const d in DZI[k]||{})if(!glownaLinia(d)&&sciezka(d,new Set(byl)))return true;
return false}
function naDrzewie(k){if(!uk[k]){tryb='';sciezka(k);rysuj()}if(!uk[k]){tryb='wsz';stan.wsz();rysuj()}
if(!uk[k]){otworz(k);return}const r=$('#ramka');if(skala<.9){skala=.9;sk()}
r.scrollLeft=(uk[k].x+W/2)*skala+ods-r.clientWidth/2;r.scrollTop=(uk[k].y+H/2)*skala-r.clientHeight/2;
document.querySelectorAll('.zna').forEach(e=>e.classList.remove('zna'));const e=$(`#plansza [data-k="${k}"]`);e.classList.add('zna');e.querySelector('.im').focus({preventScroll:true})}
function szukaj(){const q=bez($('#szd').value.trim()),w=$('#szw');w.hidden=!q;if(!q)return;
const sl=q.split(/\s+/),R=POR.filter(k=>{const s=bez([OS[k].n,OS[k].b,OS[k].d].join(' '));return sl.every(x=>s.includes(x))});
w.innerHTML=R.slice(0,30).map(k=>`<button type="button" class="k${OS[k].g}" data-sz="${k}">${OS[k].n}<small>${daty(OS[k])}</small></button>`).join('')+(R.length?R.length>30?`<p>I jeszcze ${R.length-30}. Dopisz imię albo rok.</p>`:'':'<p>Nikt nie pasuje. Skróć wpisane słowo.</p>')}
function wybierz(k){$('#szd').value='';$('#szw').hidden=true;naDrzewie(k)}
/* zdjęcie w pełnym rozmiarze */
function lupaStart(n){const p=$('#lupa .po'),i=p.firstChild;p.style.backgroundImage=`url(${mini(n)})`;i.onload=()=>p.style.backgroundImage='';
i.onclick=e=>{const a=e.offsetX/i.clientWidth,b=e.offsetY/i.clientHeight;p.classList.toggle('peln');if(p.classList.contains('peln')){p.scrollLeft=i.clientWidth*a-p.clientWidth/2;p.scrollTop=i.clientHeight*b-p.clientHeight/2}}}
/* widoki */
const WI=[...document.querySelectorAll('.w')].map(e=>e.id);
document.querySelectorAll('.w').forEach(e=>{const L=[];e.innerHTML=przyp(e.innerHTML,L);e.querySelectorAll('[data-figs]').forEach(b=>b.innerHTML=b.dataset.figs.split(' ').map(n=>fig(DOK.find(d=>d[0]==n),L)).join(''));if(L.length)e.insertAdjacentHTML('beforeend',lista(L))});
$('#wszz').innerHTML=Object.entries(Z).filter(([k,z])=>z[0]&&k!='R').sort((a,b)=>a[1][0].localeCompare(b[1][0],'pl')).map(([k,z])=>`<li>${z[1]?`<a href="${encodeURI(z[1])}" target="_blank" rel="noopener">${z[0]}</a>`:z[0]} <small>${z[2]}</small></li>`).join('');
function trasa(){const h=location.hash.slice(1);if(h.startsWith('osoba-')){ustaw(widok);pokaz(h.slice(6));return}if(okno.open)okno.close();ustaw(WI.includes(h)?h:'drzewo');if(WI.includes(h))scrollTo(0,0)}
function ustaw(v){const zm=v!=widok||!$('.w.on');widok=v;document.querySelectorAll('.w').forEach(e=>e.classList.toggle('on',e.id==v));document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')=='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(v=='drzewo'){wysokosc();if(zm)rysuj()}}
addEventListener('hashchange',trasa);
/* zwinięcie zapomina też wszystko, co było rozwinięte dalej, więc ponowne rozwinięcie pokazuje tylko jeden krok */
function zwinS(k){otS.delete(k);if(PAR[k])[...PAR[k].s,...POL(k).map(q=>q[0])].forEach(x=>glownaLinia(x)||zwinD(x))}
function zwinD(k){otD.delete(k);Object.keys(DZI[k]||{}).forEach(c=>{if(!glownaLinia(c))zwinD(c)})}
function zwinR(k){otR.delete(k);if(PAR[k])PAR[k].r.forEach(x=>{zwinS(x);zwinR(x)})}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;if(d.o)otworz(d.o);else if('z' in d)okno.close();else if('w' in d){const k=hist.pop();history.replaceState(null,'','#osoba-'+k);pokaz(k)}else if(d.r){otR.has(d.r)?zwinR(d.r):otR.add(d.r);tryb='';rysuj(d.r)}else if(d.s){otS.has(d.s)?zwinS(d.s):otS.add(d.s);tryb='';rysuj(d.s)}else if(d.d){const k=glownaLinia(d.d)?Object.keys(DZI[d.d]).find(glownaLinia):0;if(k){otS.has(k)?zwinS(k):otS.add(k)}else otD.has(d.d)?zwinD(d.d):otD.add(d.d);tryb='';rysuj(d.d)}else if(d.st){tryb=d.st;stan[d.st]();rysuj();czytelnie()}else if(d.nd){okno.close();ustaw('drzewo');history.replaceState(null,'','#drzewo');naDrzewie(d.nd)}else if(d.sz){wybierz(d.sz)}else if(d.zo)d.zo=='c'?calosc():zoom(skala*(d.zo=='+'?1.25:.8));else if(d.lupa){const x=DOK.find(q=>q[0]==d.lupa);$('#lupa').innerHTML=`<div class="po"><img src="zdjecia/${x[0]}.webp" alt="${x[2]}" title="Kliknij, żeby zobaczyć pełny rozmiar"></div><div class="opl"><p>${x[2]}</p>${x[4]?`<p class="cie"><b>Szczegół:</b> ${x[4].replace(/ ?\{[^}]+\}(?= [A-ZŻŚŁ]|$)/g,'.').replace(/ ?\{[^}]+\}/g,',')}</p>`:''}</div><button type="button" class="kn" data-zl>Zamknij</button>`;lupaStart(x[0]);$('#lupa').showModal()}else if('zl' in d)$('#lupa').close()});
[okno,$('#lupa')].forEach(x=>x.addEventListener('click',e=>{if(e.target==x)x.close()}));
['szo','fro'].forEach(i=>$('#'+i).addEventListener('input',osoby));['fd','fr'].forEach(i=>$('#'+i).addEventListener('input',zadania));
{const r=$('#ramka'),poz=(x,y)=>{const q=r.getBoundingClientRect();return [x-q.left-r.clientLeft,y-q.top-r.clientTop]};let poza=0,byl=0;
/* kółko: przybliżanie. Przewijanie strony zaczęte poza drzewem nie zmienia się nagle w przybliżanie, a na końcu zakresu strona przewija się dalej */
addEventListener('wheel',e=>{if(!r.contains(e.target))poza=e.timeStamp},{passive:true,capture:true});
r.addEventListener('wheel',e=>{if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;if(!e.ctrlKey&&e.timeStamp-poza<350){poza=e.timeStamp;return}const d=e.deltaY*(e.deltaMode==1?33:e.deltaMode==2?400:1),k=Math.exp(-Math.max(-160,Math.min(160,d))*(e.ctrlKey?.01:.0018));if(zoomDo(skala*k,...poz(e.clientX,e.clientY))){byl=e.timeStamp;e.preventDefault()}else if(e.ctrlKey||e.timeStamp-byl<500){byl=e.timeStamp;e.preventDefault()}},{passive:false});
/* dwa palce */
let g=null,kl=0;const dwa=t=>{const [x,y]=poz((t[0].clientX+t[1].clientX)/2,(t[0].clientY+t[1].clientY)/2);return {x,y,d:Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)||1}};
r.addEventListener('touchstart',e=>{if(e.touches.length==2){g=dwa(e.touches);g.s=skala;if(e.cancelable)e.preventDefault()}},{passive:false});
r.addEventListener('touchmove',e=>{if(!g||e.touches.length!=2)return;if(e.cancelable)e.preventDefault();const n=dwa(e.touches);if(g.n){g.n=n;return}g.n=n;requestAnimationFrame(()=>{if(!g||!g.n)return;const m=g.n;zoomDo(g.s*m.d/g.d,g.x,g.y,m.x,m.y);g.x=m.x;g.y=m.y;g.n=null})},{passive:false});
['touchend','touchcancel'].forEach(t=>r.addEventListener(t,e=>{if(e.touches.length<2)g=null}));['gesturestart','gesturechange'].forEach(t=>r.addEventListener(t,e=>e.preventDefault()));
/* przeciąganie myszą */
let c=null;r.addEventListener('pointerdown',e=>{kl=0;if(e.pointerType!='mouse'||e.button)return;const q=poz(e.clientX,e.clientY);if(q[0]>r.clientWidth||q[1]>r.clientHeight)return;c={x:e.clientX,y:e.clientY,l:r.scrollLeft,t:r.scrollTop}});
addEventListener('pointermove',e=>{if(!c)return;if(!e.buttons){c=null;r.classList.remove('ciag');return}const x=e.clientX-c.x,y=e.clientY-c.y;if(!kl&&Math.hypot(x,y)<6)return;kl=1;r.classList.add('ciag');r.scrollLeft=c.l-x;r.scrollTop=c.t-y});
addEventListener('pointerup',()=>{c=null;r.classList.remove('ciag')});r.addEventListener('click',e=>{if(kl){kl=0;e.stopPropagation();e.preventDefault()}},true)}
osoby();zadania();{const b=document.createElement('b');b.style.cssText='position:absolute;visibility:hidden;font-size:100px';document.body.append(b);const f=parseFloat(getComputedStyle(b).fontSize)/100;b.remove();if(f>1.01)$('#plansza').style.setProperty('--cz',1/f)}
trasa();czytelnie();
$('#szd').addEventListener('input',szukaj);$('#szd').addEventListener('focus',szukaj);
$('.szu').addEventListener('keydown',e=>{const L=[...document.querySelectorAll('#szw button')],i=L.indexOf(document.activeElement);if(e.key=='Escape'){$('#szw').hidden=true;$('#szd').focus()}else if(e.key=='Enter'&&i<0&&L[0]&&!$('#szw').hidden){e.preventDefault();wybierz(L[0].dataset.sz)}else if(e.key=='ArrowDown'&&L.length){e.preventDefault();(L[i+1]||L[i]).focus()}else if(e.key=='ArrowUp'&&L.length){e.preventDefault();(i>0?L[i-1]:$('#szd')).focus()}});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.szu'))$('#szw').hidden=true});
addEventListener('resize',wysokosc);$('.pom').addEventListener('toggle',wysokosc);
