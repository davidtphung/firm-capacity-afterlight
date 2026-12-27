import{l as Xn,c as Qn,f as $n,p as Zn,t as Jn,g as eo,v as to,s as no,r as oo}from"./index-CaaTN8Mp.js";import{W as ro}from"./webgl-S4jvc8tS.js";import{batches as De,recipes as ao,SUN as io,generateStaged as so}from"./build-UfJNmRxt.js";import{t as co,c as lo}from"./club-CEKwt-Z3.js";import{V as se,c7 as fo,c8 as Be,al as kt,c9 as zt,ca as sn,bs as Pt,cb as uo,cc as Ye,cd as At,an as de,bC as Qe,ce as $e,cf as po,av as ut,cg as mo,ak as Ke,D as lt,ch as ho,M as Ne,bE as vo,ci as cn,cj as ln,ck as fn,cl as go,cm as wo,b_ as bo,cn as un,i as xo,U as dn,a3 as Ut,bw as yo,a1 as Mo,L as pn,P as Kt,co as it,bJ as Xt,b as Tt,n as mn,aE as ko,m as hn,g as bt,af as Qt,F as $t,a as Zt,ax as zo,aD as Po,H as To,bO as So,B as Io,c6 as jo}from"./geometry-CSAIGL_F.js";import{r as Jt,a as No}from"./rail-COzuhD88.js";import{equipment as Ao}from"./wearables-Bb-aSGF0.js";import{h as Uo}from"./humans-CQnqu1Gx.js";import"./reserve-CFQm8InM.js";import"./BufferGeometryUtils-BkdH2SCU.js";import"./library-DO4dctY9.js";const en=[1,.86,.73];function Ro(){let t=0,u=0,o=0,v=0,g=0,w=.6,h=9,a=0;function e(P){u=o=v=g=0,w=P}return{reset(){t=0,h=9,a=0,e(.6)},step(P,O){return O?(!(P>0)||P>.12||(a=Math.max(0,a-P),w>0?w-=P:(u+=P,g++,o+=P>.024,v+=P<.019,u>=1.15&&g>=18&&(o>g*.08&&o>=3&&t<2?(a>0&&(h=Math.min(36,h*1.5)),t++,a=0,e(1.35)):t&&v>g*.97&&u>=h?(t--,a=5,e(2)):(v<=g*.97||!t)&&e(0)))),en[t]):(this.reset(),1)}}}const st=96,Ge=4,ct=Math.sqrt(54)+.001;function Eo({lights:t,events:u}){if(t.length>st)throw Error("Practical light budget exceeded");const o=new Float32Array(4*st),v=new Float32Array(3*st),g=new Float32Array(4*st/Ge),w=t.slice(),h=Uint8Array.from(t,(d,b)=>b),a=new Uint8Array(t.length);function e(d,b,l=0,k=1){o[4*d]=b[0],o[4*d+1]=b[1],o[4*d+2]=b[2],o[4*d+3]=b[6],v[3*d]=(b[3]+l*.86)*k,v[3*d+1]=b[4]*(1-l*.89)*k,v[3*d+2]=b[5]*(1-l*.98)*k}function P(d,b){let l=1/0,k=-1/0,i=1/0,y=-1/0;for(let C=d;C<b;C++){const[N,,x]=w[h[C]];l=Math.min(N,l),k=Math.max(N,k),i=Math.min(x,i),y=Math.max(x,y)}if(b-d<=Ge){const C=d/Ge*4;g[C]=l-ct,g[C+1]=i-ct,g[C+2]=k+ct,g[C+3]=y+ct;for(let N=d;N<b;N++){const x=h[N];a[x]=N,e(N,w[x])}return}const F=k-l>y-i?0:2;h.subarray(d,b).sort((C,N)=>w[C][F]-w[N][F]||C-N);const L=d+Ge*Math.ceil((b-d)/(2*Ge));P(d,L),P(L,b)}const O=u.filter(d=>d[0]==="courtLight").map(d=>d.slice(1)),z=u.filter(d=>d[0]==="careLight").map(d=>d.slice(1)),I=t.map((d,b)=>d[0]>30?b:-1).filter(d=>d>=0),f=I.slice(O.length).sort((d,b)=>t[b][0]-t[d][0]);if(I.length<O.length+z.length)throw Error("Missing replacement light slots");let n=1,c=!1,m=!1;P(0,t.length);function E({x:d,z:b},l,k,i){const y=d<1&&b>19,F=Math.max(0,Math.min(1,(24-d)/5,(d+2)/6,(b+14)/6,(20-b)/6)),L=F>0;(y!==c||L!==m)&&(c=y,m=L,O.forEach((C,N)=>{w[I[N]]=y?C:t[I[N]]}),z.forEach((C,N)=>{w[f[N]]=L?C:t[f[N]]}),P(0,t.length)),n+=((l.voice===!1?0:1)-n)*(i?1:1-Math.exp(-k*9)),L&&z.forEach((C,N)=>e(a[f[N]],C,N===1?1-n:0,F))}return{positions:o,power:v,bounds:g,update:E}}const Co=new Set(["mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),Lo=(t,u)=>"./prints/"+t+"-"+u+".webp";function Oo(t){const u=document.createElement("canvas");u.width=640,u.height=252;const o=u.getContext("2d");let v;function g(w,{state:h}={}){var m;const a=t.startsWith("run-copper"),e=t==="run-spur"||t==="run-back",P=h!=null&&h.relays?Xn(h):"house",O=t.slice(-1),z=e||(a?(m=h==null?void 0:h.relays)==null?void 0:m.has(O):!!P),I=e?"NHÀ TRỰC":a?"H-3   /   "+O:"H-3   ·   "+Qn[P].toUpperCase(),f=e?"BANK  1    /    CONTROL":a?z?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":h!=null&&h.answered?"MẸ NGHE RỒI":z?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(v===I+f)return!1;v=I+f;const n=z?"#72ffe5":"#ff965b";o.fillStyle="#071c21",o.fillRect(0,0,640,252),o.lineWidth=6,o.strokeStyle=n,o.strokeRect(10,10,620,232);function c(E,d,b,l,k,i){o.fillStyle=k,o.font="bold "+b+"px Arial",o.textAlign="center",o.fillText(l,E,d,i)}return e&&c(100,167,122,t==="run-back"?"→":"←",n,136),c(e?390:320,125,e?83:76,I,"#f5f4d9",e?432:562),c(e?390:320,201,44,f,n,e?425:558),!0}return g(),{canvas:u,update:g}}const{sin:X,cos:ie,PI:ft,abs:Ve,floor:be}=Math,ge=ft*2,je=t=>Math.min(1,Math.max(0,Number.isFinite(t)?t:0)),Fe=t=>String(be(t)).padStart(2,"0"),we="#08151c",Y="#8af4cf",Me="#65caff",le="#fa537d",Q="#ffc266",W="#f3ebd6",oe="#87abb1",xt=["laser","mill","print","repair","matter"],Fo=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function Bo(t){if(/^run-(spur|back|voice|copper[ABC])$/.test(t))return Oo(t);const u=/^run-([0-9]|1[0-5])$/.exec(t),o=t.startsWith("link-neon-m"),v=t==="club-screenOS",g=t==="club-screenFlow",w=t.startsWith("fab-")?xt.indexOf(t.slice(4)):-1;if(!o&&!u&&!v&&!g&&w<0)return null;const h=u?Number(u[1]):-1,a=document.createElement("canvas"),e=a.getContext("2d",{alpha:!1}),P=640,O=w>=0?400:g?698:v?364:350;a.width=v?960:P,a.height=v?546:O,e.scale(a.width/P,a.height/O);const z="ui-monospace,Menlo,Consolas,monospace",I="Arial, sans-serif",f=(A,j,S,M,r)=>{e.fillStyle=A,e.fillRect(j,S,M,r)};function n(A,j,S,M,r=15,s=640,T="left",R=z){e.font="bold "+r+"px "+R,e.fillStyle=A,e.textAlign=T,e.fillText(j,S,M,s)}function c(A,j,S,M,r=0){e.beginPath(),e.arc(j,S,M,0,ge),r?(e.strokeStyle=A,e.lineWidth=r,e.stroke()):(e.fillStyle=A,e.fill())}function m(A,j,S=0){e.beginPath();for(const[M,r]of j)e.lineTo(M,r);S?(e.lineWidth=S,e.strokeStyle=A,e.stroke()):(e.fillStyle=A,e.fill())}const E=(A,j,S,M)=>m(A,Array.from({length:S+1},(r,s)=>M(s/S,s)),j),d=(A,j,S,M,r,s,T)=>E(A,2,48,R=>[j+M*ie(s+(T-s)*R),S+r*X(s+(T-s)*R)]);function b(A,j,S,M){const r=e.createLinearGradient(0,S,0,S+M);r.addColorStop(0,A),r.addColorStop(1,j),f(r,0,S,P,M)}function l(A,j,S,M,r=23){for(let s=0;s<S;s+=r)f("#d1ffff19",A+s,j,1,M);for(let s=0;s<M;s+=r)f("#d1ffff19",A,j+s,S,1)}function k(A,j,S,M,r,s=7){f("#97b9cc36",j,S,M,s),f(A,j,S,M*je(r),s)}function i(A,j,S="MÁY  "+Fe(9+h%8)){f("#14232c",0,0,P,38),f(j,0,37,P,2),m(j,[[13,19],[24,8],[35,19],[24,30]]),m(we,[[20,19],[24,15],[28,19],[24,23]]),n(W,A,46,26,18,381),n(j,S,622,25,15,186,"right")}function y(A,j,S,M,r,s,T){E(A,2.3,82,R=>[j+R*M,S+r*(1-je(T*(.75+.13*X(15*R+s)+.1*ie(33*R+s)+.11*X(57*R+2*s))))])}function F(A,j){const S=be(131+8*ie(A*.71)+5*X(A*1.76));if(j){i("BẾN ĐUA    /    VÒNG 03",Q,"TÂN PHÚ TRUNG"),n(Q,"01",24,125,70),n(W,"LỤC BÌNH",120,98,28,180,"left",I),n(oe,"CỰ LY   1.8 km",122,127,16);for(let s=0;s<4;s++){const T=180+s*41;n(oe,Fe(s+2),24,T,20),n(W,["HỒNG","MÈO MƯA","QUÂN","BẮC"][s],73,T,19),n(Q,"+"+(1.2+s*2.8+.28*X(A+s)).toFixed(2),243,T,18),f("#29515a",22,T+9,268,1)}const r=s=>[463+106*X(ge*s)+26*X(3*ge*s+.31),173+93*ie(ge*s)+31*X(ge*2*s)];E("#274358",18,86,r),E(Me,2,86,r);for(let s=4;s>=0;s--)c(s?le:Q,...r((A*.043-s*.048)%1),s?5:9);n(Q,S+"  km/h",465,328,25,190,"center");return}b("#2a175a","#ff9165",0,174),c("#ffe384",345,131,86);for(let r=0;r<13;r++)f("#f05d68",254,76+r*8,184,1+r*.22);for(let r=0;r<49;r++){const s=12+Ve(X(r*1.57+.2)*X(r*23))*117*Math.min(1,Ve(r-25)/17);f("#271333",r*13,174-s,14,s),f("#784894",r*13,177-s,2,s);for(let T=0;T<s/9-1;T++)f(T%4?Q:le,4+13*r,172-s+T*9,4,2)}b("#8f3363","#180f3e",173,179);for(let r=-12;r<=12;r++)m("#e68eff68",[[320+r*9,174],[320+r*78,350]],1);for(let r=0;r<13;r++){const s=(r+A*4)%13/13;f("#f5749d",0,174+176*s*s,640,1+s);for(const T of[-1,1])f(Me,320+T*(21+290*s*s),172+176*s*s,3+8*s,1+4*s)}const M=315+107*X(A*.68);for(let r of[-1,1])m("#71eff4aa",[[M+22*r,271],[M+77*r,350],[M+159*r,350]]),m(we,[[M,208],[M+53*r,277],[M+43*r,302],[M,309]]),m(le,[[M,218],[M+48*r,275],[M+26*r,279]]),f(Q,M+(r<0?-42:18),284,24,7);n(W,"BẾN ĐUA",18,41,28,206,"left",I),n(W,"01 / 05",621,41,24,185,"right"),n(W,S+" km/h",618,328,24,195,"right")}function L(A,j){if(j){i("CORTEX    /    VOICE",Y,"NHÀ    •    H-3"),l(20,64,600,181);for(let S=0;S<130;S++){const M=S/130,s=5+(.12+.48*X(10*M)**2+.37*ie(M*21)**2)*(18+59*Ve(X(S*73.34+A*3)));f(M<A*.15%1?Y:"#428285",22+4.57*S,151-s,2.91,s*2)}f(Q,22+594*(A*.15%1),55,2,196),n(W,"“Mẹ ơi, con đây.”",22,302,34,422,"left",I),n(Q,"00:0"+be(A%6.667),614,302,21,113,"right")}else{i("HẺM   /   CORTEX     •   mai.h3",Me);const S=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],M=be(A*11)%106;f("#122630",0,39,56,284),S.forEach((r,s)=>{const T=76+30*s;n("#567179",Fe(s+1),14,T,16),n([oe,Me,le,Q,Y,le,oe,W][s],s===7?r.slice(0,M):r,77,T,19,483)}),f(Y,77+Math.min(M,S[7].length)*11.5,268,9,19),f("#18506a",0,319,640,31),n(W,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function C(A,j){const S=[le,Q,Y,Me,"#aa99ff","#f789ac"];i("TẦNG SỐ    /    "+(j?"MIX":"TRACKS"),le,"128 BPM    •    4/4");for(let M=0;M<(j?12:6);M++){const r=S[M%6],s=A*128/60,T=.5+.5*ie((s+M*.23)*ge/(1+M%4));if(j){const R=23+M*50;for(let q=0;q<19;q++)f(q<T*9+6?q>12?le:r:"#183742",R,231-q*9,36,6);c("#224757",R+17,271,18),m(W,[[R+17,271],[R+17+14*X(M),271-14*ie(M)]],3),n(r,Fe(M+1),R+17,321,18,34,"center")}else{const R=65+M*43;f("#162737",13,R,613,39),f(r,13,R,5,39),n(r,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][M],29,R+25,15);for(let q=0;q<16;q++){const fe=108+32*q,xe=(q+2*M)%(M<3?4:3)===0||M>3&&q%7===1;if(f(xe?r:"#2b3e54",fe,R+4,29,30),xe)for(let pe=0;pe<8;pe++){const ye=1+11*Ve(X(pe*34+M));f("#132133a0",fe+pe*3+3,R+19-ye,2,ye*2)}}f(W,108+32*(s%16),R-2,3,43)}}}function N(A,j,S){if(j){i("MẠNG XÓM    /    HẺM 12",Q,"4   ONLINE");const T=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[R,[q,fe]]of T.entries()){const xe=R%2?215:23,pe=57+R*60,ye=R%2?Q:Y;f(R%2?"#3d3232":"#14393a",xe,pe,405,52),c(ye,xe+24,pe+26,13),n(ye,q,xe+48,pe+33,15),n(W,fe,xe+102,pe+32,19,283,"left",I)}n(oe,"TÂN",24,332);for(let R=0;R<3;R++)c(Y,91+R*15,326-3*X(A*4-R),4);return}const M=S>.5;b(M?"#231853":"#226db2",M?"#ee8587":"#ffe7a3",0,197),c(M?"#ffeeca":"#ffdc69",451,94,42),M&&c("#493065",435,85,36);for(let T=0;T<3;T++){const R=be((T*257+A*(6+T))%831)-167,q=64+T*28;f("#ffe1c6ae",R,q,151,12),f("#ffe1c6ae",R+26,q-12,79,12)}for(let T=0;T<3;T++)for(let R=0;R<80;R++){const q=129+24*T+8*be(3*X(R*.15+T)+ie(R*.71));f(["#616594","#325678","#123d4e"][T],R*8,q,8,205-q)}b("#427f90","#0c263d",192,158);for(let T=0;T<79;T++)f(T%4?"#71c4b6":"#f9b57d",be((T*393+A*9)%640),197+T*43%151,7+T%27,3);const r=208+be(53*X(.35*A)),s=229+be(3*X(2*A));for(const T of[-1,1])for(let R=0;R<3;R++)f("#50262f",r+T*(72-R*7)-(T<0?0:72),s+R*6,73-R*7,6);f("#be5132",r-13,s-34,24,34),f("#ee9361",r-7,s-47,16,14),m("#ffdf95",[[r-25,s-44],[r,s-67],[r+26,s-44]]),m(we,[[r+6,s-16],[r+93,s-84],[r+126,s-79]],4),m(W,[[r+126,s-79],[r+141,s+16]],1),c(le,r+141,s+16,5),n(W,"BẾN VẮNG",22,36,23),n(W,"03   /   12",614,36,18,170,"right")}function x(A,j,S,M){if(j){i("TẢI GPU    /    RACK 02",Me,"TÂN PHÚ TRUNG"),n(W,"GPU",23,77,18);for(let r=0;r<8;r++){const s=107+r*29,T=je(S*(1+.037*X(A+r)));n(Y,Fe(r+1),23,s,17),k(r<6?Y:Q,63,s-13,162,T,13),n(W,Math.round(100*T)+"%",288,s,17,56,"right")}l(329,73,281,182),y(Me,329,72,281,180,A,M),y(Q,329,72,281,180,A+2,S*.73),n(W,Math.round(S*100)+"%",333,307,41),n(Me,"LOAD",606,303,22,115,"right")}else{i("MẠNG XÓM   /   MESH",Y,"H-3   ↔   CÁT LÁI");for(let T=-9;T<33;T++)m("#142c35",[[0,64+T*26],[640,T*26-240]],5),m("#1c3339",[[T*32,39],[193+T*32,350]],3);const r=T=>[T*640,192+83*X(T*6.1+1)+21*ie(T*9)];E("#357499",49,61,r),E("#18516d",46,61,r);const s=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];m(we,s,10),m(Y,s,4);for(let T=0;T<6;T++){const R=s[T],q=s[T+1],fe=(A*.65+T*.27)%1;c(W,R[0]+(q[0]-R[0])*fe,R[1]+(q[1]-R[1])*fe,4)}for(const[T,[R,q]]of s.entries())c(we,R,q,13),c(T%2?Q:Y,R,q,7),n(W,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][T],R,q-20,16,90,"center");f(we,22,299,234,37),n(Y,"7 NODES   •   MESH",33,325,17)}}function G(A,j,S){if(i("XƯỞNG MỞ    /    "+(j?"JOBS":"CAD   293"),Q),j)for(const[M,r]of xt.entries()){const s=je(S[r]),T=83+M*54;n(oe,Fe(M+1),20,T,18),n(W,Fo[M],69,T,19,174),k(s===1?Y:Q,246,T-12,240,s,13),n(s?Y:oe,s?Math.round(s*100)+"%":"WAIT",609,T,18,101,"right")}else{l(8,41,640,320);for(let M=0;M<13;M++){const r=226-M*7,s=A*.32+M*.028;E(M===12?W:M%4?"#367784":Me,1.8,88,(T,R)=>{const q=R%8<4?122:148;return[281+ie(s+ge*T)*q,r+X(s+ge*T)*q*.51]}),d(M===12?W:Q,281,r-17,51,27,0,ge)}n(Q,"ROTOR",479,103,27),n(oe,"11 FINS",482,135,17),n(W,"Ø 458",482,167,19),m(Q,[[399,146],[430,182],[476,182]],2),n(oe,"ISO    /    Z+",24,328,16)}}function D(A,j){if(i("TUTOR    /    "+(j?"PHẢN HỒI":"HÌNH HỌC"),j?Y:Q),j){const S=[[106,138],[316,138],[525,138]];m(oe,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let M=0;M<3;M++){const r=(A*.18+M/3)%1,s=106+Math.min(419,Math.max(0,Math.min(r*1088,1088-r*1088-125))),T=138+Math.min(125,Math.max(0,Math.min(r*1088-419,1088-r*1088)));c(Q,s,T,7)}for(const[M,[r,s]]of S.entries())c(we,r,s,58),c(Y,r,s,55,3),n(W,["SENSE","COMPARE","ACT"][M],r,s+7,18,94,"center");n(Y,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{b("#502c58","#c86254",39,312),c("#ffb467",336,188,120);const S=156+X(2*A)*42;m("#d6765d",[[282,197],[405,S-23],[343,225]]),m("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),m("#733859",[[246,179],[303,146],[365,226]]),m("#fff1c1",[[243,191],[248,103],[299,187]]),m("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),m(W,[[301,221],[516,S-41],[419,S+57],[359,246]]),m("#eeb591",[[299,223],[518,S-42],[359,245]]),n(W,"HẠC GIẤY",20,319,23),n(W,"08 / 12",618,319,19,180,"right")}}function _(A,j){i("QUỸ ĐẠO   /   "+(j?"TRACKING":"FLIGHT"),le);for(let r=0;r<82;r++)f(r%3?oe:W,r*31.71%640,42+(r*227+A*(8+r%18))%309,2,2);const S=314+177*ie(A*.7),M=194+90*X(A*.7);for(let r=0;r<4;r++)d(r===2?Y:"#27576a",314,194,89+44*r,44+23*r,0,ge);c("#4676ae",314,194,50),c("#192548",333,199,41),c(Q,314+133*ie(A),194+67*X(A),12),j?(m(Y,[[0,M],[640,M]],1),m(Y,[[S,39],[S,350]],1),c(W,S,M,14,2),n(Y,"X  "+be(S),22,304,18),n(Y,"Y  "+be(M),22,328,18)):(e.save(),e.translate(S,M),e.rotate(Math.atan2(90*ie(.7*A),-177*X(.7*A))),m(le,[[-12,-5],[-44,0],[-12,6]]),m(W,[[-23,-17],[28,0],[-23,17],[-10,0]]),c(we,3,0,5),e.restore(),n(W,"01",20,79,25),k(le,65,63,116,.72+.12*X(A),16))}function $(A,j,S){b("#174346","#111525",0,O),e.save(),e.translate(376,189),e.rotate(-.41),e.scale(1,.79);for(let r=0;r<24;r++){const s=A*.071+r*.123,T=45+r*8;d(r%4?"#598987":"#dd985e",0,0,T,T,s,s+4.54),c(r%6?Y:Q,T*ie(s),T*X(s),r%3?1:3)}e.restore(),i("HẺM / OS    4.7.1",Y,S?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03");const M=["Dispatch","Power","Mesh","Cortex","Files"];for(let r=0;r<5;r++){const s=74+r*56;f("#0c1e28",21,s-18,36,31),r?r===4?m(Q,[[27,s-10],[35,s-10],[38,s-7],[51,s-7],[51,s+6],[27,s+6]]):c(r===1?Q:Y,39,s-2,9,2):m(Y,[[30,s-10],[38,s-4],[30,s+3]],2),n(W,M[r],39,s+27,12,74,"center")}if(f("#07151bf2",99,77,352,214),f("#284048",99,77,352,31),f(Q,99,77,4,31),n(W,S?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),n(oe,"×",431,100,18),n(W,S?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",I),S){n(Y,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let r=0;r<72;r++){const s=3+27*Ve(X(r*43.7)*X(r*.18));f(r<72*(A%7)/7?Q:Y,124+4*r,232-s,2.2,2*s)}}else n(Y,"H-3    •    08 GPU",121,189,18),k(Q,122,216,252,j,18),n(W,Math.round(100*j)+"%",422,233,17,44,"right"),n(oe,"CÀ PHÊ NET    /    MÁY 03",122,267,14);f(we,0,330,640,34),n(oe,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),n(Y,"GPU   "+Math.round(100*j)+"%",621,352,15,179,"right")}function te(A,j){i("TÂN PHÚ TRUNG",Y,"H-3"),n(W,"LOOP  01",320,119,41,580,"center");for(let S=0;S<2;S++){const M=166+S*309,r=S?le:Y,s=26+(S?11:3)*j+.32*X(A*.51+S)*j;c("#253844",M,312,116,20),d(r,M,312,116,116,ft*.75,ft*(.75+s/50*1.5));for(let T=0;T<31;T++){const R=ft*(.75+T*.05);m(oe,[[M+94*ie(R),312+94*X(R)],[M+101*ie(R),312+101*X(R)]],2)}n(W,s.toFixed(1)+"°",M,328,46,186,"center"),n(r,S?"RETURN":"FLOW",M,493,30,240,"center")}k(Y,47,558,546,j,20),n(W,j>.01?"COOLANT   •   "+Math.round(100*j)+"%":"STANDBY",320,642,33,565,"center")}const p=w<0?null:$n(t);function K(A,j){if(e.drawImage(p,0,0),!j)return;const S=w%2?"#ffc044":"#85f1cd";f("#112627",20,209,345,129);for(let s=0;s<10;s++)k(S,31+s*30,231,23,j*10-s,40);n("#ffeac1",j===1?"DONE":Math.floor(j*100)+"%",30,328,31);const M=278-131*j,r=492+58*ie(A*1.9);f(S,390,M,208,2),c(S,r,M,6),c(S,r,M,13,2)}const J=[F,L,C,N,x,G,D,_];function ne(A=0,j={}){var M;const S=je(j.rack??j.supply??1);if(w>=0){K(A,je((M=j.fab)==null?void 0:M[xt[w]]));return}if(f(we,0,0,P,O),o){l(0,0,P,O);const r=j.net,s=t.endsWith("meter"),T=s?r==null?void 0:r.fiber:r==null?void 0:r.ready;if(i(s?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",T?Y:Q,s?"TÂN   /   03":"VỆ TINH"),s){const R=(r==null?void 0:r.repair)||0;E(Q,4,80,q=>[38+q*554,105+q*48+6*X(q*40+A)+(q>.48&&R<2?100:0)]),n(W,["LOS","BREAK  84m","TEST","LINK  OK"][R],32,310,54,572)}else{for(let R=0;R<4;R++)d(oe,164,194,36+R*29,36+R*29,0,ge);m(oe,[[39,194],[289,194]],2),m(oe,[[164,69],[164,319]],2);for(let R=0;R<7;R++)c(R?Me:Y,40+(((r==null?void 0:r.pass)||0)*250+R*38)%250,100+(R*66+79)%183,R?5:11);n(Q,"MÂY  "+((r==null?void 0:r.number)||317),326,113,36),n(W,(r==null?void 0:r.path)||"Satellite",326,180,43),n(Y,(r==null?void 0:r.status)||"TRACKING",326,226,22,289),n(oe,"AUTO  /  HẺM 12",326,298,24)}return}if(v?$(A,S,j.home):g?te(A,S):h%8===5?G(A,h>=8,j.fab||{}):h%8===3?N(A,h>=8,je(j.night)):J[h%8](A,h>=8,S,je(j.supply??S)),j.net&&(u||v)){const r=j.net;f(we,P-227,O-31,227,31),n(r.ready?Y:le,r.path.toUpperCase()+(r.ready?"   "+r.delay+" ms":"   LAN"),P-14,O-9,17,203,"right")}}return ne(),{canvas:a,update:ne}}const yt=new se,vn=t=>t===2?1:t===1?2:4;function Do(t,u){if(t.width<=u)return t;const o=document.createElement("canvas");o.width=u,o.height=Math.max(1,Math.round(u*t.height/t.width));const v=o.getContext("2d");return v.imageSmoothingQuality="high",v.drawImage(t,0,0,o.width,o.height),t.width=t.height=0,o}function Go(t,u){const o=new Map;let v,g,w,h=0;function a(n){var c,m;n.pending=null,n.tex&&(n.tex.dispose(),n.photo?(m=(c=n.tex.image).close)==null||m.call(c):n.tex.image.width=n.tex.image.height=0,h-=n.bytes,n.tex=n.model=null,n.slot.value=null)}function e(n,c,m,E=!1){n.tex=new fo(c),n.tex.anisotropy=4,n.width=m,n.slot.value=n.tex,n.photo=E,n.bytes=c.width*c.height*4,h+=n.bytes,n.updated=-1/0}async function P(n){if(typeof createImageBitmap=="function"){const m=await fetch(n);if(!m.ok)throw Error("Unavailable print");return createImageBitmap(await m.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const c=new Image;return c.decoding="async",c.src=n,await c.decode(),c}function O(n,c){var E;if(((E=n.pending)==null?void 0:E.width)>=c)return;const m={width:c};n.pending=m,P(Lo(n.name,c)).then(d=>{var b;if(n.pending!==m){(b=d.close)==null||b.call(d);return}a(n),e(n,d,c,!0)}).catch(()=>{n.pending===m&&(n.pending=null,n.fallback=!0)})}function z(n,c,m){const E=c+(c==="club-screenOS"&&m?"@home":"");o.has(E)||o.set(E,{name:c,home:m,slot:{value:null},last:-1});const d=o.get(E),b=!u.capture&&typeof Image<"u"&&Image.prototype.decode&&Co.has(c);n.material.uniforms.print=d.slot;const l=n.geometry.parameters.width,k=new se(0,0,1).applyQuaternion(n.quaternion);n.onBeforeRender=(i,y,F)=>{var D;if(yt.subVectors(F.position,n.position),yt.dot(k)<0)return;const L=Math.max(.1,yt.length()),C=l*i.domElement.height*F.projectionMatrix.elements[5]/(2*L),N=u.capture?1/0:b?C>736?2048:C>330?768:C>156?384:192:C>290?2048:C>125?768:C>50?384:192,x=d;x.last=g;const G=x.tex&&!x.model&&N>x.width&&C>x.width*.6;if(b&&!x.fallback){(!x.tex||G)&&O(x,N);return}if(G&&a(x),!x.tex){x.model=c.startsWith("nine-")?co(c):Bo(c);const _=((D=x.model)==null?void 0:D.canvas)??Do(t(c),N);e(x,_,N)}x.model&&(x.updated===-1/0||v<x.updated||L<14&&v-x.updated>(L<4?.083:.204))&&(x.updated=v,x.model.update(v,{...w,home:m})!==!1&&(x.tex.needsUpdate=!0))}}function I(n,c,m){g=n,v=c,w=m}function f(n=!1){if(n){for(const d of o.values())a(d);return}const c=[14,32,60][u.tier]*1048576;if(h<=c)return;const m=g-vn(u.tier),E=[...o.values()].filter(d=>d.tex&&d.last<=m).sort((d,b)=>d.last-b.last);for(const d of E)if(a(d),h<=c)break}return{bind:z,begin:I,trim:f}}function Vo(t,u,o,v){const g=new Be;g.name="Street rain and bathroom plumbing",t.add(g);function w(z,I){const f=[];for(let m=0;m<z;m++){let E,d,b=v();if(I){let l=v()*6.2832,k=Math.sqrt(v())*.119;E=k*Math.cos(l),d=k*Math.sin(l)}else m%3===0?(E=3+v()*27,d=-24.07-v()*16):(E=15.45+v()*3.52,d=-14.89+v()*29.73);f.push(E,b,d,E,b,d)}const n=new kt;n.setAttribute("position",new zt(f,3));const c=new uo(n,o(u,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",`uniform float time,rain,shower,shed,night,supply;
   uniform vec4 lampBounds[24];uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
   out float strength;out vec3 glint;
   void main(){
    float tip=float(gl_VertexID%2);float seed=fract(43.329*position.x+15.274*position.z);
    vec3 p;glint=vec3(.61,.8,1.);
    ${I?`// Downward nozzle velocity, ballistic flight to the shower floor.
     float v=2.2+.8*seed;
     float flight=4.058/(v+sqrt(v*v+2.*9.81*2.029));
     float age=max(0.,fract(position.y+time/flight)*flight-tip*.012);
     p=vec3(19.34,5.292-age*(v+4.905*age),21.607)+vec3(position.x,0.,position.z)*(1.+age*3.5);
     strength=.23*shower;`:`float h=fract(position.y-time*(1.19+.16*seed));
     p=vec3(position.x+.24*(1.-h),h*9.47,position.z);
     float d=distance(cameraPosition,p);
     float size=fract(position.y*187.61);
     p+=vec3(-.006,.092+.107*size,.002)*tip;
     strength=rain*(.086+.18*size)*smoothstep(.3,1.7,d)*(1.-smoothstep(3.,16.,d));
     glint*=mix(.72,.19,night);
     // Light the two endpoints from the same practicals as the paving.
     if(strength>.001)for(int g=0;g<24;g++){
      vec4 bb=lampBounds[g];
      if(any(lessThan(p.xz,bb.xy))||any(greaterThan(p.xz,bb.zw)))continue;
      for(int j=0;j<4;j++){
      int i=4*g+j;
      if(i>=lights)break;
      vec3 lamp=practical[i].xyz;
      vec3 v=p-lamp;
      float d2=dot(v,v);
      if(d2>12.||lamp.x<14.||lamp.x>21.)continue;
      float on=1.-shed*practical[i].w;
      if(lamp.x>20.)on*=lamp.z< -5.?supply:night;
      glint+=min(vec3(1.7),.58*power[i]*(1.-d2/12.)*on/(.38+d2));
      }
     }`}
    strength*=1.-tip*.79;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,{depthTest:!0,transparent:!0,blending:Pt}));return c.frustumCulled=!1,c.renderOrder=3,g.add(c),c}const h=w(7100,!1),a=w(1220,!0),e=new kt,P=[];for(let z=0;z<72;z++)P.push(v(),v(),v());e.setAttribute("position",new zt(P,3));const O=new sn(e,o(u,"in float alpha;out vec4 col;void main(){vec2 p=gl_PointCoord-.5;col=vec4(1.,.84,.69,alpha*(1.-smoothstep(.0,.25,dot(p,p))));}",`uniform float time;out float alpha;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   vec3 pos=vec3(15.736,1.12,5.604)+vec3(.145*cos(a)*position.x+h*h*.153,h*.735,.14*sin(a)*position.x+.047*sin(time*2.+a+h*3.2));
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.028*(1.-h)*smoothstep(0.,.14,h);
  }`,{depthTest:!0,transparent:!0,blending:Pt}));return O.frustumCulled=!1,O.renderOrder=3,g.add(O),{group:g,update(){h.visible=u.rain.value>.002,a.visible=u.shower.value>.01}}}const Ho={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1]};function Wo(t,u){const o=[],v=[];let g=0,w=0,h=0;const{w:a,h:e,finish:P,kind:O}=t,z=a/2,I=O==="roller",f=O==="frosted",n=O==="panel",c=O==="bamboo",m=t.axis==="x"?-Math.PI/2:0;function E(x,G,D,_,$){x.translate(D,_,$).rotateY(m).translate(t.x,t.y,t.z);const te=.92+.13*(.5+.5*Math.sin(1.82*g));o.push({g:x,o:{},mat:Ho[G],gain:te}),g+=x.attributes.position.count}function d(x,G,D,_,$,te,p,K=0){const J=new Qe($,te,p);K&&J.rotateX(K),E(J,x,G,D,_)}function b(x,G,D,_,$,te,p="n",K=8){const J=new $e($,$,te,K);p==="n"&&J.rotateX(Math.PI/2),p==="u"&&J.rotateZ(Math.PI/2),E(J,x,G,D,_)}function l(x){h=x,w=g}function k(){v.push({leaf:h,first:3*w,last:3*g})}d(I?"dark":"metal",0,e-.036,0,a+.065,.078,I?.198:.118);for(const x of[-1,1]){const G=x*(z+.008);d("dark",G,e*.5,0,.031,e,.081),d(f?"silver":c?"wood":P,G,e*.5,0,.023,e,.097),d("dark",0,e-.08,x*.037,a,.015,.022),I&&d("metal",G,e-.126,0,.062,.21,.163)}if(I){l(0);const x=Math.ceil((e-.101)/.097),G=(e-.101)/x;for(let D=0;D<x;D++){const _=.095+G*(D+.5);d(D===4||D===5?"cream":D===6?"rust":P,0,_,0,a-.018,G+.001,.034,.082),d(D%9===7?"rust":"metal",0,_-G*.406,0,a-.025,.014,.052);for(const te of[-1,1])if(D%4===1&&b("dark",te*(z-.043),_,0,.008,.048,"n",6),D>x-6&&D<x-2)for(let p=1;p<14;p++)d("dark",te*z*(p-.083)/14,_,0,z/18,.021,.041)}d("metal",0,.071,0,a-.012,.087,.084),d("rubber",0,.019,0,a-.022,.031,.042),b("brass",0,.073,0,.034,.108,"n",12);for(const D of[-1,1]){for(const _ of[-.36,.36]){for(const $ of[-1,1])b("rust",_+.09*$,.079,.059*D,.013,.048);b("silver",_,.079,.083*D,.014,.202,"u")}d("rubber",0,.073,D*.055,.022,.004,.007)}k()}else for(const x of c?[1]:[-1,1]){l(x);const G=c?a-.019:z-.013,D=c?0:x*(z*.5+.002),_=f?x*.038:0,$=f?"silver":c?"wood":O==="gate"?"dark":P;if(O==="gate"){for(let p=1;p<=13;p++){const K=D+G*(p/14-.5);d(p%4?"metal":"rust",K,e*.5,0,.024,e-.131,.025),d("ochre",K,e-.237,0,.032,.163,.036)}for(const p of[.22,.9,1.12,e-.33])d(P,D,p,0,G,.06,.051);d("metal",D,1,0,G,.165,.029);for(let p=0;p<10;p++)d(p%2?"dark":"ochre",D+G*((p+.5)/10-.5),1,0,G*.097,.154,.036)}else if(f){d("frosted",D,e*.5,_,G-.05,e-.099,.017);for(let p=1;p<=12;p++)d("frosted",D+G*(p/13-.5),e*.5,_,.009,e-.103,.024);for(let p=0;p<3;p++)d("cream",D,1.31+.043*p,_,G-.028,.018,.027)}else if(c){d("wood",D,e/2,0,G-.022,e-.045,.019);const p=G/19;for(let K=0;K<19;K++){const J=D+p*(K-9);d("wood",J,.567,0,p-.003,1.03,.031),d("wood",J,1.681,0,.023,e-1.18,.034),K%2===1&&d("mint",J,1.54,0,.032,.195,.037)}for(const K of[.157,.902,1.094,1.492,1.586,2.08])d("wood",D,K,0,G,.047,.044);for(let K=0;K<15;K++)d("wood",D,1.198+K*.069,0,G-.045,.046,.03,.397)}else{d(n?"wood":P,D,e/2,0,G-.025,e-.056,.039);for(const p of[-1,1]){const K=p*.026,J=n?"wood":"metal";d(P,D,.588,K,G-.106,.914,.021),d(P,D,(e+1.059)/2,K,G-.106,e-1.25,.02);for(const ne of[.135,1.041,e-.112])d(J,D,ne,p*.038,G-.069,.032,.018);n||d("cream",D,1.197,p*.038,G-.056,.067,.012),d("dark",D,e-.526,p*.04,G*.71,.548,.014);for(let ne=0;ne<8;ne++)d(ne===6&&!n?"rust":P,D,e-.743+ne*.064,p*.056,G*.697,.045,.021,.423*p);for(let ne=0;ne<3;ne++)d("metal",D+(ne-1)*G*.24,.616,p*.036,.015,.707,.013);for(const ne of[-1,1])for(const A of[.18,.993,e-.155])b("brass",D+ne*(G*.5-.091),A,p*.038,.008,.011,"n",6)}}for(const p of[-1,1])d($,D+p*(G/2-.021),e/2,_,.042,e-.025,f?.03:.075),d($,D,p<0?.061:e-.049,_,G,.076,f?.036:.076);const te=c?z-.106:f?D-G*.5+.061:x*.092;if(!f||x===-1)for(const p of[-1,1]){const K=f?"silver":"brass";d("dark",te,1.036,_+p*.04,.059,.372,.016);for(const J of[.9,1.175])b(K,te,J,_+p*.065,.016,.052);b(K,te,1.037,_+p*.091,.015,.318,"v",10),f||b("brass",te,.805,p*.044,.022,.019,"n",12)}k()}const[[,i]]=De({parts:o}),y=i.attributes.position,F=y.array.slice();y.setUsage(Ye),i.boundingSphere=new At(new se(t.x,t.y+e/2,t.z),Math.hypot(a*(c?1.53:1.04),e*.55));const L=new de(i,u);L.name="Door • "+t.name;let C=-1;function N(x){if(x===C)return!1;C=x;const G=I?1:t.axis==="x"?2:0;for(const{leaf:D,first:_,last:$}of v){const te=Jn(t,D,x);for(let p=_+G;p<$;p+=3)y.array[p]=I?Math.min(F[p]+te,t.y+e-.024):F[p]+te}return y.clearUpdateRanges(),y.addUpdateRange(v[0].first,y.array.length-v[0].first),y.needsUpdate=!0,x===0||x===1}return N(1),{mesh:L,move:N}}function qo(t,u){const o=Zn.map(g=>Wo(g,u)),v=new Be;v.name="Shutters and gates";for(const{mesh:g}of o)v.add(g);return t.add(v),function(w){var a;let h=!1;for(let e=0;e<o.length;e++)o[e].move(((a=w==null?void 0:w.list[e])==null?void 0:a.f)??1)&&(h=!0);return h}}function _o(t,u){const o=new po().copy(new ut(.315,.315));let v=[];for(let h of[-1,1])for(let a=0;a<5;a++)v.push(21.43+a*1.11,2.524,-10+h*2.693);o.setAttribute("centre",new mo(new Float32Array(v),3)),o.instanceCount=10;const g=new de(o,new Ke({uniforms:u,side:lt,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
 void main(){float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);float blade=smoothstep(-.025,.015,sin(7.*(a+.74*r-rotor*(1.+.017*sin(delay))+delay)));
 float screen=step(.89,cos(31.*r))+step(.995,cos(a*6.));vec3 x=mix(vec3(.008),vec3(.05,.11,.13)*(1.+.6*cos(a-1.)),blade);
 if(r<.23||r>.935||screen>.3)x=vec3(.044,.053,.056)*(1.+.8*cos(a));
 if(r>.88&&r<.925)x=vec3(.018,1.6,2.3)*supply;gl_FragColor=vec4(x,1.);}`}));g.frustumCulled=!1,t.add(g);const w=new ho(new $e(.092,.092,2.39,20),new Ke({uniforms:u,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let h=0;h<2;h++)w.setMatrixAt(h,new Ne().makeTranslation(26.84,1.705,-10+(h?-.677:.677)));t.add(w)}const Yo={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function Ko(t,u){const o=[],v=[],g=Math.PI;let w=0;function h(l,k){k.translate(Jt,0,0),o.push({g:k,o:{},mat:Yo[l],gain:.932+.061*Math.cos(w)}),w+=k.attributes.position.count}function a(l,k,i,y,F,L,C,N=0,x=0,G=0){const D=new Qe(F,L,C);(N||x||G)&&D.applyMatrix4(new Ne().makeRotationFromEuler(new vo(N,x,G))),h(l,D.translate(k,i,y))}function e(l,k,i,y,F=7){const L=new se(...i).sub(new se(...k)),C=new $e(y,y,L.length(),F);C.applyQuaternion(new cn().setFromUnitVectors(new se(0,1,0),L.normalize())),h(l,C.translate(...k.map((N,x)=>(N+i[x])*.5)))}function P(l,k,i,y,F,L,C=!1){const N=new ln(F,L,4,16);C&&N.rotateY(g/2),h(l,N.translate(k,i,y))}a("black",0,1.043,0,2.042,.276,8.379),a("blue",0,1.189,0,2.264,.143,8.611),a("cream",0,1.255,0,2.299,.053,8.61),a("black",0,.712,0,1.652,.592,2.419),a("oxblood",0,2.172,-1.597,1.686,1.831,5.105),a("cream",0,2.056,-1.615,1.714,.202,5.115),a("metal",0,3.106,-1.611,1.771,.109,5.236),a("black",0,3.181,-.311,.55,.116,.511),e("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),e("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const l of[-3.282,-1.956]){e("black",[0,3.132,l],[0,3.199,l],.571,16);for(let k=-6;k<=6;k++)a("metal",k*.079,3.205,l,.029,.042,2*Math.sqrt(.296-(k*.079)**2))}a("red",0,2.421,2.143,2.107,2.309,2.361),a("metal",0,3.604,2.166,2.236,.116,2.688),a("cream",0,2.05,2.141,2.144,.217,2.395),a("red",0,1.854,3.735,2.005,1.151,.923),a("cream",0,2.384,3.756,2.026,.093,.936),a("red",0,3.629,3.401,2.281,.061,.404,-.116),a("black",0,2.995,3.355,1.914,.881,.08);for(const l of[-1,1]){a("glass",l*.473,2.997,3.401,.864,.789,.025),a("black",l*1.075,2.994,2.437,.067,.908,1.363),a("glass",l*1.118,2.995,2.437,.033,.804,1.261),a("silver",l*1.136,2.987,2.477,.026,.828,.047),a("metal",l*1.084,2.417,1.384,.094,1.989,.638),a("blue",l*1.147,2.418,1.384,.037,1.947,.574),a("glass",l*1.172,2.965,1.384,.023,.819,.453),e("silver",[l*1.178,2.163,1.538],[l*1.178,2.163,1.296],.019),e("black",[l*.799,2.574,3.432],[l*.32,3.124,3.432],.016),e("metal",[l*.194,2.971,3.434],[l*.548,3.349,3.434],.017),e("cream",[l*.805,3.636,2.69],[l*.805,3.712,2.69],.061),e("brass",[l*.805,3.736,2.526],[l*.805,3.736,2.996],.052),e("black",[l*.805,3.736,2.996],[l*.805,3.736,3.081],.093),a("cream",l*.471,1.859,4.209,1.043,.172,.029,0,0,l*.376),a("cream",1.013*l,2.045,3.755,.035,.212,.913);const k=.692*l;e("black",[k,2.146,4.18],[k,2.146,4.288],.138,12),P("silver",k,2.146,4.296,.132,.021),e("lamp",[k,2.146,4.284],[k,2.146,4.303],.113,12),e("black",[k,1.658,4.212],[k,1.658,4.271],.068,10),e("marker",[k,1.658,4.261],[k,1.658,4.274],.049,10),e("marker",[k,2.774,-4.219],[k,2.774,-4.134],.084,10);for(let y=0;y<5;y++){const F=.457-y*.998;a("metal",l*.864,2.588,F,.046,.764,.904),a("black",l*.897,2.588,F,.022,.671,.824),a("red",l*.866,1.632,F,.056,.537,.906);for(let L=0;L<7;L++)a(L===1?"rust":"blue",l*.921,2.319+.091*L,F,.064,.035,.785,0,0,.28*l);a("silver",l*.899,1.823,F,.023,.031,.21)}for(let y=0;y<7;y++){const F=.823-.802*y;e("metal",[1.095*l,1.263,F],[1.095*l,2.105,F],.019),e("rust",[1.095*l,1.27,F],[1.095*l,1.407,F],.047)}e("yellow",[l*1.095,2.105,-4.067],[l*1.095,2.105,.839],.026);for(let y=0;y<4;y++)a("silver",l*1.134,.518+y*.201,1.396,.127,.047,.534);e("yellow",[l*1.185,1.154,1.829],[l*1.185,2.396,1.829],.022),e("rust",[l*.89,.671,-1.051],[l*.89,.671,1.05],.155,10),a("red",0,.856,l*4.206,2.164,.589,.174),a("black",0,.529,l*4.259,1.917,.182,.099),a("black",0,.785,l*4.484,.324,.35,.453),a("rust",0,.782,l*4.669,.42,.29,.129);for(let y=-4;y<=4;y++)a(y%2?"yellow":"black",y*.226,.661,l*4.311,.222,.19,.037,0,0,-.482);for(const y of[-1,1])e("black",[y*.698,.965,l*4.27],[y*.698,.965,l*4.511],.088),e("metal",[y*.698,.965,l*4.506],[y*.698,.965,l*4.57],.15,10),e("rubber",[y*.392,.939,l*4.26],[y*.346,.536,l*4.497],.027),e("brass",[y*.346,.526,l*4.497],[y*.386,.484,l*4.468],.038);const i=l*2.537;a("metal",0,.8,i,1.673,.248,2.286);for(const y of[-1,1]){a("metal",y*.94,.621,i,.145,.232,1.751);for(let F=0;F<4;F++)a("rust",y*.951,.711+F*.063,i,.174,.037,.726-F*.097);a("metal",y*.929,.848,i,.212,.097,.434)}}a("black",0,2.108,4.242,.778,.323,.061);for(const l of[-1,1]){const k=l*.139;for(const i of[1.99,2.225])a("cream",k,i,4.282,.18,.033,.026);a("cream",k+.085,2.107,4.283,.032,.238,.024),l<0?a("cream",k-.085,2.107,4.283,.032,.238,.024):a("cream",k,2.107,4.283,.181,.028,.022)}const O=.397,z=.219+O;for(const l of[-3.319,-1.755,1.755,3.319]){const k=w*3;e("black",[-.718,z,l],[.718,z,l],.087,8);for(const i of[-1,1]){e("black",[.465*i,z,l],[.654*i,z,l],O,16),P("silver",i*.604,z,l,.368,.032,!0),e("rust",[.652*i,z,l],[.745*i,z,l],.148,9);for(let y=0;y<8;y++){const F=y*g/4;e("metal",[i*.691,z+.134*Math.sin(F),l+.134*Math.cos(F)],[i*.691,z+.344*Math.sin(F),l+.344*Math.cos(F)],.033,5)}a("yellow",.716*i,z+.276,l,.022,.094,.062)}v.push({first:k,last:w*3,z:l})}const[[,I]]=De({parts:o}),f=I.attributes.position,n=I.attributes.normal,c=f.array.slice(),m=n.array.slice();f.setUsage(Ye),n.setUsage(Ye),I.boundingSphere=new At(new se(Jt,1.92,0),5.38);const E=new de(I,u);E.name="Hẻm Tàu • 03",t.add(E);let d=NaN;function b(l,k){const{z:i}=No(l);if(d===i)return;const y=(i+33.81)/O,F=Math.cos(y),L=Math.sin(y);for(let C=2;C<v[0].first;C+=3)f.array[C]=c[C]+i;for(const C of v)for(let N=C.first+1;N<C.last;N+=3){const x=c[N]-z,G=c[N+1]-C.z;f.array[N]=z+F*x-L*G,f.array[N+1]=i+C.z+F*G+L*x,n.array[N]=F*m[N]-L*m[N+1],n.array[N+1]=F*m[N+1]+L*m[N]}n.clearUpdateRanges(),n.addUpdateRange(v[0].first,n.array.length-v[0].first),f.needsUpdate=n.needsUpdate=!0,I.boundingSphere.center.z=i,d=i}return b(0),b}const Xo={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},_e=.646,St=.636,Ue=(...t)=>new se(...t),Te=(t,u,o)=>{const v=Math.min(1,Math.max(0,(o-t)/(u-t)));return v*v*(3-2*v)};function Qo(){const t=[],u=[];let o=0;function v(z,I,f,n,c){z.translate(f,n,c),t.push({g:z,mat:Xo[I],gain:1,o:{}}),o+=z.attributes.position.count*3}function g(z,I,f,n,c,m,E){v(new Qe(c,m,E),z,I,f,n)}function w(z,I,f,n,c,m,E=!1,d=12){const b=new $e(c,c,m,d);E&&b.rotateZ(Math.PI/2),v(b,z,I,f,n)}function h(z){const I=o,f=new Ne;return z(),u.push({start:I,end:o,m:f}),f}const a=lo.map((z,I)=>{const f=I%2?"orange":"yellow",n=h(()=>{w("iron",0,-.098,0,.179,.188),g(f,0,-.013,0,.284,.184,.213),w("wire",0,0,0,.14,.324,!0,18);for(const b of[-1,1])w("silver",b*.162,0,0,.103,.038,!0)}),c=[_e,St].map((b,l)=>h(()=>{g(f,0,b/2,0,.144,b,.118),g("iron",0,b*.518,-.067,.099,b*.639,.022),w("wire",-.084,b*.516,.017,.018,b*.839,!1,7),w("silver",.094,b*.509,0,.022,b*.712,!1,7),w("brass",.094,b*.647,0,.028,b*.215);for(const k of[.135,b-.139])g("wire",0,k,0,.218,.03,.129);w("iron",0,b,0,l?.099:.128,.206,!0,16);for(const k of[-1,1])w(f,k*.113,b,0,l?.073:.109,.033,!0),w("silver",k*.133,b,0,.049,.021,!0),w("wire",k*.149,b,0,.022,.013,!0,6)})),m=h(()=>{w("iron",0,-.088,0,.076,.114),w("silver",0,-.143,0,.069,.066),g("wire",0,-.183,0,.234,.064,.143),g("led",0,-.182,.073,.057,.014,.006),g("led",0,-.182,-.073,.057,.014,.006)}),E=[-1,1].map(b=>h(()=>{g("silver",0,-.238,0,.026,.105,.059),g("brass",-b*.01,-.28,0,.02,.023,.059)})),d=h(()=>{g("wire",0,0,0,.138,.025,.133),g("silver",0,.014,0,.103,.006,.092);for(const b of[-1,1])g("brass",0,0,b*.066,.104,.012,.007)});return{cell:z,base:n,links:c,wrist:m,fingers:E,die:d}}),e=[-1,1].map(z=>h(()=>{g("face",0,1.2,0,.104,2.388,.937);for(const I of[-1,1]){g("enamel",I*.052,.626,0,.028,.952,.81),g("wire",I*.052,1.794,0,.031,.744,.805);for(let f=0;f<8;f++)g("iron",I*.075,1.51+f*.082,0,.032,.047,.769);g("chalk",I*.057,1.27,0,.024,.089,.942),g("wire",I*.081,1.269,0,.027,.021,.941);for(let f=0;f<8;f++)g(f%2?"yellow":"wire",I*.057,.12,(f-3.5)*.111,.03,.087,.111);g("brass",I*.087,.911,-z*.337,.038,.332,.039),g("hot",I*.058,2.229,-z*.301,.015,.018,.236)}g("wire",0,1.2,-z*.472,.114,2.395,.022)})),P=h(()=>{for(let z=0;z<5;z++){const I=z*.127;g(z===0?"led":"silver",.532*Math.cos(I),.532*Math.sin(I),0,.034,.048,.049)}}),[[,O]]=De({parts:t});return O.boundingSphere=new At(Ue(38.16,1.43,29.15),9.87),{g:O,bones:u,arms:a,door:e,halo:P}}function $o(t,u){const{base:o,links:v,wrist:g,fingers:w,die:h,cell:[a,e,P]}=t,O=Te(.035,.081,u)-Te(.532,.58,u),z=Te(.143,.449,u)-Te(.641,.951,u),I=Te(.082,.207,u)-Te(.385,.509,u)+Te(.582,.708,u)-Te(.891,1,u),f=Ue(a,1.495,e-.417*P),n=Ue(a+1.028*(z-.5),1.419+.316*I,e+.295*P),c=n.clone().sub(f),m=c.length();c.divideScalar(m);const E=Ue(c.z,0,-c.x).normalize(),d=Ue().crossVectors(c,E),b=(_e*_e-St*St+m*m)/(2*m),l=f.clone().addScaledVector(c,b).addScaledVector(d,Math.sqrt(Math.max(0,_e*_e-b*b)));function k(y,F,L){const C=Ue().subVectors(L,F).normalize();y.makeBasis(E,C,Ue().crossVectors(E,C)).setPosition(F)}o.makeRotationY(Math.atan2(c.x,c.z)).setPosition(f),k(v[0],f,l),k(v[1],l,n),g.makeTranslation(n.x,n.y,n.z);for(let y=0;y<2;y++)w[y].makeTranslation(n.x+(y*2-1)*(.116-.027*O),n.y,n.z);const i=u>.065&&u<.551;h.makeTranslation(i?n.x:a-.514,i?n.y-.297:1.12,n.z)}function Zo(t,u){const{g:o,bones:v,arms:g,door:w,halo:h}=Qo(),a=new de(o,u);a.name="Assembly • two-link arms, transfer halo and secure sliding gate",t.add(a);const{position:e,normal:P}=o.attributes;e.setUsage(Ye),P.setUsage(Ye);const O=e.array,z=P.array,I=O.slice(),f=z.slice();let n=null,c=0,m=0,E=0,d=!0;function b(l,k={}){var N;const i=n===null?0:Math.min(.12,Math.max(0,l-n));n=l;const y=k.authorized?1:0,F=E;E+=Math.max(-i*1.73,Math.min(i*1.73,y-E));const L=Math.min(1,Math.max(0,k.supply??1));m+=i*L*(k.chips?.364:.214),c+=i*L*(k.upload?3.3:.415);const C=(N=k.body)==null?void 0:N.p;if(!(!d&&C&&(C.x<21||C.z<10||C.z>46))&&!(!d&&!L&&E===F)){d=!1;for(let x=0;x<g.length;x++)$o(g[x],(m+x*.284)%1);for(let x=0;x<2;x++)w[x].makeTranslation(45.6,0,29+(x*2-1)*(.475+Te(0,1,E)*.979));h.makeRotationZ(c).setPosition(40.593,1.5,32.592);for(const{start:x,end:G,m:D}of v){const _=D.elements;for(let $=x;$<G;$+=3){const te=I[$],p=I[$+1],K=I[$+2],J=f[$],ne=f[$+1],A=f[$+2];for(let j=0;j<3;j++)O[$+j]=te*_[j]+p*_[j+4]+K*_[j+8]+_[j+12],z[$+j]=J*_[j]+ne*_[j+4]+A*_[j+8]}}e.needsUpdate=P.needsUpdate=!0}}return b(0),b}const He=Math.PI,We=(...t)=>new se(...t);function Jo(t,u){const o=new Ke({glslVersion:u.glslVersion,uniforms:u.uniforms,side:u.side,fragmentShader:u.fragmentShader});o.vertexShader=u.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");function v(w){const h=w?"paint":"red",a=w?"led":"brass",e=new Be,P=new Be,O=new Be;t.add(e),e.add(P),P.add(O),O.position.z=-.59;const z=[];function I(i,y){z.push({g:y,mat:ao[i],o:{},gain:1})}function f(i){const y=new de(De({parts:z})[0][1],o);return i.add(y),z.length=0,y}const n=(i,y,F,L,C,N,x,G=0)=>I(i,new Qe(C,N,x).rotateX(G).translate(y,F,L)),c=(i,y,F,L,C,N,x,G=0)=>I(i,new fn(1,18,10).scale(C,N,x).rotateX(G).translate(y,F,L));function m(i,y,F,L,C=10){const N=We(...F).sub(We(...y)),x=We(...y).lerp(We(...F),.5);I(i,new $e(L,L,N.length(),C).applyQuaternion(new cn().setFromUnitVectors(We(0,1,0),N.normalize())).translate(...x.toArray()))}function E(i,y,F,L,C,N,x=He*2){I(i,new ln(C,N,9,36,x).rotateY(He/2).translate(y,F,L))}const d=(i,y)=>{E("rubber",0,0,0,.206,.054),E("metal",0,0,0,.154,.013);for(let L=0;L<36;L++){const C=L*He/18,N=Math.sin(C),x=Math.cos(C);n("black",0,x*.258,N*.258,.063,.006,.014,C),L%3===0&&m(w?"black":"metal",[0,0,0],[0,x*.154,N*.154],w?.012:.006,6)}m("ash",[-.032,0,0],[.032,0,0],.087,18),m("brass",[-.072,0,0],[.072,0,0],.034);for(const L of[-1,1])E(a,L*.034,0,0,.155,.004);const F=f(i);return F.position.set(0,.26,y),F},b=d(P,.59),l=d(O,0);for(const i of[-1,1])m("black",[i*.075,.27,0],[i*.075,.69,.104],.029),m("metal",[i*.075,.29,0],[i*.075,.425,.034],.031),m("black",[i*.075,.57,.07],[i*.075,.998,.142],.023),m("metal",[0,1,.142],[i*.32,1.01,.166],.017),m("rubber",[i*.202,1.01,.166],[i*.33,1.01,.166],.026),m("metal",[i*.193,1.03,.154],[i*.292,1.18,.074],.008),c("black",i*.29,1.18,.06,.073,.047,.026),c("metal",i*.29,1.18,.074,.064,.039,.017),c("mustard",i*.125,.92,.06,.034,.026,.055);E(h,0,.26,0,.298,.062,He*.924),c(h,0,.69,.122,.172,.304,.081,.23),c("black",0,.981,.089,.145,.114,.112),c(w?"led":"bulb",0,.986,.007,.101,w?.036:.077,.05),n("metal",0,1.038,.17,.152,.071,.07,-.49),n("led",0,1.052,.199,.128,.042,.007,-.49);for(let i=0;i<6;i++)n("black",-.049+i*.019,1.052,.204,.008,.019,.005,-.49);f(O),n("black",0,.238,-.058,.394,.089,.653),n(h,0,.326,-.36,.28,.109,.31,.61),c(h,0,.509,.318,.227,.21,.478,-.074),c("black",0,.68,.295,.212,.091,.422,-.063),c("rubber",0,.703,.297,.199,.082,.411,-.064),c("alarm",0,.59,.751,.135,.046,.034),n("ivory",0,.449,.813,.162,.103,.015,-.24);for(let i=0;i<7;i++)n("black",-.066+.022*i,.448,.823,.012,.04,.008,-.24);for(const i of[-1,1]){m("metal",[i*.084,.26,.59],[i*.084,.32,.032],.032),m("metal",[i*.12,.26,.59],[i*.12,.627,.46],.021),m("rebar",[i*.18,.702,.584],[i*.18,.817,.856],.016);for(let y=0;y<8;y++)E("metal",i*.121,.338+y*.022,.57-y*.008,.026,.005),n("black",i*.213,.464,.209+y*.027,.009,.055,.013,-.4);m(a,[i*.219,.551,.115],[i*.219,.566,.451],.008),n("rubber",i*.192,.275,-.11,.088,.018,.267)}for(let i=0;i<5;i++)m("metal",[-.18,.759+i*.014,.76+i*.024],[.18,.759+i*.014,.76+i*.024],.009);if(w){n("midnight",0,.407,.043,.36,.24,.21);for(let i=0;i<4;i++)n("led",0,.421+i*.024,-.066,.096,.011,.007)}else{m("metal",[.148,.211,.185],[.148,.343,.807],.065,16),m("black",[.148,.343,.807],[.148,.352,.845],.044);for(let i=0;i<6;i++)n("metal",0,.317+.023*i,.06,.306,.013,.191)}f(P);const k=new de(new ut(1.02,2.16).rotateX(-He/2),new Ke({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));return k.position.y=.012,e.add(k),i=>{e.position.set(i.x,i.y,i.z),e.rotation.y=i.yaw,P.rotation.z=i.lean,O.rotation.y=i.bar,b.rotation.x=l.rotation.x=i.spin}}const g=eo.map((w,h)=>v(h));return w=>{var h;return(h=w==null?void 0:w.fleet)==null?void 0:h.bikes.forEach((a,e)=>g[e](a))}}function er(t,u){const o=[];function v(g,w,h,a,e,P=!1){const O=[],z=new se(g,w,h);function I(b,l="17242a",k=.36,i=0){b.rotateY(a),b.translate(g,w,h),O.push({g:b,mat:[i?10:k>.4?11:12,l,k,i],gain:1,o:{}})}const f=(b,l,k,i,y,F,L,C,N)=>I(new Qe(b,l,k).translate(i,y,F),L,C,N),n=P?.26:.3;e===4&&f(.17,1.02,.16,0,-.51,0,"657974",.71),f(n,.033,.19,0,.018,0),f(n-.025,.006,.17,0,.037,0,"95a8a6",.8),f(n*.63,.006,.002,0,.018,.096,"80fff9",0,3);for(let b=0;b<6;b++)f(.009,.008,.01,-n*.4+b*.022,.042,.07,b%2?"25222a":"d47b3a");const c=Ao(e),m=e===0?.154:e===5?.255:e===1?.19:.118;f(.025,m,.024,0,m/2,-.052,"b38957",.75),f(.085,.025,.085,0,m,-.026);for(const b of c.children){const l=b.geometry,k=b.material;k.name==="steel"&&l.attributes.position.count>27e3||(e===0&&l.rotateX(.5),e===5&&l.rotateZ(Math.PI),l.translate(0,m,0),I(l,k.color.getHexString(),k.metalness,k.emissiveIntensity>1?2:0),k.dispose())}if(P){const b=[[0,.051,.014],[-.1,.042,.114],[-.08,.018,.159],[.1,.018,.185],[.21,.016,.134],[.19,.06,.048],[.11,.116,.006]];I(new go(new wo(b.map(l=>new se(...l))),31,.006,7),"eb7731")}const[[,E]]=De({parts:O}),d=new de(E,u);d.name="Display "+e,t.add(d),o.push([d,z])}return v(24.365,.775,6.47,.28,0,!0),v(26.981,1.287,21.144,-Math.PI/2,5),v(26.971,1.287,22.74,-Math.PI/2,1),v(41.305,1.023,30.942,Math.PI,4),v(24.887,1.105,41.075,Math.PI,3),g=>{for(const[w,h]of o)w.visible=h.distanceToSquared(g)<83}}const tn=`
uniform highp sampler3D fcProbeVolume;
uniform sampler2D fcLightmapLit;
uniform sampler2D fcLightmapShed;
uniform vec3 fcProbeOrigin;
uniform vec3 fcProbeSize;
uniform float fcProbeStep;

// R holds sqrt(DC / 4). GBA hold first-order SH divided by DC, packed [-2,2].
// Bands in Y are R, G, B for the powered state followed by R, G, B with shedding.
float fcProbeBand(vec3 uvw, float band, vec3 n) {
  vec4 sh = texture(fcProbeVolume, vec3(uvw.x, (uvw.y + band) * (1. / 6.), uvw.z));
  return 4. * sh.r * sh.r * max(.04, 1. + dot(n, sh.gba * 4. - 2.));
}
vec3 fcState(vec3 p, vec3 n, float band) {
  return vec3(fcProbeBand(p, band, n), fcProbeBand(p, band + 1., n), fcProbeBand(p, band + 2., n));
}
vec3 probeGI(vec3 p, vec3 n, float shed) {
  // Bias towards the lit side of the surface. Clamp to voxel centres before
  // stacking bands, to prevent cross-channel filtering at the volume boundary.
  vec3 ijk = (p - fcProbeOrigin) / fcProbeStep + n * .30;
  vec3 coord = (clamp(ijk, vec3(0.), fcProbeSize - 1.) + .5) / fcProbeSize;
  vec3 a = fcState(coord, n, 0.);
  if (shed <= 0.) return a;
  return mix(a, fcState(coord, n, 3.), min(1., shed));
}
vec3 districtGI(vec3 p, vec3 n, vec2 uv, float shed) {
  if (min(uv.x, uv.y) < 0.) return probeGI(p, n, shed);
  vec4 a = texture(fcLightmapLit, uv);
  if (a.a < .95) return probeGI(p, n, shed);
  vec3 b = texture(fcLightmapShed, uv).rgb;
  return 4. * mix(a.rgb * a.rgb, b * b, clamp(shed, 0., 1.));
}
`;function gn(t){return t.minFilter=t.magFilter=Ut,t.generateMipmaps=!1,t.needsUpdate=!0,{value:t}}const tr="./";async function Xe(t,u="auto"){const o=await fetch(tr+t,{priority:u});if(!o.ok)throw Error(t+" HTTP "+o.status);return o}function Rt(t){if(t.version!==1||!Number.isInteger(t.size)||t.size<1||t.grid.length!==3||!t.grid.every(u=>Number.isInteger(u)&&u>0)||!(t.step>0))throw Error("Wrong GI format")}async function It(t){const u=await(await Xe(t+"bake.json")).json();Rt(u);const[o,v,g]=await Promise.all(["lit","shed","sh"].map(async w=>new Uint8Array(await(await Xe(t+w+".bin")).arrayBuffer())));return{meta:u,lit:o,off:v,volume:g}}async function nr(t,u){if(!globalThis.DecompressionStream)return It(t);try{const v=(await Xe("fast/"+u+".pack")).body.pipeThrough(new DecompressionStream("gzip")),g=new Uint8Array(await new Response(v).arrayBuffer()),w=g.indexOf(10);if(w<1||w>4096)throw Error("Missing bake header");const h=JSON.parse(new TextDecoder().decode(g.subarray(0,w)));Rt(h);const a=w+1,e=h.size*h.size*4;if(g.length!==a+e*2+h.grid.reduce((P,O)=>P*O,24))throw Error("Invalid bake length");return{meta:h,lit:g.subarray(a,a+e),off:g.subarray(a+e,a+e*2),volume:g.subarray(a+e*2)}}catch(o){return console.warn("Retrying from original lightmaps.",o.message),It(t)}}function wn(t,u){const[o,v,g]=t.grid;if(u.length!==o*v*g*24)throw Error("Wrong probe count");const w=o*v*4,h=new Uint8Array(w),a=new Uint8Array(g*6),e=P=>P%6*g+Math.floor(P/6);for(let P=0;P<a.length;P++){if(a[P]||e(P)===P)continue;h.set(u.subarray(P*w,(P+1)*w));let O=P;for(;;){const z=e(O);if(a[O]=1,z===P)break;u.copyWithin(O*w,z*w,(z+1)*w),O=z}u.set(h,O*w)}return gn(new bo(u,o,v*6,g))}function or({meta:t,lit:u,off:o,volume:v}){const{size:g}=t;if(u.length!==g*g*4||o.length!==u.length)throw Error("Wrong lightmap size");const w=h=>gn(new un(h,g,g,xo,dn));return{fcLightmapLit:w(u),fcLightmapShed:w(o),fcProbeVolume:wn(t,v),fcProbeOrigin:{value:new se(...t.origin)},fcProbeSize:{value:new se(...t.grid)},fcProbeStep:{value:t.step}}}function rr(){let u=(v=>v.replace(/fc[A-Z]\w*/g,g=>"d"+g).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(tn)+tn.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
 vec3 districtGI(vec3 p,vec3 n,vec2 uv,float s){
   if(night>=.999)return moonDistrict(p,n,uv,s);
   vec3 a=sunDistrict(p,n,uv,s);
   if(night<.001)return a;
   return mix(a,moonDistrict(p,n,uv,s),night);
 }
 vec3 probeGI(vec3 p,vec3 n,float s){
   if(night>=.999)return moonProbe(p,n,s);
   vec3 a=sunProbe(p,n,s);
   if(night<.001)return a;
   return mix(a,moonProbe(p,n,s),night);
 }`;const o={};for(const v of["","d"])for(const g of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])o[v+"fc"+g]={value:null};return{glsl:u,uniforms:o}}async function bn(t=!1,u=()=>{}){const o=await Promise.all(["day","night"].map(async(w,h)=>{const a=h?"gi/night/":"gi/",e=await(t?It(a):nr(a,w)),P=or(e);return u(w),{path:a,meta:e.meta,uniforms:P}})),v={...o[0].uniforms,...Object.fromEntries(Object.entries(o[1].uniforms).map(([w,h])=>["d"+w,h]))};async function g(w){const h=o[w],a=h.meta;if(t||a.step<=.625)return;const e=await(await Xe(h.path+"bake.json","low")).json();if(Rt(e),e.step>=a.step||e.origin.join()!==a.origin.join()||e.grid.some((I,f)=>(I-1)*e.step!==(a.grid[f]-1)*a.step))return;const P=await(await Xe(h.path+"sh.bin","low")).arrayBuffer(),O=wn(e,new Uint8Array(P));return{prefix:w?"d":"",t:O.value,meta:e}}return{uniforms:v,meta:o[0].meta,refine:g}}function jt(t,u,o){const v=new yo(t,u,u,o);return v.wrapS=v.wrapT=Mo,v.magFilter=Ut,v.minFilter=pn,v.generateMipmaps=!0,v.anisotropy=4,v.needsUpdate=!0,{value:v}}function ar(t,u,o,v,g,w,h,a){const e=v-1,P=v*4,O=g*v/(510*w);let z=h*P;for(let I=h;I<a;I++){const f=I*P,n=(I-1&e)*P,c=(I+1&e)*P;for(let m=0;m<v;m++){const E=m*4+1,d=f+E,b=t[d];u[z++]=2*t[d-1]-b,u[z++]=2*t[d+1]-b,u[z++]=b;const l=(t[f+(m-1&e)*4+1]-t[f+(m+1&e)*4+1])*O,k=(t[n+E]-t[c+E])*O,i=127.5/Math.sqrt(1+l*l+k*k);o[z]=128+l*i,u[z++]=Math.trunc(128+k*i)}}}async function xn(t){if(typeof createImageBitmap!="function")return t;const u=await fetch(t);if(!u.ok)throw Error("Unable to load "+t);return u.blob()}async function yn(t){if(typeof t!="string")return createImageBitmap(t);const u=new Image;return u.src=t,await u.decode(),u}function Mn(t){t.close?t.close():t.removeAttribute("src")}async function Nt(t=()=>{}){const u=document.createElement("canvas");try{const g=["alb","nrm","arh"],w=await Promise.all(g.map(P=>xn("./fast/"+P+".webp"))),h=new Uint8Array(13*512*512*4),a=new Uint8Array(h.length);u.width=u.height=512;const e=u.getContext("2d",{willReadFrequently:!0});for(const[P,O]of g.entries()){const z=await yn(w[P]);try{if(z.width!==2048||z.height!==2048)throw Error("Material sheet size");for(let I=0;I<13;I++){e.drawImage(z,I%4*512,(I>>2)*512,512,512,0,0,512,512);const f=e.getImageData(0,0,512,512).data,n=I*512*512*4;if(P===1)for(let c=0;c<f.length;c+=4)h[n+c+3]=f[c],a[n+c+3]=f[c+1];else ir(P===0?h:a,f,n)}}finally{Mn(z)}t(O)}return{albedo:jt(h,512,13),packedMap:jt(a,512,13)}}catch(o){console.warn("Retrying with separate materials.",o.message);const v=await Et(512);for(const g of["alb","nrm","arh"])t(g);return v}finally{u.width=u.height=0}}function ir(t,u,o){for(let v=0;v<u.length;v+=4)t[o+v]=u[v],t[o+v+1]=u[v+1],t[o+v+2]=u[v+2]}const nn=t=>new Uint8Array(t.buffer,t.byteOffset,t.byteLength);async function Et(t,u,o){const v=await(await fetch("./textures/sets.json")).json(),g=!!(u&&(o!=null&&o.copyTextureToTexture)),w=document.createElement("canvas");w.width=w.height=t;const h=w.getContext("2d",{willReadFrequently:!0});async function a(c){const m=await yn(await xn(c));try{if(t===2048&&(m.width!==t||m.height!==t))throw Error("Invalid Ultra resolution: "+c);return h.drawImage(m,0,0,t,t),h.getImageData(0,0,t,t).data}finally{Mn(m)}}const e=g?new un(null,t,t):null,P=new se,O=v.length,z=t*t*4,I=()=>jt(g?null:new Uint8Array(z*O),t,O),f={packedMap:I(),albedo:I()};async function n(c,m,E){if(!g){c.image.data.set(m,E*z);return}await u(),e.image.data=nn(m),c.generateMipmaps=E===O-1,o.copyTextureToTexture(e,c,null,P.set(0,0,E)),e.image.data=null}try{if(g)for(const{value:E}of Object.values(f))E.source.dataReady=!1,await u(E);const c=t===2048,m=c?new Uint8ClampedArray(z):null;for(const[E,[d,,,b,l]]of v.entries()){const k=(c?"./hi/":"./textures/")+d+"-",i=c?["alb","relief"]:["alb","arh","nrm"],y=await Promise.allSettled(i.map(N=>a(k+N+".webp"))),F=y.find(N=>N.status==="rejected");if(F)throw F.reason;const L=nn(y[0].value),C=y[1].value;if(c){let N=performance.now();for(let x=0;x<t;x+=128)ar(C,m,L,t,b,l,x,x+128),g&&performance.now()-N>5&&(await u(),N=performance.now())}else{const N=y[2].value;for(let x=0;x<z;x+=4)L[x+3]=N[x],C[x+3]=N[x+1]}await n(f.packedMap.value,c?m:C,E),await n(f.albedo.value,L,E)}if(u&&!g)for(const{value:E}of Object.values(f))await u(E);return f}catch(c){for(const{value:m}of Object.values(f))m.dispose();throw c}finally{e&&(e.image.data=null,e.dispose()),w.width=w.height=0}}const Mt=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
uniform mat4 lightMatrix;
uniform vec3 sun, sunlight, eye, front;
uniform sampler2D shadow;
float hash21(vec2 v){vec3 q=fract(v.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise2(vec2 v){vec2 p=floor(v),u=fract(v);u=u*u*(3.-2.*u);return mix(mix(hash21(p),hash21(p+vec2(1,0)),u.x),mix(hash21(p+vec2(0,1)),hash21(p+1.),u.x),u.y);}
float grime(vec2 p){return .57*noise2(p)+.26*noise2(p*3.91)+.117*noise2(p*11.21)+.053*noise2(p*56.33);}
uniform vec2 feed;
float feeder(vec3 p){
 if(p.x>14.&&p.x<20.2&&abs(p.z)<15.)return p.y>4.?feed.y:feed.x;
 if(p.x<=-8.&&p.z>=28.&&p.y>3.95)return feed.y;
 return 1.;
}
vec3 shadowP(vec3 wp){return (lightMatrix*vec4(wp,1.)).xyz*.5+.5;}
// The cached depth atlas only covers one district. Never smear a border
// texel across the horizon in the fog, dust or flare passes.
float sunny(vec3 v){
 if(any(greaterThan(abs(v-.5),vec3(.5))))return 1.;
 return step(v.z-.000055,textureLod(shadow,v.xy,0.).x);
}
float rnd(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec2 turn(vec2 p){return mat2(-.73737,.67549,-.67549,-.73737)*p;}
float sunVisibility(vec3 wp,vec3 N){
 if(sunlight.r<=0.)return 0.;
 vec3 v=shadowP(wp+N*.008);
 if(any(greaterThan(abs(v-.5),vec3(.4999))))return 1.;
 // The sun camera spans 45.4 x 34.05 m and 82.9 m in depth. Keep the
 // kernel circular in metres, including on the low resolution atlas.
 const vec2 perMetre=1./vec2(45.4,34.05);
 const vec2 crossTap[5]=vec2[5](vec2(0.),vec2(1.,0.),vec2(-1.,0.),vec2(0.,1.),vec2(0.,-1.));
 vec2 texels=vec2(textureSize(shadow,0));
 vec2 search=perMetre*.025;
 float separation=0.,c=0.;
 for(int i=0;i<5;i++){
  float gap=v.z-textureLod(shadow,v.xy+search*crossTap[i],0.).r;
  if(gap>.000115){separation+=gap;c++;}
 }
 // Fully sunlit regions need no second depth search. A solar half-angle
 // of 0.00465 radians gives 4.65 mm of penumbra radius per metre of gap.
 if(c==0.)return 1.;
 float width=clamp(separation/c*(82.9*.00465),.0104,.067);
 vec2 radius=perMetre*width;
 // Anchor the filter pattern in the light, independent of camera motion.
 float offset=rnd(floor(v.xy*texels))*6.283;
 vec2 d=vec2(cos(offset),sin(offset));
 float s=0.,n=quality<.5?4.:quality>1.5?16.:9.;
 for(int i=0;i<16;i++){
  if(float(i)>=n)break;
  vec2 uv=v.xy+d*(radius*sqrt((float(i)+.5)/n));
  s+=step(v.z-.00015,textureLod(shadow,uv,0.).x);d=turn(d);
 }
 return s/n;
}
`,on=`const float INV_PI=.318309886;
// Unpolarised Fresnel at the air / water boundary, n = 1.333.
const float WATER_F0=.02037;
float grazing(float c){float k=clamp(1.-c,0.,1.);return k*k*k*k*k;}
float waterFresnel(float c){return mix(WATER_F0,1.,grazing(c));}
float ggxSmith(float nl,float nv,float nh,float a2){
 float k=nh*nh*(a2-1.)+1.;
 float D=a2*INV_PI/max(1.e-9,k*k);
 float V=.5/max(.0001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
 return D*V;
}
vec3 brdf(vec3 N,vec3 L,vec3 V,vec3 base,float metal,float rough,float film){
 float nl=dot(N,L),nv=dot(N,V);
 if(nl<=0.||nv<=0.)return vec3(0.);
 vec3 H=normalize(L+V);
 float nh=clamp(dot(N,H),0.,1.),lh=max(0.,dot(L,H));
 float a=rough*rough;
 // A dielectric of index 1.5 reflects less at its boundary with water
 // than with air. Conductors keep their coloured normal reflectance.
 float dielectric=mix(.04,.0035,film);
 vec3 F=mix(mix(vec3(dielectric),base,metal),vec3(1.),grazing(lh));
 vec3 lit=base*(1.-metal)*(1.-F)*INV_PI+ggxSmith(nl,nv,nh,a*a)*F;
 if(film<=0.)return nl*lit;
 float coatF=waterFresnel(lh)*film;
 float transmission=(1.-film*waterFresnel(nl))*(1.-film*waterFresnel(nv));
 return nl*(transmission*lit+coatF*ggxSmith(nl,nv,nh,.00014));
}
`,rn=`in vec4 tint,params;
out vec4 pigments,props; out vec3 wp,wn;
uniform float cupSwing;
void main(){
 wp=position;wn=normal;pigments=tint;props=params;
 // Negative family marks the compact gameplay streams. Moving meshes
 // and offline capture geometry already contain linear floats.
 if(params.w<0.){
   vec3 c=tint.rgb/255.;
   pigments.rgb=c*c*1.125;
   props.zw=vec2(params.z*.01,-params.w-1.);
 }
 if(params.x< -1.5){
   float angle=.37*cupSwing;
   mat2 R=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
   vec2 pivot=vec2(.8,-3.205);
   wp.yz=R*(wp.yz-pivot)+pivot;
   wn.yz=R*wn.yz;
   props.x=-1.;
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,an=`in vec4 pigments,props; in vec3 wp,wn;
uniform highp sampler2DArray albedo, packedMap;
uniform vec4 lampBounds[24];uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
uniform sampler2D mirror;
uniform mat4 reflectedView;uniform float reflectOn, splash, rain, shower;
uniform vec2 drift;
out vec4 color;
const float period[13]=float[13](3.,3.4,2.1,2.2,1.2,.65,1.5,.72,.65,1.,1.3,1.42,1.44);
// Each alpha pair stores the XY slopes of this projection. Transform those
// slopes into world space before weighting, so edges cannot mix axes.
void faceSample(vec2 uv,vec2 dx,vec2 dy,float id,float weight,
                inout vec3 A,inout vec3 orm,out vec2 slope){
 vec4 a=textureGrad(albedo,vec3(uv,id),dx,dy);
 vec4 b=textureGrad(packedMap,vec3(uv,id),dx,dy);
 A+=weight*a.rgb;orm+=weight*b.rgb;
 slope=weight*(2.*vec2(a.a,b.a)-1.);
}
vec3 reflection(vec3 p,vec2 offset,float blur,vec3 fallback){
 vec4 h=reflectedView*vec4(p,1.);
 if(h.w<=.001)return fallback;
 vec2 q=h.xy/h.w*.5+.5+offset;
 vec2 edge=min(q,1.-q);
 float coverage=smoothstep(0.,.032,min(edge.x,edge.y));
 vec3 s=textureLod(mirror,q,blur).rgb;
 return mix(fallback,min(s,vec3(29.)),coverage);
}
void main(){
 float id=floor(pigments.a+.5),met=props.z;
 vec3 N=normalize(wn)*(gl_FrontFacing?1.:-1.);
 vec3 V=normalize(cameraPosition-wp),n2=N*N;
 vec3 nw=n2*n2*n2*abs(N);nw/=nw.x+nw.y+nw.z;
 // Derivatives must be taken outside divergent control flow. The maps
 // already contain world-scale height normals, including the fine detail.
 float scale=1./period[int(id)];
 vec3 P=wp*scale,dx=dFdx(wp)*scale,dy=dFdy(wp)*scale;
 vec3 A=vec3(0.),orm=vec3(0.),grad=vec3(0.);
 vec2 slope;
 if(nw.x>.001){faceSample(P.zy,dx.zy,dy.zy,id,nw.x,A,orm,slope);grad.zy+=slope;}
 if(nw.y>.001){faceSample(P.xz,dx.xz,dy.xz,id,nw.y,A,orm,slope);grad.xz+=slope;}
 if(nw.z>.001){faceSample(P.xy,dx.xy,dy.xy,id,nw.z,A,orm,slope);grad.xy+=slope;}
 grad-=N*dot(grad,N);
 vec3 base=pow(A,vec3(2.2))*pigments.rgb;
 vec2 plane=vec2(wp.z*nw.x+wp.x*(nw.y+nw.z),wp.y*(1.-nw.y)+wp.z*nw.y);
 float noise=grime(plane*1.871);
 float floorY=max(0.,wp.y);
 float streak=grime(plane*vec2(18.,.73)+.73);
 float grimeMask=smoothstep(.42,.83,noise+.15*streak+.158*(1.-smoothstep(.01,1.8,floorY)));
 float occlusion=orm.r;
 float rough=orm.g;
 float ground=(1.-smoothstep(.001,.009,abs(wp.y)))*max(0.,N.y);
 float aged=float(id<6.5||id>10.5);
 float moss=aged*grimeMask*(1.-nw.y)*exp(-floorY*.99);
 float salt=aged*(1.-nw.y)*smoothstep(.64,.84,streak+.15*noise);
 float soot=0.;
 if(aged>0.&&floorY>3.)soot=smoothstep(.36,.82,grime(plane*.36))*smoothstep(3.,9.,floorY);
 base=mix(base,vec3(.26,.221,.17),salt*.32);
 base=mix(base,vec3(.043,.065,.027),moss*.73);
 base*=1.-.42*soot-.43*aged*grimeMask;
 if(ground>0.&&wp.x< -2.7){
  float bird=ground*(1.-smoothstep(-6.4,-2.7,wp.x))*smoothstep(.781,.846,grime(wp.xz*10.31)+.099*noise);
  base=mix(base,vec3(.52,.491,.391),bird);
 }
 if(id==1.&&ground>.05){
    vec2 seams=abs(fract(wp.xz*.33333)-.5)*3.;
    float joint=(1.-smoothstep(.002,.013,min(seams.x,seams.y)))*(.5+.5*noise);
    base*=1.-.79*joint;occlusion*=1.-.49*joint;
 }
 if(id==7.&&pigments.g>pigments.r*1.19){
    base*=.74+.68*noise2(floor(wp.xz*4.2));
 }
 float oxide=met*smoothstep(.49,.76,noise*.66+streak*.37);
 base=mix(base,vec3(.203,.056,.014),oxide*.76);
 met*=(1.-oxide)*(1.-aged*grimeMask*.68);rough=clamp(rough+.19*oxide+.12*grimeMask,.06,.91);
 float channel=0.,pool=0.;
 if(ground>0.&&wet>.01){
  float basin=grime(wp.xz*.43+3.18)*.75+.19*noise+.065*(1.-smoothstep(-6.,-3.,wp.x))+.06*orm.b;
  // Separate absorbed water from the dielectric film. Unpainted alloy and
  // PV glass retain their dry reflectance. Pools follow the local depressions.
  // Two channels run beside the stone kerbs. Silt and broken edges
  // retain a film longer than the cambered concrete between them.
  channel=1.-smoothstep(.055,.31,abs(abs(wp.x-17.165)-1.47)+.11*(noise-.5));
  channel*=1.-smoothstep(14.5,15.,abs(wp.z));
  basin+=.16*channel;
  pool=ground*smoothstep(.47,.57,basin+(wet-.78)*.31)*smoothstep(.01,.82,wet);
 }
 float absorb=id==10.||id==11.||id==5.?0.:(id<1.5||id==3.?.61:id==6.?.38:id==12.?.075:.19);
 float dryL=dot(base,vec3(.2126,.7152,.0722));
 float pores=absorb*(1.-met)*clamp(.68+.39*rough+.14*dryL,.68,1.);
 float exposed=step(14.35,wp.x)*step(wp.x,19.75)*step(abs(wp.z),15.);
 float moisture=clamp(wet*(ground*(.24+.24*exposed)+streak*.32*(1.-nw.y))+.72*pool,0.,1.);
 float film=clamp(wet*(.125*ground+.24*exposed*nw.y+streak*.22*(1.-nw.y))+.88*pool,0.,1.);
 if(wp.y>3.22&&wp.y<3.26&&wp.x>18.&&wp.z>20.5)film=max(film,shower);
 base*=1.-moisture*pores;
 rough=mix(rough,.085,film);
 vec3 n=normalize(N+(1.-pool)*grad*.77);

 float nl=max(0.,dot(N,sun));float vis=nl>0.&&sunlight.r>0.?sunVisibility(wp,N):0.;
 vec3 GI=districtGI(wp,N,props.xy,shed);
 vec3 lo=GI*base*(1.-met)*occlusion+GI*(.036+met*.55)*mix(vec3(1.),base,met)*(1.-.63*rough);
 if(sunlight.r>0.&&vis>0.)lo+=sunlight*vis*brdf(n,sun,V,base,met,rough,film);
 if(sunlight.r>0.&&id==7.&&pigments.g>pigments.r*1.19)lo+=base*sunlight*.42*sunVisibility(wp,-N)*max(.1,-dot(sun,N));
 float emit=props.w;
 if(emit>.5){
  float f=emit<1.5?5.*(1.-shed*.94)*flicker:emit<2.5?3.2*(1.-shed*.78):emit<3.5?3.+sin(time*14.)*.34:emit<4.5?1.+6.*pow(.5+.5*sin(time*2.1),5.):5.*(1.-shed*.78);
  if(wp.x>20.&&wp.x<28.2&&abs(wp.z)<5.)f*=mix(.04,1.+.23*sin(time*13.404+wp.x),night);
  if(wp.x>20.&&wp.z< -5.)f*=supply;
  lo+=pigments.rgb*f*feeder(wp);
 }
 if(wp.z< -11.9&&wp.z> -14.1&&wp.x<1.8&&wp.y<3.1&&id==12.)lo+=vec3(1.,.12,.018)*heat*.007;
 // Skip a whole group before doing per-light visibility and BRDF work.
 for(int g=0;g<24;g++){
  vec4 bb=lampBounds[g];
  if(any(lessThan(wp.xz,bb.xy))||any(greaterThan(wp.xz,bb.zw)))continue;
  for(int j=0;j<4;j++){
   int i=g*4+j;
   if(i>=lights)break;
   vec3 delta=practical[i].xyz-wp;float d2=dot(delta,delta);
   if(d2>54.||dot(delta,n)<=0.)continue;
   if(wp.z>15.&&practical[i].z>15.&&wp.x>15.45&&(wp.y-3.16)*(practical[i].y-3.16)<0.)continue;
   if((wp.x-8.)*(practical[i].x-8.)<0.&&abs(mod(wp.z+5.,10.)-5.)>1.78)continue;
   float s=1.-d2/54.;
   if((wp.x-20.)*(practical[i].x-20.)<0.&&abs(mod(wp.z+5.,10.)-5.)>1.8)continue;
   vec3 Li=power[i]*feeder(practical[i].xyz)*s*s/(d2+.064)*(1.-shed*practical[i].w)*mix(1.,flicker,practical[i].w);
   if(practical[i].x>20.&&practical[i].x<28.2&&abs(practical[i].z)<5.) Li*=mix(.12,1.0+.24*sin(13.404*time),night);
   if(practical[i].x>20.&&practical[i].z< -5.) Li*=supply;
   lo+=Li*brdf(n,normalize(delta),V,base,met,rough,film);
  }
 }
 if(lamp>.001){
  float beam=smoothstep(.824,.989,dot(front,-V));
  lo+=brdf(n,V,V,base,met,rough,film)*vec3(30.,34.,36.)*lamp*beam/(.28+dot(wp-eye,wp-eye));
 }
 if(ground>.1&&film>.001&&reflectOn>.5){
  vec2 r=vec2(0.);
  if(rain>.01&&((wp.x>14.&&wp.x<20.&&abs(wp.z)<15.)||wp.z< -24.)){
   vec2 cell=wp.xz*2.7;
   float seed=hash21(floor(cell));
   float cycle=13.*seed+time*(1.26+.91*seed);
   float age=fract(cycle);
   vec2 center=vec2(hash21(floor(cell)+floor(cycle)),hash21(floor(cell)-5.7-floor(cycle)));
   vec2 v=fract(cell)-.5-(center-.5)*.49;
   float rr=length(v),a=rr-age*.49;
   float rim=1.-smoothstep(.32,.5,max(abs(fract(cell.x)-.5),abs(fract(cell.y)-.5)));
   r+=rain*rim*.069*v*cos(a*63.)*exp(-169.*a*a)*(1.-age);
   r.x+=rain*channel*.005*sin(23.*wp.z+time*4.+noise*5.);
  }
  vec3 ref=reflection(wp,r+grad.xz*(.018*(1.-pool)+.004*rain*exposed),.35+rough*3.1+.42*rain*exposed,lo);
  float F=waterFresnel(dot(n,V));
  lo=mix(lo,ref,film*F*smoothstep(0.,.05,film));
  if(pool*vis>0.){
   vec2 dd=wp.xz-vec2(-2.,-1.3);
   float caustic=max(0.,sin(24.*dd.x+2.*sin(16.*dd.y+rain*sin(time*.45)))*cos(9.*dd.y+rain*sin(.53*time)));
   lo+=pool*vis*sunlight*.0044*pow(caustic,6.);
  }
 }
 #ifdef SHARD
 color=vec4(lo+vec3(.13,.22,.24)*GI,.13+.36*pow(1.-abs(dot(N,V)),2.)+.22*grimeMask);
 #else
 color=vec4(min(lo,vec3(120.)),1.);
 #endif
}
`,sr=`in vec2 vUv;out vec4 color;
uniform mat4 clipInv;
uniform sampler2D zBuffer;
uniform vec2 size;
uniform float fog;
vec3 unproject(vec2 uv,float z){vec4 w=clipInv*vec4(uv*2.-1.,z*2.-1.,1.);return w.xyz/w.w;}
void main(){
 vec3 P=unproject(vUv,texture(zBuffer,vUv).x);
 float dist=distance(P,eye);
 vec3 dir=(P-eye)/dist;
 float reach=min(38.,dist);
 float jitter=rnd(gl_FragCoord.xy);
 float n=quality<.5?19.:quality>1.5?56.:36.;
 float inc=reach/n;
 float g=.43;float phase=(1.-g*g)*.07958/pow(1.+g*g-2.*g*dot(dir,sun),1.5);
 vec3 baseFog=probeGI(eye+dir*min(reach*.44,5.),-dir,shed);
 float trans=1.;vec3 scatter=vec3(0.);
 vec3 stepP=dir*inc, pos=eye+stepP*jitter;
 vec3 sc=shadowP(pos), ds=(lightMatrix*vec4(stepP,0.)).xyz*.5;
 // Integrate uniform extinction exactly. At night, outside the club,
 // there is no solar shadow term and the probe radiance is constant.
 vec3 endP=eye+dir*reach;
 vec3 low=min(eye,endP),high=max(eye,endP);
 bool club=night>.01&&high.x>20.&&low.x<28.&&low.z<4.94&&high.z> -4.94&&low.y<3.25;
 bool uniformAir=low.z>= -8.&&(low.x>= -8.3||high.x< -8.3);
 vec3 ambient=baseFog*.47+vec3(.033,.058,.119);
 bool dark=sunlight.r==0.;
 if(fog>0.&&!club&&uniformAir){
  // The source integral is analytic except for occlusion. Evaluate
  // Beer-Lambert extinction once, then integrate the visibility samples
  // with the same front-to-back weights as the varying-density path.
  float depth=(eye.x< -8.3?.021:.011)*fog*reach;
  trans=exp(-depth);
  scatter=ambient*(1.-trans);
  if(!dark){
   float T=exp(-depth/n),weight=1.-T;
   float beam=0.;
   for(int i=0;i<56;i++){
    if(float(i)>=n)break;
    beam+=weight*sunny(sc);
    weight*=T;sc+=ds;
   }
   scatter+=beam*sunlight*(.009+.288*phase)*vec3(1.,.96,.87);
  }
 }else if(fog>0.)for(int i=0;i<56;i++){
  if(float(i)>=n)break;
  float haze=1.+1.9*smoothstep(8.,13.,-pos.z)*exp(-max(0.,pos.y)*.77);
  float density=(pos.x< -8.3?.021:.011)*haze*fog;
  float scatterWeight=1.-exp(-density*inc);
  float lit=dark?0.:sunny(sc);
  vec3 radiance=lit*sunlight*(.009+.288*phase)*vec3(1.,.96,.87)+ambient;
  if(night>.01&&abs(pos.z)<4.94&&pos.x>20.&&pos.x<28.&&pos.y<3.25){
    float h=3.25-pos.y;
    float k=clamp(floor((pos.x-21.05)/1.125+.5),0.,5.);
    for(int j=-1;j<=1;j+=2){
     float s=float(j);
     vec2 axis=vec2(21.051+k*1.127+h*.114*sin(time+s),s*2.344-h*(s*.69+.35*sin(time*.84+k*.92)));
     float radial=length(axis-pos.xz)/(.055+h*.103);
     radiance+=night*(1.-.72*shed)*exp(-radial*radial*1.9)*(j==1?vec3(51.,1.,9.):vec3(1.,19.,50.))*(.72+.18*sin(time*13.404));
    }
  }
  scatter+=radiance*trans*scatterWeight;trans*=1.-scatterWeight;
  sc+=ds;pos+=stepP;
 }
 // Horizon-weighted short-range occlusion. Derivatives in world metres.
 vec3 nrm=normalize(cross(dFdx(P),dFdy(P)));
 float obsc=0.,angle=jitter*6.283;
 vec2 axis=vec2(cos(angle),sin(angle));
 if(dist<30.&&quality>.1){
 for(int j=0;j<9;j++){
  vec2 q=clamp(vUv+axis*min(.086,(float(j)+1.)*.021/max(.2,dist))*vec2(size.y/size.x,1.),.001,.999);
  vec3 v=unproject(q,texture(zBuffer,q).r)-P;
  float d=length(v);
  obsc+=max(0.,dot(v,nrm)/max(d,.0001)-.093)*(1.-smoothstep(.05,.39,d));
  axis=turn(axis);
 }
 }
 color=vec4(scatter,trans*clamp(1.-.202*obsc,.31,1.));
}
`,cr=`in vec2 vUv;out vec4 color;
uniform sampler2D src,zBuffer,vol,meter,bloom;
uniform vec2 size,sunUV;uniform float flare,t,ev,speed,shutterMix,ldr,focus,edge,roll,hdr;
uniform mat4 previous,clipInv;
float rand(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 filmic(vec3 x){
 // Shoulder, linear segment and gentle toe. Reserve extended values on HDR.
 x=max(x,0.);
 vec3 m=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
 vec3 y=m+hdr*1.4*smoothstep(vec3(1.3),vec3(14.),x);
 float l=dot(y,vec3(.2126,.7152,.0722));
 return mix(vec3(l),y,.95);
}
void main(){
 vec2 p=(vUv-.5)*2.;float r2=dot(p,p);
 vec2 uv=.5+.5*p*(1.+.051*r2)/1.108;
 uv.x+=roll*p.y*.004;
 vec3 x=texture(src,uv).rgb;
 float z=texture(zBuffer,uv).r;
 vec4 w=clipInv*vec4(uv*2.-1.,z*2.-1.,1.);
 vec4 pr=previous*w;
 // One shutter interval independent of frame rate. Reject history behind
 // the camera and limit blur by length, without changing its direction.
 vec2 move=pr.w>0.0001?(uv-.5-.5*pr.xy/pr.w)*shutterMix:vec2(0.);
 move*=speed*min(1.,.009/max(.00001,length(move)));
 float defocus=clamp(abs(1./focus-w.w)*.00073-.00029,0.,.0014);
 vec2 ca=.00022*p*r2*edge;
 vec2 pixel=1./size;
 vec2 tap=pixel*.21+vec2(defocus);
 vec3 a=texture(src,uv+ca+tap+move*.53).rgb,b=texture(src,uv-ca-tap-move*.36).rgb;
 vec3 c=texture(src,uv+vec2(tap.x,-tap.y)+move*.24).rgb,d=texture(src,uv-vec2(tap.x,-tap.y)-move*.6).rgb;
 x=.28*x+.18*(c+d)+vec3(.32,.18,.04)*a+vec3(.04,.18,.32)*b;
 vec4 f=texture(vol,uv)*.25;vec2 vx=1./vec2(textureSize(vol,0));
 for(int i=0;i<8;i++){float a1=float(i)*.785398;
 f+=texture(vol,uv+vec2(cos(a1),sin(a1))*vx*1.34)*.09375;}
 x=x*f.a+f.rgb;
 vec3 glow=textureLod(bloom,uv,1.4).rgb*.046+textureLod(bloom,uv,3.4).rgb*.072+textureLod(bloom,uv,5.).rgb*.069;
 vec3 streak=vec3(0.);
 for(int i=-3;i<=3;i++)streak+=textureLod(bloom,uv+vec2(.009*float(i),0.),1.).rgb*(.033-.008*float(abs(i)));
 float dirt=textureLod(bloom,uv,6.).g;float scratch=rand(floor(uv*vec2(278.,193.))); float smear=grime(uv*65.);
 x+=glow+streak*.31+glow*(.21*pow(scratch,12.)+.96*smoothstep(.63,.92,smear))*edge;
 vec2 ds=(uv-sunUV)*vec2(size.x/size.y,1.);
 float ray=pow(abs(cos(5.*atan(ds.y,ds.x))),31.);
 if(flare>0.)x+=sunny(shadowP(eye))*flare*vec3(1.,.693,.32)*(.058+.075*ray)/(length(ds)+.019);
 x*=texture(meter,vec2(.5)).x*exp2(ev)*(1.-edge*.42*smoothstep(.45,2.2,r2));
 // Cooled shadow response, warm exposure rolloff; no pre-lit textures.
 x+=vec3(.0013,.0022,.0042);
 vec3 col=filmic(x);
 col=pow(max(col,vec3(0.)),vec3(1./2.2));
 col+=(rand(gl_FragCoord.xy+fract(t)*263.)-.5)*.023*edge;
 col*=1.-0.56*edge*smoothstep(1.1,1.67,pow(abs(p.x),13.)+pow(abs(p.y),13.));
 color=vec4(col/mix(1.,1.52,hdr),1.);
}
`,V=t=>({value:t}),Pe=(...t)=>new se(...t),qe=(t=1,u=1,o=!1,v=!1)=>new Tt(t,u,{depthBuffer:o,depthTexture:o?new mn(t,u,hn):null,type:To,generateMipmaps:v,minFilter:v?pn:Ut}),lr="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",he=(t,u,o=lr,v={})=>new Ke({glslVersion:So,vertexShader:o,fragmentShader:u,uniforms:t,depthWrite:!1,depthTest:!1,...v});function fr(t,u){return Promise.all([bn(t.capture,u),t.capture?Et([512,1024,2048][t.tier]):Nt(u)]).catch(o=>({error:o}))}async function Mr(t,u,o,v=fr(o),g=()=>{},w=async()=>{}){const h=new ro({canvas:t,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!h.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const a=new Kt(64,1,.039,155),e=new it,P=new it,O=new Xt(-1,1,1,-1,0,1),z=new Xt(-22.7,22.7,17.025,-17.025,.1,83),I={format:Po,type:zo};function f(){if(o.capture)return!1;const U=h.getContext(),B=new Tt(4,4,{...I,depthBuffer:!1});try{return h.setRenderTarget(B),U.checkFramebufferStatus(U.FRAMEBUFFER)===U.FRAMEBUFFER_COMPLETE}finally{h.setRenderTarget(null),B.dispose()}}const n=f();function c(U,B){const H=qe(1,1,U,B);return n&&Object.assign(H.texture,I),H}const m=c(!0,!1),E=c(!0,!0),d=new Tt(1,1,{format:ko,type:dn,depthTexture:new mn(1,1,hn)}),b=qe(),l=c(!1,!0),k=qe(64,64,!1,!0);let i=qe(),y=qe(),F=new Ne,L=!0,C=0,N=!0;const x=rr(),G={albedo:V(null),packedMap:V(null)};let D=Pe(...io).normalize(),_=new Ne,$=new Ne,te=new Ne;const p={feed:V(new bt(1,1)),cupSwing:V(0),...x.uniforms,...G,rain:V(0),shower:V(0),rotor:V(0),night:V(0),supply:V(1),time:V(0),shed:V(0),heat:V(0),wet:V(.78),flicker:V(1),quality:V(o.tier),lamp:V(0),fog:V(1),eye:V(a.position),front:V(Pe()),sun:V(D),sunlight:V(Pe(10.6,7.27,4.02)),shadow:V(d.depthTexture),lightMatrix:V(_),lampBounds:V(null),practical:V([]),power:V([]),lights:V(0),splash:V(0),mirror:V(null),reflectOn:V(0),reflectedView:V(te),clipInv:V($),size:V(new bt),zBuffer:V(m.depthTexture),src:V(m.texture),vol:V(b.texture),meter:V(null),bloom:V(l.texture),ev:V(0),previous:V(F),t:V(0),speed:V(0),shutterMix:V(0),focus:V(6),edge:V(1),roll:V(0),hdr:V(0),flare:V(0),sunUV:V(new bt)},K=Mt+`
`+x.glsl+`
`,J=he(p,K+on+an,rn,{depthWrite:!0,depthTest:!0,side:lt}),ne=he(p,`#define SHARD
`+K+on+an,rn,{transparent:!0,side:lt,depthTest:!0,forceSinglePass:!0}),A=new de(new fn(128,32,16),he(p,`in vec3 ray;uniform float night;uniform vec3 sun,sunlight;out vec4 color;void main(){
 vec3 v=normalize(ray);float c=dot(v,sun);float horizon=exp(-6.*abs(v.y));
 vec3 sky=mix(vec3(.57,1.12,1.93),vec3(3.95,3.03,2.17),horizon);
 // Same source extinction as the surfaces, haze and flare.
 vec3 disk=sunlight*(.15/(1.014-c)+63.*smoothstep(.999982,.999992,c))/10.6;
 color=vec4(mix(sky,vec3(.013,.022,.062)*(1.+horizon),night)+disk,1.);}`,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:Io,depthTest:!0}));A.renderOrder=4,e.add(A);let j=194;const S=()=>(j=Math.imul(1664525,j)+1013904223>>>0)/4294967296,M=new kt,r=[];for(let U=0;U<5900;U++)r.push(S()*21-7.8,S()*8,S()*29-14.5);M.setAttribute("position",new zt(r,3));const s=new sn(M,he(p,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",Mt.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:Pt}));e.add(s);const T=he({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:lt,colorWrite:!1}),R=he(p,K+sr),q=new de(new ut(2,2),R);q.frustumCulled=!1,P.add(q);function fe(U,B){q.material=U,h.setRenderTarget(B),h.render(P,O)}const xe=he({src:p.src},`in vec2 vUv; uniform sampler2D src;out vec4 outC;
 void main(){vec3 x=min(texture(src,vUv).rgb,vec3(8.));outC=vec4(max(x-.825,0.),1.);}`),pe=he({src:p.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),ye=he({avg:V(k.texture),old:V(null),dt:V(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),Ct=he(p,Mt+cr),ue=new Kt,dt=new Qt(Pe(0,1,0),-.009),kn=p.size.value,Lt=new it;for(const U of[J,ne,R,xe,pe,ye,T])Lt.add(new de(q.geometry,U));const Ot=new it;Ot.add(new de(q.geometry,Ct)),h.setRenderTarget(m);const zn=h.compileAsync(Lt,O);h.setRenderTarget(null);const Pn=h.compileAsync(Ot,O),me=typeof u=="function"?await u():u,Ze=Eo(me);p.practical.value=Ze.positions,p.power.value=Ze.power,p.lampBounds.value=Ze.bounds,p.lights.value=me.lights.length;const Tn=qo(e,J),Sn=Ko(e,J),In=Zo(e,J);function Ft(U){for(const B of[U.index,...Object.values(U.attributes)])B.onUpload(function(){this.array=null})}function Je(U){var B;return!o.capture&&((B=U==null?void 0:U.image)!=null&&B.data)&&(U.onUpdate=H=>{H.image.data=null}),U}const Re=[];for(let[U,B]of me.draws??De(me)){me.draws&&Ft(B);let H=new de(B,U==="glass"?ne:J);H.name=U,H.frustumCulled=!!me.draws,H.renderOrder=U==="glass"?2:U==="out"?1:0,e.add(H),Re.push(H)}me.parts.length=0,g("mesh"),await w();const pt=Vo(e,p,he,S);let ve,Ae=null;async function jn(U){let B=performance.now();Ae=new Be,e.add(Ae),ve=Go(U,o);for(let[H,Z,ee,re,ce=0,ae=0,rt=0]of me.labels){performance.now()-B>25&&(await w(),B=performance.now());const at=he({...p,luminous:V(/^(nine-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(H)?2.2:0),print:V(null)},K+`uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;out vec4 c;
   void main(){
    vec4 p=texture(print,tc); if(p.a<.025)discard;
    vec3 N=normalize(wn);vec3 l=probeGI(wp,N,shed)+.3183*sunlight*sunVisibility(wp,N)*max(0.,dot(N,sun));
    float beam=smoothstep(.824,.989,dot(front,normalize(wp-eye)));l+=lamp*beam*vec3(10.,11.,12.)/(.28+dot(wp-eye,wp-eye));
    l+=vec3(.16,.156,.141)/(1.+.23*distance(wp,eye));
    c=vec4(pow(p.rgb,vec3(2.2))*(l+luminous*feeder(wp)*(1.-.32*shed)),p.a);
   }`,"out vec3 wp,wn;out vec2 tc;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let Ie=new de(new ut(ee,re),at);Ie.position.set(...Z),Ie.rotation.set(rt,ce,ae),Ie.renderOrder=1,Ae.add(Ie),ve.bind(Ie,H,Z[1]>3.2)}g("print"),await Bt()}let Nn;function Bt(){return Nn??(Nn=An())}async function An(){const U=await v;if(v=null,U.error)throw U.error;const[B,H]=U;Dt(B,H),await Kn,g("gpu"),await w()}function Dt(U,B){for(const[H,Z]of Object.entries({...U.uniforms,...B}))p[H].value=Je(Z.value);x.refine=U.refine,x.meta=U.meta}let Se=0,Ee=o.capture?o.tier:0,et=!1,tt=0,Ce=!1;const mt=new Set;function Un(U){if(o.capture||!x.refine||mt.has(U))return;mt.add(U);const B=ze;x.refine(U).then(H=>{if(!H||B!==ze)return;const{prefix:Z,t:ee,meta:re}=H,ce=p[Z+"fcProbeVolume"];ce.value.dispose(),ce.value=Je(ee),p[Z+"fcProbeSize"].value.set(...re.grid),p[Z+"fcProbeStep"].value=re.step}).catch(H=>{console.warn("Using compact lighting.",H.message)})}function Rn(){o.capture||!o.body||(o.tier&&Un(o.night>=.5?1:0),Ee!==o.tier&&!Ce&&ht(o.tier).catch(U=>{U.name!=="AbortError"&&(console.warn("Keeping current materials.",U.message),o.tier=Ee,Le())}))}async function ht(U,B=!1){const H=++Se;Ce=!0;try{await En(U,H,ze,B)}finally{H===Se&&(Ce=!1)}}async function En(U,B,H,Z){if(Oe)throw Error("Restoring graphics");if(U===Ee){!Z&&o.tier!==U&&(o.tier=U,Le());return}const ee=()=>{if(H!==ze||B!==Se)throw new DOMException("Detail selection changed","AbortError")},re=async ae=>{ee(),ae&&h.initTexture(Je(ae)),await w(),ee()},ce=U===0?await Nt():await Et([512,1024,2048][U],re,h);if(H!==ze||B!==Se){Object.values(ce).forEach(ae=>ae.value.dispose());return}for(const ae of Object.keys(ce))p[ae].value.dispose(),p[ae].value=Je(ce[ae].value);Ee=U,!Z&&o.tier!==U&&(o.tier=U,Le())}const Gt=Ro(),Cn=oo();let nt=1,ot=!1;function Le(U=!1){U!==!0&&(Gt.reset(),nt=1);const B=Math.max(1,t.clientWidth),H=Math.max(1,t.clientHeight),[Z,ee]=to(B,H,devicePixelRatio,o.tier,nt,o.capture,o.adaptive);kn.set(Z,ee),a.aspect=B/H,a.fov=jo.radToDeg(2*Math.atan(1.196/Math.max(1.12,a.aspect))),a.updateProjectionMatrix(),(t.width!==Z||t.height!==ee)&&h.setSize(Z,ee,!1),m.setSize(Z,ee);const re=[.33,.485,.705][o.tier],ce=o.capture?re:[.32,.43,.54][o.tier];E.setSize(Math.ceil(Z*re),Math.ceil(ee*re)),b.setSize(Math.ceil(Z*ce),Math.ceil(ee*ce)),l.setSize(Math.ceil(Z/3),Math.ceil(ee/3));const ae=o.capture?4096:[2048,3072,4096][o.tier];d.setSize(ae,ae*.75),U?p.reflectOn.value=0:(N=!0,L=!0)}const Ln=er(e,J);_o(e,p);const Vt=Uo(e,p,K,!!me.draws&&!o.capture),vt=e.getObjectByName("Shift workers"),On=Jo(vt,J);function Fn(){vt.visible=pt.group.visible=!1;const U=ot?Pe(-45,6,36):Pe(7,4,0);z.position.copy(U).addScaledVector(D,40),z.lookAt(U),z.updateMatrixWorld(),_.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),s.visible=A.visible=!1,Ae&&(Ae.visible=!1),e.overrideMaterial=T,Re.forEach(B=>B.visible=B.name!=="glass"),h.setRenderTarget(d),h.render(e,z),e.overrideMaterial=null,Re.forEach(B=>B.visible=!0),s.visible=A.visible=!0,Ae&&(Ae.visible=!0),N=!1,pt.group.visible=!0}const gt=new $t,Bn=new $t,Dn=new Ne,Gn=Pe();function Ht(U,B){const H=B?Bn.setFromProjectionMatrix(te):gt;for(const Z of Re){const ee=Z.geometry.boundingBox;Z.visible=!(B&&(Z.name==="glass"||Z.name==="detail"))&&(!me.draws||!ee||(ee.max.x>-30||U.position.x<-17||ee.min.z<26)&&H.intersectsBox(ee))}}const wt=Pe(),Vn=Pe(),Hn=new Qt,ke=new Zt,Wt=new Zt;function Wn(){ue.copy(a),ue.position.y=-2*dt.constant-a.position.y,a.getWorldDirection(wt),wt.y*=-1,ue.up.set(0,1,0).applyQuaternion(a.quaternion),ue.up.y*=-1,ue.lookAt(Vn.copy(ue.position).add(wt)),ue.updateMatrixWorld();const U=Hn.copy(dt).applyMatrix4(ue.matrixWorldInverse);ke.set(U.normal.x,U.normal.y,U.normal.z,U.constant);const B=ue.projectionMatrix.elements;Wt.set((Math.sign(ke.x)+B[8])/B[0],(Math.sign(ke.y)+B[9])/B[5],-1,(1+B[10])/B[14]),ke.multiplyScalar(2/ke.dot(Wt)),B[2]=ke.x,B[6]=ke.y,B[10]=ke.z+1,B[14]=ke.w,te.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),p.mirror.value=null,p.reflectOn.value=0,s.visible=!1,Ht(ue,!0),h.setRenderTarget(E),h.render(e,ue),s.visible=!0,p.mirror.value=E.texture,p.reflectOn.value=1}let ze=0,Oe=!1;me.draws&&(t.addEventListener("webglcontextlost",U=>{U.preventDefault(),ze++,Oe=!0,Se++,Ce=!1,clearTimeout(tt)}),t.addEventListener("webglcontextrestored",async()=>{const U=ze;try{const[B,H,Z]=await Promise.all([so(w,203909,!0),bn(!1),Nt()]);if(U!==ze)return;B.draws.forEach(([,ee],re)=>{Ft(ee),Re[re].geometry=ee}),Vt.restore(),me.draws=B.draws,Dt(H,Z),Ee=Se=0,mt.clear(),L=N=!0,Oe=!1}catch(B){if(U!==ze)return;console.error("Graphics recovery failed",B);const H=document.getElementById("fail");H&&(H.hidden=!1,H.textContent="Graphics unavailable. Reload to reconnect.")}}));function qn(){if(!Oe){et=!0,Se++,Ce=!1,clearTimeout(tt),Ee>0&&(tt=setTimeout(()=>{et&&!Oe&&ht(0,!0).catch(U=>{U.name!=="AbortError"&&console.warn("Could not park materials.",U.message)})},3e3)),p.mirror.value=null,p.reflectOn.value=0,ve==null||ve.trim(!0);for(const U of[m,E,d,b,l,k,i,y])U.dispose();L=N=!0}}function _n(U,B,H){var qt,_t,Yt;if(Oe)return;et&&(et=!1,clearTimeout(tt),Se++,Ce=!1),C>=3&&Rn();const Z=Gt.step(o.pacingDt??B,!o.capture&&!!o.adaptive);Z!==nt&&(nt=Z,Le(!0));const ee=a.position.x<(ot?-22:-24)&&a.position.z>23;ee!==ot&&(ot=ee,N=!0);const re=p.feed.value,ce=L?1:1-Math.exp(-B*9);re.x+=((((qt=H.served)==null?void 0:qt.B)===!1?.035:1)-re.x)*ce,re.y+=((((_t=H.served)==null?void 0:_t.C)===!1?.025:1)-re.y)*ce,Ze.update(a.position,H,B,L),Ln(a.position),a.updateMatrixWorld(),a.getWorldDirection(p.front.value),$.multiplyMatrices(a.matrixWorld,a.projectionMatrixInverse),L&&F.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),p.night.value=o.night??0,p.supply.value=o.supply??1,ve==null||ve.begin(C,U,{state:H,copies:o.copies,licensed:o.licensed,posted:o.posted,cargo:o.cargo,lease:o.lease,exportMW:o.exportMW,arrayMW:o.arrayMW,punk:o.punk,net:o.net,rack:p.supply.value,night:p.night.value,fab:o.fab||{},supply:p.supply.value}),p.rain.value=o.rain||0,p.shower.value=+!!o.shower,pt.update(),p.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-p.night.value)*(1-.83*(o.cloud||0))),p.rotor.value=Cn.step(p.supply.value,B),p.shutterMix.value=L?0:no(B),p.time.value=p.t.value=U,p.heat.value=Math.max(0,(H.temp-90)/60),p.shed.value+=((o.dark??H.dark)-p.shed.value)*(L?1:1-Math.exp(-B*2.4)),p.flicker.value=.981+.017*Math.sin(47*U)-.25*Math.pow(.5+.5*Math.sin(16.32*U),23)*p.shed.value,p.lamp.value=o.lamp&&!a.userData.monitor?1:0,p.wet.value=Math.min(1,o.wet*(1-.985*(o.summer||0))+p.rain.value),p.ev.value=o.ev+(a.userData.monitorEV||0)+.17*(o.summer||0),p.fog.value=o.fog+.71*p.rain.value,p.quality.value=o.tier,p.speed.value=o.motion??.5,p.focus.value=o.focus||6,p.edge.value=o.lens?1:0,p.splash.value=Math.max(0,1-Math.abs(U%23-8)*.5);const ae=o.sunset||0;Math.abs(D.y-(.41-ae*.115)/Math.hypot(.84,.41-ae*.115,.32))>.0018&&(D.set(-.84,.41-ae*.115,-.32).normalize(),N=!0),Sn(U),In(U,o),Tn((Yt=o.body)==null?void 0:Yt.doors)&&(N=!0),N&&Fn(),vt.visible=!0,On(o.body),gt.setFromProjectionMatrix(Dn.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));const rt=o.reflect&&p.wet.value>.015&&a.position.y>=0&&a.position.y<5.6&&!(a.position.z>15&&a.position.y>3.2),at=rt&&(L||!p.reflectOn.value||C%vn(o.tier)===0);Vt(o.body??null,!!o.third||!!a.userData.monitor,U,p.night.value,o.capture?null:gt.planes,at?-dt.constant:null);const Ie=Gn.copy(a.position).addScaledVector(D,50).project(a);p.sunUV.value.set(.5+.5*Ie.x,.5+.5*Ie.y),p.flare.value=a.position.x<7.8&&p.front.value.dot(D)>.48?.087*p.sunlight.value.x/10.6:0,!o.reflect&&p.mirror.value&&(p.mirror.value=null,p.reflectOn.value=0,E.dispose()),at?Wn():rt||(p.reflectOn.value=0),Ht(a,!1),h.setRenderTarget(m),h.render(e,a),fe(R,b),fe(xe,l),fe(pe,k),ye.uniforms.old.value=i.texture,ye.uniforms.dt.value=L?12:B,fe(ye,y),p.meter.value=y.texture,[y,i]=[i,y],fe(Ct,null),ve==null||ve.trim(),F.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),L=!1,C++}Le(),h.setRenderTarget(m);const Yn=h.compileAsync(e,a);h.setRenderTarget(null);const Kn=Promise.all([Yn,zn,Pn]);return o.capture&&await Bt(),await w(),{cam:a,renderer:h,render:_n,resize:Le,quality:ht,park:qn,get gi(){return x.meta},addDecals:jn,uniforms:p,resetMeter(){L=!0},triangles:Re.reduce((U,B)=>U+B.geometry.index.count/3,0)}}export{Mr as engine,fr as preload};
