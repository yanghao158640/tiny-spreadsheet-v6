s=require('fs');({MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env);
S=x=>x.split(' ');E=S("DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!");N=S("SUM AVERAGE MIN MAX COUNT CONCAT IF VLOOKUP INDEX MATCH LEFT RIGHT LEN DATE YEAR MONTH DAY");P=S("+ - * / ^ & = <> < > <= >=");Q="334452111111";A=Array.isArray;h=n=>{throw n};Y='TRUE';W='FALSE';
k=v=>"nsb".indexOf((typeof v)[0]);g=v=>A(v)?h(v[0]):v;D=[0,'',!1];
n=(v,x)=>{x=k(v);return x<0?0:x==2?+v:!x?v:(x=v.trim().match(/^([\d.]+)(%?)$/),x?+x[1]/(x[2]?100:1):h(1))};
t=(v,x)=>{x=k(v);return x==1?v:x<0?'':x==2?v?Y:W:+v.toPrecision(15)+''};
b=(v,x)=>{x=k(v);return x==2?v:x<0?!1:!x?!!v:v==Y||v==W?v==Y:h(1)};
C=(a,b,x,y)=>{x=k(a);y=k(b);x<0&&(a=D[y],x=y);y<0&&(b=D[x],y=x);return x!=y?x<y?-1:1:(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))};
Z=x=>x-x!==0?h(5):x;J=(a,b)=>b?Z(a/b):h(0);U=(a,b)=>!a&&b<=0?h(b?0:5):Z(a**b);
v=(i,c)=>{c=C2[i];if(!c?.a)return c?.v??null;if('m'in c)return c.m;c.s&&h(6);c.s=1;try{c.m=eval(c.a)}catch(e){c.m=[e<7?e:1]}c.s=0;return c.m};
R=(a,b,c,e,r,w,x)=>{x=[];for(r=b;r<=e;r++)for(w=a;w<=c;w++)x.push(v(r*26+w));return[c-a+1,e-b+1,x]};
L=(z,x,t,w,e,i,j,a)=>{i=-1;for(j=0;j<e;j++)if(k(a=z[j*w])==k(x)){a=C(a,x);if(!t&&!a)return j;if(t&&a*t>0)break;if(t)i=j}return i};
F=(f,...A2)=>{let s=0,c=0,u=1/0,e=-1/0,r='',x,y,z,w,i,j,o,q=k=>n(A2[k]())|0;
if(f<6){let ac=y=>{s+=y;c++;u=y<u?y:u;e=y>e?y:e};for(j of A2){try{x=j()}catch(z){if(f==4)continue;throw z}
for(y of A(x)?x[2]:[x]){if(f==4){c+=A(x)?!k(y):k(y)==1?/^[\d.]+%?$/.test(y.trim()):k(y)>=0;continue}
if(A(y))h(y[0]);f==5?r+=t(y):A(x)?k(y)||ac(y):ac(n(y))}}
return f==4?c:f==5?r:f<2?f?c?Z(s)/c:h(0):Z(s):c?f==2?u:e:0}
if(f==6)return b(A2[0]())?A2[1]():A2[2]();
if(f<10){[w,e,z]=A2[f==8?0:1]();
if(f==8){i=q(1);c=A2[2]?q(2):1;return i<1||c<1?h(1):i>e||c>w?h(2):g(z[(i-1)*w+c-1])}
x=A2[0]();f==7?(c=q(2),o=A2[3]?b(A2[3]())|0:1,c<1&&h(1),c>w&&h(2)):o=A2[2]?q(2):1;
i=L(z,x,o,f==7?w:1,f==7?e:z.length);i<0&&h(4);return f==9?i+1:g(z[i*w+c-1])}
if(f<13){s=t(A2[0]());return f==12?s.length:(c=A2[1]?q(1):1,f==10?s.slice(0,c):s.slice(-c))}
if(f==13){s=Date.UTC(q(0),q(1)-1,q(2))/864e5+25569;return s<61||s>2958465?h(5):s}
s=q(0);s<61||s>2958465?h(5):0;z=new Date((s-25569)*864e5).toISOString().split('-');return[+z[0],+z[1],+z[2].slice(0,2)][f-14]};
pk=()=>T[p]||'';
rf=(u,m)=>{m=u.match(/([A-Z])\$?(\d+)$/);return m?+m[2]*26+m[1].charCodeAt()-65:-1};
E2=(mn,l,c,q,r,a,b,t,f,x,e,g,y)=>{t=T[p++];G=0;
if(t=='-'){l=`(-n(${E2(7)}))`;G=0}
else if(t=='('){l=E2(1);p++}
else if(t[0]=='"'||t==+t||t==Y||t==W)l=t==Y?'!0':t==W?'!1':t;
else if(pk()=='('){p++;f=N.indexOf(t);l='';a=0;while(pk()!=')'){x=E2(1);l+=',()=>'+(G&&f<6||a+(f==8)==1&&f>6&&f<10?G||'h(1)':x);a++;pk()==','&&p++}p++;G=0;l=f<0?'h(3)':`F(${f}${l})`}
else{x=rf(t);c=x%26;r=x/26|0;if(x<0)l='h(3)';else if(pk()==':'){p++;e=rf(T[p++]);if(e<0)l='h(3)';else{g=e/26|0;e%=26;G=`R(${c<e?c:e},${r<g?r:g},${c<e?e:c},${r<g?g:r})`;l='h(1)'}}else{G=`[1,1,[v(${x})]]`;l=`g(v(${x}))`}}
while(pk()=='%'){p++;l=`(n(${l})/100)`;G=0}
while((c=P.indexOf(pk()))>=0&&(q=+Q[c])>=mn){p++;r=E2(q+1);G=0;a=`n(${l})`;b=`n(${r})`;l=c<3?`Z(${a}${P[c]}${b})`:c==3?`J(${a},${b})`:c==4?`U(${a},${b})`:c==5?`(t(${l})+t(${r}))`:`!!(${"251436"[c-6]}>>C(${l},${r})+1&1)`}
return l};
for(id of s.readdirSync(I)){C2={};FF=[];for(ln of s.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'))ln&&([rs,ct]=ln.split('\t'),i=rf(rs),ct[0]=='='?(T=ct.slice(1).match(/<=|>=|<>|"[^"]*"|[\w$.]+|\S/g),p=0,C2[i]={a:E2(1)},FF.push([i,rs])):C2[i]={v:ct==Y?!0:ct==W?!1:ct==+ct?+ct:ct.replace(/^'/,'')});
out='';for([i,rs]of FF)out+=rs+'\t'+((x=v(i),q=k(x))==0?x+'':q==1?JSON.stringify(x):q==2?x?Y:W:x?'#'+E[x[0]]:'0')+'\n';
w=O+'/'+id;s.mkdirSync(w,{recursive:true});s.writeFileSync(w+'/values.txt',out)}
