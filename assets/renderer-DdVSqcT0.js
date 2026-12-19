import{W as kn}from"./webgl-CMJw75Lj.js";import{batches as Re,recipes as zn,SUN as Pn,generateStaged as Sn}from"./build-BgihyBOy.js";import{t as Tn,c as In}from"./club-BBQU8ep_.js";import{l as Nn,c as jn,f as An,p as Un,t as Cn,g as Rn}from"./index-BRpmlyYC.js";import{V as le,c7 as Ln,c8 as Ce,al as dt,c9 as pt,ca as Ht,bs as mt,cb as En,cc as qe,cd as xt,an as ue,bC as Ye,ce as Xe,cf as Gn,av as et,cg as On,ak as We,D as Ze,ch as Dn,M as je,bE as Vn,ci as Ft,cj as Bt,ck as qt,cl as Hn,cm as Fn,b_ as Bn,cn as qn,i as Wn,U as Wt,a3 as yt,bw as _n,a1 as Yn,L as _t,P as Ct,co as Qe,bJ as Rt,b as Yt,n as Xt,aE as Xn,m as Kt,g as Lt,af as Kn,a as $e,H as Qn,bO as $n,B as Zn,c6 as Jn}from"./geometry-DriA1h8x.js";import{r as Et,a as eo}from"./rail-COzuhD88.js";import{equipment as to}from"./wearables-CkDxevqW.js";import{h as no}from"./humans-C8NaFRoX.js";import"./reserve-Zeej8CwR.js";import"./BufferGeometryUtils-D-sLLltP.js";import"./library-BbrkKUOs.js";function oo(r){const v=document.createElement("canvas");v.width=640,v.height=252;const o=v.getContext("2d");let f;function g(b,{state:p}={}){var w;const n=r.startsWith("run-copper"),e=r==="run-spur"||r==="run-back",U=p!=null&&p.relays?Nn(p):"house",R=r.slice(-1),m=e||(n?(w=p==null?void 0:p.relays)==null?void 0:w.has(R):!!U),d=e?"NHÀ TRỰC":n?"H-3   /   "+R:"H-3   ·   "+jn[U].toUpperCase(),i=e?"BANK  1    /    CONTROL":n?m?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":p!=null&&p.answered?"MẸ NGHE RỒI":m?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(f===d+i)return!1;f=d+i;const a=m?"#72ffe5":"#ff965b";o.fillStyle="#071c21",o.fillRect(0,0,640,252),o.lineWidth=6,o.strokeStyle=a,o.strokeRect(10,10,620,232);function k(E,j,P,l,y,c){o.fillStyle=y,o.font="bold "+P+"px Arial",o.textAlign="center",o.fillText(l,E,j,c)}return e&&k(100,167,122,r==="run-back"?"→":"←",a,136),k(e?390:320,125,e?83:76,d,"#f5f4d9",e?432:562),k(e?390:320,201,44,i,a,e?425:558),!0}return g(),{canvas:v,update:g}}const{sin:$,cos:se,PI:Je,abs:Ve,floor:ge}=Math,ve=Je*2,ke=r=>Math.min(1,Math.max(0,Number.isFinite(r)?r:0)),Ue=r=>String(ge(r)).padStart(2,"0"),he="#08151c",X="#8af4cf",xe="#65caff",ce="#fa537d",Z="#ffc266",W="#f3ebd6",ae="#87abb1",lt=["laser","mill","print","repair","matter"],ro=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function ao(r){if(/^run-(spur|back|voice|copper[ABC])$/.test(r))return oo(r);const v=/^run-([0-9]|1[0-5])$/.exec(r),o=r.startsWith("link-neon-m"),f=r==="club-screenOS",g=r==="club-screenFlow",b=r.startsWith("fab-")?lt.indexOf(r.slice(4)):-1;if(!o&&!v&&!f&&!g&&b<0)return null;const p=v?Number(v[1]):-1,n=document.createElement("canvas"),e=n.getContext("2d",{alpha:!1}),U=640,R=b>=0?400:g?698:f?364:350;n.width=f?960:U,n.height=f?546:R,e.scale(n.width/U,n.height/R);const m="ui-monospace,Menlo,Consolas,monospace",d="Arial, sans-serif",i=(N,S,I,h,t)=>{e.fillStyle=N,e.fillRect(S,I,h,t)};function a(N,S,I,h,t=15,s=640,z="left",A=m){e.font="bold "+t+"px "+A,e.fillStyle=N,e.textAlign=z,e.fillText(S,I,h,s)}function k(N,S,I,h,t=0){e.beginPath(),e.arc(S,I,h,0,ve),t?(e.strokeStyle=N,e.lineWidth=t,e.stroke()):(e.fillStyle=N,e.fill())}function w(N,S,I=0){e.beginPath();for(const[h,t]of S)e.lineTo(h,t);I?(e.lineWidth=I,e.strokeStyle=N,e.stroke()):(e.fillStyle=N,e.fill())}const E=(N,S,I,h)=>w(N,Array.from({length:I+1},(t,s)=>h(s/I,s)),S),j=(N,S,I,h,t,s,z)=>E(N,2,48,A=>[S+h*se(s+(z-s)*A),I+t*$(s+(z-s)*A)]);function P(N,S,I,h){const t=e.createLinearGradient(0,I,0,I+h);t.addColorStop(0,N),t.addColorStop(1,S),i(t,0,I,U,h)}function l(N,S,I,h,t=23){for(let s=0;s<I;s+=t)i("#d1ffff19",N+s,S,1,h);for(let s=0;s<h;s+=t)i("#d1ffff19",N,S+s,I,1)}function y(N,S,I,h,t,s=7){i("#97b9cc36",S,I,h,s),i(N,S,I,h*ke(t),s)}function c(N,S,I="MÁY  "+Ue(9+p%8)){i("#14232c",0,0,U,38),i(S,0,37,U,2),w(S,[[13,19],[24,8],[35,19],[24,30]]),w(he,[[20,19],[24,15],[28,19],[24,23]]),a(W,N,46,26,18,381),a(S,I,622,25,15,186,"right")}function x(N,S,I,h,t,s,z){E(N,2.3,82,A=>[S+A*h,I+t*(1-ke(z*(.75+.13*$(15*A+s)+.1*se(33*A+s)+.11*$(57*A+2*s))))])}function T(N,S){const I=ge(131+8*se(N*.71)+5*$(N*1.76));if(S){c("BẾN ĐUA    /    VÒNG 03",Z,"TÂN PHÚ TRUNG"),a(Z,"01",24,125,70),a(W,"LỤC BÌNH",120,98,28,180,"left",d),a(ae,"CỰ LY   1.8 km",122,127,16);for(let s=0;s<4;s++){const z=180+s*41;a(ae,Ue(s+2),24,z,20),a(W,["HỒNG","MÈO MƯA","QUÂN","BẮC"][s],73,z,19),a(Z,"+"+(1.2+s*2.8+.28*$(N+s)).toFixed(2),243,z,18),i("#29515a",22,z+9,268,1)}const t=s=>[463+106*$(ve*s)+26*$(3*ve*s+.31),173+93*se(ve*s)+31*$(ve*2*s)];E("#274358",18,86,t),E(xe,2,86,t);for(let s=4;s>=0;s--)k(s?ce:Z,...t((N*.043-s*.048)%1),s?5:9);a(Z,I+"  km/h",465,328,25,190,"center");return}P("#2a175a","#ff9165",0,174),k("#ffe384",345,131,86);for(let t=0;t<13;t++)i("#f05d68",254,76+t*8,184,1+t*.22);for(let t=0;t<49;t++){const s=12+Ve($(t*1.57+.2)*$(t*23))*117*Math.min(1,Ve(t-25)/17);i("#271333",t*13,174-s,14,s),i("#784894",t*13,177-s,2,s);for(let z=0;z<s/9-1;z++)i(z%4?Z:ce,4+13*t,172-s+z*9,4,2)}P("#8f3363","#180f3e",173,179);for(let t=-12;t<=12;t++)w("#e68eff68",[[320+t*9,174],[320+t*78,350]],1);for(let t=0;t<13;t++){const s=(t+N*4)%13/13;i("#f5749d",0,174+176*s*s,640,1+s);for(const z of[-1,1])i(xe,320+z*(21+290*s*s),172+176*s*s,3+8*s,1+4*s)}const h=315+107*$(N*.68);for(let t of[-1,1])w("#71eff4aa",[[h+22*t,271],[h+77*t,350],[h+159*t,350]]),w(he,[[h,208],[h+53*t,277],[h+43*t,302],[h,309]]),w(ce,[[h,218],[h+48*t,275],[h+26*t,279]]),i(Z,h+(t<0?-42:18),284,24,7);a(W,"BẾN ĐUA",18,41,28,206,"left",d),a(W,"01 / 05",621,41,24,185,"right"),a(W,I+" km/h",618,328,24,195,"right")}function F(N,S){if(S){c("CORTEX    /    VOICE",X,"NHÀ    •    H-3"),l(20,64,600,181);for(let I=0;I<130;I++){const h=I/130,s=5+(.12+.48*$(10*h)**2+.37*se(h*21)**2)*(18+59*Ve($(I*73.34+N*3)));i(h<N*.15%1?X:"#428285",22+4.57*I,151-s,2.91,s*2)}i(Z,22+594*(N*.15%1),55,2,196),a(W,"“Mẹ ơi, con đây.”",22,302,34,422,"left",d),a(Z,"00:0"+ge(N%6.667),614,302,21,113,"right")}else{c("HẺM   /   CORTEX     •   mai.h3",xe);const I=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],h=ge(N*11)%106;i("#122630",0,39,56,284),I.forEach((t,s)=>{const z=76+30*s;a("#567179",Ue(s+1),14,z,16),a([ae,xe,ce,Z,X,ce,ae,W][s],s===7?t.slice(0,h):t,77,z,19,483)}),i(X,77+Math.min(h,I[7].length)*11.5,268,9,19),i("#18506a",0,319,640,31),a(W,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function D(N,S){const I=[ce,Z,X,xe,"#aa99ff","#f789ac"];c("TẦNG SỐ    /    "+(S?"MIX":"TRACKS"),ce,"128 BPM    •    4/4");for(let h=0;h<(S?12:6);h++){const t=I[h%6],s=N*128/60,z=.5+.5*se((s+h*.23)*ve/(1+h%4));if(S){const A=23+h*50;for(let Y=0;Y<19;Y++)i(Y<z*9+6?Y>12?ce:t:"#183742",A,231-Y*9,36,6);k("#224757",A+17,271,18),w(W,[[A+17,271],[A+17+14*$(h),271-14*se(h)]],3),a(t,Ue(h+1),A+17,321,18,34,"center")}else{const A=65+h*43;i("#162737",13,A,613,39),i(t,13,A,5,39),a(t,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][h],29,A+25,15);for(let Y=0;Y<16;Y++){const we=108+32*Y,re=(Y+2*h)%(h<3?4:3)===0||h>3&&Y%7===1;if(i(re?t:"#2b3e54",we,A+4,29,30),re)for(let pe=0;pe<8;pe++){const ze=1+11*Ve($(pe*34+h));i("#132133a0",we+pe*3+3,A+19-ze,2,ze*2)}}i(W,108+32*(s%16),A-2,3,43)}}}function B(N,S,I){if(S){c("MẠNG XÓM    /    HẺM 12",Z,"4   ONLINE");const z=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[A,[Y,we]]of z.entries()){const re=A%2?215:23,pe=57+A*60,ze=A%2?Z:X;i(A%2?"#3d3232":"#14393a",re,pe,405,52),k(ze,re+24,pe+26,13),a(ze,Y,re+48,pe+33,15),a(W,we,re+102,pe+32,19,283,"left",d)}a(ae,"TÂN",24,332);for(let A=0;A<3;A++)k(X,91+A*15,326-3*$(N*4-A),4);return}const h=I>.5;P(h?"#231853":"#226db2",h?"#ee8587":"#ffe7a3",0,197),k(h?"#ffeeca":"#ffdc69",451,94,42),h&&k("#493065",435,85,36);for(let z=0;z<3;z++){const A=ge((z*257+N*(6+z))%831)-167,Y=64+z*28;i("#ffe1c6ae",A,Y,151,12),i("#ffe1c6ae",A+26,Y-12,79,12)}for(let z=0;z<3;z++)for(let A=0;A<80;A++){const Y=129+24*z+8*ge(3*$(A*.15+z)+se(A*.71));i(["#616594","#325678","#123d4e"][z],A*8,Y,8,205-Y)}P("#427f90","#0c263d",192,158);for(let z=0;z<79;z++)i(z%4?"#71c4b6":"#f9b57d",ge((z*393+N*9)%640),197+z*43%151,7+z%27,3);const t=208+ge(53*$(.35*N)),s=229+ge(3*$(2*N));for(const z of[-1,1])for(let A=0;A<3;A++)i("#50262f",t+z*(72-A*7)-(z<0?0:72),s+A*6,73-A*7,6);i("#be5132",t-13,s-34,24,34),i("#ee9361",t-7,s-47,16,14),w("#ffdf95",[[t-25,s-44],[t,s-67],[t+26,s-44]]),w(he,[[t+6,s-16],[t+93,s-84],[t+126,s-79]],4),w(W,[[t+126,s-79],[t+141,s+16]],1),k(ce,t+141,s+16,5),a(W,"BẾN VẮNG",22,36,23),a(W,"03   /   12",614,36,18,170,"right")}function C(N,S,I,h){if(S){c("TẢI GPU    /    RACK 02",xe,"TÂN PHÚ TRUNG"),a(W,"GPU",23,77,18);for(let t=0;t<8;t++){const s=107+t*29,z=ke(I*(1+.037*$(N+t)));a(X,Ue(t+1),23,s,17),y(t<6?X:Z,63,s-13,162,z,13),a(W,Math.round(100*z)+"%",288,s,17,56,"right")}l(329,73,281,182),x(xe,329,72,281,180,N,h),x(Z,329,72,281,180,N+2,I*.73),a(W,Math.round(I*100)+"%",333,307,41),a(xe,"LOAD",606,303,22,115,"right")}else{c("MẠNG XÓM   /   MESH",X,"H-3   ↔   CÁT LÁI");for(let z=-9;z<33;z++)w("#142c35",[[0,64+z*26],[640,z*26-240]],5),w("#1c3339",[[z*32,39],[193+z*32,350]],3);const t=z=>[z*640,192+83*$(z*6.1+1)+21*se(z*9)];E("#357499",49,61,t),E("#18516d",46,61,t);const s=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];w(he,s,10),w(X,s,4);for(let z=0;z<6;z++){const A=s[z],Y=s[z+1],we=(N*.65+z*.27)%1;k(W,A[0]+(Y[0]-A[0])*we,A[1]+(Y[1]-A[1])*we,4)}for(const[z,[A,Y]]of s.entries())k(he,A,Y,13),k(z%2?Z:X,A,Y,7),a(W,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][z],A,Y-20,16,90,"center");i(he,22,299,234,37),a(X,"7 NODES   •   MESH",33,325,17)}}function G(N,S,I){if(c("XƯỞNG MỞ    /    "+(S?"JOBS":"CAD   293"),Z),S)for(const[h,t]of lt.entries()){const s=ke(I[t]),z=83+h*54;a(ae,Ue(h+1),20,z,18),a(W,ro[h],69,z,19,174),y(s===1?X:Z,246,z-12,240,s,13),a(s?X:ae,s?Math.round(s*100)+"%":"WAIT",609,z,18,101,"right")}else{l(8,41,640,320);for(let h=0;h<13;h++){const t=226-h*7,s=N*.32+h*.028;E(h===12?W:h%4?"#367784":xe,1.8,88,(z,A)=>{const Y=A%8<4?122:148;return[281+se(s+ve*z)*Y,t+$(s+ve*z)*Y*.51]}),j(h===12?W:Z,281,t-17,51,27,0,ve)}a(Z,"ROTOR",479,103,27),a(ae,"11 FINS",482,135,17),a(W,"Ø 458",482,167,19),w(Z,[[399,146],[430,182],[476,182]],2),a(ae,"ISO    /    Z+",24,328,16)}}function u(N,S){if(c("TUTOR    /    "+(S?"PHẢN HỒI":"HÌNH HỌC"),S?X:Z),S){const I=[[106,138],[316,138],[525,138]];w(ae,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let h=0;h<3;h++){const t=(N*.18+h/3)%1,s=106+Math.min(419,Math.max(0,Math.min(t*1088,1088-t*1088-125))),z=138+Math.min(125,Math.max(0,Math.min(t*1088-419,1088-t*1088)));k(Z,s,z,7)}for(const[h,[t,s]]of I.entries())k(he,t,s,58),k(X,t,s,55,3),a(W,["SENSE","COMPARE","ACT"][h],t,s+7,18,94,"center");a(X,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{P("#502c58","#c86254",39,312),k("#ffb467",336,188,120);const I=156+$(2*N)*42;w("#d6765d",[[282,197],[405,I-23],[343,225]]),w("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),w("#733859",[[246,179],[303,146],[365,226]]),w("#fff1c1",[[243,191],[248,103],[299,187]]),w("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),w(W,[[301,221],[516,I-41],[419,I+57],[359,246]]),w("#eeb591",[[299,223],[518,I-42],[359,245]]),a(W,"HẠC GIẤY",20,319,23),a(W,"08 / 12",618,319,19,180,"right")}}function _(N,S){c("QUỸ ĐẠO   /   "+(S?"TRACKING":"FLIGHT"),ce);for(let t=0;t<82;t++)i(t%3?ae:W,t*31.71%640,42+(t*227+N*(8+t%18))%309,2,2);const I=314+177*se(N*.7),h=194+90*$(N*.7);for(let t=0;t<4;t++)j(t===2?X:"#27576a",314,194,89+44*t,44+23*t,0,ve);k("#4676ae",314,194,50),k("#192548",333,199,41),k(Z,314+133*se(N),194+67*$(N),12),S?(w(X,[[0,h],[640,h]],1),w(X,[[I,39],[I,350]],1),k(W,I,h,14,2),a(X,"X  "+ge(I),22,304,18),a(X,"Y  "+ge(h),22,328,18)):(e.save(),e.translate(I,h),e.rotate(Math.atan2(90*se(.7*N),-177*$(.7*N))),w(ce,[[-12,-5],[-44,0],[-12,6]]),w(W,[[-23,-17],[28,0],[-23,17],[-10,0]]),k(he,3,0,5),e.restore(),a(W,"01",20,79,25),y(ce,65,63,116,.72+.12*$(N),16))}function Q(N,S,I){P("#174346","#111525",0,R),e.save(),e.translate(376,189),e.rotate(-.41),e.scale(1,.79);for(let t=0;t<24;t++){const s=N*.071+t*.123,z=45+t*8;j(t%4?"#598987":"#dd985e",0,0,z,z,s,s+4.54),k(t%6?X:Z,z*se(s),z*$(s),t%3?1:3)}e.restore(),c("HẺM / OS    4.7.1",X,I?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03");const h=["Dispatch","Power","Mesh","Cortex","Files"];for(let t=0;t<5;t++){const s=74+t*56;i("#0c1e28",21,s-18,36,31),t?t===4?w(Z,[[27,s-10],[35,s-10],[38,s-7],[51,s-7],[51,s+6],[27,s+6]]):k(t===1?Z:X,39,s-2,9,2):w(X,[[30,s-10],[38,s-4],[30,s+3]],2),a(W,h[t],39,s+27,12,74,"center")}if(i("#07151bf2",99,77,352,214),i("#284048",99,77,352,31),i(Z,99,77,4,31),a(W,I?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),a(ae,"×",431,100,18),a(W,I?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",d),I){a(X,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let t=0;t<72;t++){const s=3+27*Ve($(t*43.7)*$(t*.18));i(t<72*(N%7)/7?Z:X,124+4*t,232-s,2.2,2*s)}}else a(X,"H-3    •    08 GPU",121,189,18),y(Z,122,216,252,S,18),a(W,Math.round(100*S)+"%",422,233,17,44,"right"),a(ae,"CÀ PHÊ NET    /    MÁY 03",122,267,14);i(he,0,330,640,34),a(ae,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),a(X,"GPU   "+Math.round(100*S)+"%",621,352,15,179,"right")}function ee(N,S){c("TÂN PHÚ TRUNG",X,"H-3"),a(W,"LOOP  01",320,119,41,580,"center");for(let I=0;I<2;I++){const h=166+I*309,t=I?ce:X,s=26+(I?11:3)*S+.32*$(N*.51+I)*S;k("#253844",h,312,116,20),j(t,h,312,116,116,Je*.75,Je*(.75+s/50*1.5));for(let z=0;z<31;z++){const A=Je*(.75+z*.05);w(ae,[[h+94*se(A),312+94*$(A)],[h+101*se(A),312+101*$(A)]],2)}a(W,s.toFixed(1)+"°",h,328,46,186,"center"),a(t,I?"RETURN":"FLOW",h,493,30,240,"center")}y(X,47,558,546,S,20),a(W,S>.01?"COOLANT   •   "+Math.round(100*S)+"%":"STANDBY",320,642,33,565,"center")}const L=b<0?null:An(r);function J(N,S){if(e.drawImage(L,0,0),!S)return;const I=b%2?"#ffc044":"#85f1cd";i("#112627",20,209,345,129);for(let s=0;s<10;s++)y(I,31+s*30,231,23,S*10-s,40);a("#ffeac1",S===1?"DONE":Math.floor(S*100)+"%",30,328,31);const h=278-131*S,t=492+58*se(N*1.9);i(I,390,h,208,2),k(I,t,h,6),k(I,t,h,13,2)}const te=[T,F,D,B,C,G,u,_];function oe(N=0,S={}){var h;const I=ke(S.rack??S.supply??1);if(b>=0){J(N,ke((h=S.fab)==null?void 0:h[lt[b]]));return}if(i(he,0,0,U,R),o){l(0,0,U,R);const t=S.net,s=r.endsWith("meter"),z=s?t==null?void 0:t.fiber:t==null?void 0:t.ready;if(c(s?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",z?X:Z,s?"TÂN   /   03":"VỆ TINH"),s){const A=(t==null?void 0:t.repair)||0;E(Z,4,80,Y=>[38+Y*554,105+Y*48+6*$(Y*40+N)+(Y>.48&&A<2?100:0)]),a(W,["LOS","BREAK  84m","TEST","LINK  OK"][A],32,310,54,572)}else{for(let A=0;A<4;A++)j(ae,164,194,36+A*29,36+A*29,0,ve);w(ae,[[39,194],[289,194]],2),w(ae,[[164,69],[164,319]],2);for(let A=0;A<7;A++)k(A?xe:X,40+(((t==null?void 0:t.pass)||0)*250+A*38)%250,100+(A*66+79)%183,A?5:11);a(Z,"MÂY  "+((t==null?void 0:t.number)||317),326,113,36),a(W,(t==null?void 0:t.path)||"Satellite",326,180,43),a(X,(t==null?void 0:t.status)||"TRACKING",326,226,22,289),a(ae,"AUTO  /  HẺM 12",326,298,24)}return}if(f?Q(N,I,S.home):g?ee(N,I):p%8===5?G(N,p>=8,S.fab||{}):p%8===3?B(N,p>=8,ke(S.night)):te[p%8](N,p>=8,I,ke(S.supply??I)),S.net&&(v||f)){const t=S.net;i(he,U-227,R-31,227,31),a(t.ready?X:ce,t.path.toUpperCase()+(t.ready?"   "+t.delay+" ms":"   LAN"),U-14,R-9,17,203,"right")}}return oe(),{canvas:n,update:oe}}const ft=new le;function io(r,v){if(r.width<=v)return r;const o=document.createElement("canvas");o.width=v,o.height=Math.max(1,Math.round(v*r.height/r.width));const f=o.getContext("2d");return f.imageSmoothingQuality="high",f.drawImage(r,0,0,o.width,o.height),r.width=r.height=0,o}function so(r,v){const o=new Map;let f,g,b,p=0;function n(m){m.tex&&(m.tex.dispose(),m.tex.image.width=m.tex.image.height=0,p-=m.bytes,m.tex=m.model=null,m.slot.value=null)}function e(m,d,i){const a=d+(d==="club-screenOS"&&i?"@home":"");o.has(a)||o.set(a,{name:d,home:i,slot:{value:null},last:-1});const k=o.get(a);m.material.uniforms.print=k.slot;const w=m.geometry.parameters.width,E=new le(0,0,1).applyQuaternion(m.quaternion);m.onBeforeRender=(j,P,l)=>{var F;if(ft.subVectors(l.position,m.position),ft.dot(E)<0)return;const y=Math.max(.1,ft.length()),c=w*j.domElement.height*l.projectionMatrix.elements[5]/(2*y),x=v.capture?1/0:c>290?2048:c>125?768:c>50?384:192,T=k;if(T.tex&&!T.model&&x>T.width&&c>T.width*.6&&n(T),!T.tex){T.model=d.startsWith("nine-")?Tn(d):ao(d);const D=((F=T.model)==null?void 0:F.canvas)??io(r(d),x);T.tex=new Ln(D),T.tex.anisotropy=4,T.width=x,T.slot.value=T.tex,T.bytes=D.width*D.height*4,p+=T.bytes,T.updated=-1/0}T.last=g,T.model&&(T.updated===-1/0||f<T.updated||y<14&&f-T.updated>(y<4?.083:.204))&&(T.updated=f,T.model.update(f,{...b,home:i})!==!1&&(T.tex.needsUpdate=!0))}}function U(m,d,i){g=m,f=d,b=i}function R(m=!1){const d=m?0:[14,32,60][v.tier]*1048576;if(p<=d)return;const i=[...o.values()].filter(a=>a.tex&&(m||a.last<g)).sort((a,k)=>a.last-k.last);for(const a of i)if(n(a),p<=d)break}return{bind:e,begin:U,trim:R}}function co(r,v,o,f){const g=new Ce;g.name="Street rain and bathroom plumbing",r.add(g);function b(m,d){const i=[];for(let w=0;w<m;w++){let E,j,P=f();if(d){let l=f()*6.2832,y=Math.sqrt(f())*.119;E=y*Math.cos(l),j=y*Math.sin(l)}else w%3===0?(E=3+f()*27,j=-24.07-f()*16):(E=15.45+f()*3.52,j=-14.89+f()*29.73);i.push(E,P,j,E,P,j)}const a=new dt;a.setAttribute("position",new pt(i,3));const k=new En(a,o(v,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",`uniform float time,rain,shower,shed,night,supply;
   uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
   out float strength;out vec3 glint;
   void main(){
    float tip=float(gl_VertexID%2);float h=fract(position.y-time*(${d?"1.47":"1.19"}+.16*fract(43.329*position.x+15.274*position.z)));
    vec3 p;glint=vec3(.61,.8,1.);
    ${d?`float dist=h*(.54+.46*h); p=vec3(19.34,5.292-2.029*dist,21.607)+vec3(position.x,0.,position.z)*(1.+h*1.54);
     p.y+=tip*.056;strength=.23*shower;`:`p=vec3(position.x+.24*(1.-h),h*9.47,position.z);
     float d=distance(cameraPosition,p);
     float size=fract(position.y*187.61);
     p+=vec3(-.006,.092+.107*size,.002)*tip;
     strength=rain*(.086+.18*size)*smoothstep(.3,1.7,d)*(1.-smoothstep(3.,16.,d));
     glint*=mix(.72,.19,night);
     // Light the two endpoints from the same practicals as the paving.
     if(strength>.001)for(int i=0;i<96;i++){
      if(i>=lights)break;
      vec3 lamp=practical[i].xyz;
      vec3 v=p-lamp;
      float d2=dot(v,v);
      if(d2>12.||lamp.x<14.||lamp.x>21.)continue;
      float on=1.-shed*practical[i].w;
      if(lamp.x>20.)on*=lamp.z< -5.?supply:night;
      glint+=min(vec3(1.7),.58*power[i]*(1.-d2/12.)*on/(.38+d2));
     }`}
    strength*=1.-tip*.79;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,{depthTest:!0,transparent:!0,blending:mt}));return k.frustumCulled=!1,k.renderOrder=3,g.add(k),k}const p=b(7100,!1),n=b(1220,!0),e=new dt,U=[];for(let m=0;m<72;m++)U.push(f(),f(),f());e.setAttribute("position",new pt(U,3));const R=new Ht(e,o(v,"in float alpha;out vec4 col;void main(){vec2 p=gl_PointCoord-.5;col=vec4(1.,.84,.69,alpha*(1.-smoothstep(.0,.25,dot(p,p))));}",`uniform float time;out float alpha;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   vec3 pos=vec3(15.736,1.12,5.604)+vec3(.145*cos(a)*position.x+h*h*.153,h*.735,.14*sin(a)*position.x+.047*sin(time*2.+a+h*3.2));
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.028*(1.-h)*smoothstep(0.,.14,h);
  }`,{depthTest:!0,transparent:!0,blending:mt}));return R.frustumCulled=!1,R.renderOrder=3,g.add(R),{group:g,update(){p.visible=v.rain.value>.002,n.visible=v.shower.value>.01}}}const lo={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1]};function fo(r,v){const o=[],f=[];let g=0,b=0,p=0;const{w:n,h:e,finish:U,kind:R}=r,m=n/2,d=R==="roller",i=R==="frosted",a=R==="panel",k=R==="bamboo",w=r.axis==="x"?-Math.PI/2:0;function E(C,G,u,_,Q){C.translate(u,_,Q).rotateY(w).translate(r.x,r.y,r.z);const ee=.92+.13*(.5+.5*Math.sin(1.82*g));o.push({g:C,o:{},mat:lo[G],gain:ee}),g+=C.attributes.position.count}function j(C,G,u,_,Q,ee,L,J=0){const te=new Ye(Q,ee,L);J&&te.rotateX(J),E(te,C,G,u,_)}function P(C,G,u,_,Q,ee,L="n",J=8){const te=new Xe(Q,Q,ee,J);L==="n"&&te.rotateX(Math.PI/2),L==="u"&&te.rotateZ(Math.PI/2),E(te,C,G,u,_)}function l(C){p=C,b=g}function y(){f.push({leaf:p,first:3*b,last:3*g})}j(d?"dark":"metal",0,e-.036,0,n+.065,.078,d?.198:.118);for(const C of[-1,1]){const G=C*(m+.008);j("dark",G,e*.5,0,.031,e,.081),j(i?"silver":k?"wood":U,G,e*.5,0,.023,e,.097),j("dark",0,e-.08,C*.037,n,.015,.022),d&&j("metal",G,e-.126,0,.062,.21,.163)}if(d){l(0);const C=Math.ceil((e-.101)/.097),G=(e-.101)/C;for(let u=0;u<C;u++){const _=.095+G*(u+.5);j(u===4||u===5?"cream":u===6?"rust":U,0,_,0,n-.018,G+.001,.034,.082),j(u%9===7?"rust":"metal",0,_-G*.406,0,n-.025,.014,.052);for(const ee of[-1,1])if(u%4===1&&P("dark",ee*(m-.043),_,0,.008,.048,"n",6),u>C-6&&u<C-2)for(let L=1;L<14;L++)j("dark",ee*m*(L-.083)/14,_,0,m/18,.021,.041)}j("metal",0,.071,0,n-.012,.087,.084),j("rubber",0,.019,0,n-.022,.031,.042),P("brass",0,.073,0,.034,.108,"n",12);for(const u of[-1,1]){for(const _ of[-.36,.36]){for(const Q of[-1,1])P("rust",_+.09*Q,.079,.059*u,.013,.048);P("silver",_,.079,.083*u,.014,.202,"u")}j("rubber",0,.073,u*.055,.022,.004,.007)}y()}else for(const C of k?[1]:[-1,1]){l(C);const G=k?n-.019:m-.013,u=k?0:C*(m*.5+.002),_=i?C*.038:0,Q=i?"silver":k?"wood":R==="gate"?"dark":U;if(R==="gate"){for(let L=1;L<=13;L++){const J=u+G*(L/14-.5);j(L%4?"metal":"rust",J,e*.5,0,.024,e-.131,.025),j("ochre",J,e-.237,0,.032,.163,.036)}for(const L of[.22,.9,1.12,e-.33])j(U,u,L,0,G,.06,.051);j("metal",u,1,0,G,.165,.029);for(let L=0;L<10;L++)j(L%2?"dark":"ochre",u+G*((L+.5)/10-.5),1,0,G*.097,.154,.036)}else if(i){j("frosted",u,e*.5,_,G-.05,e-.099,.017);for(let L=1;L<=12;L++)j("frosted",u+G*(L/13-.5),e*.5,_,.009,e-.103,.024);for(let L=0;L<3;L++)j("cream",u,1.31+.043*L,_,G-.028,.018,.027)}else if(k){j("wood",u,e/2,0,G-.022,e-.045,.019);const L=G/19;for(let J=0;J<19;J++){const te=u+L*(J-9);j("wood",te,.567,0,L-.003,1.03,.031),j("wood",te,1.681,0,.023,e-1.18,.034),J%2===1&&j("mint",te,1.54,0,.032,.195,.037)}for(const J of[.157,.902,1.094,1.492,1.586,2.08])j("wood",u,J,0,G,.047,.044);for(let J=0;J<15;J++)j("wood",u,1.198+J*.069,0,G-.045,.046,.03,.397)}else{j(a?"wood":U,u,e/2,0,G-.025,e-.056,.039);for(const L of[-1,1]){const J=L*.026,te=a?"wood":"metal";j(U,u,.588,J,G-.106,.914,.021),j(U,u,(e+1.059)/2,J,G-.106,e-1.25,.02);for(const oe of[.135,1.041,e-.112])j(te,u,oe,L*.038,G-.069,.032,.018);a||j("cream",u,1.197,L*.038,G-.056,.067,.012),j("dark",u,e-.526,L*.04,G*.71,.548,.014);for(let oe=0;oe<8;oe++)j(oe===6&&!a?"rust":U,u,e-.743+oe*.064,L*.056,G*.697,.045,.021,.423*L);for(let oe=0;oe<3;oe++)j("metal",u+(oe-1)*G*.24,.616,L*.036,.015,.707,.013);for(const oe of[-1,1])for(const N of[.18,.993,e-.155])P("brass",u+oe*(G*.5-.091),N,L*.038,.008,.011,"n",6)}}for(const L of[-1,1])j(Q,u+L*(G/2-.021),e/2,_,.042,e-.025,i?.03:.075),j(Q,u,L<0?.061:e-.049,_,G,.076,i?.036:.076);const ee=k?m-.106:i?u-G*.5+.061:C*.092;if(!i||C===-1)for(const L of[-1,1]){const J=i?"silver":"brass";j("dark",ee,1.036,_+L*.04,.059,.372,.016);for(const te of[.9,1.175])P(J,ee,te,_+L*.065,.016,.052);P(J,ee,1.037,_+L*.091,.015,.318,"v",10),i||P("brass",ee,.805,L*.044,.022,.019,"n",12)}y()}const[[,c]]=Re({parts:o}),x=c.attributes.position,T=x.array.slice();x.setUsage(qe),c.boundingSphere=new xt(new le(r.x,r.y+e/2,r.z),Math.hypot(n*(k?1.53:1.04),e*.55));const F=new ue(c,v);F.name="Door • "+r.name;let D=-1;function B(C){if(C===D)return!1;D=C;const G=d?1:r.axis==="x"?2:0;for(const{leaf:u,first:_,last:Q}of f){const ee=Cn(r,u,C);for(let L=_+G;L<Q;L+=3)x.array[L]=d?Math.min(T[L]+ee,r.y+e-.024):T[L]+ee}return x.clearUpdateRanges(),x.addUpdateRange(f[0].first,x.array.length-f[0].first),x.needsUpdate=!0,C===0||C===1}return B(1),{mesh:F,move:B}}function uo(r,v){const o=Un.map(g=>fo(g,v)),f=new Ce;f.name="Shutters and gates";for(const{mesh:g}of o)f.add(g);return r.add(f),function(b){var n;let p=!1;for(let e=0;e<o.length;e++)o[e].move(((n=b==null?void 0:b.list[e])==null?void 0:n.f)??1)&&(p=!0);return p}}function po(r,v){const o=new Gn().copy(new et(.315,.315));let f=[];for(let p of[-1,1])for(let n=0;n<5;n++)f.push(21.43+n*1.11,2.524,-10+p*2.693);o.setAttribute("centre",new On(new Float32Array(f),3)),o.instanceCount=10;const g=new ue(o,new We({uniforms:v,side:Ze,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
 void main(){float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);float blade=smoothstep(-.025,.015,sin(7.*(a+.74*r-rotor*(1.+.017*sin(delay))+delay)));
 float screen=step(.89,cos(31.*r))+step(.995,cos(a*6.));vec3 x=mix(vec3(.008),vec3(.05,.11,.13)*(1.+.6*cos(a-1.)),blade);
 if(r<.23||r>.935||screen>.3)x=vec3(.044,.053,.056)*(1.+.8*cos(a));
 if(r>.88&&r<.925)x=vec3(.018,1.6,2.3)*supply;gl_FragColor=vec4(x,1.);}`}));g.frustumCulled=!1,r.add(g);const b=new Dn(new Xe(.092,.092,2.39,20),new We({uniforms:v,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let p=0;p<2;p++)b.setMatrixAt(p,new je().makeTranslation(26.84,1.705,-10+(p?-.677:.677)));r.add(b)}const mo={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function vo(r,v){const o=[],f=[],g=Math.PI;let b=0;function p(l,y){y.translate(Et,0,0),o.push({g:y,o:{},mat:mo[l],gain:.932+.061*Math.cos(b)}),b+=y.attributes.position.count}function n(l,y,c,x,T,F,D,B=0,C=0,G=0){const u=new Ye(T,F,D);(B||C||G)&&u.applyMatrix4(new je().makeRotationFromEuler(new Vn(B,C,G))),p(l,u.translate(y,c,x))}function e(l,y,c,x,T=7){const F=new le(...c).sub(new le(...y)),D=new Xe(x,x,F.length(),T);D.applyQuaternion(new Ft().setFromUnitVectors(new le(0,1,0),F.normalize())),p(l,D.translate(...y.map((B,C)=>(B+c[C])*.5)))}function U(l,y,c,x,T,F,D=!1){const B=new Bt(T,F,4,16);D&&B.rotateY(g/2),p(l,B.translate(y,c,x))}n("black",0,1.043,0,2.042,.276,8.379),n("blue",0,1.189,0,2.264,.143,8.611),n("cream",0,1.255,0,2.299,.053,8.61),n("black",0,.712,0,1.652,.592,2.419),n("oxblood",0,2.172,-1.597,1.686,1.831,5.105),n("cream",0,2.056,-1.615,1.714,.202,5.115),n("metal",0,3.106,-1.611,1.771,.109,5.236),n("black",0,3.181,-.311,.55,.116,.511),e("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),e("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const l of[-3.282,-1.956]){e("black",[0,3.132,l],[0,3.199,l],.571,16);for(let y=-6;y<=6;y++)n("metal",y*.079,3.205,l,.029,.042,2*Math.sqrt(.296-(y*.079)**2))}n("red",0,2.421,2.143,2.107,2.309,2.361),n("metal",0,3.604,2.166,2.236,.116,2.688),n("cream",0,2.05,2.141,2.144,.217,2.395),n("red",0,1.854,3.735,2.005,1.151,.923),n("cream",0,2.384,3.756,2.026,.093,.936),n("red",0,3.629,3.401,2.281,.061,.404,-.116),n("black",0,2.995,3.355,1.914,.881,.08);for(const l of[-1,1]){n("glass",l*.473,2.997,3.401,.864,.789,.025),n("black",l*1.075,2.994,2.437,.067,.908,1.363),n("glass",l*1.118,2.995,2.437,.033,.804,1.261),n("silver",l*1.136,2.987,2.477,.026,.828,.047),n("metal",l*1.084,2.417,1.384,.094,1.989,.638),n("blue",l*1.147,2.418,1.384,.037,1.947,.574),n("glass",l*1.172,2.965,1.384,.023,.819,.453),e("silver",[l*1.178,2.163,1.538],[l*1.178,2.163,1.296],.019),e("black",[l*.799,2.574,3.432],[l*.32,3.124,3.432],.016),e("metal",[l*.194,2.971,3.434],[l*.548,3.349,3.434],.017),e("cream",[l*.805,3.636,2.69],[l*.805,3.712,2.69],.061),e("brass",[l*.805,3.736,2.526],[l*.805,3.736,2.996],.052),e("black",[l*.805,3.736,2.996],[l*.805,3.736,3.081],.093),n("cream",l*.471,1.859,4.209,1.043,.172,.029,0,0,l*.376),n("cream",1.013*l,2.045,3.755,.035,.212,.913);const y=.692*l;e("black",[y,2.146,4.18],[y,2.146,4.288],.138,12),U("silver",y,2.146,4.296,.132,.021),e("lamp",[y,2.146,4.284],[y,2.146,4.303],.113,12),e("black",[y,1.658,4.212],[y,1.658,4.271],.068,10),e("marker",[y,1.658,4.261],[y,1.658,4.274],.049,10),e("marker",[y,2.774,-4.219],[y,2.774,-4.134],.084,10);for(let x=0;x<5;x++){const T=.457-x*.998;n("metal",l*.864,2.588,T,.046,.764,.904),n("black",l*.897,2.588,T,.022,.671,.824),n("red",l*.866,1.632,T,.056,.537,.906);for(let F=0;F<7;F++)n(F===1?"rust":"blue",l*.921,2.319+.091*F,T,.064,.035,.785,0,0,.28*l);n("silver",l*.899,1.823,T,.023,.031,.21)}for(let x=0;x<7;x++){const T=.823-.802*x;e("metal",[1.095*l,1.263,T],[1.095*l,2.105,T],.019),e("rust",[1.095*l,1.27,T],[1.095*l,1.407,T],.047)}e("yellow",[l*1.095,2.105,-4.067],[l*1.095,2.105,.839],.026);for(let x=0;x<4;x++)n("silver",l*1.134,.518+x*.201,1.396,.127,.047,.534);e("yellow",[l*1.185,1.154,1.829],[l*1.185,2.396,1.829],.022),e("rust",[l*.89,.671,-1.051],[l*.89,.671,1.05],.155,10),n("red",0,.856,l*4.206,2.164,.589,.174),n("black",0,.529,l*4.259,1.917,.182,.099),n("black",0,.785,l*4.484,.324,.35,.453),n("rust",0,.782,l*4.669,.42,.29,.129);for(let x=-4;x<=4;x++)n(x%2?"yellow":"black",x*.226,.661,l*4.311,.222,.19,.037,0,0,-.482);for(const x of[-1,1])e("black",[x*.698,.965,l*4.27],[x*.698,.965,l*4.511],.088),e("metal",[x*.698,.965,l*4.506],[x*.698,.965,l*4.57],.15,10),e("rubber",[x*.392,.939,l*4.26],[x*.346,.536,l*4.497],.027),e("brass",[x*.346,.526,l*4.497],[x*.386,.484,l*4.468],.038);const c=l*2.537;n("metal",0,.8,c,1.673,.248,2.286);for(const x of[-1,1]){n("metal",x*.94,.621,c,.145,.232,1.751);for(let T=0;T<4;T++)n("rust",x*.951,.711+T*.063,c,.174,.037,.726-T*.097);n("metal",x*.929,.848,c,.212,.097,.434)}}n("black",0,2.108,4.242,.778,.323,.061);for(const l of[-1,1]){const y=l*.139;for(const c of[1.99,2.225])n("cream",y,c,4.282,.18,.033,.026);n("cream",y+.085,2.107,4.283,.032,.238,.024),l<0?n("cream",y-.085,2.107,4.283,.032,.238,.024):n("cream",y,2.107,4.283,.181,.028,.022)}const R=.397,m=.219+R;for(const l of[-3.319,-1.755,1.755,3.319]){const y=b*3;e("black",[-.718,m,l],[.718,m,l],.087,8);for(const c of[-1,1]){e("black",[.465*c,m,l],[.654*c,m,l],R,16),U("silver",c*.604,m,l,.368,.032,!0),e("rust",[.652*c,m,l],[.745*c,m,l],.148,9);for(let x=0;x<8;x++){const T=x*g/4;e("metal",[c*.691,m+.134*Math.sin(T),l+.134*Math.cos(T)],[c*.691,m+.344*Math.sin(T),l+.344*Math.cos(T)],.033,5)}n("yellow",.716*c,m+.276,l,.022,.094,.062)}f.push({first:y,last:b*3,z:l})}const[[,d]]=Re({parts:o}),i=d.attributes.position,a=d.attributes.normal,k=i.array.slice(),w=a.array.slice();i.setUsage(qe),a.setUsage(qe),d.boundingSphere=new xt(new le(Et,1.92,0),5.38);const E=new ue(d,v);E.name="Hẻm Tàu • 03",r.add(E);let j=NaN;function P(l,y){const{z:c}=eo(l);if(j===c)return;const x=(c+33.81)/R,T=Math.cos(x),F=Math.sin(x);for(let D=2;D<f[0].first;D+=3)i.array[D]=k[D]+c;for(const D of f)for(let B=D.first+1;B<D.last;B+=3){const C=k[B]-m,G=k[B+1]-D.z;i.array[B]=m+T*C-F*G,i.array[B+1]=c+D.z+T*G+F*C,a.array[B]=T*w[B]-F*w[B+1],a.array[B+1]=T*w[B+1]+F*w[B]}a.clearUpdateRanges(),a.addUpdateRange(f[0].first,a.array.length-f[0].first),i.needsUpdate=a.needsUpdate=!0,d.boundingSphere.center.z=c,j=c}return P(0),P}const ho={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},Be=.646,vt=.636,Ne=(...r)=>new le(...r),Me=(r,v,o)=>{const f=Math.min(1,Math.max(0,(o-r)/(v-r)));return f*f*(3-2*f)};function go(){const r=[],v=[];let o=0;function f(m,d,i,a,k){m.translate(i,a,k),r.push({g:m,mat:ho[d],gain:1,o:{}}),o+=m.attributes.position.count*3}function g(m,d,i,a,k,w,E){f(new Ye(k,w,E),m,d,i,a)}function b(m,d,i,a,k,w,E=!1,j=12){const P=new Xe(k,k,w,j);E&&P.rotateZ(Math.PI/2),f(P,m,d,i,a)}function p(m){const d=o,i=new je;return m(),v.push({start:d,end:o,m:i}),i}const n=In.map((m,d)=>{const i=d%2?"orange":"yellow",a=p(()=>{b("iron",0,-.098,0,.179,.188),g(i,0,-.013,0,.284,.184,.213),b("wire",0,0,0,.14,.324,!0,18);for(const P of[-1,1])b("silver",P*.162,0,0,.103,.038,!0)}),k=[Be,vt].map((P,l)=>p(()=>{g(i,0,P/2,0,.144,P,.118),g("iron",0,P*.518,-.067,.099,P*.639,.022),b("wire",-.084,P*.516,.017,.018,P*.839,!1,7),b("silver",.094,P*.509,0,.022,P*.712,!1,7),b("brass",.094,P*.647,0,.028,P*.215);for(const y of[.135,P-.139])g("wire",0,y,0,.218,.03,.129);b("iron",0,P,0,l?.099:.128,.206,!0,16);for(const y of[-1,1])b(i,y*.113,P,0,l?.073:.109,.033,!0),b("silver",y*.133,P,0,.049,.021,!0),b("wire",y*.149,P,0,.022,.013,!0,6)})),w=p(()=>{b("iron",0,-.088,0,.076,.114),b("silver",0,-.143,0,.069,.066),g("wire",0,-.183,0,.234,.064,.143),g("led",0,-.182,.073,.057,.014,.006),g("led",0,-.182,-.073,.057,.014,.006)}),E=[-1,1].map(P=>p(()=>{g("silver",0,-.238,0,.026,.105,.059),g("brass",-P*.01,-.28,0,.02,.023,.059)})),j=p(()=>{g("wire",0,0,0,.138,.025,.133),g("silver",0,.014,0,.103,.006,.092);for(const P of[-1,1])g("brass",0,0,P*.066,.104,.012,.007)});return{cell:m,base:a,links:k,wrist:w,fingers:E,die:j}}),e=[-1,1].map(m=>p(()=>{g("face",0,1.2,0,.104,2.388,.937);for(const d of[-1,1]){g("enamel",d*.052,.626,0,.028,.952,.81),g("wire",d*.052,1.794,0,.031,.744,.805);for(let i=0;i<8;i++)g("iron",d*.075,1.51+i*.082,0,.032,.047,.769);g("chalk",d*.057,1.27,0,.024,.089,.942),g("wire",d*.081,1.269,0,.027,.021,.941);for(let i=0;i<8;i++)g(i%2?"yellow":"wire",d*.057,.12,(i-3.5)*.111,.03,.087,.111);g("brass",d*.087,.911,-m*.337,.038,.332,.039),g("hot",d*.058,2.229,-m*.301,.015,.018,.236)}g("wire",0,1.2,-m*.472,.114,2.395,.022)})),U=p(()=>{for(let m=0;m<5;m++){const d=m*.127;g(m===0?"led":"silver",.532*Math.cos(d),.532*Math.sin(d),0,.034,.048,.049)}}),[[,R]]=Re({parts:r});return R.boundingSphere=new xt(Ne(38.16,1.43,29.15),9.87),{g:R,bones:v,arms:n,door:e,halo:U}}function wo(r,v){const{base:o,links:f,wrist:g,fingers:b,die:p,cell:[n,e,U]}=r,R=Me(.035,.081,v)-Me(.532,.58,v),m=Me(.143,.449,v)-Me(.641,.951,v),d=Me(.082,.207,v)-Me(.385,.509,v)+Me(.582,.708,v)-Me(.891,1,v),i=Ne(n,1.495,e-.417*U),a=Ne(n+1.028*(m-.5),1.419+.316*d,e+.295*U),k=a.clone().sub(i),w=k.length();k.divideScalar(w);const E=Ne(k.z,0,-k.x).normalize(),j=Ne().crossVectors(k,E),P=(Be*Be-vt*vt+w*w)/(2*w),l=i.clone().addScaledVector(k,P).addScaledVector(j,Math.sqrt(Math.max(0,Be*Be-P*P)));function y(x,T,F){const D=Ne().subVectors(F,T).normalize();x.makeBasis(E,D,Ne().crossVectors(E,D)).setPosition(T)}o.makeRotationY(Math.atan2(k.x,k.z)).setPosition(i),y(f[0],i,l),y(f[1],l,a),g.makeTranslation(a.x,a.y,a.z);for(let x=0;x<2;x++)b[x].makeTranslation(a.x+(x*2-1)*(.116-.027*R),a.y,a.z);const c=v>.065&&v<.551;p.makeTranslation(c?a.x:n-.514,c?a.y-.297:1.12,a.z)}function bo(r,v){const{g:o,bones:f,arms:g,door:b,halo:p}=go(),n=new ue(o,v);n.name="Assembly • two-link arms, transfer halo and secure sliding gate",r.add(n);const{position:e,normal:U}=o.attributes;e.setUsage(qe),U.setUsage(qe);const R=e.array,m=U.array,d=R.slice(),i=m.slice();let a=null,k=0,w=0,E=0,j=!0;function P(l,y={}){var B;const c=a===null?0:Math.min(.12,Math.max(0,l-a));a=l;const x=y.authorized?1:0,T=E;E+=Math.max(-c*1.73,Math.min(c*1.73,x-E));const F=Math.min(1,Math.max(0,y.supply??1));w+=c*F*(y.chips?.364:.214),k+=c*F*(y.upload?3.3:.415);const D=(B=y.body)==null?void 0:B.p;if(!(!j&&D&&(D.x<21||D.z<10||D.z>46))&&!(!j&&!F&&E===T)){j=!1;for(let C=0;C<g.length;C++)wo(g[C],(w+C*.284)%1);for(let C=0;C<2;C++)b[C].makeTranslation(45.6,0,29+(C*2-1)*(.475+Me(0,1,E)*.979));p.makeRotationZ(k).setPosition(40.593,1.5,32.592);for(const{start:C,end:G,m:u}of f){const _=u.elements;for(let Q=C;Q<G;Q+=3){const ee=d[Q],L=d[Q+1],J=d[Q+2],te=i[Q],oe=i[Q+1],N=i[Q+2];for(let S=0;S<3;S++)R[Q+S]=ee*_[S]+L*_[S+4]+J*_[S+8]+_[S+12],m[Q+S]=te*_[S]+oe*_[S+4]+N*_[S+8]}}e.needsUpdate=U.needsUpdate=!0}}return P(0),P}const He=Math.PI,Fe=(...r)=>new le(...r);function xo(r,v){const o=new We({glslVersion:v.glslVersion,uniforms:v.uniforms,side:v.side,fragmentShader:v.fragmentShader});o.vertexShader=v.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");function f(b){const p=b?"paint":"red",n=b?"led":"brass",e=new Ce,U=new Ce,R=new Ce;r.add(e),e.add(U),U.add(R),R.position.z=-.59;const m=[];function d(c,x){m.push({g:x,mat:zn[c],o:{},gain:1})}function i(c){const x=new ue(Re({parts:m})[0][1],o);return c.add(x),m.length=0,x}const a=(c,x,T,F,D,B,C,G=0)=>d(c,new Ye(D,B,C).rotateX(G).translate(x,T,F)),k=(c,x,T,F,D,B,C,G=0)=>d(c,new qt(1,18,10).scale(D,B,C).rotateX(G).translate(x,T,F));function w(c,x,T,F,D=10){const B=Fe(...T).sub(Fe(...x)),C=Fe(...x).lerp(Fe(...T),.5);d(c,new Xe(F,F,B.length(),D).applyQuaternion(new Ft().setFromUnitVectors(Fe(0,1,0),B.normalize())).translate(...C.toArray()))}function E(c,x,T,F,D,B,C=He*2){d(c,new Bt(D,B,9,36,C).rotateY(He/2).translate(x,T,F))}const j=(c,x)=>{E("rubber",0,0,0,.206,.054),E("metal",0,0,0,.154,.013);for(let F=0;F<36;F++){const D=F*He/18,B=Math.sin(D),C=Math.cos(D);a("black",0,C*.258,B*.258,.063,.006,.014,D),F%3===0&&w(b?"black":"metal",[0,0,0],[0,C*.154,B*.154],b?.012:.006,6)}w("ash",[-.032,0,0],[.032,0,0],.087,18),w("brass",[-.072,0,0],[.072,0,0],.034);for(const F of[-1,1])E(n,F*.034,0,0,.155,.004);const T=i(c);return T.position.set(0,.26,x),T},P=j(U,.59),l=j(R,0);for(const c of[-1,1])w("black",[c*.075,.27,0],[c*.075,.69,.104],.029),w("metal",[c*.075,.29,0],[c*.075,.425,.034],.031),w("black",[c*.075,.57,.07],[c*.075,.998,.142],.023),w("metal",[0,1,.142],[c*.32,1.01,.166],.017),w("rubber",[c*.202,1.01,.166],[c*.33,1.01,.166],.026),w("metal",[c*.193,1.03,.154],[c*.292,1.18,.074],.008),k("black",c*.29,1.18,.06,.073,.047,.026),k("metal",c*.29,1.18,.074,.064,.039,.017),k("mustard",c*.125,.92,.06,.034,.026,.055);E(p,0,.26,0,.298,.062,He*.924),k(p,0,.69,.122,.172,.304,.081,.23),k("black",0,.981,.089,.145,.114,.112),k(b?"led":"bulb",0,.986,.007,.101,b?.036:.077,.05),a("metal",0,1.038,.17,.152,.071,.07,-.49),a("led",0,1.052,.199,.128,.042,.007,-.49);for(let c=0;c<6;c++)a("black",-.049+c*.019,1.052,.204,.008,.019,.005,-.49);i(R),a("black",0,.238,-.058,.394,.089,.653),a(p,0,.326,-.36,.28,.109,.31,.61),k(p,0,.509,.318,.227,.21,.478,-.074),k("black",0,.68,.295,.212,.091,.422,-.063),k("rubber",0,.703,.297,.199,.082,.411,-.064),k("alarm",0,.59,.751,.135,.046,.034),a("ivory",0,.449,.813,.162,.103,.015,-.24);for(let c=0;c<7;c++)a("black",-.066+.022*c,.448,.823,.012,.04,.008,-.24);for(const c of[-1,1]){w("metal",[c*.084,.26,.59],[c*.084,.32,.032],.032),w("metal",[c*.12,.26,.59],[c*.12,.627,.46],.021),w("rebar",[c*.18,.702,.584],[c*.18,.817,.856],.016);for(let x=0;x<8;x++)E("metal",c*.121,.338+x*.022,.57-x*.008,.026,.005),a("black",c*.213,.464,.209+x*.027,.009,.055,.013,-.4);w(n,[c*.219,.551,.115],[c*.219,.566,.451],.008),a("rubber",c*.192,.275,-.11,.088,.018,.267)}for(let c=0;c<5;c++)w("metal",[-.18,.759+c*.014,.76+c*.024],[.18,.759+c*.014,.76+c*.024],.009);if(b){a("midnight",0,.407,.043,.36,.24,.21);for(let c=0;c<4;c++)a("led",0,.421+c*.024,-.066,.096,.011,.007)}else{w("metal",[.148,.211,.185],[.148,.343,.807],.065,16),w("black",[.148,.343,.807],[.148,.352,.845],.044);for(let c=0;c<6;c++)a("metal",0,.317+.023*c,.06,.306,.013,.191)}i(U);const y=new ue(new et(1.02,2.16).rotateX(-He/2),new We({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));return y.position.y=.012,e.add(y),c=>{e.position.set(c.x,c.y,c.z),e.rotation.y=c.yaw,U.rotation.z=c.lean,R.rotation.y=c.bar,P.rotation.x=l.rotation.x=c.spin}}const g=Rn.map((b,p)=>f(p));return b=>{var p;return(p=b==null?void 0:b.fleet)==null?void 0:p.bikes.forEach((n,e)=>g[e](n))}}function yo(r,v){const o=[];function f(g,b,p,n,e,U=!1){const R=[],m=new le(g,b,p);function d(P,l="17242a",y=.36,c=0){P.rotateY(n),P.translate(g,b,p),R.push({g:P,mat:[c?10:y>.4?11:12,l,y,c],gain:1,o:{}})}const i=(P,l,y,c,x,T,F,D,B)=>d(new Ye(P,l,y).translate(c,x,T),F,D,B),a=U?.26:.3;e===4&&i(.17,1.02,.16,0,-.51,0,"657974",.71),i(a,.033,.19,0,.018,0),i(a-.025,.006,.17,0,.037,0,"95a8a6",.8),i(a*.63,.006,.002,0,.018,.096,"80fff9",0,3);for(let P=0;P<6;P++)i(.009,.008,.01,-a*.4+P*.022,.042,.07,P%2?"25222a":"d47b3a");const k=to(e),w=e===0?.154:e===5?.255:e===1?.19:.118;i(.025,w,.024,0,w/2,-.052,"b38957",.75),i(.085,.025,.085,0,w,-.026);for(const P of k.children){const l=P.geometry,y=P.material;y.name==="steel"&&l.attributes.position.count>27e3||(e===0&&l.rotateX(.5),e===5&&l.rotateZ(Math.PI),l.translate(0,w,0),d(l,y.color.getHexString(),y.metalness,y.emissiveIntensity>1?2:0),y.dispose())}if(U){const P=[[0,.051,.014],[-.1,.042,.114],[-.08,.018,.159],[.1,.018,.185],[.21,.016,.134],[.19,.06,.048],[.11,.116,.006]];d(new Hn(new Fn(P.map(l=>new le(...l))),31,.006,7),"eb7731")}const[[,E]]=Re({parts:R}),j=new ue(E,v);j.name="Display "+e,r.add(j),o.push([j,m])}return f(24.365,.775,6.47,.28,0,!0),f(26.981,1.287,21.144,-Math.PI/2,5),f(26.971,1.287,22.74,-Math.PI/2,1),f(41.305,1.023,30.942,Math.PI,4),f(24.887,1.105,41.075,Math.PI,3),g=>{for(const[b,p]of o)b.visible=p.distanceToSquared(g)<83}}const Gt=`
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
`;function Qt(r){return r.minFilter=r.magFilter=yt,r.generateMipmaps=!1,r.needsUpdate=!0,{value:r}}const Mo="./";async function _e(r,v="auto"){const o=await fetch(Mo+r,{priority:v});if(!o.ok)throw Error(r+" HTTP "+o.status);return o}function Mt(r){if(r.version!==1||!Number.isInteger(r.size)||r.size<1||r.grid.length!==3||!r.grid.every(v=>Number.isInteger(v)&&v>0)||!(r.step>0))throw Error("Wrong GI format")}async function ht(r){const v=await(await _e(r+"bake.json")).json();Mt(v);const[o,f,g]=await Promise.all(["lit","shed","sh"].map(async b=>new Uint8Array(await(await _e(r+b+".bin")).arrayBuffer())));return{meta:v,lit:o,off:f,volume:g}}async function ko(r,v){if(!globalThis.DecompressionStream)return ht(r);try{const f=(await _e("fast/"+v+".pack")).body.pipeThrough(new DecompressionStream("gzip")),g=new Uint8Array(await new Response(f).arrayBuffer()),b=g.indexOf(10);if(b<1||b>4096)throw Error("Missing bake header");const p=JSON.parse(new TextDecoder().decode(g.subarray(0,b)));Mt(p);const n=b+1,e=p.size*p.size*4;if(g.length!==n+e*2+p.grid.reduce((U,R)=>U*R,24))throw Error("Invalid bake length");return{meta:p,lit:g.slice(n,n+e),off:g.slice(n+e,n+e*2),volume:g.subarray(n+e*2)}}catch(o){return console.warn("Retrying from original lightmaps.",o.message),ht(r)}}function $t(r,v){const[o,f,g]=r.grid;if(v.length!==o*f*g*24)throw Error("Wrong probe count");const b=new Uint8Array(v.length),p=o*f*4;for(let n=0;n<g;n++)for(let e=0;e<6;e++){const U=(e*g+n)*p;b.set(v.subarray(U,U+p),(n*6+e)*p)}return Qt(new Bn(b,o,f*6,g))}function zo({meta:r,lit:v,off:o,volume:f}){const{size:g}=r;if(v.length!==g*g*4||o.length!==v.length)throw Error("Wrong lightmap size");const b=p=>Qt(new qn(p,g,g,Wn,Wt));return{fcLightmapLit:b(v),fcLightmapShed:b(o),fcProbeVolume:$t(r,f),fcProbeOrigin:{value:new le(...r.origin)},fcProbeSize:{value:new le(...r.grid)},fcProbeStep:{value:r.step}}}function Po(){let v=(f=>f.replace(/fc[A-Z]\w*/g,g=>"d"+g).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(Gt)+Gt.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const o={};for(const f of["","d"])for(const g of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])o[f+"fc"+g]={value:null};return{glsl:v,uniforms:o}}async function Zt(r=!1,v=()=>{}){const o=await Promise.all(["day","night"].map(async(b,p)=>{const n=p?"gi/night/":"gi/",e=await(r?ht(n):ko(n,b)),U=zo(e);return v(b),{path:n,meta:e.meta,uniforms:U}})),f={...o[0].uniforms,...Object.fromEntries(Object.entries(o[1].uniforms).map(([b,p])=>["d"+b,p]))};async function g(b){const p=o[b],n=p.meta;if(r||n.step<=.625)return;const e=await(await _e(p.path+"bake.json","low")).json();if(Mt(e),e.step>=n.step||e.origin.join()!==n.origin.join()||e.grid.some((d,i)=>(d-1)*e.step!==(n.grid[i]-1)*n.step))return;const U=await(await _e(p.path+"sh.bin","low")).arrayBuffer(),R=$t(e,new Uint8Array(U));return{prefix:b?"d":"",t:R.value,meta:e}}return{uniforms:f,meta:o[0].meta,refine:g}}function gt(r,v,o){const f=new _n(r,v,v,o);return f.wrapS=f.wrapT=Yn,f.magFilter=yt,f.minFilter=_t,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,{value:f}}function So(r,v,o,f,g,b,p){const n=f-1,e=f*4,U=b*f/(510*p);let R=g*4,m=g;for(let d=0;d<f;d++){const i=d*e,a=(d-1&n)*e,k=(d+1&n)*e;for(let w=0;w<f;w++){const E=w*4+1,j=i+E,P=r[j];v[R++]=2*r[j-1]-P,v[R++]=2*r[j+1]-P,v[R++]=P;const l=(r[i+(w-1&n)*4+1]-r[i+(w+1&n)*4+1])*U,y=(r[a+E]-r[k+E])*U,c=127.5/Math.sqrt(1+l*l+y*y);o[m++]=128+l*c,v[R++]=Math.trunc(128+y*c)}}}async function wt(r=()=>{}){try{const f=new Uint8Array(13631488),g=new Uint8Array(f.length);return await Promise.all(["alb","nrm","arh"].map(async(b,p)=>{const n=new Image;if(n.src="./fast/"+b+".webp",await n.decode(),n.naturalWidth!==2048||n.naturalHeight!==2048)throw Error("Material sheet size");const e=document.createElement("canvas");e.width=e.height=512;const U=e.getContext("2d",{willReadFrequently:!0});for(let R=0;R<13;R++){U.drawImage(n,R%4*512,(R>>2)*512,512,512,0,0,512,512);const m=U.getImageData(0,0,512,512).data,d=R*512*512*4;if(p===1)for(let i=0;i<m.length;i+=4)f[d+i+3]=m[i],g[d+i+3]=m[i+1];else bt(p===0?f:g,m,d)}e.width=0,n.removeAttribute("src"),r(b)})),{albedo:gt(f,512,13),packedMap:gt(g,512,13)}}catch(v){console.warn("Retrying with separate materials.",v.message);const o=await kt(512);for(const f of["alb","nrm","arh"])r(f);return o}}function bt(r,v,o){for(let f=0;f<v.length;f+=4)r[o+f]=v[f],r[o+f+1]=v[f+1],r[o+f+2]=v[f+2]}async function kt(r,v){const o=await(await fetch("./textures/sets.json")).json(),f=document.createElement("canvas");f.width=f.height=r;const g=f.getContext("2d",{willReadFrequently:!0});async function b(m){var i;let d;if(typeof createImageBitmap=="function"){const a=await fetch(m);if(!a.ok)throw Error("Unable to load "+m);d=await createImageBitmap(await a.blob())}else d=new Image,d.src=m,await d.decode();try{if(r===2048&&(d.width!==r||d.height!==r))throw Error("Invalid Ultra resolution: "+m);g.drawImage(d,0,0,r,r)}finally{(i=d.close)==null||i.call(d)}return g.getImageData(0,0,r,r).data}const p={},n=r*r*o.length,e=new Uint8Array(n);async function U(m,d){const i=gt(d,r,o.length);p[m]=i,v&&await v(i.value)}async function R(){const m=new Uint8ClampedArray(n*4);for(const[d,[i,,,a,k]]of o.entries()){const w=d*r*r;if(r===2048){const E=await b("./hi/"+i+"-relief.webp");So(E,m,e,r,w,a,k)}else{const[E,j]=await Promise.all(["arh","nrm"].map(P=>b("./textures/"+i+"-"+P+".webp")));bt(m,E,w*4);for(let P=0;P<j.length;P+=4)e[w+P/4]=j[P],m[w*4+P+3]=j[P+1]}}await U("packedMap",new Uint8Array(m.buffer))}try{await R();const m=new Uint8Array(n*4);for(const[d,[i]]of o.entries()){const a=await b((r===2048?"./hi/":"./textures/")+i+"-alb.webp");bt(m,a,d*r*r*4)}for(let d=0;d<n;d++)m[d*4+3]=e[d];return await U("albedo",m),p}catch(m){for(const{value:d}of Object.values(p))d.dispose();throw m}finally{f.width=f.height=0}}const ut=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
uniform mat4 lightMatrix;
uniform vec3 sun, sunlight, eye, front;
uniform sampler2D shadow;
float hash21(vec2 v){vec3 q=fract(v.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise2(vec2 v){vec2 p=floor(v),u=fract(v);u=u*u*(3.-2.*u);return mix(mix(hash21(p),hash21(p+vec2(1,0)),u.x),mix(hash21(p+vec2(0,1)),hash21(p+1.),u.x),u.y);}
float grime(vec2 p){return .57*noise2(p)+.26*noise2(p*3.91)+.117*noise2(p*11.21)+.053*noise2(p*56.33);}
vec3 shadowP(vec3 wp){return (lightMatrix*vec4(wp,1.)).xyz*.5+.5;}
float sunny(vec3 v){return step(v.z-.000055,texture(shadow,v.xy).x);}
float rnd(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec2 turn(vec2 p){return mat2(-.73737,.67549,-.67549,-.73737)*p;}
float sunVisibility(vec3 wp,vec3 N){
 vec3 v=shadowP(wp+N*.008);
 if(any(greaterThan(abs(v-.5),vec3(.4999))))return 1.;
 float offset=rnd(gl_FragCoord.xy)*6.283;
 vec2 d=vec2(cos(offset),sin(offset));
 float blocker=0.,c=0.;
 for(int i=0;i<5;i++){
  float dep=texture(shadow,v.xy+.00061*d).r;
  if(v.z-dep>.000115){blocker+=dep;c++;}
  d=turn(d);
 }
 float radius=clamp((v.z-blocker/max(c,1.))*.012*step(.5,c),.00023,.00147);
 float s=0.,n=quality<.5?4.:quality>1.5?16.:9.;
 for(int i=0;i<16;i++){
  if(float(i)>=n)break;
  vec2 uv=v.xy+d*(radius*sqrt((float(i)+.5)/n));
  s+=step(v.z-.00015,texture(shadow,uv).x);d=turn(d);
 }
 return s/n;
}
`,Ot=`const float INV_PI=.318309886;
vec3 schlick(vec3 f0,float c){float k=clamp(1.-c,0.,1.);return f0+(1.-f0)*(k*k*k*k*k);}
float ggxSmith(float nl,float nv,float nh,float a2){
 float k=nh*nh*(a2-1.)+1.;
 float D=a2*INV_PI/max(1.e-9,k*k);
 float V=.5/max(.0001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
 return D*V;
}
vec3 brdf(vec3 N,vec3 L,vec3 V,vec3 base,float metal,float rough,float film){
 float nl=dot(N,L);if(nl<=0.)return vec3(0.);
 vec3 H=normalize(L+V);
 float nv=max(.001,dot(N,V)),nh=max(0.,dot(N,H)),lh=max(0.,dot(L,H));
 float a=rough*rough;
 vec3 F=schlick(mix(vec3(.04),base,metal),lh);
 vec3 lit=base*(1.-metal)*(1.-F)*INV_PI+ggxSmith(nl,nv,nh,a*a)*F;
 float coatF=schlick(vec3(.0204),lh).r*film;
 float transmission=(1.-film*schlick(vec3(.0204),nl).r)*(1.-film*schlick(vec3(.0204),nv).r);
 return nl*(transmission*lit+coatF*ggxSmith(nl,nv,nh,.00014));
}
`,Dt=`in vec4 tint,params;
out vec4 pigments,props; out vec3 wp,wn;
uniform float cupSwing;
void main(){
 wp=position;wn=normal;pigments=tint;props=params;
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
`,Vt=`in vec4 pigments,props; in vec3 wp,wn;
uniform highp sampler2DArray albedo, packedMap;
uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
uniform sampler2D mirror;
uniform mat4 reflectedView;uniform float reflectOn, splash, rain, shower;
uniform vec2 drift;
out vec4 color;
const float period[13]=float[13](3.,3.4,2.1,2.2,1.2,.65,1.5,.72,.65,1.,1.3,1.42,1.44);
vec4 tritex(highp sampler2DArray t, vec3 p, vec3 b, float id){
 vec4 q=vec4(0.);
 if(b.x>.001)q+=textureGrad(t,vec3(p.zy,id),dFdx(p.zy),dFdy(p.zy))*b.x;
 if(b.y>.001)q+=textureGrad(t,vec3(p.xz,id),dFdx(p.xz),dFdy(p.xz))*b.y;
 if(b.z>.001)q+=textureGrad(t,vec3(p.xy,id),dFdx(p.xy),dFdy(p.xy))*b.z;
 return q;
}
vec3 reflection(vec3 p,vec2 offset,float blur){
 vec4 h=reflectedView*vec4(p,1.);
 vec2 q=h.xy/h.w*.5+.5;
 vec3 s=textureLod(mirror,q+offset,blur).rgb;
 return min(s,vec3(29.));
}
void main(){
 float id=floor(pigments.a+.5),met=props.z;
 vec3 N=normalize(wn)*(gl_FrontFacing?1.:-1.);
 vec3 V=normalize(cameraPosition-wp), nw=pow(abs(N),vec3(7.));nw/=nw.x+nw.y+nw.z;
 vec3 P=wp/period[int(id)];
 vec4 topLayer=tritex(albedo,P,nw,id),parameters=tritex(packedMap,P,nw,id);
 vec3 A=topLayer.rgb,orm=parameters.rgb;
 vec3 base=pow(A,vec3(2.2))*pigments.rgb;
 vec2 plane=vec2(wp.z*nw.x+wp.x*(nw.y+nw.z),wp.y*(1.-nw.y)+wp.z*nw.y);
 float noise=grime(plane*1.871);
 float floorY=max(0.,wp.y);
 float streak=grime(plane*vec2(18.,.73)+.73);
 float grimeMask=smoothstep(.42,.83,noise+.15*streak+.158*(1.-smoothstep(.01,1.8,floorY)));
 float occlusion=orm.r;
 float rough=orm.g;
 vec2 perturb=vec2(topLayer.a,parameters.a)*2.-1.;
 vec3 grad=nw.x*vec3(0.,perturb.y,perturb.x)+nw.y*vec3(perturb.x,0.,perturb.y)+nw.z*vec3(perturb.xy,0.);
 grad+=.18*vec3(dFdx(orm.b),0.,dFdy(orm.b));
 float ground=(1.-smoothstep(.001,.009,floorY))*max(0.,N.y);
 float aged=float(id<6.5||id>10.5);
 float moss=aged*grimeMask*(1.-nw.y)*exp(-floorY*.99);
 float salt=aged*(1.-nw.y)*smoothstep(.64,.84,streak+.15*noise);
 float soot=aged*smoothstep(.36,.82,grime(plane*.36))*smoothstep(3.,9.,floorY);
 base=mix(base,vec3(.26,.221,.17),salt*.32);
 base=mix(base,vec3(.043,.065,.027),moss*.73);
 base*=1.-.42*soot-.43*aged*grimeMask;
 float bird=ground*(1.-smoothstep(-6.4,-2.7,wp.x))*smoothstep(.781,.846,grime(wp.xz*10.31)+.099*noise);
 base=mix(base,vec3(.52,.491,.391),bird);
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
 float basin=grime(wp.xz*.43+3.18)*.75+.19*noise+.065*(1.-smoothstep(-6.,-3.,wp.x))+.06*orm.b;
 // Separate absorbed water from the dielectric film. Unpainted alloy and
 // PV glass retain their dry reflectance. Pools follow the local depressions.
 // Two channels run beside the stone kerbs. Silt and broken edges
 // retain a film longer than the cambered concrete between them.
 float channel=1.-smoothstep(.055,.31,abs(abs(wp.x-17.165)-1.47)+.11*(noise-.5));
 channel*=1.-smoothstep(14.5,15.,abs(wp.z));
 basin+=.16*channel;
 float pool=ground*smoothstep(.47,.57,basin+(wet-.78)*.31)*smoothstep(.01,.82,wet);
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

 float nl=max(0.,dot(N,sun));float vis=nl>0.?sunVisibility(wp,N):0.;
 vec3 GI=districtGI(wp,N,props.xy,shed);
 vec3 lo=GI*base*(1.-met)*occlusion+GI*(.036+met*.55)*mix(vec3(1.),base,met)*(1.-.63*rough);
 vec3 sunBRDF=brdf(n,sun,V,base,met,rough,film);
 lo+=sunlight*vis*sunBRDF;
 if(id==7.&&pigments.g>pigments.r*1.19)lo+=base*sunlight*.42*sunVisibility(wp,-N)*max(.1,-dot(sun,N));
 float emit=props.w;
 if(emit>.5){
  float f=emit<1.5?5.*(1.-shed*.94)*flicker:emit<2.5?3.2*(1.-shed*.78):emit<3.5?3.+sin(time*14.)*.34:emit<4.5?1.+6.*pow(.5+.5*sin(time*2.1),5.):5.*(1.-shed*.78);
  if(wp.x>20.&&wp.x<28.2&&abs(wp.z)<5.)f*=mix(.04,1.+.23*sin(time*13.404+wp.x),night);
  if(wp.x>20.&&wp.z< -5.)f*=supply;
  lo+=pigments.rgb*f;
 }
 if(wp.z< -11.9&&wp.z> -14.1&&wp.x<1.8&&wp.y<3.1&&id==12.)lo+=vec3(1.,.12,.018)*heat*.007;
 for(int i=0;i<96;i++){
  if(i>=lights)break;
  vec3 delta=practical[i].xyz-wp;float d2=dot(delta,delta);
  if(d2>54.)continue;
  if(wp.z>15.&&practical[i].z>15.&&wp.x>15.45&&(wp.y-3.16)*(practical[i].y-3.16)<0.)continue;
  if((wp.x-8.)*(practical[i].x-8.)<0.&&abs(mod(wp.z+5.,10.)-5.)>1.78)continue;
  float s=1.-d2/54.;
  if((wp.x-20.)*(practical[i].x-20.)<0.&&abs(mod(wp.z+5.,10.)-5.)>1.8)continue;
  vec3 Li=power[i]*s*s/(d2+.064)*(1.-shed*practical[i].w)*mix(1.,flicker,practical[i].w);
  if(practical[i].x>20.&&practical[i].x<28.2&&abs(practical[i].z)<5.) Li*=mix(.12,1.0+.24*sin(13.404*time),night);
  if(practical[i].x>20.&&practical[i].z< -5.) Li*=supply;
  lo+=Li*brdf(n,normalize(delta),V,base,met,rough,film);
 }
 if(lamp>.001){
  float beam=smoothstep(.824,.989,dot(front,-V));
  lo+=brdf(n,V,V,base,met,rough,film)*vec3(30.,34.,36.)*lamp*beam/(.28+dot(wp-eye,wp-eye));
 }
 if(ground>.1&&film>.05&&reflectOn>.5){
  vec2 dd=wp.xz-vec2(-2.,-1.3);float rad=length(dd);
  float phase=rad*35.-time*5.;
  vec2 r=.0008*vec2(sin(phase),cos(phase))*splash*exp(-.55*rad);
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
  vec3 ref=reflection(wp,r+grad.xz*(.018*(1.-pool)+.004*rain*exposed),.35+rough*3.1+.42*rain*exposed);
  float F=.041+.959*pow(1.-max(.01,dot(n,V)),4.);
  lo=mix(lo,ref,clamp(film*(F+.165*pool),0.,.94));
  lo+=pool*vis*vec3(.047,.033,.014)*pow(max(0.,sin(24.*dd.x+2.*sin(16.*dd.y+time*.45))*cos(9.*dd.y+.53*time)),6.);
 }
 #ifdef SHARD
 color=vec4(lo+vec3(.13,.22,.24)*GI,.13+.36*pow(1.-abs(dot(N,V)),2.)+.22*grimeMask);
 #else
 color=vec4(min(lo,vec3(120.)),1.);
 #endif
}
`,To=`in vec2 vUv;out vec4 color;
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
 for(int i=0;i<56;i++){
  if(float(i)>=n)break;
  float haze=1.+1.9*smoothstep(8.,13.,-pos.z)*exp(-max(0.,pos.y)*.77);
  float density=(pos.x< -8.3?.021:.011)*haze*fog;
  float scatterWeight=1.-exp(-density*inc);
  float lit=sunny(sc);
  vec3 radiance=lit*sunlight*(.009+.288*phase)*vec3(1.,.96,.87)+baseFog*.47+vec3(.033,.058,.119);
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
`,Io=`in vec2 vUv;out vec4 color;
uniform sampler2D src,zBuffer,vol,meter,bloom;
uniform vec2 size,sunUV;uniform float flare,t,ev,speed,ldr,focus,edge,roll,hdr;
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
 uv.x+=speed*p.y*.0012*sin(t*6.32)+roll*p.y*.004;
 vec3 x=texture(src,uv).rgb;
 float z=texture(zBuffer,uv).r;
 vec4 w=clipInv*vec4(uv*2.-1.,z*2.-1.,1.);
 vec4 pr=previous*w;
 vec2 move=clamp((uv-.5-pr.xy/max(.0001,pr.w)*.5)*.32,vec2(-.008),vec2(.008))*speed;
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
 x+=sunny(shadowP(eye))*flare*vec3(1.,.693,.32)*(.058+.075*ray)/(length(ds)+.019);
 x*=texture(meter,vec2(.5)).x*exp2(ev)*(1.-edge*.42*smoothstep(.45,2.2,r2));
 // Cooled shadow response, warm exposure rolloff; no pre-lit textures.
 x+=vec3(.0013,.0022,.0042);
 vec3 col=filmic(x);
 col=pow(max(col,vec3(0.)),vec3(1./2.2));
 col+=(rand(gl_FragCoord.xy+fract(t)*263.)-.5)*.023*edge;
 col*=1.-0.56*edge*smoothstep(1.1,1.67,pow(abs(p.x),13.)+pow(abs(p.y),13.));
 color=vec4(col/mix(1.,1.52,hdr),1.);
}
`,H=r=>({value:r}),ye=(...r)=>new le(...r),Ie=(r=1,v=1,o=!1,f=!1)=>new Yt(r,v,{depthBuffer:o,depthTexture:o?new Xt(r,v,Kt):null,type:Qn,generateMipmaps:f,minFilter:f?_t:yt}),No="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",de=(r,v,o=No,f={})=>new We({glslVersion:$n,vertexShader:o,fragmentShader:v,uniforms:r,depthWrite:!1,depthTest:!1,...f});function jo(r,v){return Promise.all([Zt(r.capture,v),r.capture?kt([512,1024,2048][r.tier]):wt(v)]).catch(o=>({error:o}))}async function Fo(r,v,o,f=jo(o),g=()=>{},b=async()=>{}){const p=new kn({canvas:r,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!p.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const n=new Ct(64,1,.039,155),e=new Qe,U=new Qe,R=new Rt(-1,1,1,-1,0,1),m=new Rt(-22.7,22.7,17.025,-17.025,.1,83),d=Ie(1,1,!0),i=Ie(1,1,!0,!0),a=new Yt(1,1,{format:Xn,type:Wt,depthTexture:new Xt(1,1,Kt)}),k=Ie(),w=Ie(1,1,!1,!0),E=Ie(64,64,!1,!0);let j=Ie(),P=Ie(),l=new je,y=!0,c=0,x=!0;const T=Po(),F={albedo:H(null),packedMap:H(null)};let D=ye(...Pn).normalize(),B=new je,C=new je,G=new je;const u={cupSwing:H(0),...T.uniforms,...F,rain:H(0),shower:H(0),rotor:H(0),night:H(0),supply:H(1),time:H(0),shed:H(0),heat:H(0),wet:H(.78),flicker:H(1),quality:H(o.tier),lamp:H(0),fog:H(1),eye:H(n.position),front:H(ye()),sun:H(D),sunlight:H(ye(10.6,7.27,4.02)),shadow:H(a.depthTexture),lightMatrix:H(B),practical:H([]),power:H([]),lights:H(0),splash:H(0),mirror:H(null),reflectOn:H(0),reflectedView:H(G),clipInv:H(C),size:H(new Lt),zBuffer:H(d.depthTexture),src:H(d.texture),vol:H(k.texture),meter:H(null),bloom:H(w.texture),ev:H(0),previous:H(l),t:H(0),speed:H(0),focus:H(6),edge:H(1),roll:H(0),hdr:H(0),flare:H(0),sunUV:H(new Lt)},_=ut+`
`+T.glsl+`
`,Q=de(u,_+Ot+Vt,Dt,{depthWrite:!0,depthTest:!0,side:Ze}),ee=de(u,`#define SHARD
`+_+Ot+Vt,Dt,{transparent:!0,side:Ze,depthTest:!0,forceSinglePass:!0}),L=new ue(new qt(128,32,16),de(u,`in vec3 ray;uniform float night;uniform vec3 sun;out vec4 color;void main(){
 vec3 v=normalize(ray);float c=dot(v,sun);float horizon=exp(-6.*abs(v.y));
 vec3 sky=mix(vec3(.57,1.12,1.93),vec3(3.95,3.03,2.17),horizon);
 sky+=vec3(1.,.722,.39)*(.15/(1.014-c)+63.*smoothstep(.999982,.999992,c));
 color=vec4(mix(sky,vec3(.013,.022,.062)*(1.+horizon),night),1.);}`,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:Zn,depthTest:!0}));L.renderOrder=4,e.add(L);let J=194;const te=()=>(J=Math.imul(1664525,J)+1013904223>>>0)/4294967296,oe=new dt,N=[];for(let M=0;M<5900;M++)N.push(te()*21-7.8,te()*8,te()*29-14.5);oe.setAttribute("position",new pt(N,3));const S=new Ht(oe,de(u,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",ut.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:mt}));e.add(S);const I=de({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:Ze,colorWrite:!1}),h=de(u,_+To),t=new ue(new et(2,2),h);t.frustumCulled=!1,U.add(t);function s(M,V){t.material=M,p.setRenderTarget(V),p.render(U,R)}const z=de({src:u.src},`in vec2 vUv; uniform sampler2D src;out vec4 outC;
 void main(){vec3 x=min(texture(src,vUv).rgb,vec3(8.));outC=vec4(max(x-.825,0.),1.);}`),A=de({src:u.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),Y=de({avg:H(E.texture),old:H(null),dt:H(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),we=de(u,ut+Io),re=new Ct,pe=new Kn(ye(0,1,0),-.009),ze=u.size.value,zt=new Qe;for(const M of[Q,ee,h,z,A,Y,I])zt.add(new ue(t.geometry,M));const Pt=new Qe;Pt.add(new ue(t.geometry,we)),p.setRenderTarget(d);const Jt=p.compileAsync(zt,R);p.setRenderTarget(null);const en=p.compileAsync(Pt,R),ie=typeof v=="function"?await v():v,tt=Array.from({length:96},(M,V)=>{let O=ie.lights[V];return O?new $e(...O.slice(0,3),O[6]):new $e}),nt=Array.from({length:96},(M,V)=>{var O;return ye(...((O=ie.lights[V])==null?void 0:O.slice(3,6))||[0,0,0])});u.practical.value=tt,u.power.value=nt,u.lights.value=ie.lights.length;const St=ie.events.filter(M=>M[0]==="courtLight").map(M=>M.slice(1)),Tt=ie.lights.map((M,V)=>M[0]>30?V:-1).filter(M=>M>=0),tn=ie.events.filter(M=>M[0]==="careLight").map(M=>M.slice(1)),nn=Tt.slice(St.length).sort((M,V)=>ie.lights[V][0]-ie.lights[M][0]);let ot=1;function on(M,V){const{x:O,z:q}=n.position,K=Math.max(0,Math.min(1,(24-O)/5,(O+2)/6,(q+14)/6,(20-q)/6));ot+=((M.voice===!1?0:1)-ot)*(y?1:1-Math.exp(-V*9)),tn.forEach((ne,be)=>{const Oe=nn[be],st=ie.lights[Oe],De=K>0,fe=De?ne:st;tt[Oe].set(fe[0],fe[1],fe[2],fe[6]);const ct=be===1&&De?1-ot:0;nt[Oe].set(fe[3]+ct*.86,fe[4]*(1-ct*.89),fe[5]*(1-ct*.98)).multiplyScalar(De?K:1)})}let It=!1;function rn(){const M=n.position.x<1&&n.position.z>19;M!==It&&(It=M,St.forEach((V,O)=>{const q=Tt[O],K=M?V:ie.lights[q];tt[q].set(K[0],K[1],K[2],K[6]),nt[q].set(K[3],K[4],K[5])}))}const an=uo(e,Q),sn=vo(e,Q),cn=bo(e,Q);function Nt(M){for(const V of[M.index,...Object.values(M.attributes)])V.onUpload(function(){this.array=null})}function Ke(M){var V;return!o.capture&&((V=M==null?void 0:M.image)!=null&&V.data)&&(M.onUpdate=O=>{O.image.data=null}),M}const Pe=[];for(let[M,V]of ie.draws??Re(ie)){ie.draws&&Nt(V);let O=new ue(V,M==="glass"?ee:Q);O.name=M,O.frustumCulled=!!ie.draws,O.renderOrder=M==="glass"?2:M==="out"?1:0,e.add(O),Pe.push(O)}ie.parts.length=0,g("mesh"),await b();const rt=co(e,u,de,te);let me,Se=null;async function ln(M){let V=performance.now();Se=new Ce,e.add(Se),me=so(M,o);for(let[O,q,K,ne,be=0,Oe=0,st=0]of ie.labels){performance.now()-V>25&&(await b(),V=performance.now());const De=de({...u,luminous:H(/^(nine-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(O)?2.2:0),print:H(null)},_+`uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;out vec4 c;
   void main(){
    vec4 p=texture(print,tc); if(p.a<.025)discard;
    vec3 N=normalize(wn);vec3 l=probeGI(wp,N,shed)+.3183*sunlight*sunVisibility(wp,N)*max(0.,dot(N,sun));
    float beam=smoothstep(.824,.989,dot(front,normalize(wp-eye)));l+=lamp*beam*vec3(10.,11.,12.)/(.28+dot(wp-eye,wp-eye));
    l+=vec3(.16,.156,.141)/(1.+.23*distance(wp,eye));
    c=vec4(pow(p.rgb,vec3(2.2))*(l+luminous*(1.-.32*shed)),p.a);
   }`,"out vec3 wp,wn;out vec2 tc;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let fe=new ue(new et(K,ne),De);fe.position.set(...q),fe.rotation.set(st,be,Oe),fe.renderOrder=1,Se.add(fe),me.bind(fe,O,q[1]>3.2)}g("print"),await jt()}let fn;function jt(){return fn??(fn=un())}async function un(){const M=await f;if(f=null,M.error)throw M.error;const[V,O]=M;At(V,O),await Mn,g("gpu"),await b()}function At(M,V){for(const[O,q]of Object.entries({...M.uniforms,...V}))u[O].value=Ke(q.value);T.refine=M.refine,T.meta=M.meta}let Te=0,Le=o.capture?o.tier:0;const at=new Set;function dn(M){if(o.capture||!T.refine||at.has(M))return;at.add(M);const V=Ae;T.refine(M).then(O=>{if(!O||V!==Ae)return;const{prefix:q,t:K,meta:ne}=O,be=u[q+"fcProbeVolume"];be.value.dispose(),be.value=Ke(K),u[q+"fcProbeSize"].value.set(...ne.grid),u[q+"fcProbeStep"].value=ne.step}).catch(O=>{console.warn("Using compact lighting.",O.message)})}function pn(){o.capture||!o.tier||!o.body||(dn(o.night>=.5?1:0),Le!==o.tier&&!Te&&Ut(o.tier).catch(M=>{console.warn("Using compact materials.",M.message),Te===1&&(o.tier=Le,Ee())}))}async function Ut(M){const V=++Te;if(Ge)throw Error("Restoring graphics");if(M===Le){o.tier!==M&&(o.tier=M,Ee());return}const O=async K=>{if(V!==Te)throw new DOMException("Detail selection changed","AbortError");p.initTexture(Ke(K)),await b()},q=M===0?await wt():await kt([512,1024,2048][M],O);if(V!==Te){Object.values(q).forEach(K=>K.value.dispose());return}for(const K of Object.keys(q))u[K].value.dispose(),u[K].value=Ke(q[K].value);Le=M,o.tier!==M&&(o.tier=M,Ee())}function Ee(){let M=r.clientWidth,V=r.clientHeight,O=o.capture?1:Math.min([.83,1,1.65][o.tier]*Math.min(1.24,devicePixelRatio),[1120,1720,2720][o.tier]/M),q=Math.round(M*O),K=Math.round(V*O);ze.set(q,K),n.aspect=M/V,n.fov=Jn.radToDeg(2*Math.atan(1.196/Math.max(1.12,n.aspect))),n.updateProjectionMatrix(),p.setSize(q,K,!1),d.setSize(q,K);const ne=[.33,.485,.705][o.tier];i.setSize(Math.ceil(q*ne),Math.ceil(K*ne)),k.setSize(Math.ceil(q*ne),Math.ceil(K*ne)),w.setSize(Math.ceil(q/3),Math.ceil(K/3));let be=[2048,4096,4096][o.tier];a.setSize(be,be*.75),x=!0,y=!0}const mn=yo(e,Q);po(e,u);const vn=no(e,u,_),it=e.getObjectByName("Shift workers"),hn=xo(it,Q);function gn(){it.visible=rt.group.visible=!1,m.position.copy(ye(7,4,0)).addScaledVector(D,40),m.lookAt(7,4,0),m.updateMatrixWorld(),B.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),S.visible=L.visible=!1,Se&&(Se.visible=!1),e.overrideMaterial=I,Pe.forEach(M=>M.visible=M.name!=="glass"),p.setRenderTarget(a),p.render(e,m),e.overrideMaterial=null,Pe.forEach(M=>M.visible=!0),S.visible=L.visible=!0,Se&&(Se.visible=!0),x=!1,rt.group.visible=!0}function wn(){re.copy(n),re.position.y*=-1;const M=n.getWorldDirection(ye());M.y*=-1,re.up.copy(ye(0,1,0).applyQuaternion(n.quaternion)),re.up.y*=-1,re.lookAt(re.position.clone().add(M)),re.updateMatrixWorld();const V=pe.clone().applyMatrix4(re.matrixWorldInverse);let O=new $e(...V.normal.toArray(),V.constant),q=re.projectionMatrix.elements,K=new $e((Math.sign(O.x)+q[8])/q[0],(Math.sign(O.y)+q[9])/q[5],-1,(1+q[10])/q[14]);O.multiplyScalar(2/O.dot(K)),q[2]=O.x,q[6]=O.y,q[10]=O.z+1,q[14]=O.w,G.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),u.mirror.value=null,u.reflectOn.value=0,S.visible=!1,Pe.forEach(ne=>{(ne.name==="glass"||ne.name==="detail")&&(ne.visible=!1)}),p.setRenderTarget(i),p.render(e,re),S.visible=!0,Pe.forEach(ne=>ne.visible=!0),u.mirror.value=i.texture,u.reflectOn.value=1}let Ae=0,Ge=!1;ie.draws&&(r.addEventListener("webglcontextlost",M=>{M.preventDefault(),Ae++,Ge=!0,Te++}),r.addEventListener("webglcontextrestored",async()=>{const M=Ae;try{const[V,O,q]=await Promise.all([Sn(b,203909,!0),Zt(!1),wt()]);if(M!==Ae)return;V.draws.forEach(([,K],ne)=>{Nt(K),Pe[ne].geometry=K}),ie.draws=V.draws,At(O,q),Le=Te=0,at.clear(),y=x=!0,Ge=!1}catch(V){if(M!==Ae)return;console.error("Graphics recovery failed",V);const O=document.getElementById("fail");O&&(O.hidden=!1,O.textContent="Graphics unavailable. Reload to reconnect.")}}));function bn(){if(!Ge){me==null||me.trim(!0);for(const M of[d,i,a,k,w,E,j,P])M.dispose();y=x=!0}}function xn(M,V,O){var ne;if(Ge)return;c>=3&&pn(),rn(),on(O,V),mn(n.position),n.updateMatrixWorld(),n.getWorldDirection(u.front.value),C.multiplyMatrices(n.matrixWorld,n.projectionMatrixInverse),y&&l.copy(C).invert(),u.night.value=o.night??0,u.supply.value=o.supply??1,me==null||me.begin(c,M,{state:O,copies:o.copies,licensed:o.licensed,posted:o.posted,cargo:o.cargo,lease:o.lease,exportMW:o.exportMW,arrayMW:o.arrayMW,punk:o.punk,net:o.net,rack:u.supply.value,night:u.night.value,fab:o.fab||{},supply:u.supply.value}),u.rain.value=o.rain||0,u.shower.value=+!!o.shower,rt.update(),u.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-u.night.value)*(1-.83*(o.cloud||0))),u.rotor.value+=u.supply.value*V*12,u.time.value=u.t.value=M,u.heat.value=Math.max(0,(O.temp-90)/60),u.shed.value+=((o.dark??O.dark)-u.shed.value)*(y?1:1-Math.exp(-V*2.4)),u.flicker.value=.981+.017*Math.sin(47*M)-.25*Math.pow(.5+.5*Math.sin(16.32*M),23)*u.shed.value,u.lamp.value=o.lamp&&!n.userData.monitor?1:0,u.wet.value=Math.min(1,o.wet*(1-.985*(o.summer||0))+u.rain.value),u.ev.value=o.ev+(n.userData.monitorEV||0)+.17*(o.summer||0),u.fog.value=o.fog+.71*u.rain.value,u.quality.value=o.tier,u.speed.value=o.motion??.5,u.focus.value=o.focus||6,u.edge.value=o.lens?1:0,u.splash.value=Math.max(0,1-Math.abs(M%23-8)*.5);const q=o.sunset||0;Math.abs(D.y-(.41-q*.115)/Math.hypot(.84,.41-q*.115,.32))>.0018&&(D.set(-.84,.41-q*.115,-.32).normalize(),x=!0),sn(M),cn(M,o),an((ne=o.body)==null?void 0:ne.doors)&&(x=!0),x&&gn(),it.visible=!0,hn(o.body),vn(o.body??null,!!o.third||!!n.userData.monitor,M,u.night.value);const K=ye().copy(n.position).addScaledVector(D,50).project(n);u.sunUV.value.set(.5+.5*K.x,.5+.5*K.y),u.flare.value=n.position.x<7.8&&u.front.value.dot(D)>.48?.087*(1-u.night.value):0,n.position.y<0?u.reflectOn.value=0:o.reflect&&u.wet.value>.015&&n.position.y<5.6&&!(n.position.z>15&&n.position.y>3.2)&&(y||o.tier===2||c%(o.tier?2:4)===0)?wn():(!o.reflect||u.wet.value<=.015||n.position.y>=5.6||n.position.z>15&&n.position.y>3.2)&&(u.reflectOn.value=0),p.setRenderTarget(d),p.render(e,n),s(h,k),s(z,w),s(A,E),Y.uniforms.old.value=j.texture,Y.uniforms.dt.value=y?12:V,s(Y,P),u.meter.value=P.texture,[P,j]=[j,P],s(we,null),me==null||me.trim(),l.copy(C).invert(),y=!1,c++}Ee(),p.setRenderTarget(d);const yn=p.compileAsync(e,n);p.setRenderTarget(null);const Mn=Promise.all([yn,Jt,en]);return o.capture&&await jt(),await b(),{cam:n,renderer:p,render:xn,resize:Ee,quality:Ut,park:bn,get gi(){return T.meta},addDecals:ln,uniforms:u,resetMeter(){y=!0},triangles:Pe.reduce((M,V)=>M+V.geometry.index.count/3,0)}}export{Fo as engine,jo as preload};
