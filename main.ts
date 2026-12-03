import f from'fs';
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,[D,N,V,A,R,M,E]='#DIV/0!,#NUM!,#VALUE!,#N/A,#REF!,#NAME?,#CIRC!'.split(',').map(e=>({e})),K=e=>{throw e},T=/\s*((\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy,b=s=>[s.charCodeAt()-64,+s.slice(1)],Y=x=>x-x==0?x:K(N),{max:k,min:n,sign:G}=Math,B={__proto__:null,TRUE:!0,FALSE:!1},Z=v=>+v===v?0:v+''===v?1:2,$=v=>v?.e||(Z(v)==1?JSON.stringify(v):Z(v)==2?v?'TRUE':'FALSE':v);
let P=(s,d,y=[...s.matchAll(T)],i=0,o=v=>y[i]?.[6]==v,
p=()=>{let t=y[i++];if(!t)return[];
if(t[2])return+t[2];if(t[3])return t[3].slice(1,-1).replace(/""/g,'"');
if(t[4]){let[q,r=q]=t[4].replace(/\$/g,'').split(':').map(b),z=[0,1,0,1].map((j,i)=>(i<2?n:k)(q[j],r[j]));if(z[1]<1||z[3]>999)return[];d.push(z);return[z,q==r]}
if(t[5]){let w=t[5].toUpperCase(),a=[];if(!o('('))return B[w]??[];for(i++;!o(')')&&y[i];i+=o(','))a.push(C());i++;return[w,a]}
let e=C();i++;return e},
u=()=>o('+')?(i++,u()):o('-')?(i++,['_',u(),0]):p(),c=(a=u())=>{for(;o('%');i++)a=['%',a,0];return a},
C=['^','*/','+-','&','<>=<='].reduce((n,o)=>()=>{let a=n();while(o.includes(y[i]?.[6]))a=[y[i++][6],a,n()];return a},c))=>C()
let W=(t,C=[],S=[])=>{
for(let l of t.split('\n'))if(l){let[q,s]=l.split('\t'),[c,r]=b(q),x={c,r,q};
if(s[0]=='=')x.a=P(s.slice(1),x.d=[]),S.push(x);else x.v=s[0]=="'"?s.slice(1):B[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);C[r*32+c]=x}
for(let f of S)for(let t=[f];t[0];)for(let z of t.pop().d)for(let h of S)h.c>=z[0]&&h.c<=z[2]&&h.r>=z[1]&&h.r<=z[3]&&(h.u==f||(h.u=f,t.push(h)),h==f&&(f.v=E));
let e=v=>v?.e?K(v):v,g=(c,r)=>{let x=C[r*32+c];try{return x?x.v??=h(x.a)??0:null}catch(e){return x.v=e}},c=v=>{e(v);if(Z(v)!=1)return+v;let m=/^([+-]?[\d.]+(e[+-]?\d+)?)\s*(%?)$/i.exec(v.trim()),x=+m?.[1];return x==x?m[3]?x/100:x:K(V)},l=v=>e(v)==null?'':Z(v)==1?v:Z(v)==2?v?'TRUE':'FALSE':+v.toPrecision(15)+'',m=v=>Z(e(v))==1?B[v.toUpperCase()]??K(V):!!v,X=(a,b,t=Z(a??=[0,'',!1][Z(b)]),u=Z(b??=[0,'',!1][t]))=>t-u||(t==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b)),s=n=>n[0]?.pop?n[0]:K(V),w=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o},
p=(q,r,c,x=q[0]+c-1,y=q[1]+r-1)=>r<1||c<1?K(V):y>q[3]||x>q[2]?K(R):e(g(x,y)),U=a=>a.flatMap(n=>n[0]?.pop?w(n[0]).filter(v=>!Z(e(v))):c(h(n))),L=(v,l,t)=>{let f,r;for(let[k,x]of l.entries())if(x!=null&&!x.e&&Z(x)==Z(v)){if(!(r=X(x,v))&&!t)return k;if(t*r>0)break;t&&(f=k)}return f??K(A)},Q=n=>Math.trunc(c(h(n))),y=(a,w,t=l(h(a[0])),n=Q(a[1]??1))=>n<0?K(V):t.substr(w<'R'?0:-n,n),H=s=>s>=61&&s<=2958465?s:K(N),j=(a,w,n=c(h(a[0])))=>+new Date(((H(n)|0)-25569)*864e5).toISOString().split(/\D/)[w<'M'?2:w>'N'?0:1],z=(a,w,x=U(a))=>x.length?(w<'MI'?k:n)(...x):0,u=(a,w,x=U(a))=>Y(x.reduce((s,v)=>s+v,0)/(w<'S'?x.length||K(D):1)),F={
LEN:a=>l(h(a[0])).length,
YEAR:j,MONTH:j,DAY:j,
LEFT:y,RIGHT:y,
IF:a=>m(h(a[0]))?h(a[1]):h(a[2]??!1),
INDEX:(a,_,q=s(a[0]),r=Q(a[1]))=>p(q,...2 in a||q[1]-q[3]||q[2]<=q[0]?[r,Q(a[2]??1)]:[1,r]),
MATCH:(a,_,v=h(a[0]),q=(v==null&&K(A),s(a[1])),t=G(Q(a[2]??1)))=>q[1]!=q[3]&&q[0]!=q[2]?K(A):L(v,w(q),t)+1,
DATE:(a,_,[y,m,d]=a.map(Q),s=Date.UTC(y,m-1,d)/864e5+25569)=>!(y>=1900&&y<=9999)?K(N):H(s),
VLOOKUP:(a,_,v=h(a[0]),q=(v==null&&K(A),s(a[1])),c=Q(a[2]),t=m(h(a[3]??!0)))=>c<1?K(V):c>q[2]-q[0]+1?K(R):p(q,L(v,w(q.with(2,q[0])),t)+1,c),
SUM:u,AVERAGE:u,MIN:z,MAX:z,
COUNT:(a,_,n=0)=>(a.map(x=>{if(x[0]?.pop)w(x[0]).map(v=>+v===v&&n++);else try{let v=h(x);v!=null&&(c(v),n++)}catch{}}),n),
CONCAT:a=>a.flatMap(n=>n[0]?.pop?w(n[0]).map(l):l(h(n))).join('')};
let h=n=>{if(!n.pop)return n;let[o,a,b]=n;
if(o?.pop)return a?e(g(...o)):K(V);
if(n.length<3){let f=F[o]||K(M),i=Object.keys(F).indexOf(o),L=a.length;return L<'11111122233'[i]||L>'11112233334'[i]?K(V):f(a,o)}
a=h(a),b=h(b);
if(o=='&')return l(a)+l(b);
if('<>=<='.includes(o))return o.includes('<=>'[G(X(a,b))+1])
let x=c(a),y=c(b);return o=='%'?x/100:o=='_'?-x||0:Y(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?(y?x/y:K(D)):!x?(y?y<0?K(D):0:K(N)):x**y)}
return S.map(x=>x.q+'\t'+$(g(x.c,x.r))+'\n').join('')}
for(let i of f.readdirSync(I))f.mkdirSync(O+'/'+i,{recursive:!0}),f.writeFileSync(O+'/'+i+'/values.txt',W(f.readFileSync(I+'/'+i+'/workbook.txt')+''));
