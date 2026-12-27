import{batches as ot,recipes as yt,SUN as Uo,generateStaged as Co}from"./build-CnMQDXXE.js";import{an as ze,c7 as Lo,g as Bt,c8 as $e,c9 as Pt,ca as Re,bC as at,av as St,C as an,cb as kt,cc as Mt,cd as pn,V as ke,a as qt,ce as _n,cf as ht,ak as Qe,bO as mn,cg as Xn,S as Ro,ch as We,al as jt,ci as Ht,cj as Yn,bs as rn,ck as Eo,cl as Oe,cm as hn,D as zt,cn as vn,M as Ee,bE as gn,co as Zn,cp as Oo,cq as An,am as Vo,cr as Fo,b_ as Do,cs as Kn,i as Bo,U as $n,a3 as bn,bw as Go,a1 as qo,L as Qn,P as In,ct as Vt,bJ as Un,b as sn,n as Jn,aE as Ho,m as eo,af as Cn,F as Ln,ax as Wo,aD as _o,H as Xo,B as Yo,c6 as Zo}from"./geometry-C22-t_jF.js";import{W as Ko}from"./webgl-CuduWgN_.js";import{l as $o,c as Qo,i as Rn,f as Jo,p as ea,t as ta,a as en,b as na,d as oa,e as aa,s as cn,g as ra,h as En,j as On,k as ia,m as sa,v as ca,n as la,r as fa}from"./index-CNdefOOY.js";import{t as ua,c as da}from"./club-CIvZAnEv.js";import{r as Vn,a as pa,s as et}from"./rail-DGhCj2bz.js";import{equipment as ma}from"./wearables-DpAyOUQf.js";import{h as ha}from"./humans-ZMnClEMf.js";import"./reserve-CLyX8kNe.js";import"./BufferGeometryUtils-BkoqHRr2.js";import"./library-fQGFKLHL.js";const{sin:se,cos:pe,PI:tt}=Math,tn=tt*2,pt=(...r)=>new ke(...r),Fn={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},va=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function ga(r,h){const f=r*(.0026+.0157*h);return[-.232*h-.029*f,.09*h-.996*f,-.091*h+.089*f]}function ba(r,h){const f=[];function p(t,a,i=1){f.push({name:t,mat:Fn[t]||yt[t],gain:i,g:a,o:{}})}function d(t,a,i,u,m,z,V,M=0,q=1){p(t,new $e(1,14,9).scale(m,z,V).rotateZ(M).translate(a,i,u),q)}function g(t,a,i,u,m){p(t,new Re(i,u,m,32).translate(0,a,0))}function n(t,a,i,u,m=u){const z=pt(...a),V=pt(...i),M=V.clone().sub(z),q=z.add(V).multiplyScalar(.5),x=new Re(m,u,M.length(),8);x.applyQuaternion(new pn().setFromUnitVectors(pt(0,1,0),M.normalize())),p(t,x.translate(q.x,q.y,q.z))}function c(t,a,i,u=11){const m=new kt(a.map(z=>pt(...z)));p(t,new Mt(m,u,i,5))}function e(t,a,i,u){p(t,new Pt(i,u,6,36).rotateX(tt/2).translate(0,a,0))}const{form:y,id:P}=h,k=y==="broth",b=y==="bread",U=P==="bun"||P==="rieu";if(r==="bowl"){p("porcelain",new Lo(va.map(t=>new Bt(...t)),40),1.32),e("jade",.039,.109,.0032),e("rim",.05,.112,.0021),e("jade",-.045,.052,.0035);for(let t=0;t<22;t++){const a=t*tn/22;for(const i of[-1,1]){const u=new $e(1,6,4).scale(.004,.014,.0015);u.rotateZ(.5*i).rotateX(.31).translate(.0055*i,.016,.104).rotateY(a),p(t%3?"jade":"rim",u)}}if(g(k?U?"chilli":"soup":"milk",.024,.101,.096,.014),k)for(let t=0;t<19;t++){const a=[];for(let i=0;i<=10;i++){const u=.04+.017*se(i*.85+t*.49),m=i*.57+t*.78;a.push([pe(m)*u+.011*pe(t),.032+.005*se(i+t),se(m)*u+.019*se(t)])}c("milk",a,.002,24)}else{for(let t=0;t<80;t++){const a=t*2.399,i=.081*Math.sqrt(t/80);d(P==="xoi"&&t%3?"yellow":"milk",se(a)*i,.034+.009*pe(i*14),i*pe(a),.009,.004,.005,se(t))}P!=="xoi"&&(d("porcelain",.038,.046,-.014,.047,.009,.049),d("yellow",.04,.053,-.017,.02,.013,.019))}if(P==="pho"||P==="bun"){for(let t=0;t<5;t++){const a=t*.453-.36,i=t*2.71,u=(M,q,x)=>{const I=.0045*se(M*190+i)+.0019*pe(x*307+i);return pt(M,.038+.0015*t+q+I+x*.32,.064+x).applyAxisAngle(pt(0,1,0),a-1.38)},m=new $e(1,16,8).scale(.026,.0035,.013),z=m.attributes.position;for(let M=0;M<z.count;M++){const q=u(z.getX(M),z.getY(M),z.getZ(M));z.setXYZ(M,q.x,q.y,q.z)}m.computeVertexNormals(),p("brisket",m,.94+.09*(t%3));const V=[];for(let M=-6;M<=6;M++){const q=M/7;V.push(u(.026*q,.0013,.012*Math.sqrt(1-q*q)).toArray())}c("marrow",V,.00128,12)}for(let t=0;t<5;t++){const a=t*2.39;p("onion",new Pt(.0055,.00115,5,14).rotateX(1.31+.39*pe(a)).rotateZ(.19*se(a)).translate(.04*pe(a),.041+.002*se(a),.04*se(a)))}for(let t=0;t<3;t++)p(t===1?"herb":"basil",new $e(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(t*.84-.78).translate(.04,.04,-.029))}else for(let t=0;t<6;t++){const a=t*.43-.28;d(P==="ca"?"cut":P==="rieu"?"shrimp":P==="meal"||P==="xoi"?"mustard":"pork",-.049*pe(a),.046,.06*se(a),.02,.007,.015,t*.52,1.23)}for(let t=0;t<26;t++){const a=t*13.21,i=.053+.03*se(t*4.33);d(t%7===0?"red":t%2?"cuke":"herb",i*pe(a),(k?.038:.054)+.004*se(t*3.7),i*se(a),.003,.002,t%3?.005:.011,t*1.76)}if(k)for(let t=0;t<9;t++){const a=t*.31;d("chilli",pe(a)*.082,.032,se(a)*.082,.005,.001,.005)}}else if(r==="sticks"){const t=k?2:1;for(let a=0;a<t;a++){const i=k?2*a-1:0,u=M=>ga(i,M),m=u(0),z=u(.831),V=u(1);n(k?"cardboard":"metal",m,z,.0022,k?.0042:.006),n(k?"maroon":"brass",z,V,.0042,.0047),k&&n("rim",z,u(.867),.0046)}k||d("metal",-.004,-.003,0,.027,.004,.017,-.29)}else if(r==="mouthful"){if(k)for(let t=0;t<6;t++){const a=.0035*(t-2.5),i=t%2?1:-1,u=-.074-.012*t;c("milk",[[a,-.013,.011],[a,.002,.001],[a,-.009,-.008],[a+i*.005,-.033,-.004+t*.001],[a+.008*pe(t),u*.69,-.014+.003*t],[a+.012*se(t*5),u,-.012+.004*t]],.00174,20)}else d("milk",0,.005,0,.017,.007,.013),d(P==="tam"?"pork":"yellow",0,.013,0,.009,.005,.007);d("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(r==="cup"){g("mug",-.033,.044,.033,.087),e("rim",-.074,.032,.002),e("ivory",.009,.044,.0024);for(let t=0;t<26;t++){const a=t*tn/26;n("jade",[.033*se(a),-.066,.033*pe(a)],[.044*se(a),.009,.044*pe(a)],.0012)}e("metal",.075,.047,.002),p("jade",new Re(.047,.044,.065,36,1,!0).translate(0,.042,0)),e("ivory",.02,.045,.0015);for(let t=0;t<4;t++){const a=t*tt/2;n("metal",[.043*se(a),.01,.043*pe(a)],[.047*se(a),.075,.047*pe(a)],.001)}c("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(r==="liquid"){g(P==="lime"?"cuke":P,.035,.046,.043,.066),P==="coffee"&&e("cut",.063,.044,.002);for(let t=0;t<6;t++){const a=t*tn/6;p("ice",new at(.018,.017,.019).rotateZ(.51*t).rotateX(a).translate(.026*pe(a),.069,.026*se(a)))}P==="lime"&&d("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(r==="wrap"){if(b){d("crust",0,.014,-.109,.042,.027,.116,0,1.48),d("crust",0,-.023,-.107,.041,.018,.112,0,1.18),d("cut",0,-.011,-.108,.044,.007,.11);for(let i=0;i<5;i++){const u=-.021-.036*i;d("pork",.002,-.006,u,.044,.008,.021,.06*i),d("cuke",.017,.003,u,.028,.004,.024,-.18),d("shrimp",-.02,0,u,.023,.005,.019,.2),d("cut",.002,.037-.017*((i-2)/2)**2,u-.016,.029,.003,.006);for(const m of[-1,1])d("herb",m*.041,.004,u,.014,.004,.012,m*.53)}}else{d("milk",0,0,-.069,.027,.024,.075);for(let i=0;i<4;i++){const u=-.018-i*.029;d("shrimp",-.006,.012,u,.02,.013,.012),d("cuke",.016,-.006,u,.012,.015,.016),d("herb",.001,.001,u,.012,.023,.016)}}const t=b?.045:.029,a=b?.175:.116;p("paper",new Re(t+.002,t-.002,b?.112:.072,22,1,!0).rotateX(tt/2).translate(0,0,-a),.79),d("chalk",0,0,b?-.231:-.152,t*.96,t*.95,.007,0,.83);for(const[i,u,m]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])p(m,new Re(t+.0029,t+.0025,u,23,1,!0).rotateX(tt/2).translate(0,0,-a*i));for(let i=0;i<4;i++)for(const u of[-1,1]){const m=u*.54+i*.098;d("maroon",t*se(m),t*pe(m),-a,.003,.002,.012,-m)}}else if(r==="quilt"){const t=new St(1,1,48,44);p("maroon",t,1.52)}const A=ot({parts:f})[0][1],w=A.attributes.params;for(let t=0;t<w.count;t++)w.setX(t,-3);if(r==="quilt"){const t=A.attributes.tint;for(let a=0;a<w.count;a++){const i=a%49,u=Math.floor(a/49),m=u===0||u===3||i===2||i===46,V=u===2&&i%3===1?[7,"b2754b"]:m?Fn.vermilion:yt.maroon,M=1.48+.11*pe(i*tt/3)*pe(u*tt/3)+.09*se(i*3.3+u*4.87),q=new an("#"+V[1]).multiplyScalar(M);t.setXYZ(a,q.r,q.g,q.b)}}for(const t of f)t.g.dispose();return A}function wa(r,h){if(r.userData.taken===h.taken)return;const{position:f}=r.attributes;if(!r.userData.tip){const d=r.userData.tip=[],g=h.form==="bread",n=g?.044:.028;for(let c=0;c<f.count;c++){const e=f.getZ(c),y=f.getX(c)/n,P=f.getY(c)/n,k=wt((e+(g?.108:.077))/(g?.101:.071));if(k<=0)continue;const b=1-.23*Math.min(1,y*y+.43*P*P);d.push(c,e,k*b)}}const p=r.userData.tip;for(let d=0;d<p.length;d+=3)f.setZ(p[d],p[d+1]-p[d+2]*h.taken);f.needsUpdate=!0,r.computeVertexNormals(),r.userData.taken=h.taken}function xa(r,h,f){const{position:p}=r.attributes;for(let d=0;d<p.count;d++){const g=d%49/48,n=1-Math.floor(d/49)/44,c=-.51+g*1.17,e=-.983+n*(1.067+h)+.01*pe(22*g)-n*n*.093*wt((-c-.1)*5),y=.017*se(35*g-2*n)+.009*pe(21*g+11*n)+.007*se(45*g+14*n),P=1-wt((Math.abs(c-.015)-.124)*3.78),k=.077*Math.exp(-((e+.817)**2)*112),b=.121*Math.exp(-((e+.406+.16*c)**2)*36),U=.034*wt((n-.89)*14),A=.034*Math.sin(2.75*f)*Math.max(0,e),t=-.071-.055*wt((-e-.35)*2.2)+P*(.289+b+k+A)+y+U-1.62*Math.max(0,-e-.934,-c-.416);p.setXYZ(d,c,t,e)}p.needsUpdate=!0,r.computeVertexNormals()}const wt=r=>Math.max(0,Math.min(1,r))**2*(3-2*Math.max(0,Math.min(1,r)));function ya(r,h){const f=new Map;let p;return function(g){if(p!==g){for(const n of f.values())r.remove(n),n.geometry.dispose();f.clear(),p=g}if(g)for(const[n,c]of Object.entries(g.tools)){let e=f.get(n);e||(e=new ze(ba(n,g),h),e.name="Lan · "+n,e.matrixAutoUpdate=!1,e.frustumCulled=!1,r.add(e),f.set(n,e)),n==="quilt"&&xa(e.geometry,g.pull,g.t),n==="wrap"&&wa(e.geometry,g),e.visible=n!=="mouthful"||g.swallow<.999,e.matrix.copy(c),e.matrixWorldNeedsUpdate=!0}}}function ka(r){const h=r.filter(e=>e[0]==="skyLamp").map(([,e,y,P,k])=>new qt(e,y,P,k)),f=Array.from({length:10},()=>new qt),p=new Float32Array(f.length),{sin:d,cos:g}=Math;function n(e,y,P,k,b,U,A){if(A>=p[y-1])return;let w=y-1;for(;w>e&&A<p[w-1];)f[w].copy(f[w-1]),p[w]=p[w-1],w--;p[w]=A,f[w].set(P,k,b,U)}function c(e){if(!(e!=null&&e.sky)||e.y<10){if(f[0].w!==0)for(const b of f)b.set(0,0,0,0);return}p.fill(1/0);const y=-d(e.yaw),P=-g(e.yaw);for(const b of h){const U=b.x-e.x-4*y,A=b.z-e.z-4*P;n(0,4,b.x,b.y,b.z,b.w,U*U+A*A)}const k=e.pedal?.86:.59;f[4].set(e.x+y*k,e.y+(e.pedal?.765:.986),e.z+P*k,10+e.yaw+e.bar),p[4]=0;for(const b of e.traffic){if(!b.visible)continue;const U=b.x-e.x,A=b.z-e.z,w=U*y+A*P;if(w<-6)continue;const t=b.yaw+b.bar;n(5,10,b.x-.645*d(t),b.y+.94,b.z-.645*g(t),(b.electric?10:-10)+t,U*U+A*A+Math.max(0,-w)*16)}for(let b=0;b<f.length;b++)p[b]===1/0&&f[b].set(0,0,0,0)}return{data:f,update:c}}const Ma={danco:[.13,.67,1],repo:[.13,.76,1],power:[1,.43,.21],online:[.13,.4,1],mach:[.18,1,.27],net:[1,.072,.032],im:[.04,.99,.92],pulse:[.027,.45,1],os:[.095,.47,1],ride:[.042,.95,.86],maze:[1,.51,.104],fab:[1,.39,.16]},za=r=>r>=288?4:0,to=r=>r==="nine-court"?"maze":r.startsWith("ident-")?r.slice(6):null;function Pa(r,h=4){const f=[],p=new Float32Array(h*4),d=new Float32Array(h*4),g=new Float32Array(h*4);for(const[y,P,k,b,U=0]of r){const A=Ma[to(y)];if(!A||!(k>0&&b>0))continue;const[w,t,a]=P,i=Math.sin(U),u=Math.cos(U),m=f.find(M=>!M.both&&M.rgb===A&&M.w===k&&M.h===b&&M.nx*i+M.nz*u<-.999&&Math.hypot(M.x-w,M.y-t,M.z-a)<.24);if(m){m.both=!0,m.x=.5*(w+m.x),m.y=.5*(t+m.y),m.z=.5*(a+m.z);continue}const z=Math.min(8.5,3.05*k*b),V=Math.min(6.4,2.05+1.6*Math.sqrt(k*b));f.push({x:w,y:t,z:a,w:k,h:b,nx:i,nz:u,rgb:A,power:z,invReach:1/(V*V),both:!1})}const n=new Int32Array(h+1),c=new Float64Array(h+1);function e(y,P){if(!h)return 0;const k=P===0?Math.min(3,h):h;c.fill(196);for(let A=0;A<f.length;A++){const w=f[A],t=(w.x-y.x)**2+(w.y-y.y)**2+(w.z-y.z)**2;if(t>=c[k])continue;let a=k;for(;a&&c[a-1]>t;)c[a]=c[a-1],n[a]=n[a-1],a--;c[a]=t,n[a]=A}let b=0;const U=Math.sqrt(c[k]);for(;b<k&&c[b]<c[k];b++){const A=f[n[b]],w=b*4,t=Math.min(1,(U-Math.sqrt(c[b]))/1.9),a=A.power*t*t*(3-2*t);p[w]=A.x,p[w+1]=A.y,p[w+2]=A.z,p[w+3]=A.invReach,d[w]=A.nx,d[w+1]=A.nz,d[w+2]=(A.both?-.5:.5)*A.w,d[w+3]=.5*A.h,g[w]=A.rgb[0]*a,g[w+1]=A.rgb[1]*a,g[w+2]=A.rgb[2]*a,g[w+3]=.13+.305*A.w*A.h}return b}return{centers:p,panels:d,watts:g,update:e}}function Sa(){if(typeof document>"u")return null;const r=document.createElement("canvas");r.width=512,r.height=1536;const h=r.getContext("2d"),f=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[d,g]of f.entries())h.save(),h.translate(0,d*128),h.fillStyle=["#320f10","#042025","#041824","#211010"][d%4],h.fillRect(0,0,512,128),h.strokeStyle=h.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][d%4],h.lineWidth=4,h.strokeRect(5,6,502,116),h.font="800 76px Arial",h.textAlign="center",h.fillText(g,256,92,458),h.restore();const p=new Xn(r);return p.anisotropy=4,p.colorSpace=Ro,p}function ja(r,h,f){const p=[],d=[];let g=47178;const n=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,c=(w,t,a,i,u,m,z,V=n())=>{p.push(w,t,a,V),d.push(i,u,m,z)};function e(w,t,a,i,u){const m=n();c(w,t+.17,a,i+.14,.34,u+.14,1,m),c(w+i*.24,t+.94,a-.48,i*.31,1.56,u*.44,1,m);for(let z=0;z<2;z++)c(w-i*.28,t+.83,a+.59-z*1.42,1.06,1.21,1.07,2),c(w-i*.28,t+1.45,a+.59-z*1.42,1.12,.087,1.13,1,m);if(m>.31){const z=w+i*.3,V=a-.8,M=2+4.3*m;c(z,t+M*.5+1.68,V,.089,M,.089,1),c(z+.06,t+M+1.42,V,1.53,.132,.11,1),c(z,t+M+1.75,V,.149,.21,.151,3,m)}m>.45&&(c(w,t+.668,a+u*.46,i*.76,.83,.39,4,m),c(w,t+.668,a-u*.46,i*.79,.83,.39,4,m))}function y(w,t,a,i){e(w,t,a,6.85,6.34);const u=i>=40,m=u?w>0?-1:1:a>0?-1:1,z=u?3.43:3.165,V=n();function M(x,I,C,O,F,B,Z=1,J=V){const T=(z+C)*m;u?c(w+T,I,a-x*m,B,F,O,Z,J):c(w+x*m,I,a+T,O,F,B,Z,J)}c(w,t*.5,a,6.91,t,6.38,6,V);for(const x of[-1,1])M(2.98*x,t*.5,.32,.14,t,.15,2),M(3.04*x,t*.5,.18,.29,t,.34);const q=Math.min(7,Math.floor((t-.45)/2.781));for(let x=0;x<q;x++){const I=t-.91-x*2.781,C=n();if(M(0,I,.24,5.99,1.64,.22,7,C),M(0,I+.86,.39,6.1,.137,.82,1),C>.33){M(0,I-.57,.86,5.96,.116,.67,1),M(0,I-.13,1.14,5.91,.82,.035,8,C),M(0,I+.294,1.14,5.91,.057,.066);for(let O=-1;O<=1;O++)M(2.91*O,I-.13,1.14,.059,.87,.062);C>.61&&M(1.67,I-.18,1.18,1.25,.74,.08,4)}C<.48&&M(C<.25?1.67:-1.86,I+.23,.62,1.07,.61,.534,9,C),C>.69&&x>0&&M(-.94,I+.73,.75,3.59,.25,1.29,10,C)}if(i%4===1||i%7===2){const x=t<=24||V>.61,I=x?t+1.32:t-3.72,C=x?.3:1.43;for(const O of[-2.13,2.13])M(O,I-.35,C,.115,2.46,.17,1);M(0,I,C+.18,5.62,1.405,.24,11,((i*5+3)%12+.5)/12)}}let P=0;for(const[w,t,a,i]of f)w==="rimRoof"&&y(t,a,i,P++);function k(w,t,a,i,u,m=!1){const z=n(),V=u>39;if(c(w,u*.5-3,t,a,u+6,i,0,z),V||m){if(c(w+a*.37,u*.51,t,a*.35,u*1.05,i*.49,1,z),c(w,u+1.8,t,a*.86,3.96,i*.81,0,z),c(w,u+3.9,t,a*.9,.23,i*.84,z>.52?5:1,z),z>.46)for(const M of[-1,1])c(w+M*a*.415,u*.51,t-i*.505,.34,u*1.021,.39,1,z),c(w+M*a*.44,u*.51,t+i*.505,.39,u*1.021,.39,1,z);if(m){for(let M=0;M<3;M++){const q=.68-M*.16;c(w,u+7+M*5.99,t,a*q,6,i*q,0,z),c(w,u+10+M*5.99,t,a*q+.24,.25,i*q+.24,5,z)}c(w,u+27,t,.32,10,.32,1,z),c(w,u+32.3,t,.37,.46,.37,3,z)}else e(w,u+4,t,a*.78,i*.74)}else e(w,u,t,a,i)}for(let w=-10;w<=12;w++)for(let t=-10;t<=10;t++){const a=10.65*w+1.6*(n()-.5),i=10.65*t+1.7*(n()-.5);if(a>-81&&a<89&&i>-59&&i<60)continue;const u=Math.max(Math.abs(a-6)*.77,Math.abs(i)),m=u>79,z=m&&(w===2&&t===8||w===-10&&t===1||w===-1&&t===-9||w===9&&t===-8);if(!z&&m&&n()<.49)continue;const V=z?65:Math.floor((m?13:4)+(m?10:11)*n()**1.5)*2.81;k(a,i,6.2+3.7*n(),6.7+3.3*n(),V,z)}const b=new _n().copy(new at);b.setAttribute("block",new ht(new Float32Array(p),4)),b.setAttribute("span",new ht(new Float32Array(d),4)),b.instanceCount=p.length/4;const U=new Qe({glslVersion:mn,uniforms:{...h,roofPrint:{value:Sa()}},vertexShader:`
   in vec4 block,span;
   out vec3 P,N,local;
   flat out vec4 building;
   flat out float seed;
   void main(){
    local=position*span.xyz;
    P=local+block.xyz;N=normal;
    building=span;seed=block.w;
    // Beyond the playable district, compress only depth. Preserve all
    // projected coordinates and the parallax of near and far skylines.
    vec4 clip=projectionMatrix*viewMatrix*vec4(P,1.);
    if(clip.w>82.){
     float d=82.+39.*(1.-exp((82.-clip.w)/39.));
     clip.z=(-projectionMatrix[2][2]+projectionMatrix[3][2]/d)*clip.w;
    }
    gl_Position=clip;
   }`,fragmentShader:`
   in vec3 P,N,local;
   flat in vec4 building;
   flat in float seed;
   uniform float night,shed,time,rain;
   uniform vec3 sun,sunlight;
   uniform sampler2D roofPrint;
   out vec4 color;
   float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   void main(){
    vec3 V=normalize(cameraPosition-P);
    float d=distance(P,cameraPosition),a=building.w;
    float face=max(0.,dot(sun,N)),rim=pow(1.-max(0.,dot(N,V)),4.);
    float top=smoothstep(.1,.5,local.y/building.y);
    float shade=mix(.41,1.,smoothstep(-.1,28.,P.y));
    vec3 paint=mix(vec3(.084,.107,.122),vec3(.278,.209,.154),seed);
    vec3 ambient=mix(vec3(.22,.31,.45),vec3(.043,.069,.123),night);
    vec3 light=ambient+sunlight*face*.213;
    vec3 lo=paint*shade*light;
    float u=local.x*N.z-local.z*N.x;
    float across=dot(abs(N.zx),building.xz);
    float frontU=u/max(.001,across)+.5;
    float frontV=local.y/building.y+.5;
    if(a<.5&&N.y==0.){
     float x=local.x*N.z-local.z*N.x;
     float width=dot(abs(N.zx),building.xz);
     vec2 v=vec2((x/width+.5)*floor(width/(1.02+.61*seed)),P.y/2.81);
     vec2 cell=floor(v),f=fract(v);
     float r=hash(cell+seed*135.),street=hash(vec2(seed*42.,cell.y));
     float wall=mix(.11,.31,step(.44,seed)*step(seed,.73));
     float pane=step(wall,f.x)*step(f.x,1.-wall)*step(.26+.14*seed,f.y)*step(f.y,.86);
     float mullion=.69*(1.-smoothstep(.009,.039,abs(f.x-.5)))*step(.37,seed);
     float louvre=.18*step(.72,seed)*step(.73,fract(f.y*13.));
     float balcony=step(.74,street)*step(.13,f.y)*step(f.y,.211);
     float rib=step(.965,f.x)*step(seed,.5);
     lo*=(.83+.24*street)*(.73+.29*f.y)*(1.-.45*rib);
     vec3 glass=ambient*(.21+.24*r)+sunlight*(.002+.007*rim);
     glass+=sunlight*pow(max(0.,dot(reflect(-V,N),sun)),34.)*(.19+.21*r);
     float occupied=step(.82-.19*night+.17*shed,r);
     vec3 lamp=mix(vec3(1.31,.51,.174),vec3(.32,.83,1.03),step(.63,street));
     vec3 room=lamp*(.3+1.02*hash(cell*2.86+seed))*(.51+night)*occupied;
     room*=1.-.59*step(.58,f.x)*step(.51,hash(cell+seed));
     lo=mix(lo,(glass+room)*(.49+.44*f.y)*(1.-mullion-louvre),pane);
     lo+=.08*light*step(.964,f.y)*step(.5,street);
     lo=mix(lo,paint*light*(.55+top),balcony);
     lo+=rim*ambient*.15;
    }else if(a>1.5&&a<2.5){
     lo=light*vec3(.195,.238,.266)*(.43+.49*step(.32,fract(P.y*8.)));
    }else if(a>2.5&&a<3.5){
     lo=vec3(6.,.17,.03)*(.27+step(.53,sin(time*2.13+seed*7.)));
    }else if(a>3.5&&a<4.5){
     lo=vec3(.043,.115,.056)*light*(.6+.61*hash(floor(P.xz*6.)));
    }else if(a>4.5&&a<5.5){
     lo=mix(vec3(.19,1.12,1.36),vec3(1.53,.44,.22),step(.57,seed))*(.62+night);
    }else if(a>5.5&&a<6.5&&N.y==0.){
     vec2 tiles=vec2(frontU*5.,(building.y-P.y)/2.781);
     vec2 cell=floor(tiles),f=fract(tiles);
     float panel=hash(cell+seed);
     float damp=hash(floor(vec2(u*5.,P.y*.32)));
     lo*=.47+.37*damp+.19*panel+.24*f.y;
     float sash=step(.55,hash(vec2(cell.x,seed)+91.))*step(.22,f.y)*step(f.y,.71)*step(.13,f.x)*step(f.x,.83);
     vec3 window=ambient*.14+step(.68,panel)*vec3(.71,.37,.157)*(.33+night);
     lo=mix(lo,window,sash);
     lo*=1.-.52*step(.97,f.x)-.24*step(.946,f.y);
    }else if(a>6.5&&a<7.5&&across>3.){
     float pane=frontU*(seed>.48?6.:4.),cell=floor(pane),fx=fract(pane);
     float r=hash(vec2(cell,seed*382.));
     float bars=step(.056,fx)*step(fx,.941)*step(.046,frontV)*step(frontV,.949);
     bars*=1.-.75*step(.74,frontV)*step(frontV,.776);
     vec3 glow=mix(vec3(.96,.45,.18),vec3(.21,.62,.61),step(.81,seed));
     float bright=step(.47-.19*night+.18*shed,hash(vec2(floor(cell*.5),seed*172.)));
     glow*=bright*(.31+.64*night)*(.21+.75*r)*(.42+.47*frontV);
     float curtain=step(.47,seed)*(.76+.24*sin(fx*34.));
     glow*=1.-.48*curtain-.43*step(.6,r)*step(frontV,.29);
     vec3 glass=glow+ambient*(.075+.138*r)+light*.071*rim;
     lo=mix(light*.034,glass,bars);
    }else if(a>7.5&&a<8.5){
     if(across>3.&&fract(frontU*24.)>.146&&frontV>.075&&abs(frontV-.72)>.035)discard;
     lo*=.53;
    }else if(a>8.5&&a<9.5){
     vec2 p=vec2((frontU-.35)*1.69,frontV-.52);
     float vent=length(p)<.359?.44+.15*step(.54,fract(length(p)*31.)):1.;
     lo=vec3(.41,.38,.31)*light*vent;
    }else if(a>9.5&&a<10.5){
     lo=light*mix(vec3(.19,.059,.033),vec3(.37,.31,.21),step(.57,fract((P.x+P.z)*4.)));
    }else if(a>10.5&&across>4.){
     vec3 ink=texture(roofPrint,vec2(frontU,1.-seed+(frontV-.5)/12.)).rgb;
     lo=ink*(.73+night*1.05)*(1.-.78*shed)+light*.044;
    }
    float mist=1.-exp(-max(0.,d-20.)*(.009+.006*rain));
    vec3 haze=mix(vec3(.394,.496,.589)+vec3(.75,.37,.094)*pow(max(0.,dot(-V,sun)),4.),vec3(.013,.026,.054),night);
    color=vec4(mix(lo,haze,mist),1.);
   }`}),A=new ze(b,U);return A.name="Saigon · Distant wards",A.frustumCulled=!1,A.renderOrder=2,r.add(A),A}const Dn=[1,.86,.73];function Na(){let r=0,h=0,f=0,p=0,d=0,g=.6,n=9,c=0;function e(y){h=f=p=d=0,g=y}return{reset(){r=0,n=9,c=0,e(.6)},step(y,P){return P?(!(y>0)||y>.12||(c=Math.max(0,c-y),g>0?g-=y:(h+=y,d++,f+=y>.024,p+=y<.019,h>=1.15&&d>=18&&(f>d*.08&&f>=3&&r<2?(c>0&&(n=Math.min(36,n*1.5)),r++,c=0,e(1.35)):r&&p>d*.97&&h>=n?(r--,c=5,e(2)):(p<=d*.97||!r)&&e(0)))),Dn[r]):(this.reset(),1)}}}const Ft=96,vt=4,Dt=Math.sqrt(54)+.001;function Ta({lights:r,events:h}){if(r.length>Ft)throw Error("Practical light budget exceeded");const f=new Float32Array(4*Ft),p=new Float32Array(3*Ft),d=new Float32Array(4*Ft/vt),g=r.slice(),n=Uint8Array.from(r,(i,u)=>u),c=new Uint8Array(r.length);function e(i,u,m=0,z=1){f[4*i]=u[0],f[4*i+1]=u[1],f[4*i+2]=u[2],f[4*i+3]=u[6],p[3*i]=(u[3]+m*.86)*z,p[3*i+1]=u[4]*(1-m*.89)*z,p[3*i+2]=u[5]*(1-m*.98)*z}function y(i,u){let m=1/0,z=-1/0,V=1/0,M=-1/0;for(let I=i;I<u;I++){const[C,,O]=g[n[I]];m=Math.min(C,m),z=Math.max(C,z),V=Math.min(O,V),M=Math.max(O,M)}if(u-i<=vt){const I=i/vt*4;d[I]=m-Dt,d[I+1]=V-Dt,d[I+2]=z+Dt,d[I+3]=M+Dt;for(let C=i;C<u;C++){const O=n[C];c[O]=C,e(C,g[O])}return}const q=z-m>M-V?0:2;n.subarray(i,u).sort((I,C)=>g[I][q]-g[C][q]||I-C);const x=i+vt*Math.ceil((u-i)/(2*vt));y(i,x),y(x,u)}const P=h.filter(i=>i[0]==="courtLight").map(i=>i.slice(1)),k=h.filter(i=>i[0]==="careLight").map(i=>i.slice(1)),b=r.map((i,u)=>i[0]>30?u:-1).filter(i=>i>=0),U=b.slice(P.length).sort((i,u)=>r[u][0]-r[i][0]);if(b.length<P.length+k.length)throw Error("Missing replacement light slots");let A=1,w=!1,t=!1;y(0,r.length);function a({x:i,z:u},m,z,V){const M=i<1&&u>19,q=Math.max(0,Math.min(1,(24-i)/5,(i+2)/6,(u+14)/6,(20-u)/6)),x=q>0;(M!==w||x!==t)&&(w=M,t=x,P.forEach((I,C)=>{g[b[C]]=M?I:r[b[C]]}),k.forEach((I,C)=>{g[U[C]]=x?I:r[U[C]]}),y(0,r.length)),A+=((m.voice===!1?0:1)-A)*(V?1:1-Math.exp(-z*9)),x&&k.forEach((I,C)=>e(c[U[C]],I,C===1?1-A:0,q))}return{positions:f,power:p,bounds:d,update:a}}const no=new Set(["number1","number2","number3","number4","number5","number6","damp","stain","club-club","market-menu","market-sen","work-smr","work-micro","work-pv","work-turbine"]),Aa=new Set([...no,"mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),Ia=(r,h)=>"./prints/"+r+"-"+h+".webp";function Ua(r,h=640){const f=document.createElement("canvas");f.width=Math.min(640,Math.max(256,h)),f.height=Math.round(f.width*252/640);const p=f.getContext("2d");f.width!==640&&p.scale(f.width/640,f.height/252);let d;function g(n,{state:c}={}){var a;const e=r.startsWith("run-copper"),y=r==="run-spur"||r==="run-back",P=c!=null&&c.relays?$o(c):"house",k=r.slice(-1),b=y||(e?(a=c==null?void 0:c.relays)==null?void 0:a.has(k):!!P),U=y?"NHÀ TRỰC":e?"H-3   /   "+k:"H-3   ·   "+Qo[P].toUpperCase(),A=y?"BANK  1    /    CONTROL":e?b?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":c!=null&&c.answered?"MẸ NGHE RỒI":b?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(d===U+A)return!1;d=U+A;const w=b?"#72ffe5":"#ff965b";p.fillStyle="#071c21",p.fillRect(0,0,640,252),p.lineWidth=6,p.strokeStyle=w,p.strokeRect(10,10,620,232);function t(i,u,m,z,V,M){p.fillStyle=V,p.font="bold "+m+"px Arial",p.textAlign="center",p.fillText(z,i,u,M)}return y&&t(100,167,122,r==="run-back"?"→":"←",w,136),t(y?390:320,125,y?83:76,U,"#f5f4d9",y?432:562),t(y?390:320,201,44,A,w,y?425:558),!0}return g(),{canvas:f,update:g,fullWidth:640}}const{sin:oe,cos:we,PI:Gt,abs:gt,floor:Ce}=Math,Ie=Gt*2,Ze=r=>Math.min(1,Math.max(0,Number.isFinite(r)?r:0)),mt=r=>String(Ce(r)).padStart(2,"0"),Ue="#08151c",ne="#8af4cf",Le="#65caff",Pe="#fa537d",ae="#ffc266",te="#f3ebd6",me="#87abb1",nn=["laser","mill","print","repair","matter"],Ca=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function La(r,h=1/0){if(/^run-(spur|back|voice|copper[ABC])$/.test(r))return Ua(r,h);const f=/^run-([0-9]|1[0-5])$/.exec(r),p=r.startsWith("link-neon-m"),d=r==="club-screenOS",g=r==="club-screenFlow",n=d?Rn("ident-os",228):p?Rn("ident-net",145):null,c=r.startsWith("fab-")?nn.indexOf(r.slice(4)):-1;if(!p&&!f&&!d&&!g&&c<0)return null;const e=f?Number(f[1]):-1,y=document.createElement("canvas"),P=y.getContext("2d",{alpha:!1}),k=640,b=c>=0?400:g?698:d?364:350,U=d?960:k;y.width=Math.min(U,Math.max(256,h)),y.height=Math.round(y.width*b/k),P.scale(y.width/k,y.height/b);const A="ui-monospace,Menlo,Consolas,monospace",w="Arial, sans-serif",t=(j,L,E,N,s)=>{P.fillStyle=j,P.fillRect(L,E,N,s)};function a(j,L,E,N,s=15,v=640,S="left",D=A){P.font="bold "+s+"px "+D,P.fillStyle=j,P.textAlign=S,P.fillText(L,E,N,v)}function i(j,L,E,N,s=0){P.beginPath(),P.arc(L,E,N,0,Ie),s?(P.strokeStyle=j,P.lineWidth=s,P.stroke()):(P.fillStyle=j,P.fill())}function u(j,L,E=0){P.beginPath();for(const[N,s]of L)P.lineTo(N,s);E?(P.lineWidth=E,P.strokeStyle=j,P.stroke()):(P.fillStyle=j,P.fill())}const m=(j,L,E,N)=>u(j,Array.from({length:E+1},(s,v)=>N(v/E,v)),L),z=(j,L,E,N,s,v,S)=>m(j,2,48,D=>[L+N*we(v+(S-v)*D),E+s*oe(v+(S-v)*D)]);function V(j,L,E,N){const s=P.createLinearGradient(0,E,0,E+N);s.addColorStop(0,j),s.addColorStop(1,L),t(s,0,E,k,N)}function M(j,L,E,N,s=23){for(let v=0;v<E;v+=s)t("#d1ffff19",j+v,L,1,N);for(let v=0;v<N;v+=s)t("#d1ffff19",j,L+v,E,1)}function q(j,L,E,N,s,v=7){t("#97b9cc36",L,E,N,v),t(j,L,E,N*Ze(s),v)}function x(j,L,E="MÁY  "+mt(9+e%8)){t("#14232c",0,0,k,38),t(L,0,37,k,2),u(L,[[13,19],[24,8],[35,19],[24,30]]),u(Ue,[[20,19],[24,15],[28,19],[24,23]]),a(te,j,46,26,18,381),a(L,E,622,25,15,186,"right")}function I(j,L,E,N,s,v,S){m(j,2.3,82,D=>[L+D*N,E+s*(1-Ze(S*(.75+.13*oe(15*D+v)+.1*we(33*D+v)+.11*oe(57*D+2*v))))])}function C(j,L){const E=Ce(131+8*we(j*.71)+5*oe(j*1.76));if(L){x("BẾN ĐUA    /    VÒNG 03",ae,"TÂN PHÚ TRUNG"),a(ae,"01",24,125,70),a(te,"LỤC BÌNH",120,98,28,180,"left",w),a(me,"CỰ LY   1.8 km",122,127,16);for(let v=0;v<4;v++){const S=180+v*41;a(me,mt(v+2),24,S,20),a(te,["HỒNG","MÈO MƯA","QUÂN","BẮC"][v],73,S,19),a(ae,"+"+(1.2+v*2.8+.28*oe(j+v)).toFixed(2),243,S,18),t("#29515a",22,S+9,268,1)}const s=v=>[463+106*oe(Ie*v)+26*oe(3*Ie*v+.31),173+93*we(Ie*v)+31*oe(Ie*2*v)];m("#274358",18,86,s),m(Le,2,86,s);for(let v=4;v>=0;v--)i(v?Pe:ae,...s((j*.043-v*.048)%1),v?5:9);a(ae,E+"  km/h",465,328,25,190,"center");return}V("#2a175a","#ff9165",0,174),i("#ffe384",345,131,86);for(let s=0;s<13;s++)t("#f05d68",254,76+s*8,184,1+s*.22);for(let s=0;s<49;s++){const v=12+gt(oe(s*1.57+.2)*oe(s*23))*117*Math.min(1,gt(s-25)/17);t("#271333",s*13,174-v,14,v),t("#784894",s*13,177-v,2,v);for(let S=0;S<v/9-1;S++)t(S%4?ae:Pe,4+13*s,172-v+S*9,4,2)}V("#8f3363","#180f3e",173,179);for(let s=-12;s<=12;s++)u("#e68eff68",[[320+s*9,174],[320+s*78,350]],1);for(let s=0;s<13;s++){const v=(s+j*4)%13/13;t("#f5749d",0,174+176*v*v,640,1+v);for(const S of[-1,1])t(Le,320+S*(21+290*v*v),172+176*v*v,3+8*v,1+4*v)}const N=315+107*oe(j*.68);for(let s of[-1,1])u("#71eff4aa",[[N+22*s,271],[N+77*s,350],[N+159*s,350]]),u(Ue,[[N,208],[N+53*s,277],[N+43*s,302],[N,309]]),u(Pe,[[N,218],[N+48*s,275],[N+26*s,279]]),t(ae,N+(s<0?-42:18),284,24,7);a(te,"BẾN ĐUA",18,41,28,206,"left",w),a(te,"01 / 05",621,41,24,185,"right"),a(te,E+" km/h",618,328,24,195,"right")}function O(j,L){if(L){x("CORTEX    /    VOICE",ne,"NHÀ    •    H-3"),M(20,64,600,181);for(let E=0;E<130;E++){const N=E/130,v=5+(.12+.48*oe(10*N)**2+.37*we(N*21)**2)*(18+59*gt(oe(E*73.34+j*3)));t(N<j*.15%1?ne:"#428285",22+4.57*E,151-v,2.91,v*2)}t(ae,22+594*(j*.15%1),55,2,196),a(te,"“Mẹ ơi, con đây.”",22,302,34,422,"left",w),a(ae,"00:0"+Ce(j%6.667),614,302,21,113,"right")}else{x("HẺM   /   CORTEX     •   mai.h3",Le);const E=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],N=Ce(j*11)%106;t("#122630",0,39,56,284),E.forEach((s,v)=>{const S=76+30*v;a("#567179",mt(v+1),14,S,16),a([me,Le,Pe,ae,ne,Pe,me,te][v],v===7?s.slice(0,N):s,77,S,19,483)}),t(ne,77+Math.min(N,E[7].length)*11.5,268,9,19),t("#18506a",0,319,640,31),a(te,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function F(j,L){const E=[Pe,ae,ne,Le,"#aa99ff","#f789ac"];x("TẦNG SỐ    /    "+(L?"MIX":"TRACKS"),Pe,"128 BPM    •    4/4");for(let N=0;N<(L?12:6);N++){const s=E[N%6],v=j*128/60,S=.5+.5*we((v+N*.23)*Ie/(1+N%4));if(L){const D=23+N*50;for(let $=0;$<19;$++)t($<S*9+6?$>12?Pe:s:"#183742",D,231-$*9,36,6);i("#224757",D+17,271,18),u(te,[[D+17,271],[D+17+14*oe(N),271-14*we(N)]],3),a(s,mt(N+1),D+17,321,18,34,"center")}else{const D=65+N*43;t("#162737",13,D,613,39),t(s,13,D,5,39),a(s,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][N],29,D+25,15);for(let $=0;$<16;$++){const re=108+32*$,ge=($+2*N)%(N<3?4:3)===0||N>3&&$%7===1;if(t(ge?s:"#2b3e54",re,D+4,29,30),ge)for(let he=0;he<8;he++){const Se=1+11*gt(oe(he*34+N));t("#132133a0",re+he*3+3,D+19-Se,2,Se*2)}}t(te,108+32*(v%16),D-2,3,43)}}}function B(j,L,E){if(L){x("MẠNG XÓM    /    HẺM 12",ae,"4   ONLINE");const S=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[D,[$,re]]of S.entries()){const ge=D%2?215:23,he=57+D*60,Se=D%2?ae:ne;t(D%2?"#3d3232":"#14393a",ge,he,405,52),i(Se,ge+24,he+26,13),a(Se,$,ge+48,he+33,15),a(te,re,ge+102,he+32,19,283,"left",w)}a(me,"TÂN",24,332);for(let D=0;D<3;D++)i(ne,91+D*15,326-3*oe(j*4-D),4);return}const N=E>.5;V(N?"#231853":"#226db2",N?"#ee8587":"#ffe7a3",0,197),i(N?"#ffeeca":"#ffdc69",451,94,42),N&&i("#493065",435,85,36);for(let S=0;S<3;S++){const D=Ce((S*257+j*(6+S))%831)-167,$=64+S*28;t("#ffe1c6ae",D,$,151,12),t("#ffe1c6ae",D+26,$-12,79,12)}for(let S=0;S<3;S++)for(let D=0;D<80;D++){const $=129+24*S+8*Ce(3*oe(D*.15+S)+we(D*.71));t(["#616594","#325678","#123d4e"][S],D*8,$,8,205-$)}V("#427f90","#0c263d",192,158);for(let S=0;S<79;S++)t(S%4?"#71c4b6":"#f9b57d",Ce((S*393+j*9)%640),197+S*43%151,7+S%27,3);const s=208+Ce(53*oe(.35*j)),v=229+Ce(3*oe(2*j));for(const S of[-1,1])for(let D=0;D<3;D++)t("#50262f",s+S*(72-D*7)-(S<0?0:72),v+D*6,73-D*7,6);t("#be5132",s-13,v-34,24,34),t("#ee9361",s-7,v-47,16,14),u("#ffdf95",[[s-25,v-44],[s,v-67],[s+26,v-44]]),u(Ue,[[s+6,v-16],[s+93,v-84],[s+126,v-79]],4),u(te,[[s+126,v-79],[s+141,v+16]],1),i(Pe,s+141,v+16,5),a(te,"BẾN VẮNG",22,36,23),a(te,"03   /   12",614,36,18,170,"right")}function Z(j,L,E,N){if(L){x("TẢI GPU    /    RACK 02",Le,"TÂN PHÚ TRUNG"),a(te,"GPU",23,77,18);for(let s=0;s<8;s++){const v=107+s*29,S=Ze(E*(1+.037*oe(j+s)));a(ne,mt(s+1),23,v,17),q(s<6?ne:ae,63,v-13,162,S,13),a(te,Math.round(100*S)+"%",288,v,17,56,"right")}M(329,73,281,182),I(Le,329,72,281,180,j,N),I(ae,329,72,281,180,j+2,E*.73),a(te,Math.round(E*100)+"%",333,307,41),a(Le,"LOAD",606,303,22,115,"right")}else{x("MẠNG XÓM   /   MESH",ne,"H-3   ↔   CÁT LÁI");for(let S=-9;S<33;S++)u("#142c35",[[0,64+S*26],[640,S*26-240]],5),u("#1c3339",[[S*32,39],[193+S*32,350]],3);const s=S=>[S*640,192+83*oe(S*6.1+1)+21*we(S*9)];m("#357499",49,61,s),m("#18516d",46,61,s);const v=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];u(Ue,v,10),u(ne,v,4);for(let S=0;S<6;S++){const D=v[S],$=v[S+1],re=(j*.65+S*.27)%1;i(te,D[0]+($[0]-D[0])*re,D[1]+($[1]-D[1])*re,4)}for(const[S,[D,$]]of v.entries())i(Ue,D,$,13),i(S%2?ae:ne,D,$,7),a(te,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][S],D,$-20,16,90,"center");t(Ue,22,299,234,37),a(ne,"7 NODES   •   MESH",33,325,17)}}function J(j,L,E){if(x("XƯỞNG MỞ    /    "+(L?"JOBS":"CAD   293"),ae),L)for(const[N,s]of nn.entries()){const v=Ze(E[s]),S=83+N*54;a(me,mt(N+1),20,S,18),a(te,Ca[N],69,S,19,174),q(v===1?ne:ae,246,S-12,240,v,13),a(v?ne:me,v?Math.round(v*100)+"%":"WAIT",609,S,18,101,"right")}else{M(8,41,640,320);for(let N=0;N<13;N++){const s=226-N*7,v=j*.32+N*.028;m(N===12?te:N%4?"#367784":Le,1.8,88,(S,D)=>{const $=D%8<4?122:148;return[281+we(v+Ie*S)*$,s+oe(v+Ie*S)*$*.51]}),z(N===12?te:ae,281,s-17,51,27,0,Ie)}a(ae,"ROTOR",479,103,27),a(me,"11 FINS",482,135,17),a(te,"Ø 458",482,167,19),u(ae,[[399,146],[430,182],[476,182]],2),a(me,"ISO    /    Z+",24,328,16)}}function T(j,L){if(x("TUTOR    /    "+(L?"PHẢN HỒI":"HÌNH HỌC"),L?ne:ae),L){const E=[[106,138],[316,138],[525,138]];u(me,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let N=0;N<3;N++){const s=(j*.18+N/3)%1,v=106+Math.min(419,Math.max(0,Math.min(s*1088,1088-s*1088-125))),S=138+Math.min(125,Math.max(0,Math.min(s*1088-419,1088-s*1088)));i(ae,v,S,7)}for(const[N,[s,v]]of E.entries())i(Ue,s,v,58),i(ne,s,v,55,3),a(te,["SENSE","COMPARE","ACT"][N],s,v+7,18,94,"center");a(ne,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{V("#502c58","#c86254",39,312),i("#ffb467",336,188,120);const E=156+oe(2*j)*42;u("#d6765d",[[282,197],[405,E-23],[343,225]]),u("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),u("#733859",[[246,179],[303,146],[365,226]]),u("#fff1c1",[[243,191],[248,103],[299,187]]),u("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),u(te,[[301,221],[516,E-41],[419,E+57],[359,246]]),u("#eeb591",[[299,223],[518,E-42],[359,245]]),a(te,"HẠC GIẤY",20,319,23),a(te,"08 / 12",618,319,19,180,"right")}}function l(j,L){x("QUỸ ĐẠO   /   "+(L?"TRACKING":"FLIGHT"),Pe);for(let s=0;s<82;s++)t(s%3?me:te,s*31.71%640,42+(s*227+j*(8+s%18))%309,2,2);const E=314+177*we(j*.7),N=194+90*oe(j*.7);for(let s=0;s<4;s++)z(s===2?ne:"#27576a",314,194,89+44*s,44+23*s,0,Ie);i("#4676ae",314,194,50),i("#192548",333,199,41),i(ae,314+133*we(j),194+67*oe(j),12),L?(u(ne,[[0,N],[640,N]],1),u(ne,[[E,39],[E,350]],1),i(te,E,N,14,2),a(ne,"X  "+Ce(E),22,304,18),a(ne,"Y  "+Ce(N),22,328,18)):(P.save(),P.translate(E,N),P.rotate(Math.atan2(90*we(.7*j),-177*oe(.7*j))),u(Pe,[[-12,-5],[-44,0],[-12,6]]),u(te,[[-23,-17],[28,0],[-23,17],[-10,0]]),i(Ue,3,0,5),P.restore(),a(te,"01",20,79,25),q(Pe,65,63,116,.72+.12*oe(j),16))}function R(j,L,E){V("#174346","#111525",0,b),P.save(),P.translate(376,189),P.rotate(-.41),P.scale(1,.79);for(let s=0;s<24;s++){const v=j*.071+s*.123,S=45+s*8;z(s%4?"#598987":"#dd985e",0,0,S,S,v,v+4.54),i(s%6?ne:ae,S*we(v),S*oe(v),s%3?1:3)}P.restore(),x("HẺM / OS    4.7.1",ne,E?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03"),P.drawImage(n,467,110,155,71);const N=["Dispatch","Power","Mesh","Cortex","Files"];for(let s=0;s<5;s++){const v=74+s*56;t("#0c1e28",21,v-18,36,31),s?s===4?u(ae,[[27,v-10],[35,v-10],[38,v-7],[51,v-7],[51,v+6],[27,v+6]]):i(s===1?ae:ne,39,v-2,9,2):u(ne,[[30,v-10],[38,v-4],[30,v+3]],2),a(te,N[s],39,v+27,12,74,"center")}if(t("#07151bf2",99,77,352,214),t("#284048",99,77,352,31),t(ae,99,77,4,31),a(te,E?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),a(me,"×",431,100,18),a(te,E?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",w),E){a(ne,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let s=0;s<72;s++){const v=3+27*gt(oe(s*43.7)*oe(s*.18));t(s<72*(j%7)/7?ae:ne,124+4*s,232-v,2.2,2*v)}}else a(ne,"H-3    •    08 GPU",121,189,18),q(ae,122,216,252,L,18),a(te,Math.round(100*L)+"%",422,233,17,44,"right"),a(me,"CÀ PHÊ NET    /    MÁY 03",122,267,14);t(Ue,0,330,640,34),a(me,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),a(ne,"GPU   "+Math.round(100*L)+"%",621,352,15,179,"right")}function H(j,L){x("TÂN PHÚ TRUNG",ne,"H-3"),a(te,"LOOP  01",320,119,41,580,"center");for(let E=0;E<2;E++){const N=166+E*309,s=E?Pe:ne,v=26+(E?11:3)*L+.32*oe(j*.51+E)*L;i("#253844",N,312,116,20),z(s,N,312,116,116,Gt*.75,Gt*(.75+v/50*1.5));for(let S=0;S<31;S++){const D=Gt*(.75+S*.05);u(me,[[N+94*we(D),312+94*oe(D)],[N+101*we(D),312+101*oe(D)]],2)}a(te,v.toFixed(1)+"°",N,328,46,186,"center"),a(s,E?"RETURN":"FLOW",N,493,30,240,"center")}q(ne,47,558,546,L,20),a(te,L>.01?"COOLANT   •   "+Math.round(100*L)+"%":"STANDBY",320,642,33,565,"center")}const _=c<0?null:Jo(r);function Y(j,L){if(P.drawImage(_,0,0),!L)return;const E=c%2?"#ffc044":"#85f1cd";t("#112627",20,209,345,129);for(let v=0;v<10;v++)q(E,31+v*30,231,23,L*10-v,40);a("#ffeac1",L===1?"DONE":Math.floor(L*100)+"%",30,328,31);const N=278-131*L,s=492+58*we(j*1.9);t(E,390,N,208,2),i(E,s,N,6),i(E,s,N,13,2)}const o=[C,O,F,B,Z,J,T,l];function G(j=0,L={}){var N;const E=Ze(L.rack??L.supply??1);if(c>=0){Y(j,Ze((N=L.fab)==null?void 0:N[nn[c]]));return}if(t(Ue,0,0,k,b),p){M(0,0,k,b);const s=L.net,v=r.endsWith("meter"),S=v?s==null?void 0:s.fiber:s==null?void 0:s.ready;if(x(v?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",S?ne:ae,v?"TÂN   /   03":"VỆ TINH"),v){P.drawImage(n,475,51,138,63);const D=(s==null?void 0:s.repair)||0;m(ae,4,80,$=>[38+$*554,105+$*48+6*oe($*40+j)+($>.48&&D<2?100:0)]),a(te,["LOS","BREAK  84m","TEST","LINK  OK"][D],32,310,54,572)}else{for(let D=0;D<4;D++)z(me,164,194,36+D*29,36+D*29,0,Ie);u(me,[[39,194],[289,194]],2),u(me,[[164,69],[164,319]],2);for(let D=0;D<7;D++)i(D?Le:ne,40+(((s==null?void 0:s.pass)||0)*250+D*38)%250,100+(D*66+79)%183,D?5:11);a(ae,"MÂY  "+((s==null?void 0:s.number)||317),326,113,36),a(te,(s==null?void 0:s.path)||"Satellite",326,180,43),a(ne,(s==null?void 0:s.status)||"TRACKING",326,226,22,289),a(me,"AUTO  /  H-3",326,298,17),P.drawImage(n,481,258,138,63)}return}if(d?R(j,E,L.home):g?H(j,E):e%8===5?J(j,e>=8,L.fab||{}):e%8===3?B(j,e>=8,Ze(L.night)):o[e%8](j,e>=8,E,Ze(L.supply??E)),L.net&&(f||d)){const s=L.net;t(Ue,k-227,b-31,227,31),a(s.ready?ne:Pe,s.path.toUpperCase()+(s.ready?"   "+s.delay+" ms":"   LAN"),k-14,b-9,17,203,"right")}}return G(),{canvas:y,update:G,fullWidth:U}}const Ke=new ke,oo=r=>r===2?1:r===1?2:4;function Ra(r,h){if(r.width<=h)return r;const f=document.createElement("canvas");f.width=h,f.height=Math.max(1,Math.round(h*r.height/r.width));const p=f.getContext("2d");return p.imageSmoothingQuality="high",p.drawImage(r,0,0,f.width,f.height),r.width=r.height=0,f}function Ea(r,h){const f=new Map,p=[],d=[],g=[];let n,c,e,y=0,P,k;const b=(x,I)=>h.capture?1/0:x.coarse?I>736?2048:I>330?768:I>156?384:192:I>290?2048:I>125?768:I>50?384:192,U=(x,I,C)=>!x.tex||I>x.width&&C>x.width*.6&&(!x.model||x.tex.image.width<x.model.fullWidth);function A(x){var I,C;x.pending=null,x.tex&&(x.tex.dispose(),x.photo?(C=(I=x.tex.image).close)==null||C.call(I):x.tex.image.width=x.tex.image.height=0,y-=x.bytes,x.tex=x.model=null,x.slot.value=null)}function w(x,I,C,O=!1){x.tex=new Xn(I),x.tex.anisotropy=4,x.width=C,x.slot.value=x.tex,x.photo=O,x.bytes=I.width*I.height*4,y+=x.bytes,x.updated=-1/0}async function t(x){if(typeof createImageBitmap=="function"){const C=await fetch(x);if(!C.ok)throw Error("Unavailable print");return createImageBitmap(await C.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const I=new Image;return I.decoding="async",I.src=x,await I.decode(),I}function a(x,I){var O;if(((O=x.pending)==null?void 0:O.width)>=I)return;const C={width:I};x.pending=C,t(Ia(x.name,I)).then(F=>{var B;if(x.pending!==C){(B=F.close)==null||B.call(F);return}A(x),w(x,F,I,!0)}).catch(()=>{x.pending===C&&(x.pending=null,x.fallback=!0)})}function i(x,I){var F;const{name:C}=x;x.tex&&A(x),x.model=C.startsWith("nine-")?ua(C,I):La(C,I);const O=((F=x.model)==null?void 0:F.canvas)??Ra(r(C,I),I);w(x,O,I)}function u(x,I){if(x.model&&(x.updated===-1/0||n<x.updated||I<14&&n-x.updated>(I<4?.083:.204))){const{home:C}=x;x.updated=n,x.model.update(n,{...e,home:C})!==!1&&(x.tex.needsUpdate=!0)}}function m(x,I,C){const O=I+(I==="club-screenOS"&&C?"@home":"");f.has(O)||f.set(O,{name:I,home:C,slot:{value:null},last:-1});const F=f.get(O),B=!h.capture&&typeof Image<"u"&&Image.prototype.decode&&Aa.has(I);F.baked=B,F.coarse=B&&!no.has(I),x.material.uniforms.print=F.slot;const Z=x.geometry.parameters.width,J=new ke(0,0,1).applyQuaternion(x.quaternion);h.capture||p.push({entry:F,span:Z,forward:J,position:x.position}),x.onBeforeRender=(T,l,R)=>{if(Ke.subVectors(R.position,x.position),Ke.dot(J)<0)return;const H=Math.max(.1,Ke.length()),_=Z*T.domElement.height*R.projectionMatrix.elements[5]/(2*H),Y=F,o=b(Y,_);if(Y.last=c,U(Y,o,_)){if(Y.baked&&!Y.fallback){a(Y,o);return}P?Y.queued!==c?(Y.queued=c,Y.score=_,Y.wanted=o,d.push(Y)):_>Y.score&&(Y.score=_,Y.wanted=o):i(Y,o)}u(Y,H)}}function z(x,I){if(g.length=0,!x)return;const C=P.domElement.height*I.projectionMatrix.elements[5]*.5,O=Math.sin(x.exit),F=Math.cos(x.exit),B=new Map;for(const{entry:Z,span:J,forward:T,position:l}of p){Ke.set(x.x-l.x,1.65-l.y,x.z-l.z);const R=Ke.length();if(R>68||Ke.dot(T)<-2.7||R>12&&O*Ke.x+F*Ke.z<R*.4-3.25)continue;const H=J*C/Math.max(1,R-1);if(H<(R<14?10:R<42?24:30))continue;const _=B.get(Z);_?(_.px=Math.max(H,_.px),_.dist=Math.min(R,_.dist)):B.set(Z,{e:Z,px:H,dist:R})}for(const Z of B.values()){const{e:J,px:T,dist:l}=Z;J.berth=x,J.priority=T+(l<14?180:0);const R=T<102?192:T<204?384:T<425?768:2048;Z.width=Math.min(b(J,T),R),U(J,Z.width,T)&&g.push(Z)}g.sort((Z,J)=>Z.e.priority-J.e.priority)}function V(x,I,C,O,F){var J;if(c=x,n=I,e=C,P=h.capture?null:O,!P)return;const B=(J=h.body)==null?void 0:J.bike,Z=B!=null&&B.sky&&(B.phase==="down"||B.phase==="dismount")?B.to:null;k!==Z&&(k=Z,z(Z,F)),Z&&B.phase==="dismount"&&(g.length=0)}function M(){var C;if(!d.length&&!g.length)return;d.length>1&&d.sort((O,F)=>F.score-O.score);const x=performance.now()+(h.tier===0?1.6:2.5);let I=0;for(let O=0;O<4;O++){let F,B;if(I<d.length)F=d[I++],B=F.wanted;else if(g.length){const Z=g.pop();if(F=Z.e,B=Z.width,!U(F,B,Z.px))continue;if(F.baked&&!F.fallback){a(F,B);continue}}else break;if(i(F,B),u(F,0),(C=P.initTexture)==null||C.call(P,F.tex),performance.now()>=x)break}d.length=0}function q(x=!1){if(x){d.length=g.length=0,k=P=null;for(const B of f.values())A(B),B.queued=-1;return}P&&M();const I=[14,32,60][h.tier]*1048576;if(y<=I)return;const C=c-oo(h.tier),O=B=>k&&B.berth===k?B.priority:0,F=[...f.values()].filter(B=>B.tex&&B.last<=C).sort((B,Z)=>O(B)-O(Z)||B.last-Z.last);for(const B of F)if(A(B),y<=I)break}return{bind:m,begin:V,trim:q}}function Oa(r,h,f,p,d){const g=new We;g.name="Street rain and bathroom plumbing",r.add(g);function n(b,U){const A=[];for(let a=0;a<b;a++){let i,u,m=p();if(U){let z=p()*6.2832,V=Math.sqrt(p())*.119;i=V*Math.cos(z),u=V*Math.sin(z)}else a%3===0?(i=3+p()*27,u=-24.07-p()*16):(i=15.45+p()*3.52,u=-14.89+p()*29.73);A.push(i,m,u,i,m,u)}const w=new jt;w.setAttribute("position",new Ht(A,3));const t=new Eo(w,f(h,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",d+`uniform float rain,shower;
   uniform vec4 lampBounds[24];uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
   out float strength;out vec3 glint;
   void main(){
    float tip=float(gl_VertexID%2);float seed=fract(43.329*position.x+15.274*position.z);
    vec3 p;glint=vec3(.61,.8,1.);
    ${U?`// Downward nozzle velocity, ballistic flight to the shower floor.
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
     }
     #ifdef NEON_STRIPS
     if(strength>.001)for(int i=0;i<NEON_STRIPS;i++){
      if(i>=signCount)break;
      vec3 L;
      glint+=min(vec3(1.63),signLight(i,p,L)*.62);
     }
     #endif
     `}
    strength*=1.-tip*.79;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,{depthTest:!0,transparent:!0,blending:rn}));return t.frustumCulled=!1,t.renderOrder=3,g.add(t),t}const c=n(7100,!1),e=n(1220,!0),y=new jt,P=[];for(let b=0;b<72;b++)P.push(p(),p(),p());y.setAttribute("position",new Ht(P,3));const k=new Yn(y,f(h,"in float alpha;out vec4 col;void main(){vec2 p=gl_PointCoord-.5;col=vec4(1.,.84,.69,alpha*(1.-smoothstep(.0,.25,dot(p,p))));}",`uniform float time;out float alpha;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   vec3 pos=vec3(15.736,1.12,5.604)+vec3(.145*cos(a)*position.x+h*h*.153,h*.735,.14*sin(a)*position.x+.047*sin(time*2.+a+h*3.2));
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.028*(1.-h)*smoothstep(0.,.14,h);
  }`,{depthTest:!0,transparent:!0,blending:rn}));return k.frustumCulled=!1,k.renderOrder=3,g.add(k),{group:g,update(){c.visible=h.rain.value>.002,e.visible=h.shower.value>.01}}}const Va={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1]};function Fa(r,h){const f=[],p=[];let d=0,g=0,n=0;const{w:c,h:e,finish:y,kind:P}=r,k=c/2,b=P==="roller",U=P==="frosted",A=P==="panel",w=P==="bamboo",t=r.axis==="x"?-Math.PI/2:0;function a(O,F,B,Z,J){O.translate(B,Z,J).rotateY(t).translate(r.x,r.y,r.z);const T=.92+.13*(.5+.5*Math.sin(1.82*d));f.push({g:O,o:{},mat:Va[F],gain:T}),d+=O.attributes.position.count}function i(O,F,B,Z,J,T,l,R=0){const H=new at(J,T,l);R&&H.rotateX(R),a(H,O,F,B,Z)}function u(O,F,B,Z,J,T,l="n",R=8){const H=new Re(J,J,T,R);l==="n"&&H.rotateX(Math.PI/2),l==="u"&&H.rotateZ(Math.PI/2),a(H,O,F,B,Z)}function m(O){n=O,g=d}function z(){p.push({leaf:n,first:3*g,last:3*d})}i(b?"dark":"metal",0,e-.036,0,c+.065,.078,b?.198:.118);for(const O of[-1,1]){const F=O*(k+.008);i("dark",F,e*.5,0,.031,e,.081),i(U?"silver":w?"wood":y,F,e*.5,0,.023,e,.097),i("dark",0,e-.08,O*.037,c,.015,.022),b&&i("metal",F,e-.126,0,.062,.21,.163)}if(b){m(0);const O=Math.ceil((e-.101)/.097),F=(e-.101)/O;for(let B=0;B<O;B++){const Z=.095+F*(B+.5);i(B===4||B===5?"cream":B===6?"rust":y,0,Z,0,c-.018,F+.001,.034,.082),i(B%9===7?"rust":"metal",0,Z-F*.406,0,c-.025,.014,.052);for(const T of[-1,1])if(B%4===1&&u("dark",T*(k-.043),Z,0,.008,.048,"n",6),B>O-6&&B<O-2)for(let l=1;l<14;l++)i("dark",T*k*(l-.083)/14,Z,0,k/18,.021,.041)}i("metal",0,.071,0,c-.012,.087,.084),i("rubber",0,.019,0,c-.022,.031,.042),u("brass",0,.073,0,.034,.108,"n",12);for(const B of[-1,1]){for(const Z of[-.36,.36]){for(const J of[-1,1])u("rust",Z+.09*J,.079,.059*B,.013,.048);u("silver",Z,.079,.083*B,.014,.202,"u")}i("rubber",0,.073,B*.055,.022,.004,.007)}z()}else for(const O of w?[1]:[-1,1]){m(O);const F=w?c-.019:k-.013,B=w?0:O*(k*.5+.002),Z=U?O*.038:0,J=U?"silver":w?"wood":P==="gate"?"dark":y;if(P==="gate"){for(let l=1;l<=13;l++){const R=B+F*(l/14-.5);i(l%4?"metal":"rust",R,e*.5,0,.024,e-.131,.025),i("ochre",R,e-.237,0,.032,.163,.036)}for(const l of[.22,.9,1.12,e-.33])i(y,B,l,0,F,.06,.051);i("metal",B,1,0,F,.165,.029);for(let l=0;l<10;l++)i(l%2?"dark":"ochre",B+F*((l+.5)/10-.5),1,0,F*.097,.154,.036)}else if(U){i("frosted",B,e*.5,Z,F-.05,e-.099,.017);for(let l=1;l<=12;l++)i("frosted",B+F*(l/13-.5),e*.5,Z,.009,e-.103,.024);for(let l=0;l<3;l++)i("cream",B,1.31+.043*l,Z,F-.028,.018,.027)}else if(w){i("wood",B,e/2,0,F-.022,e-.045,.019);const l=F/19;for(let R=0;R<19;R++){const H=B+l*(R-9);i("wood",H,.567,0,l-.003,1.03,.031),i("wood",H,1.681,0,.023,e-1.18,.034),R%2===1&&i("mint",H,1.54,0,.032,.195,.037)}for(const R of[.157,.902,1.094,1.492,1.586,2.08])i("wood",B,R,0,F,.047,.044);for(let R=0;R<15;R++)i("wood",B,1.198+R*.069,0,F-.045,.046,.03,.397)}else{i(A?"wood":y,B,e/2,0,F-.025,e-.056,.039);for(const l of[-1,1]){const R=l*.026,H=A?"wood":"metal";i(y,B,.588,R,F-.106,.914,.021),i(y,B,(e+1.059)/2,R,F-.106,e-1.25,.02);for(const _ of[.135,1.041,e-.112])i(H,B,_,l*.038,F-.069,.032,.018);A||i("cream",B,1.197,l*.038,F-.056,.067,.012),i("dark",B,e-.526,l*.04,F*.71,.548,.014);for(let _=0;_<8;_++)i(_===6&&!A?"rust":y,B,e-.743+_*.064,l*.056,F*.697,.045,.021,.423*l);for(let _=0;_<3;_++)i("metal",B+(_-1)*F*.24,.616,l*.036,.015,.707,.013);for(const _ of[-1,1])for(const Y of[.18,.993,e-.155])u("brass",B+_*(F*.5-.091),Y,l*.038,.008,.011,"n",6)}}for(const l of[-1,1])i(J,B+l*(F/2-.021),e/2,Z,.042,e-.025,U?.03:.075),i(J,B,l<0?.061:e-.049,Z,F,.076,U?.036:.076);const T=w?k-.106:U?B-F*.5+.061:O*.092;if(!U||O===-1)for(const l of[-1,1]){const R=U?"silver":"brass";i("dark",T,1.036,Z+l*.04,.059,.372,.016);for(const H of[.9,1.175])u(R,T,H,Z+l*.065,.016,.052);u(R,T,1.037,Z+l*.091,.015,.318,"v",10),U||u("brass",T,.805,l*.044,.022,.019,"n",12)}z()}const[[,V]]=ot({parts:f}),M=V.attributes.position,q=M.array.slice();M.setUsage(Oe),V.boundingSphere=new hn(new ke(r.x,r.y+e/2,r.z),Math.hypot(c*(w?1.53:1.04),e*.55));const x=new ze(V,h);x.name="Door • "+r.name;let I=-1;function C(O){if(O===I)return!1;I=O;const F=b?1:r.axis==="x"?2:0;for(const{leaf:B,first:Z,last:J}of p){const T=ta(r,B,O);for(let l=Z+F;l<J;l+=3)M.array[l]=b?Math.min(q[l]+T,r.y+e-.024):q[l]+T}return M.clearUpdateRanges(),M.addUpdateRange(p[0].first,M.array.length-p[0].first),M.needsUpdate=!0,O===0||O===1}return C(1),{mesh:x,move:C}}function Da(r,h){const f=ea.map(d=>Fa(d,h)),p=new We;p.name="Shutters and gates";for(const{mesh:d}of f)p.add(d);return r.add(p),function(g){var c;let n=!1;for(let e=0;e<f.length;e++)f[e].move(((c=g==null?void 0:g.list[e])==null?void 0:c.f)??1)&&(n=!0);return n}}function Ba(r,h){const f=new _n().copy(new St(.315,.315));let p=[];for(let n of[-1,1])for(let c=0;c<5;c++)p.push(21.43+c*1.11,2.524,-10+n*2.693);f.setAttribute("centre",new ht(new Float32Array(p),3)),f.instanceCount=10;const d=new ze(f,new Qe({uniforms:h,side:zt,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
 void main(){float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);float blade=smoothstep(-.025,.015,sin(7.*(a+.74*r-rotor*(1.+.017*sin(delay))+delay)));
 float screen=step(.89,cos(31.*r))+step(.995,cos(a*6.));vec3 x=mix(vec3(.008),vec3(.05,.11,.13)*(1.+.6*cos(a-1.)),blade);
 if(r<.23||r>.935||screen>.3)x=vec3(.044,.053,.056)*(1.+.8*cos(a));
 if(r>.88&&r<.925)x=vec3(.018,1.6,2.3)*supply;gl_FragColor=vec4(x,1.);}`}));d.frustumCulled=!1,r.add(d);const g=new vn(new Re(.092,.092,2.39,20),new Qe({uniforms:h,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let n=0;n<2;n++)g.setMatrixAt(n,new Ee().makeTranslation(26.84,1.705,-10+(n?-.677:.677)));r.add(g)}const Ga={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function qa(r,h){const f=[],p=[],d=Math.PI;let g=0;function n(m,z){z.translate(Vn,0,0),f.push({g:z,o:{},mat:Ga[m],gain:.932+.061*Math.cos(g)}),g+=z.attributes.position.count}function c(m,z,V,M,q,x,I,C=0,O=0,F=0){const B=new at(q,x,I);(C||O||F)&&B.applyMatrix4(new Ee().makeRotationFromEuler(new gn(C,O,F))),n(m,B.translate(z,V,M))}function e(m,z,V,M,q=7){const x=new ke(...V).sub(new ke(...z)),I=new Re(M,M,x.length(),q);I.applyQuaternion(new pn().setFromUnitVectors(new ke(0,1,0),x.normalize())),n(m,I.translate(...z.map((C,O)=>(C+V[O])*.5)))}function y(m,z,V,M,q,x,I=!1){const C=new Pt(q,x,4,16);I&&C.rotateY(d/2),n(m,C.translate(z,V,M))}c("black",0,1.043,0,2.042,.276,8.379),c("blue",0,1.189,0,2.264,.143,8.611),c("cream",0,1.255,0,2.299,.053,8.61),c("black",0,.712,0,1.652,.592,2.419),c("oxblood",0,2.172,-1.597,1.686,1.831,5.105),c("cream",0,2.056,-1.615,1.714,.202,5.115),c("metal",0,3.106,-1.611,1.771,.109,5.236),c("black",0,3.181,-.311,.55,.116,.511),e("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),e("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const m of[-3.282,-1.956]){e("black",[0,3.132,m],[0,3.199,m],.571,16);for(let z=-6;z<=6;z++)c("metal",z*.079,3.205,m,.029,.042,2*Math.sqrt(.296-(z*.079)**2))}c("red",0,2.421,2.143,2.107,2.309,2.361),c("metal",0,3.604,2.166,2.236,.116,2.688),c("cream",0,2.05,2.141,2.144,.217,2.395),c("red",0,1.854,3.735,2.005,1.151,.923),c("cream",0,2.384,3.756,2.026,.093,.936),c("red",0,3.629,3.401,2.281,.061,.404,-.116),c("black",0,2.995,3.355,1.914,.881,.08);for(const m of[-1,1]){c("glass",m*.473,2.997,3.401,.864,.789,.025),c("black",m*1.075,2.994,2.437,.067,.908,1.363),c("glass",m*1.118,2.995,2.437,.033,.804,1.261),c("silver",m*1.136,2.987,2.477,.026,.828,.047),c("metal",m*1.084,2.417,1.384,.094,1.989,.638),c("blue",m*1.147,2.418,1.384,.037,1.947,.574),c("glass",m*1.172,2.965,1.384,.023,.819,.453),e("silver",[m*1.178,2.163,1.538],[m*1.178,2.163,1.296],.019),e("black",[m*.799,2.574,3.432],[m*.32,3.124,3.432],.016),e("metal",[m*.194,2.971,3.434],[m*.548,3.349,3.434],.017),e("cream",[m*.805,3.636,2.69],[m*.805,3.712,2.69],.061),e("brass",[m*.805,3.736,2.526],[m*.805,3.736,2.996],.052),e("black",[m*.805,3.736,2.996],[m*.805,3.736,3.081],.093),c("cream",m*.471,1.859,4.209,1.043,.172,.029,0,0,m*.376),c("cream",1.013*m,2.045,3.755,.035,.212,.913);const z=.692*m;e("black",[z,2.146,4.18],[z,2.146,4.288],.138,12),y("silver",z,2.146,4.296,.132,.021),e("lamp",[z,2.146,4.284],[z,2.146,4.303],.113,12),e("black",[z,1.658,4.212],[z,1.658,4.271],.068,10),e("marker",[z,1.658,4.261],[z,1.658,4.274],.049,10),e("marker",[z,2.774,-4.219],[z,2.774,-4.134],.084,10);for(let M=0;M<5;M++){const q=.457-M*.998;c("metal",m*.864,2.588,q,.046,.764,.904),c("black",m*.897,2.588,q,.022,.671,.824),c("red",m*.866,1.632,q,.056,.537,.906);for(let x=0;x<7;x++)c(x===1?"rust":"blue",m*.921,2.319+.091*x,q,.064,.035,.785,0,0,.28*m);c("silver",m*.899,1.823,q,.023,.031,.21)}for(let M=0;M<7;M++){const q=.823-.802*M;e("metal",[1.095*m,1.263,q],[1.095*m,2.105,q],.019),e("rust",[1.095*m,1.27,q],[1.095*m,1.407,q],.047)}e("yellow",[m*1.095,2.105,-4.067],[m*1.095,2.105,.839],.026);for(let M=0;M<4;M++)c("silver",m*1.134,.518+M*.201,1.396,.127,.047,.534);e("yellow",[m*1.185,1.154,1.829],[m*1.185,2.396,1.829],.022),e("rust",[m*.89,.671,-1.051],[m*.89,.671,1.05],.155,10),c("red",0,.856,m*4.206,2.164,.589,.174),c("black",0,.529,m*4.259,1.917,.182,.099),c("black",0,.785,m*4.484,.324,.35,.453),c("rust",0,.782,m*4.669,.42,.29,.129);for(let M=-4;M<=4;M++)c(M%2?"yellow":"black",M*.226,.661,m*4.311,.222,.19,.037,0,0,-.482);for(const M of[-1,1])e("black",[M*.698,.965,m*4.27],[M*.698,.965,m*4.511],.088),e("metal",[M*.698,.965,m*4.506],[M*.698,.965,m*4.57],.15,10),e("rubber",[M*.392,.939,m*4.26],[M*.346,.536,m*4.497],.027),e("brass",[M*.346,.526,m*4.497],[M*.386,.484,m*4.468],.038);const V=m*2.537;c("metal",0,.8,V,1.673,.248,2.286);for(const M of[-1,1]){c("metal",M*.94,.621,V,.145,.232,1.751);for(let q=0;q<4;q++)c("rust",M*.951,.711+q*.063,V,.174,.037,.726-q*.097);c("metal",M*.929,.848,V,.212,.097,.434)}}c("black",0,2.108,4.242,.778,.323,.061);for(const m of[-1,1]){const z=m*.139;for(const V of[1.99,2.225])c("cream",z,V,4.282,.18,.033,.026);c("cream",z+.085,2.107,4.283,.032,.238,.024),m<0?c("cream",z-.085,2.107,4.283,.032,.238,.024):c("cream",z,2.107,4.283,.181,.028,.022)}const P=.397,k=.219+P;for(const m of[-3.319,-1.755,1.755,3.319]){const z=g*3;e("black",[-.718,k,m],[.718,k,m],.087,8);for(const V of[-1,1]){e("black",[.465*V,k,m],[.654*V,k,m],P,16),y("silver",V*.604,k,m,.368,.032,!0),e("rust",[.652*V,k,m],[.745*V,k,m],.148,9);for(let M=0;M<8;M++){const q=M*d/4;e("metal",[V*.691,k+.134*Math.sin(q),m+.134*Math.cos(q)],[V*.691,k+.344*Math.sin(q),m+.344*Math.cos(q)],.033,5)}c("yellow",.716*V,k+.276,m,.022,.094,.062)}p.push({first:z,last:g*3,z:m})}const[[,b]]=ot({parts:f}),U=b.attributes.position,A=b.attributes.normal,w=U.array.slice(),t=A.array.slice();U.setUsage(Oe),A.setUsage(Oe),b.boundingSphere=new hn(new ke(Vn,1.92,0),5.38);const a=new ze(b,h);a.name="Hẻm Tàu • 03",r.add(a);let i=NaN;function u(m,z){const{z:V}=pa(m);if(i===V)return;const M=(V+33.81)/P,q=Math.cos(M),x=Math.sin(M);for(let I=2;I<p[0].first;I+=3)U.array[I]=w[I]+V;for(const I of p)for(let C=I.first+1;C<I.last;C+=3){const O=w[C]-k,F=w[C+1]-I.z;U.array[C]=k+q*O-x*F,U.array[C+1]=V+I.z+q*F+x*O,A.array[C]=q*t[C]-x*t[C+1],A.array[C+1]=q*t[C+1]+x*t[C]}A.clearUpdateRanges(),A.addUpdateRange(p[0].first,A.array.length-p[0].first),U.needsUpdate=A.needsUpdate=!0,b.boundingSphere.center.z=V,i=V}return u(0),u}const Ha={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},xt=.646,ln=.636,nt=(...r)=>new ke(...r),He=(r,h,f)=>{const p=Math.min(1,Math.max(0,(f-r)/(h-r)));return p*p*(3-2*p)};function Wa(){const r=[],h=[];let f=0;function p(k,b,U,A,w){k.translate(U,A,w),r.push({g:k,mat:Ha[b],gain:1,o:{}}),f+=k.attributes.position.count*3}function d(k,b,U,A,w,t,a){p(new at(w,t,a),k,b,U,A)}function g(k,b,U,A,w,t,a=!1,i=12){const u=new Re(w,w,t,i);a&&u.rotateZ(Math.PI/2),p(u,k,b,U,A)}function n(k){const b=f,U=new Ee;return k(),h.push({start:b,end:f,m:U}),U}const c=da.map((k,b)=>{const U=b%2?"orange":"yellow",A=n(()=>{g("iron",0,-.098,0,.179,.188),d(U,0,-.013,0,.284,.184,.213),g("wire",0,0,0,.14,.324,!0,18);for(const u of[-1,1])g("silver",u*.162,0,0,.103,.038,!0)}),w=[xt,ln].map((u,m)=>n(()=>{d(U,0,u/2,0,.144,u,.118),d("iron",0,u*.518,-.067,.099,u*.639,.022),g("wire",-.084,u*.516,.017,.018,u*.839,!1,7),g("silver",.094,u*.509,0,.022,u*.712,!1,7),g("brass",.094,u*.647,0,.028,u*.215);for(const z of[.135,u-.139])d("wire",0,z,0,.218,.03,.129);g("iron",0,u,0,m?.099:.128,.206,!0,16);for(const z of[-1,1])g(U,z*.113,u,0,m?.073:.109,.033,!0),g("silver",z*.133,u,0,.049,.021,!0),g("wire",z*.149,u,0,.022,.013,!0,6)})),t=n(()=>{g("iron",0,-.088,0,.076,.114),g("silver",0,-.143,0,.069,.066),d("wire",0,-.183,0,.234,.064,.143),d("led",0,-.182,.073,.057,.014,.006),d("led",0,-.182,-.073,.057,.014,.006)}),a=[-1,1].map(u=>n(()=>{d("silver",0,-.238,0,.026,.105,.059),d("brass",-u*.01,-.28,0,.02,.023,.059)})),i=n(()=>{d("wire",0,0,0,.138,.025,.133),d("silver",0,.014,0,.103,.006,.092);for(const u of[-1,1])d("brass",0,0,u*.066,.104,.012,.007)});return{cell:k,base:A,links:w,wrist:t,fingers:a,die:i}}),e=[-1,1].map(k=>n(()=>{d("face",0,1.2,0,.104,2.388,.937);for(const b of[-1,1]){d("enamel",b*.052,.626,0,.028,.952,.81),d("wire",b*.052,1.794,0,.031,.744,.805);for(let U=0;U<8;U++)d("iron",b*.075,1.51+U*.082,0,.032,.047,.769);d("chalk",b*.057,1.27,0,.024,.089,.942),d("wire",b*.081,1.269,0,.027,.021,.941);for(let U=0;U<8;U++)d(U%2?"yellow":"wire",b*.057,.12,(U-3.5)*.111,.03,.087,.111);d("brass",b*.087,.911,-k*.337,.038,.332,.039),d("hot",b*.058,2.229,-k*.301,.015,.018,.236)}d("wire",0,1.2,-k*.472,.114,2.395,.022)})),y=n(()=>{for(let k=0;k<5;k++){const b=k*.127;d(k===0?"led":"silver",.532*Math.cos(b),.532*Math.sin(b),0,.034,.048,.049)}}),[[,P]]=ot({parts:r});return P.boundingSphere=new hn(nt(38.16,1.43,29.15),9.87),{g:P,bones:h,arms:c,door:e,halo:y}}function _a(r,h){const{base:f,links:p,wrist:d,fingers:g,die:n,cell:[c,e,y]}=r,P=He(.035,.081,h)-He(.532,.58,h),k=He(.143,.449,h)-He(.641,.951,h),b=He(.082,.207,h)-He(.385,.509,h)+He(.582,.708,h)-He(.891,1,h),U=nt(c,1.495,e-.417*y),A=nt(c+1.028*(k-.5),1.419+.316*b,e+.295*y),w=A.clone().sub(U),t=w.length();w.divideScalar(t);const a=nt(w.z,0,-w.x).normalize(),i=nt().crossVectors(w,a),u=(xt*xt-ln*ln+t*t)/(2*t),m=U.clone().addScaledVector(w,u).addScaledVector(i,Math.sqrt(Math.max(0,xt*xt-u*u)));function z(M,q,x){const I=nt().subVectors(x,q).normalize();M.makeBasis(a,I,nt().crossVectors(a,I)).setPosition(q)}f.makeRotationY(Math.atan2(w.x,w.z)).setPosition(U),z(p[0],U,m),z(p[1],m,A),d.makeTranslation(A.x,A.y,A.z);for(let M=0;M<2;M++)g[M].makeTranslation(A.x+(M*2-1)*(.116-.027*P),A.y,A.z);const V=h>.065&&h<.551;n.makeTranslation(V?A.x:c-.514,V?A.y-.297:1.12,A.z)}function Xa(r,h){const{g:f,bones:p,arms:d,door:g,halo:n}=Wa(),c=new ze(f,h);c.name="Assembly • two-link arms, transfer halo and secure sliding gate",r.add(c);const{position:e,normal:y}=f.attributes;e.setUsage(Oe),y.setUsage(Oe);const P=e.array,k=y.array,b=P.slice(),U=k.slice();let A=null,w=0,t=0,a=0,i=!0;function u(m,z={}){var C;const V=A===null?0:Math.min(.12,Math.max(0,m-A));A=m;const M=z.authorized?1:0,q=a;a+=Math.max(-V*1.73,Math.min(V*1.73,M-a));const x=Math.min(1,Math.max(0,z.supply??1));t+=V*x*(z.chips?.364:.214),w+=V*x*(z.upload?3.3:.415);const I=(C=z.body)==null?void 0:C.p;if(!(!i&&I&&(I.x<21||I.z<10||I.z>46))&&!(!i&&!x&&a===q)){i=!1;for(let O=0;O<d.length;O++)_a(d[O],(t+O*.284)%1);for(let O=0;O<2;O++)g[O].makeTranslation(45.6,0,29+(O*2-1)*(.475+He(0,1,a)*.979));n.makeRotationZ(w).setPosition(40.593,1.5,32.592);for(const{start:O,end:F,m:B}of p){const Z=B.elements;for(let J=O;J<F;J+=3){const T=b[J],l=b[J+1],R=b[J+2],H=U[J],_=U[J+1],Y=U[J+2];for(let o=0;o<3;o++)P[J+o]=T*Z[o]+l*Z[o+4]+R*Z[o+8]+Z[o+12],k[J+o]=H*Z[o]+_*Z[o+4]+Y*Z[o+8]}}e.needsUpdate=y.needsUpdate=!0}}return u(0),u}function Ya(r,h,f){const p=[],d=[];function g(b,U,A,w){p.push(...U,...A,...w),d.push(b,b,b)}function n(b,U,A,w){const t=w.map(([i,u])=>[U-A/2,u,i]),a=w.map(([i,u])=>[U+A/2,u,i]);for(let i=0;i<t.length;i++){const u=(i+1)%t.length;g(b,t[i],a[i],a[u]),g(b,t[i],a[u],t[u]),i>0&&u>0&&(g(b,t[0],t[i],t[u]),g(b,a[0],a[u],a[i]))}}for(const b of[-.59,.59])n(0,0,.119,[[b-.225,.13],[b,0],[b+.225,.13],[b+.225,.39],[b,.52],[b-.225,.39]]);n(1,0,.342,[[-.315,.225],[.115,.225],[.746,.54],[.746,.71],[.024,.73]]),n(1,0,.246,[[-.662,.24],[-.326,.37],[-.406,1.022],[-.612,1.022]]),n(2,0,.377,[[-.045,.725],[.237,.714],[.108,1.304],[-.15,1.304]]);for(const b of[-1,1])n(0,b*.173,.102,[[-.153,.259],[.155,.717],[-.236,.573]]),n(2,b*.181,.106,[[-.468,1.007],[-.116,1.03],[-.067,1.306]]);n(3,0,.238,[[-.165,1.304],[.081,1.304],[.115,1.48],[.04,1.603],[-.12,1.603],[-.195,1.49]]),n(4,0,.495,[[.477,.707],[.883,.707],[.883,1.182],[.477,1.182]]);function c(b,U,A,w,t,a){const i=[-w/2,A-t/2,U],u=[w/2,A-t/2,U],m=[w/2,A+t/2,U],z=[-w/2,A+t/2,U];g(b,i,u,m),g(b,m,z,i),g(b,i,z,[-w/2,A,U-a*.106]),g(b,m,u,[w/2,A,U-a*.106])}c(5,-.634,.946,.262,.118,-1),c(6,.765,.613,.252,.098,1);const e=new jt;e.setAttribute("position",new Ht(p,3)),e.setAttribute("piece",new Zn(d,1)),e.computeVertexNormals();const y=b=>new ht(new Float32Array(f*b),b).setUsage(Oe);e.setAttribute("trim",y(2));const P=new Qe({glslVersion:mn,side:zt,uniforms:h,vertexShader:`
   in float piece;
   in vec2 trim;
   uniform vec3 sun,sunlight;
   uniform float night;
   out vec3 lit;
   void main(){
    float kind=floor(trim.x/3.);
    vec3 p=position,paint=instanceColor,cargo=paint;
    // Morph the same 12 triangles to match the close bike's load. The
    // market basket rides under the front lamp, everything else aft.
    if(piece==4.){
     float slot=trim.x-kind*3.;
     if(slot==2.&&kind<2.){gl_Position=vec4(2.,2.,2.,1.);return;}
     vec3 tarp=vec3(.017,.115,.24);
     float top=step(1.,p.y);
     p.z-=.025;
     if(trim.x==0.){
      p.x*=1.16;p.y=.685+.36*top;cargo=mix(vec3(.18,.12,.06),tarp,top);
     }else if(trim.x==1.){
      p.x*=1.-.18*top;p.y=.79+.45*top;cargo=vec3(.478,.296,.141);
     }else if(trim.x==3.){
      p.x*=1.09;p.y=.79+.49*top;cargo=mix(vec3(.39,.041,.023),vec3(.95,.46,.043),top);
     }else if(trim.x==4.){
      p.x*=.69;p.y=.625+.24*top;p.z=-.688+.63*(p.z-.655);cargo=vec3(.135,.18,.052);
     }else if(trim.x==6.){
      p.y=.795+.45*top;p.x*=1.067-.24*top;cargo=tarp;
     }else if(trim.x==7.){
      p.y=.79+.47*top;p.x*=1.1;cargo=mix(vec3(.061,.175,.099),tarp,top);
     }else cargo=mix(paint,vec3(.9,.81,.63),.35*top);
    }
    vec4 wp=modelMatrix*instanceMatrix*vec4(p,1.);
    vec3 n=mat3(instanceMatrix)*normal;
    vec3 albedo=vec3(.025,.032,.033);
    if(piece==1.)albedo=paint;
    if(piece==2.)albedo=kind==2.?paint*.67:mix(vec3(.025,.046,.065),paint,.17);
    if(piece==3.)albedo=mix(paint,vec3(.88,.79,.56),.61);
    if(piece==4.)albedo=cargo;
    lit=albedo*(mix(vec3(.27,.32,.42),vec3(.052,.077,.11),night)
                +.24*sunlight*max(0.,dot(n,sun)));
    if(piece>=5.){
     float front=dot(-instanceMatrix[2].xyz,normalize(cameraPosition-wp.xyz));
     vec3 head=kind==0.?vec3(1.,.69,.34):vec3(.77,.93,1.);
     lit=piece==5.?head*(2.3+9.7*pow(max(0.,front),2.))
                  :vec3(1.,.022,.006)*(2.+trim.y*6.);
    }
    gl_Position=projectionMatrix*viewMatrix*wp;
   }`,fragmentShader:`in vec3 lit;out vec4 color;
   void main(){color=vec4(lit,1.);}`}),k=new vn(e,P,f);return k.name="Skyway · distant",k.count=0,k.frustumCulled=!1,k.instanceColor=y(3),k.instanceMatrix.setUsage(Oe),r.add(k),k}function Za(r){if(r.userData.monitor)return!1;const{x:h,y:f,z:p}=r.position;return f>=8?!0:!(r.matrixWorld.elements[9]>(f<3.2?0:.08)||p>-15&&p<15&&(h>-8&&h<14.1||h>20.1&&h<28.1||h>32&&h<42)||p>15&&p<23&&h>14&&h<20.1&&(f<3.2||p>17)||p>24&&h>28||p>23&&h>-8&&h<13.15&&(p<29||p>39))}function Ka(){const r=aa(cn[0],cn[0]).traffic,h=Math.ceil(En),f=En/h;for(const p of[-1,1]){const d=new Float32Array(h+1);for(let g=0;g<h;g++)d[g+1]=d[g]+f/Math.min(p>0?7.38:7.71,ra((g+.5)*f,p));for(const g of r)if(g.dir===p){const n=Math.floor(g.s/f);g.clock=d,g.phase=d[n]+(d[n+1]-d[n])*(g.s/f-n)}}return p=>{for(const d of r){const g=d.clock,n=g[h],c=((d.phase+p*d.dir)%n+n)%n;let e=0,y=h;for(;y-e>1;){const P=e+y>>1;g[P]<=c?e=P:y=P}d.speed=f/(g[y]-g[e]),d.s=f*e+(c-g[e])*d.speed}return r}}function $a(r,h,f,p){const d={},g={},n={},c=new gn(0,0,0,"YXZ"),e=new Ee;let y,P;return(k,b,U,A)=>{if(y&&(y.visible=!1,y.count=0),!U||!A||!Za(U))return;const w=(k==null?void 0:k.traffic)??(P??(P=Ka()))(b);for(const t of w){if(t.visible)continue;const{s:a,dir:i,style:u,speed:m}=t,z=.078*Math.sin(u*13.18)+.032*Math.sin(a*.32);if(en(a,i*(na+z),i,d),!oa(A,d.x,d.y+.82,d.z,null))continue;en(a+i*.59,0,i,g),en(a-i*.59,0,i,n);const V=Math.asin((g.y-n.y)/1.18),M=g.yaw-n.yaw,q=Math.atan2(Math.sin(M),Math.cos(M))/1.18,x=Math.atan(m*m*q/9.81);e.makeRotationFromEuler(c.set(V,d.yaw,x)).setPosition(d.x,d.y,d.z),y??(y=Ya(r,h,f.length));const I=y.count++;y.setMatrixAt(I,e),y.setColorAt(I,f[u]);const C=t.kind==="delivery"?2:t.kind==="scooter"?1:0;y.geometry.attributes.trim.setXY(I,C*3+u%3,p(t,b))}y!=null&&y.count&&(y.visible=!0,y.instanceMatrix.needsUpdate=y.instanceColor.needsUpdate=y.geometry.attributes.trim.needsUpdate=!0)}}const Me=Math.PI,ye=(...r)=>new ke(...r);function Qa(r,h){const f=new Qe({glslVersion:h.glslVersion,uniforms:h.uniforms,side:h.side,fragmentShader:h.fragmentShader});f.vertexShader=h.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const p=[];function d(T,l){p.push({g:l,mat:yt[T],o:{},gain:1})}function g(T){const l=new ze(ot({parts:p})[0][1],f);return T.add(l),p.length=0,l}const n=(T,l,R,H,_,Y,o,G=0)=>d(T,new at(_,Y,o).rotateX(G).translate(l,R,H)),c=(T,l,R,H,_,Y,o,G=0)=>d(T,new $e(1,18,10).scale(_,Y,o).rotateX(G).translate(l,R,H));function e(T,l,R,H,_=10){const Y=ye(...R).sub(ye(...l)),o=ye(...l).lerp(ye(...R),.5);d(T,new Re(H,H,Y.length(),_).applyQuaternion(new pn().setFromUnitVectors(ye(0,1,0),Y.normalize())).translate(...o.toArray()))}function y(T,l,R,H,_,Y,o=Me*2){d(T,new Pt(_,Y,9,36,o).rotateY(Me/2).translate(l,R,H))}const P=new ze(new St(1.02,2.16).rotateX(-Me/2),new Qe({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function k(T){const l=new We,R=new We,H=new We;l.name=T,R.name="frame",H.name="steer",r.add(l),l.add(R),R.add(H),H.position.z=-.59;const _=P.clone();return _.position.y=.012,l.add(_),{root:l,frame:R,steer:H}}function b(T,l){const R=g(T.frame),H=R.clone();T.steer.add(H),R.position.set(0,l,.59),H.position.set(0,l,0),R.name="back",H.name="front",T.back=R,T.front=H}function U(T){const l=T?"paint":"red",R=T?"led":"brass",H=k(On[T][2]),{frame:_,steer:Y}=H;y("rubber",0,0,0,.206,.054),y("metal",0,0,0,.154,.013);for(let o=0;o<36;o++){const G=o*Me/18,j=Math.sin(G),L=Math.cos(G);n("black",0,L*.258,j*.258,.063,.006,.014,G),o%3===0&&e(T?"black":"metal",[0,0,0],[0,L*.154,j*.154],T?.012:.006,6)}e("ash",[-.032,0,0],[.032,0,0],.087,18),e("brass",[-.072,0,0],[.072,0,0],.034);for(const o of[-1,1])y(R,o*.034,0,0,.155,.004);b(H,.26);for(const o of[-1,1])e("black",[o*.075,.27,0],[o*.075,.69,.104],.029),e("metal",[o*.075,.29,0],[o*.075,.425,.034],.031),e("black",[o*.075,.57,.07],[o*.075,.998,.142],.023),e("metal",[0,1,.142],[o*.32,1.01,.166],.017),e("rubber",[o*.202,1.01,.166],[o*.33,1.01,.166],.026),e("metal",[o*.193,1.03,.154],[o*.292,1.18,.074],.008),c("black",o*.29,1.18,.06,.073,.047,.026),c("metal",o*.29,1.18,.074,.064,.039,.017),c("mustard",o*.125,.92,.06,.034,.026,.055);y(l,0,.26,0,.298,.062,Me*.924),c(l,0,.69,.122,.172,.304,.081,.23),c("black",0,.981,.089,.145,.114,.112),c(T?"led":"bulb",0,.986,.007,.101,T?.036:.077,.05),n("metal",0,1.038,.17,.152,.071,.07,-.49),n("led",0,1.052,.199,.128,.042,.007,-.49);for(let o=0;o<6;o++)n("black",-.049+o*.019,1.052,.204,.008,.019,.005,-.49);g(Y),n("black",0,.238,-.058,.394,.089,.653),n(l,0,.326,-.36,.28,.109,.31,.61),c(l,0,.509,.318,.227,.21,.478,-.074),c("black",0,.68,.295,.212,.091,.422,-.063),c("rubber",0,.703,.297,.199,.082,.411,-.064),c("alarm",0,.59,.751,.135,.046,.034),n("ivory",0,.449,.813,.162,.103,.015,-.24);for(let o=0;o<7;o++)n("black",-.066+.022*o,.448,.823,.012,.04,.008,-.24);for(const o of[-1,1]){e("metal",[o*.084,.26,.59],[o*.084,.32,.032],.032),e("metal",[o*.12,.26,.59],[o*.12,.627,.46],.021),e("rebar",[o*.18,.702,.584],[o*.18,.817,.856],.016);for(let G=0;G<8;G++)y("metal",o*.121,.338+G*.022,.57-G*.008,.026,.005),n("black",o*.213,.464,.209+G*.027,.009,.055,.013,-.4);e(R,[o*.219,.551,.115],[o*.219,.566,.451],.008),n("rubber",o*.192,.275,-.11,.088,.018,.267)}for(let o=0;o<5;o++)e("metal",[-.18,.759+o*.014,.76+o*.024],[.18,.759+o*.014,.76+o*.024],.009);if(T){n("midnight",0,.407,.043,.36,.24,.21);for(let o=0;o<4;o++)n("led",0,.421+o*.024,-.066,.096,.011,.007)}else{e("metal",[.148,.211,.185],[.148,.343,.807],.065,16),e("black",[.148,.343,.807],[.148,.352,.845],.044);for(let o=0;o<6;o++)n("metal",0,.317+.023*o,.06,.306,.013,.191)}return g(_),H}function A(){const T=k("Skyway · Xe đạp điện"),{frame:l,steer:R}=T;y("rubber",0,0,0,.294,.033),y("metal",0,0,0,.263,.012),e("midnight",[-.048,0,0],[.048,0,0],.074,20),e("metal",[-.079,0,0],[.079,0,0],.018),y("metal",-.058,0,0,.094,.009);for(let o=0;o<8;o++){const G=o*.25*Me,j=Math.cos(G),L=Math.sin(G);e("ash",[-.058,.063*j,.063*L],[-.058,.092*j,.092*L],.007,5),e("black",[-.068,.094*j,.094*L],[-.065,.094*j,.094*L],.004,5)}for(let o=0;o<32;o++){const G=o*Me/16;n("black",o%2?.013:-.013,.322*Math.cos(G),.322*Math.sin(G),.018,.006,.012,G)}for(const o of[-1,1]){y("cream",o*.029,0,0,.28,.003),y("brass",o*.046,0,0,.064,.005);for(let G=0;G<12;G++){const j=(G*2+(o+1)/2)*Me/12,L=j+(G%2?-.44:.44);e("metal",[o*.033,.067*Math.cos(L),.067*Math.sin(L)],[0,.26*Math.cos(j),.26*Math.sin(j)],.0022,4)}n("mustard",0,o*.218,0,.014,.023,.068)}b(T,.327);for(const o of[-1,1]){e("mustard",[o*.064,.327,0],[o*.054,.71,.055],.017),e("metal",[o*.054,.71,.055],[0,.755,.074],.016),e("black",[0,.795,.078],[o*.099,.778,.002],.009,6),e("metal",[0,.985,.119],[o*.218,1.023,.166],.014),e("rubber",[o*.206,1.023,.166],[o*.334,1.023,.166],.021),e("brass",[o*.33,1.023,.166],[o*.338,1.023,.166],.022),e("metal",[o*.186,1.023,.159],[o*.278,1.008,.111],.006);const G=new kt([[o*.195,1.018,.147],[o*.12,.972,.042],[o*.071,.823,.064],[o*.063,.454,.026]].map(j=>ye(...j)));d("rubber",new Mt(G,9,.004,4)),e("rebar",[o*.064,.327,0],[o*.086,.741,-.122],.007,6);for(const j of[-.245,.002])e("black",[o*.151,.742,j],[o*.151,.95,j],.007,6)}e("black",[0,.713,.055],[0,.986,.119],.022),n("midnight",-.058,.416,.025,.035,.052,.061,-.23),n("brass",-.079,.424,.026,.008,.029,.039,-.23),e("metal",[-.059,.418,.042],[-.059,.451,.025],.011,6);for(const o of[-1,1]){for(let G=0;G<5;G++){const j=o*(.222+G*.022);e("black",[j,1.023,.166],[j+o*.005,1.023,.166],.022,8)}n("midnight",o*.203,1.028,.163,.042,.047,.049),n(o===1?"red":"green",o*.203,1.039,.189,.026,.014,.007)}y("paint",0,.327,0,.344,.013,Me),n("paint",0,.74,-.121,.313,.022,.257);for(const o of[.78,.83,.88,.945])for(const G of[-1,1])n("metal",G*.151,o,-.121,.008,.008,.25),n(o===.945?"mustard":"metal",0,o,-.121+G*.124,.31,.009,.009);for(let o=-3;o<=3;o++){n("metal",o*.04,.843,-.245,.004,.205,.004);for(const G of[-1,1])n("metal",G*.151,.843,-.121+.031*o,.004,.205,.004)}e("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),e("led",[0,.765,-.265],[0,.765,-.271],.038,16),n("black",0,1.015,.111,.118,.074,.033,-.64),n("glass",0,1.026,.125,.108,.065,.005,-.64);for(let o=0;o<5;o++)n(o===4?"ash":"led",o*.019-.038,1.038,.124,.013,.019,.005,-.64);g(R),n("ember",.047,0,0,.094,.006,.006,-.64),T.gauge=g(R),T.gauge.name="Én · speed",T.gauge.position.set(-.047,1.012,.139),e("black",[0,0,0],[.074,0,.007],.007,8),e("metal",[.054,0,.005],[.081,0,.011],.008,8);const H=g(R);T.levers=[H,H.clone()],R.add(T.levers[1]),T.levers.forEach((o,G)=>{o.scale.x=G?1:-1,o.position.set((G?1:-1)*.271,1.009,.113)}),y("paint",0,.327,.59,.344,.013,Me);for(const o of[-1,1]){e("midnight",[o*.064,.327,.59],[o*.051,.306,0],.016),e("paint",[o*.065,.327,.59],[o*.035,.713,.126],.013),e("metal",[o*.026,.669,.101],[o*.086,.704,.328],.009),e("metal",[o*.065,.327,.59],[o*.086,.704,.76],.008),e("metal",[o*.086,.704,.76],[o*.086,.704,.311],.009),e("black",[o*.047,.702,.751],[o*.047,.67,.809],.009,6),n("navy",o*.132,.561,.62,.122,.262,.311,-.112),n("mustard",o*.132,.657,.61,.131,.085,.318,-.112),e("rubber",[o*.133,.686,.44],[o*.133,.686,.78],.027),e("mustard",[o*.133,.686,.774],[o*.133,.686,.784],.019),n("midnight",o*.132,.46,.624,.126,.05,.314,-.112),n("ivory",o*.132,.491,.786,.09,.024,.006,-.112);for(const G of[.515,.694])n("black",o*.2,.62,G,.012,.155,.024,-.112),n("brass",o*.207,.572,G+.005,.006,.03,.032)}for(let o=0;o<6;o++)n("metal",0,.702,.324+o*.088,.19,.012,.022);n("black",0,.67,.808,.177,.052,.034),n("alarm",0,.671,.828,.132,.027,.008),e("metal",[0,.306,0],[0,.863,.151],.02),e("paint",[0,.306,0],[0,.724,.113],.032),e("metal",[-.088,.307,0],[.087,.307,0],.042,12),n("midnight",-.058,.403,.55,.035,.051,.057,.27),n("brass",-.079,.413,.552,.008,.027,.036,.27),e("metal",[-.058,.402,.545],[-.064,.358,.554],.011,6),d("rubber",new Mt(new kt([ye(-.069,.411,.548),ye(-.054,.53,.347),ye(-.034,.723,.094),ye(-.033,.796,-.46)]),12,.005,5)),d("red",new Mt(new kt([ye(.041,.429,-.078),ye(.035,.351,.078),ye(.051,.353,.505),ye(.06,.327,.59)]),12,.005,5)),e("mustard",[0,.69,.104],[0,.731,.115],.034),c("black",0,.849,.158,.083,.032,.1),c("rubber",0,.873,.186,.091,.025,.099),c("rubber",0,.875,.074,.045,.022,.102,-.054),e("paint",[0,.306,0],[0,.728,-.52],.048,12),e("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),e("paint",[0,.697,-.533],[0,.869,-.494],.037),e("cream",[0,.743,-.523],[0,.785,-.513],.038),e("midnight",[0,.485,.051],[0,.821,-.505],.019),n("black",0,.559,-.224,.121,.087,.378,.682),n("navy",0,.573,-.213,.124,.069,.326,.682),n("rust",0,.452,-.091,.132,.092,.031,.682),n("cream",0,.645,-.317,.124,.074,.032,.682),e("metal",[-.064,.571,-.217],[-.073,.571,-.217],.018,8),e("brass",[-.073,.571,-.217],[-.075,.571,-.217],.009,8),e("black",[-.066,.303,.093],[-.084,.303,.093],.024,8),e("metal",[-.082,.303,.093],[-.082,.322,.377],.008,6),n("rubber",-.082,.322,.387,.024,.029,.05);for(const o of[-1,1]){n("metal",o*.063,.641,-.289,.008,.053,.022,.682);for(let G=0;G<4;G++)n("led",o*.064,.52+G*.012,-.15-G*.015,.005,.015,.009,.682)}y("black",.081,.327,.59,.043,.008);for(const o of[-1,1])e("rubber",[.081,.306+o*.097,0],[.081,.327+o*.043,.59],.005,6);g(l),n("alarm",0,0,0,.16,.043,.012),T.stop=g(l),T.stop.name="Én · brake lamp",T.stop.position.set(0,.669,.833),y("black",.081,0,0,.097,.009);for(let o=0;o<5;o++){const G=o*Me*.4;e("metal",[.081,0,0],[.081,.097*Math.cos(G),.097*Math.sin(G)],.009,6)}e("metal",[-.117,0,0],[.117,0,0],.027);for(const o of[-1,1])e("black",[o*.102,0,0],[o*.102,o*.167,0],.012),e("metal",[o*.102,o*.167,0],[o*.148,o*.167,0],.009);T.crank=g(l),T.crank.name="crank",T.crank.position.y=.306,n("rubber",0,0,0,.092,.024,.074),n("mustard",0,0,.038,.062,.012,.004);const _=g(T.crank),Y=_.clone();return _.position.set(.148,.167,0),Y.position.set(-.148,-.167,0),T.crank.add(Y),T.pedals=[Y,_],T}function w(T){const l=T.root.clone();l.name="Skyway · Xe máy điện",r.add(l);const R=l.getObjectByName("frame");n("midnight",0,.863,.701,.371,.159,.264),n("mustard",0,.944,.701,.382,.036,.275),n("rubber",0,.921,.702,.38,.012,.273),n("metal",0,.905,.845,.061,.047,.009),n("alarm",0,.828,.835,.254,.018,.005);for(const H of[-1,1]){n("cream",H*.191,.864,.701,.008,.027,.216),c("mustard",H*.2,.504,.328,.031,.096,.232,-.06);for(const _ of[.267,.313])n("ivory",H*.231,.509,_,.004,.092,.022,.54);n("led",H*.231,.473,.41,.006,.013,.122)}return g(R),{root:l,frame:R,steer:l.getObjectByName("steer"),back:l.getObjectByName("back"),front:l.getObjectByName("front")}}function t(){const T=new We;T.name="Skyway · carriage bank",r.add(T),n("black",0,-.091,0,1.17,.154,2.14),n("metal",0,-.012,0,2*et.halfWidth-.006,.024,2*et.halfLength-.006);for(const s of[-1,1]){n("mustard",s*.554,-.041,0,.084,.09,2.18),n("mustard",0,-.041,s*1.052,1.024,.09,.076),n("rubber",s*.332,.002,0,.279,.004,1.968),n("black",s*.114,.002,0,.017,.004,1.955),n("metal",s*.489,-.121,0,.145,.133,2.032);for(const v of[-.82,0,.82])n("ember",s*.557,.006,v,.03,.005,.251),n("ember",s*.5975,-.046,v,.005,.021,.254);for(let v=-5;v<=5;v++)n("ash",s*.332,.005,v*.183,.235,.003,.021);for(const v of[-.929,.929])e("brass",[s*.558,.003,v],[s*.558,.008,v],.018,6)}e("midnight",[0,-.244,0],[0,-.163,0],.312,12),e("brass",[0,-.249,0],[0,-.211,0],.269,12);const l=g(T),R=cn.map(s=>{const v=s.id?l.clone():l;return v.name="Skyway · berth "+s.number,s.id&&T.add(v),v.position.set(s.deckX,s.y-et.drop,s.deckZ),v.rotation.y=s.yaw,v}),H=new We;T.add(H),H.visible=!1;const _=5;for(let s=0;s<_;s++){const v=s/_,S=(s+1)/_,D=.194-.021*s;e(s?"metal":"midnight",[0,v,0],[0,S,0],D,10),e("rust",[0,S-.008,0],[0,S-.002,0],D+.028,10),e("brass",[0,S-.002,0],[0,S,0],D+.024,10)}const Y=g(H);Y.name="Skyway · ram",e("metal",[0,0,0],[0,1,0],.098,8),e("mustard",[0,0,0],[0,.52,0],.135,8),e("black",[0,.44,0],[0,.471,0],.14,8);const o=g(H);o.name="Skyway · transfer arm";const G=ye(0,1,0),j=ye(0,0,0);for(const s of[-1,1]){for(const v of[-.81,.81])e("black",[.54*s,0,v],[.54*s,.394,v],.028,7),e("metal",[.54*s,.388,v],[.54*s,.793,v],.018,7),e("mustard",[.54*s,.35,v],[.54*s,.412,v],.032,7);e("mustard",[.54*s,.793,-.83],[.54*s,.793,.83],.027,8),e("black",[.54*s,.793,-.368],[.54*s,.793,.368],.029,8),e("metal",[.54*s,.38,-.81],[.54*s,.38,.81],.016,6);for(const v of[-.74,.74])n("ember",s*.54,.814,v,.042,.019,.081)}const L=g(H);L.name="Skyway · interlocks";let E=null;function N(s){const v=R[s.id];v.position.set(s.deckX,s.y-et.drop,s.deckZ),v.rotation.y=s.yaw}return s=>{const v=s!=null&&s.lift?s.station:null;if(E&&E!==v&&N(E),H.visible=!!v,E=v,!v)return;const S=R[v.id],D=ia(v);S.position.set(s.x,s.y,s.z),S.rotation.y=s.yaw;const $=Math.max(0,s.y-D);Y.visible=$>.613,Y.position.set(v.x,D,v.z),Y.scale.y=Math.max(.001,$-.61),o.visible=$>.225,o.position.set(v.x,s.y-.61,v.z),j.set(s.x-v.x,.401,s.z-v.z),o.scale.y=j.length(),o.quaternion.setFromUnitVectors(G,j.normalize());const re=Math.max(0,Math.min(1,$/.54,(v.y-et.drop-s.y)/.54));L.visible=re>.012,L.scale.y=Math.max(.001,re*re*(3-2*re)),L.position.copy(S.position),L.rotation.y=s.yaw}}function a(T,l){var L;const{root:R,frame:H,steer:_,back:Y,front:o,crank:G,pedals:j}=T;if(R.visible=!0,R.position.set(l.x,l.y,l.z),R.rotation.set(l.grade||0,l.yaw,0,"YXZ"),H.rotation.z=l.lean,_.rotation.y=l.bar,Y.rotation.x=o.rotation.x=l.spin,G){G.rotation.x=l.crank,j[0].rotation.x=j[1].rotation.x=-l.crank;const E=q(l,((L=h.uniforms.time)==null?void 0:L.value)??0);T.gauge.scale.x=Math.max(.02,Math.min(1,l.speed/9)),T.levers[0].rotation.y=.4*E,T.levers[1].rotation.y=-.4*E,T.stop.visible=E>.2&&l.phase!=="mount"}}const i=On.map((T,l)=>U(l));function u(T,l){function R(o,G,j=!1){const L=p.length;G();for(let E=L;E<p.length;E++)p[E].o.joint=4+o+(j?3:0)}function H(o){n("metal",0,.823,.655,o,.042,.36);for(const G of[-1,1])e("metal",[G*.133,.67,.68],[G*.175,.821,.763],.014,4)}function _(o,G,j,L,E,N,s,v=0){d(o,(l?new $e(1,7,4):new Fo(1,0)).scale(E,N,s).rotateZ(v).translate(G,j,L))}function Y(o,G){if(n(o,0,G,.654,.516,.172,.342),n(o,0,G+.087,.654,.542,.026,.365),!!l){n("midnight",0,G+.008,.828,.471,.083,.007);for(let j=-4;j<=4;j++)n(o,.053*j,G+.008,.833,.022,.094,.007);for(const j of[-1,1])n("black",j*.259,G+.019,.654,.005,.045,.117)}}T==="motorbike"?(R(0,()=>{H(.521),e("tarp",[-.292,.938,.634],[.292,.938,.634],.105,l?10:6);for(const o of[-1,1])n("navy",o*.225,.644,.575,.149,.333,.359,-.067),n("mustard",o*.225,.739,.571,.165,.127,.362,-.067),n("chalk",o*.225,.595,.763,.109,.023,.008,-.067),e("black",[o*.162,.938,.634],[o*.19,.938,.634],.11,l?10:6),l&&(e("midnight",[o*.292,.938,.634],[o*.297,.938,.634],.065,8),n("rubber",o*.176,.876,.746,.026,.143,.012),n("brass",o*.176,.873,.755,.035,.028,.01),n("black",o*.225,.725,.761,.03,.167,.015,-.067),n("metal",o*.225,.699,.77,.041,.034,.01))}),R(1,()=>{H(.484),n("cardboard",0,.96,.653,.504,.231,.367),n("cardboard",.014,1.16,.644,.413,.168,.344),n("cream",0,.962,.839,.069,.222,.005),n("cream",.014,1.158,.819,.061,.16,.005),n("cream",.014,1.246,.644,.061,.005,.342);for(const o of[-1,1])if(e("red",[o*.211,.815,.846],[o*.143,1.248,.821],.01,4),n("red",o*.143,1.248,.644,.018,.012,.358),l){e("red",[o*.211,.815,.459],[o*.143,1.248,.465],.01,4),n("ivory",o*.253,.964,.632,.006,.089,.148);for(const G of[-1,1])n("black",o*.258,.965+G*.017,.624,.004,.012,.109)}})):T==="scooter"?(R(0,()=>{H(.534),Y("red",.93);for(const o of[-1,1])n("linen",o*.187,.935,.842,.018,.238,.012),_("plant",o*.114,1.089,.659,.145,.124,.165),_("leaves",o*.226,1.114,.661,.084,.186,.062,-o*.67);for(let o=0;o<(l?9:5);o++){const G=o*2.4,j=Math.cos(G)*(.09+.117*(o%2)),L=.643+Math.sin(G)*.129,E=1.214+.051*Math.sin(G*.6)-.053*(o%2);_(o%3?"yellow":"orange",j,E,L,.083,.074,.084),l&&e("green",[.83*j,1.032,L],[j,E,L],.009,4)}}),R(1,()=>{n("black",0,.641,-.692,.343,.015,.258),_("fabric",0,.749,-.705,.172,.128,.125),_("leaves",-.096,.841,-.728,.085,.126,.061,.35),_("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const o of[-1,1])e("metal",[o*.079,.598,-.528],[o*.146,.643,-.744],.009,4),n("brass",o*.169,.714,-.811,.01,.156,.011),n("brass",o*.169,.79,-.688,.01,.012,.259);if(n("brass",0,.79,-.814,.341,.016,.012),l){for(let o=-3;o<=3;o++)n("metal",o*.044,.714,-.811,.005,.152,.006);for(const o of[.684,.738])n("metal",0,o,-.814,.342,.007,.006)}},!0)):(R(0,()=>{H(.549);for(const o of[-1,1]){const G=o*.132;if(e("tarp",[G,.844,.668],[G,1.144,.668],.127,l?10:6),_("tarp",G,1.142,.668,.131,.097,.131),e("tarp",[G,1.211,.668],[G,1.27,.668],.046,6),e("ivory",[G,1.264,.668],[G,1.294,.668],.052,6),l){for(const j of[.875,1.086])e("bluePaint",[G,j,.668],[G,j+.018,.668],.131,10);n("black",o*.266,.988,.664,.013,.044,.238),n("metal",o*.265,.906,.775,.018,.191,.016)}}n("black",0,.988,.793,.54,.044,.017),n("cream",0,.99,.806,.123,.062,.01)}),R(1,()=>{H(.542),Y("green",.93),Y("green",1.116),n("tarp",0,1.232,.655,.548,.061,.369);for(const o of[-1,1])n("mustard",o*.156,1.04,.847,.019,.454,.012),n("mustard",o*.156,1.269,.654,.019,.011,.393),l&&n("metal",o*.156,1.113,.856,.033,.042,.011)}),R(2,()=>{H(.43),n("paint",0,.994,.694,.457,.309,.352),n("black",0,1.144,.694,.464,.018,.364),n("chalk",0,1.162,.694,.469,.024,.366),n("chalk",0,1.038,.874,.452,.051,.009);for(const o of[-1,1])n("chalk",.23*o,1.038,.694,.009,.051,.356),m(.164*o,.927,.874,.074,.043,.011),l&&(n("black",.147*o,.996,.881,.019,.311,.008),n("metal",.147*o,1.078,.887,.04,.042,.009),n("rubber",.147*o,1.176,.694,.019,.009,.37))}))}function m(...T){n("alarm",...T),p[p.length-1].o.stop=!0}function z(T,l){var rt;const R=T==="motorbike",H=l?10:6,_=(X,fe,je,_e,Je,ue,Te,Ve=0)=>d(X,new $e(1,H,l?6:4).scale(Je,ue,Te).rotateX(Ve).translate(fe,je,_e)),Y=(X,fe,je,_e,Je,ue=Me*2)=>d(X,new Pt(_e,Je,l?6:4,l?20:12,ue).rotateY(Me/2).translate(0,fe,je)),o=X=>{if(Y("rubber",.26,X,.206,.054),l){Y("metal",.26,X,.15,.013),n("mustard",0,.378,X,.027,.036,.023);for(let fe=0;fe<6;fe++){const je=fe*Me/3;e("metal",[0,.26,X],[0,.26+.15*Math.cos(je),X+.15*Math.sin(je)],.012,4)}}e("black",[-.06,.26,X],[.06,.26,X],l?.085:.161,H),l&&e("brass",[-.086,.26,X],[.086,.26,X],.03,8)};o(.59);const G=p.length;o(-.59);const j=p.length;Y("paint",.26,-.59,.298,R?.021:.046,Me);for(const X of[-1,1])e(R?"brass":"metal",[X*.079,.26,-.59],[X*.065,.94,-.45],.024,6),e("rubber",[0,.991,-.448],[X*.33,1.01,-.424],.022,6),l&&(e("metal",[X*.079,.26,-.59],[X*.074,.448,-.55],.03,6),e("metal",[X*.19,1.013,-.434],[X*.297,1.163,-.52],.008,4),_("black",X*.297,1.163,-.523,.066,.045,.021),_("metal",X*.297,1.163,-.509,.059,.036,.012),e("black",[X*.069,.921,-.485],[X*.154,.919,-.53],.013,4),_("ember",X*.155,.919,-.54,.029,.024,.036));if(R)e("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),e("midnight",[0,.94,-.425],[0,.94,-.612],.116,H),e("metal",[0,.94,-.611],[0,.94,-.641],.119,l?16:10),e("bulb",[0,.94,-.642],[0,.94,-.65],.093,l?16:10),l&&n("black",0,.94,-.651,.19,.01,.005);else if(_("paint",0,.684,-.472,.173,.312,.089,.243),_("paint",0,.956,-.517,.177,.104,.11),n("black",0,.944,-.602,.275,.095,.065),n("led",0,.95,-.638,.237,.048,.014),l){n("metal",0,.948,-.651,.024,.066,.014);for(const X of[-1,1])n("chalk",X*.066,.697,-.556,.028,.196,.012,.24)}const L=p.length;_("rubber",0,.706,.311,.188,.079,.414,-.071),n("black",0,.633,.588,.319,.094,.29),n("alarm",0,.616,.748,.178,.046,.051),m(0,.658,.739,.287,.019,.026);for(const X of[-1,1])e("metal",[X*.084,.26,.59],[X*.078,.326,.006],.032,6),e("black",[X*.092,.26,.59],[X*.118,.624,.408],.024,6),l&&(e("metal",[X*.094,.29,.575],[X*.109,.513,.463],.032,6),n("rubber",X*.198,.261,-.085,.095,.03,.137),_("ember",X*.144,.601,.719,.027,.022,.036));if(R){_("paint",0,.684,-.197,.162,.139,.266,-.211),_("paint",0,.554,.264,.154,.134,.291,-.092),n("black",0,.431,-.066,.22,.224,.27),e("metal",[.13,.211,.171],[.13,.383,.801],.065,H);for(const X of[-1,1])e("black",[X*.073,.315,-.196],[X*.063,.798,-.444],.023,6),e("black",[X*.117,.292,-.162],[X*.141,.651,.331],.021,6),l&&(e("metal",[X*.107,.358,-.117],[X*.197,.26,-.085],.016,5),e("chalk",[X*.152,.711,-.289],[X*.162,.693,-.191],.012,5),e("chalk",[X*.162,.693,-.191],[X*.14,.672,-.064],.012,5),e("metal",[X*.149,.677,.45],[X*.14,.788,.687],.011,5));if(l){e("metal",[0,.799,-.227],[0,.835,-.227],.041,10),e("black",[.13,.375,.779],[.13,.39,.817],.043,10),e("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),e("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let X=0;X<5;X++)n("metal",0,.384+.027*X,-.086,.272,.011,.249)}}else if(n("black",0,.238,-.058,.394,.083,.65),n("paint",0,.365,-.309,.265,.137,.345,.91),_("paint",0,.487,.278,.224,.207,.471,-.109),n("midnight",0,.41,.06,.339,.238,.202),l)for(const X of[-1,1]){e("chalk",[X*.218,.521,.19],[X*.225,.509,.313],.012,5);for(let fe=0;fe<4;fe++)n("black",X*.22,.465,.263+fe*.026,.009,.049,.009,-.47)}if(l){n("black",0,.552,.693,.111,.109,.031,-.21),n("ivory",0,.512,.721,.149,.096,.021,-.21);for(let X=-2;X<=2;X++)n("black",.023*X,.512,.731,.012,.039,.008,-.21)}u(T,l);let E=0,N=0;for(const{g:X}of p)E+=X.attributes.position.count,N+=((rt=X.index)==null?void 0:rt.count)??X.attributes.position.count;const s=new jt,v=new Uint16Array(N),S=new Oo(E*3,3),D=new An(E*4,4,!0),$=new Zn(E*4,4),re=new An(E*4,4),ge=new an,he=X=>Math.round(Math.sqrt(X)*255);let Se=0,xe=0;for(let X=0;X<p.length;X++){const{mat:fe,g:je,o:_e}=p[X],Je=fe===yt.paint?-2:fe===yt.chalk?-3:-1,ue=_e.joint??(X<G?1:X<j?2:X<L?3:0),{position:Te,normal:Ve}=je.attributes;ge.set("#"+fe[1]);const it=he(ge.r),st=he(ge.g),Wt=he(ge.b),_t=Math.round((fe[2]||0)*100),Xt=_e.stop?6:fe[3]||0;for(let ve=0;ve<Te.count;ve++){const Fe=Se+ve;S.setXYZ(Fe,Te.getX(ve),Te.getY(ve),Te.getZ(ve)),D.setXYZ(Fe,Ve.getX(ve),Ve.getY(ve),Ve.getZ(ve)),$.setXYZW(Fe,it,st,Wt,fe[0]),re.setXYZW(Fe,Je,ue,_t,Xt)}if(je.index)for(const ve of je.index.array)v[xe++]=Se+ve;else for(let ve=0;ve<Te.count;ve++)v[xe++]=Se+ve;Se+=Te.count}return s.setAttribute("position",S),s.setAttribute("normal",D),s.setAttribute("tint",$),s.setAttribute("params",re),s.setIndex(new Vo(v,1)),p.length=0,s}const V=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5"].map(T=>new an("#"+T)),M=new WeakMap;function q(T,l){let R=M.get(T);R||(R={time:l,speed:T.speed,until:-1},M.set(T,R));const H=l-R.time;return H<0||H>.25?R.until=-1:H>0&&R.speed-T.speed>1.1*H&&(R.until=l+.21),R.time=l,R.speed=T.speed,T.speed<.16?1:Math.max(0,Math.min(1,(R.until-l)/.09))}function x(){const l=[Object.create(null),Object.create(null)],R=[],H=new Qe({glslVersion:h.glslVersion,uniforms:h.uniforms,side:h.side,vertexShader:`
    in vec4 tint,params,drive;
    in float payload;
    out vec4 pigments,props;
    out vec3 wp,wn;
    void main(){
     vec3 p=position,n=normal;
     float joint=params.y;
     // Reject unused loads before transforming them. Joints 4–6 ride
     // on the rack. Joints 7–9 follow the fork.
     float slot=joint>=7. ? joint-7. : joint-4.;
     if(joint>=4. && slot!=payload){
      gl_Position=vec4(2.,2.,2.,1.);return;
     }
     if(joint==1.||joint==2.){
      mat2 spin=mat2(drive.x,drive.y,-drive.y,drive.x);
      vec2 centre=vec2(.26,joint==1. ? .59 : -.59);
      p.yz=centre+spin*(p.yz-centre);n.yz=spin*n.yz;
     }
     if(joint==2.||joint==3.||joint>=7.){
      float s=drive.z,c=sqrt(max(0.,1.-s*s));
      mat2 bar=mat2(c,-s,s,c);
      vec2 pivot=vec2(0.,-.59);
      p.xz=pivot+bar*(p.xz-pivot);n.xz=bar*n.xz;
     }
     mat4 world=modelMatrix*instanceMatrix;
     wp=(world*vec4(p,1.)).xyz;wn=mat3(world)*n;
     vec3 paint=tint.rgb/255.;
     pigments=vec4(paint*paint,tint.a);
     if(params.x< -2.5){
      float bright=dot(instanceColor,vec3(.22,.69,.09));
      pigments.rgb=bright>.47?vec3(.019,.042,.051):vec3(.98,.83,.57);
     }else if(params.x< -1.5)pigments.rgb=instanceColor;
     if(params.w==4.)pigments.rgb*=.54+drive.w*1.54;
     if(params.w==6.)pigments.rgb*=.018+drive.w*3.6;
     props=vec4(-1.,-1.,params.z*.01,params.w);
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,fragmentShader:`#define main bodySurface
    ${h.fragmentShader}
    #undef main
    void main(){
     if(props.w<.5){bodySurface();return;}
     float facing=max(0.,dot(normalize(wn),normalize(cameraPosition-wp)));
     float intensity=props.w<2.5?3.+9.*facing*facing:props.w==4.?3.6:2.4;
     color=vec4(pigments.rgb*intensity,1.);
    }`});function _(N,s,v){const S=new vn(s,v,32);return S.name=N,S.count=0,S.visible=!1,S.instanceMatrix.setUsage(Oe),S.frustumCulled=!1,r.add(S),S}const Y=P.material.clone();Y.vertexShader=Y.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const o=_("Skyway · contacts",P.geometry,Y);function G(N,s){const v=l[+s];if(v[N.kind])return v[N.kind];const S=N.kind+(s?".near":".far"),D=_("Skyway · "+S,z(N.kind,s),H),$=re=>new ht(new Float32Array(re*32),re).setUsage(Oe);return D.geometry.setAttribute("drive",$(4)),D.geometry.setAttribute("payload",new ht(new Uint8Array(32),1).setUsage(Oe)),D.instanceColor=$(3),R.push(D),v[N.kind]=D,D}const j=new Ee,L=new gn(0,0,0,"YXZ");function E(N){N.visible=N.count>0,N.visible&&(N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0,N.geometry.attributes.drive.needsUpdate=!0,N.geometry.attributes.payload.needsUpdate=!0))}return N=>{var v;const s=((v=h.uniforms.time)==null?void 0:v.value)??0;o.count=0;for(const S of R)S.count=0;if(N){for(const S of N.traffic)if(S.visible){const D=(N.x-S.x)**2+(N.y-S.y)**2+(N.z-S.z)**2,$=G(S,D<169),re=$.count++;j.makeRotationFromEuler(L.set(S.grade,S.yaw,S.lean)).setPosition(S.x,S.y,S.z),$.setMatrixAt(re,j),$.setColorAt(re,V[S.style]),$.geometry.attributes.drive.setXYZW(re,Math.cos(S.spin),Math.sin(S.spin),Math.sin(S.bar),q(S,s)),$.geometry.attributes.payload.setX(re,S.style%3),j.makeRotationFromEuler(L.set(S.grade,S.yaw,0)).setPosition(S.x,S.y+.012,S.z),o.setMatrixAt(o.count++,j)}}E(o);for(const S of R)E(S)}}let I,C,O,F;const B=t(),Z=$a(r,h.uniforms,V,q);function J(T,l,R){if((T==null?void 0:T.phase)==="dismount"){if((F==null?void 0:F.station)!==T.station){const{station:E,x:N,y:s,z:v,yaw:S,dir:D,pedal:$,spin:re,crank:ge}=T;F={station:E,x:N,y:s,z:v,yaw:S,dir:D,pedal:$,spin:re,crank:ge,lean:0,bar:0,speed:0,phase:"up",clock:0,lift:!0}}return F.time=R,F.ready=R+1,T}if(T||!l||!F||R<F.time)return F=null,T;const H=F.station,_=Math.cos(H.dockYaw),Y=Math.sin(H.dockYaw),o=l.x-H.x,G=l.z-H.z,j=Math.abs(o*_-G*Y),L=Math.abs(o*Y+G*_);return F.y<l.y+1.8&&j<.35&&L<1||(F.clock||R>=F.ready&&(j>et.halfWidth+.25||L>et.halfLength+.25))&&(sa(F,Math.min(.1,R-F.time)),!F.lift)?(F=null,null):(F.time=R,F)}return(T,l=0,R,H)=>{var G,j;const _=(G=T==null?void 0:T.bike)!=null&&G.sky?T.bike:null,Y=(j=T==null?void 0:T.fleet)==null?void 0:j.bikes;if(Y)for(let L=0;L<i.length;L++)Y[L]===_?i[L].root.visible=!1:a(i[L],Y[L]);I&&(I.root.visible=!1),C&&(C.root.visible=!1);const o=J(_,T==null?void 0:T.p,l);B(o),_!=null&&_.traffic?(O??(O=x()))(_):O==null||O(null),Z(_,l,R,H),o&&a(o.pedal?I??(I=A()):C??(C=w(i[1])),o)}}function Ja(r,h){const f=[];function p(d,g,n,c,e,y=!1){const P=[],k=new ke(d,g,n);function b(u,m="17242a",z=.36,V=0){u.rotateY(c),u.translate(d,g,n),P.push({g:u,mat:[V?10:z>.4?11:12,m,z,V],gain:1,o:{}})}const U=(u,m,z,V,M,q,x,I,C)=>b(new at(u,m,z).translate(V,M,q),x,I,C),A=y?.26:.3;e===4&&U(.17,1.02,.16,0,-.51,0,"657974",.71),U(A,.033,.19,0,.018,0),U(A-.025,.006,.17,0,.037,0,"95a8a6",.8),U(A*.63,.006,.002,0,.018,.096,"80fff9",0,3);for(let u=0;u<6;u++)U(.009,.008,.01,-A*.4+u*.022,.042,.07,u%2?"25222a":"d47b3a");const w=ma(e),t=e===0?.154:e===5?.255:e===1?.19:.118;U(.025,t,.024,0,t/2,-.052,"b38957",.75),U(.085,.025,.085,0,t,-.026);for(const u of w.children){const m=u.geometry,z=u.material;z.name==="steel"&&m.attributes.position.count>27e3||(e===0&&m.rotateX(.5),e===5&&m.rotateZ(Math.PI),m.translate(0,t,0),b(m,z.color.getHexString(),z.metalness,z.emissiveIntensity>1?2:0),z.dispose())}if(y){const u=[[0,.051,.014],[-.1,.042,.114],[-.08,.018,.159],[.1,.018,.185],[.21,.016,.134],[.19,.06,.048],[.11,.116,.006]];b(new Mt(new kt(u.map(m=>new ke(...m))),31,.006,7),"eb7731")}const[[,a]]=ot({parts:P}),i=new ze(a,h);i.name="Display "+e,r.add(i),f.push([i,k])}return p(24.365,.775,6.47,.28,0,!0),p(26.981,1.287,21.144,-Math.PI/2,5),p(26.971,1.287,22.74,-Math.PI/2,1),p(41.305,1.023,30.942,Math.PI,4),p(24.887,1.105,41.075,Math.PI,3),d=>{for(const[g,n]of f)g.visible=n.distanceToSquared(d)<83}}const Bn=`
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
`;function ao(r){return r.minFilter=r.magFilter=bn,r.generateMipmaps=!1,r.needsUpdate=!0,{value:r}}const er="./",tr="?b=134fa267e88a";async function Nt(r,h="auto"){const f=await fetch(er+r+tr,{priority:h});if(!f.ok)throw Error(r+" HTTP "+f.status);return f}function wn(r){if(r.version!==1||!Number.isInteger(r.size)||r.size<1||r.grid.length!==3||!r.grid.every(h=>Number.isInteger(h)&&h>0)||!(r.step>0))throw Error("Wrong GI format")}async function fn(r){const h=await(await Nt(r+"bake.json")).json();wn(h);const[f,p,d]=await Promise.all(["lit","shed","sh"].map(async g=>new Uint8Array(await(await Nt(r+g+".bin")).arrayBuffer())));return{meta:h,lit:f,off:p,volume:d}}async function nr(r,h){if(!globalThis.DecompressionStream)return fn(r);try{const p=(await Nt("fast/"+h+".pack")).body.pipeThrough(new DecompressionStream("gzip")),d=new Uint8Array(await new Response(p).arrayBuffer()),g=d.indexOf(10);if(g<1||g>4096)throw Error("Missing bake header");const n=JSON.parse(new TextDecoder().decode(d.subarray(0,g)));wn(n);const c=g+1,e=n.size*n.size*4;if(d.length!==c+e*2+n.grid.reduce((y,P)=>y*P,24))throw Error("Invalid bake length");return{meta:n,lit:d.subarray(c,c+e),off:d.subarray(c+e,c+e*2),volume:d.subarray(c+e*2)}}catch(f){return console.warn("Retrying from original lightmaps.",f.message),fn(r)}}function ro(r,h){const[f,p,d]=r.grid;if(h.length!==f*p*d*24)throw Error("Wrong probe count");const g=f*p*4,n=new Uint8Array(g),c=new Uint8Array(d*6),e=y=>y%6*d+Math.floor(y/6);for(let y=0;y<c.length;y++){if(c[y]||e(y)===y)continue;n.set(h.subarray(y*g,(y+1)*g));let P=y;for(;;){const k=e(P);if(c[P]=1,k===y)break;h.copyWithin(P*g,k*g,(k+1)*g),P=k}h.set(n,P*g)}return ao(new Do(h,f,p*6,d))}function or({meta:r,lit:h,off:f,volume:p}){const{size:d}=r;if(h.length!==d*d*4||f.length!==h.length)throw Error("Wrong lightmap size");const g=n=>ao(new Kn(n,d,d,Bo,$n));return{fcLightmapLit:g(h),fcLightmapShed:g(f),fcProbeVolume:ro(r,p),fcProbeOrigin:{value:new ke(...r.origin)},fcProbeSize:{value:new ke(...r.grid)},fcProbeStep:{value:r.step}}}function ar(){let h=(p=>p.replace(/fc[A-Z]\w*/g,d=>"d"+d).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(Bn)+Bn.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const f={};for(const p of["","d"])for(const d of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])f[p+"fc"+d]={value:null};return{glsl:h,uniforms:f}}async function io(r=!1,h=()=>{}){const f=await Promise.all(["day","night"].map(async(g,n)=>{const c=n?"gi/night/":"gi/",e=await(r?fn(c):nr(c,g)),y=or(e);return h(g),{path:c,meta:e.meta,uniforms:y}})),p={...f[0].uniforms,...Object.fromEntries(Object.entries(f[1].uniforms).map(([g,n])=>["d"+g,n]))};async function d(g){const n=f[g],c=n.meta;if(r||c.step<=.625)return;const e=await(await Nt(n.path+"bake.json","low")).json();if(wn(e),e.step>=c.step||e.origin.join()!==c.origin.join()||e.grid.some((b,U)=>(b-1)*e.step!==(c.grid[U]-1)*c.step))return;const y=await(await Nt(n.path+"sh.bin","low")).arrayBuffer(),P=ro(e,new Uint8Array(y));return{prefix:g?"d":"",t:P.value,meta:e}}return{uniforms:p,meta:f[0].meta,refine:d}}function un(r,h,f){const p=new Go(r,h,h,f);return p.wrapS=p.wrapT=qo,p.magFilter=bn,p.minFilter=Qn,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0,{value:p}}function rr(r,h,f,p,d,g,n,c){const e=p-1,y=p*4,P=d*p/(510*g);let k=n*y;for(let b=n;b<c;b++){const U=b*y,A=(b-1&e)*y,w=(b+1&e)*y;for(let t=0;t<p;t++){const a=t*4+1,i=U+a,u=r[i];h[k++]=2*r[i-1]-u,h[k++]=2*r[i+1]-u,h[k++]=u;const m=(r[U+(t-1&e)*4+1]-r[U+(t+1&e)*4+1])*P,z=(r[A+a]-r[w+a])*P,V=127.5/Math.sqrt(1+m*m+z*z);f[k]=128+m*V,h[k++]=Math.trunc(128+z*V)}}}async function so(r){if(typeof createImageBitmap!="function")return r;const h=await fetch(r);if(!h.ok)throw Error("Unable to load "+r);return h.blob()}async function co(r){if(typeof r!="string")return createImageBitmap(r);const h=new Image;return h.src=r,await h.decode(),h}function lo(r){r.close?r.close():r.removeAttribute("src")}async function dn(r=()=>{}){const h=document.createElement("canvas");try{const d=["alb","nrm","arh"],g=await Promise.all(d.map(y=>so("./fast/"+y+".webp"))),n=new Uint8Array(13*512*512*4),c=new Uint8Array(n.length);h.width=h.height=512;const e=h.getContext("2d",{willReadFrequently:!0});for(const[y,P]of d.entries()){const k=await co(g[y]);try{if(k.width!==2048||k.height!==2048)throw Error("Material sheet size");for(let b=0;b<13;b++){e.drawImage(k,b%4*512,(b>>2)*512,512,512,0,0,512,512);const U=e.getImageData(0,0,512,512).data,A=b*512*512*4;if(y===1)for(let w=0;w<U.length;w+=4)n[A+w+3]=U[w],c[A+w+3]=U[w+1];else ir(y===0?n:c,U,A)}}finally{lo(k)}r(P)}return{albedo:un(n,512,13),packedMap:un(c,512,13)}}catch(f){console.warn("Retrying with separate materials.",f.message);const p=await xn(512);for(const d of["alb","nrm","arh"])r(d);return p}finally{h.width=h.height=0}}function ir(r,h,f){for(let p=0;p<h.length;p+=4)r[f+p]=h[p],r[f+p+1]=h[p+1],r[f+p+2]=h[p+2]}const Gn=r=>new Uint8Array(r.buffer,r.byteOffset,r.byteLength);async function xn(r,h,f){const p=await(await fetch("./textures/sets.json")).json(),d=!!(h&&(f!=null&&f.copyTextureToTexture)),g=document.createElement("canvas");g.width=g.height=r;const n=g.getContext("2d",{willReadFrequently:!0});async function c(w){const t=await co(await so(w));try{if(r===2048&&(t.width!==r||t.height!==r))throw Error("Invalid Ultra resolution: "+w);return n.drawImage(t,0,0,r,r),n.getImageData(0,0,r,r).data}finally{lo(t)}}const e=d?new Kn(null,r,r):null,y=new ke,P=p.length,k=r*r*4,b=()=>un(d?null:new Uint8Array(k*P),r,P),U={packedMap:b(),albedo:b()};async function A(w,t,a){if(!d){w.image.data.set(t,a*k);return}await h(),e.image.data=Gn(t),w.generateMipmaps=a===P-1,f.copyTextureToTexture(e,w,null,y.set(0,0,a)),e.image.data=null}try{if(d)for(const{value:a}of Object.values(U))a.source.dataReady=!1,await h(a);const w=r===2048,t=w?new Uint8ClampedArray(k):null;for(const[a,[i,,,u,m]]of p.entries()){const z=(w?"./hi/":"./textures/")+i+"-",V=w?["alb","relief"]:["alb","arh","nrm"],M=await Promise.allSettled(V.map(C=>c(z+C+".webp"))),q=M.find(C=>C.status==="rejected");if(q)throw q.reason;const x=Gn(M[0].value),I=M[1].value;if(w){let C=performance.now();for(let O=0;O<r;O+=128)rr(I,t,x,r,u,m,O,O+128),d&&performance.now()-C>5&&(await h(),C=performance.now())}else{const C=M[2].value;for(let O=0;O<k;O+=4)x[O+3]=C[O],I[O+3]=C[O+1]}await A(U.packedMap.value,w?t:I,a),await A(U.albedo.value,x,a)}if(h&&!d)for(const{value:a}of Object.values(U))await h(a);return U}catch(w){for(const{value:t}of Object.values(U))t.dispose();throw w}finally{e&&(e.image.data=null,e.dispose()),g.width=g.height=0}}const on=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
 
// Street probes end below the viaduct. The deck receives open sky,
// warm houselights below and local luminaires at their modelled positions.
uniform vec4 roadLight[10];
vec3 skyBounce(vec3 n){
 vec3 ambient=mix(vec3(.28,.36,.49),vec3(.073,.122,.21),night);
 vec3 windows=mix(vec3(.108,.081,.065),vec3(.084,.062,.046),night)*(1.-.58*shed);
 return mix(windows,ambient,clamp(.53+.47*n.y,0.,1.));
}
vec3 roadFlux(vec4 source,vec3 L,float r2){
 float falloff=clamp(1.-r2/94.,0.,1.);
 vec3 power;
 if(abs(source.w)<2.){
  // The cyan strip is mounted over a lift. Orange cutoffs are road lamps.
  power=source.w<0.?vec3(4.5,16.,19.):source.w>1.25?vec3(47.,6.,1.73):vec3(52.,29.,12.);
  power*=smoothstep(.15,.82,L.y)*(1.-.52*shed);
 }else{
  float yaw=source.w-10.*sign(source.w);
  vec3 axis=vec3(sin(yaw)*.962,.273,cos(yaw)*.962);
  float aim=max(0.,dot(L,axis));
  power=source.w>0.?vec3(32.,46.,59.):vec3(55.,35.,16.);
  power*=smoothstep(.837,.987,aim);
 }
 return (.38+.62*night)*power*falloff*falloff/(r2+.17);
}
`,qn=`const float INV_PI=.318309886;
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
`,Hn=`in vec4 tint,params;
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
 // Hand-held food and the quilt move with Lan. Their geometry stays
 // on the GPU between frames, in the same material pass as the room.
 if(params.x< -2.5){
   wp=(modelMatrix*vec4(position,1.)).xyz;
   wn=normalize(transpose(inverse(mat3(modelMatrix)))*normal);
   props.x=-1.;
 }else if(params.x< -1.5){
   float angle=.37*cupSwing;
   mat2 R=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
   vec2 pivot=vec2(.8,-3.205);
   wp.yz=R*(wp.yz-pivot)+pivot;
   wn.yz=R*wn.yz;
   props.x=-1.;
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,Wn=`in vec4 pigments,props; in vec3 wp,wn;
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
 float deck=smoothstep(21.8,22.1,wp.y)*(1.-smoothstep(26.7,27.,wp.y))*max(N.y,0.);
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
 if(deck>.8&&wet>.01){
  float basin=grime(wp.xz*.59)*.63+noise*.28+orm.b*.09;
  pool=max(pool,deck*smoothstep(.46,.68,basin+.14*(wet-.6))*wet*.87);
 }
 float absorb=id==10.||id==11.||id==5.?0.:(id<1.5||id==3.?.61:id==6.?.38:id==12.?.075:.19);
 float dryL=dot(base,vec3(.2126,.7152,.0722));
 float pores=absorb*(1.-met)*clamp(.68+.39*rough+.14*dryL,.68,1.);
 float exposed=step(14.35,wp.x)*step(wp.x,19.75)*step(abs(wp.z),15.);
 float moisture=clamp(wet*(ground*(.24+.24*exposed)+streak*.32*(1.-nw.y))+.72*pool,0.,1.);
 moisture+=.27*deck*wet;
 float film=clamp(wet*(.125*ground+.36*deck+.24*exposed*nw.y+streak*.22*(1.-nw.y))+.88*pool,0.,1.);
 if(wp.y>3.22&&wp.y<3.26&&wp.x>18.&&wp.z>20.5)film=max(film,shower);
 if(id==7.&&wp.z>15.&&wp.z<22.5&&wp.x>14.&&wp.x<20.&&wp.y>3.1&&wp.y<6.4){
  // Dry cloth in the upstairs bedroom stays matte through the monsoon.
  film=0.;moisture=0.;rough=max(.8,rough);
 }
 base*=1.-moisture*pores;
 rough=mix(rough,.085,film);
 vec3 n=normalize(N+(1.-pool)*grad*.77);

 float nl=max(0.,dot(N,sun));float vis=nl>0.&&sunlight.r>0.?sunVisibility(wp,N):0.;
 vec3 GI=wp.y>19.?skyBounce(N):districtGI(wp,N,props.xy,shed);
 vec3 lo=GI*base*(1.-met)*occlusion+GI*(.036+met*.55)*mix(vec3(1.),base,met)*(1.-.63*rough);
 if(sunlight.r>0.&&vis>0.)lo+=sunlight*vis*brdf(n,sun,V,base,met,rough,film);
 if(sunlight.r>0.&&id==7.&&pigments.g>pigments.r*1.19)lo+=base*sunlight*.42*sunVisibility(wp,-N)*max(.1,-dot(sun,N));
 float emit=props.w;
 if(emit>.5){
  float f=emit<1.5?5.*(1.-shed*.94)*flicker:emit<2.5?3.2*(1.-shed*.78):emit<3.5?3.+sin(time*14.)*.34:emit<4.5?1.+6.*pow(.5+.5*sin(time*2.1),5.):5.*(1.-shed*.78);
  if(wp.y>19.&&id==7.)f*=(.36+.65*night)*(.78+.22*smoothstep(-.08,.1,sin(wp.y*118.)));
  if(wp.y<19.&&wp.x>20.&&wp.x<28.2&&abs(wp.z)<5.)f*=mix(.04,1.+.23*sin(time*13.404+wp.x),night);
  if(wp.y<19.&&wp.x>20.&&wp.z< -5.)f*=supply;
  lo+=pigments.rgb*f*feeder(wp);
 }
 if(wp.z< -11.9&&wp.z> -14.1&&wp.x<1.8&&wp.y<3.1&&id==12.)lo+=vec3(1.,.12,.018)*heat*.007;
 // Skip a whole group before doing per-light visibility and BRDF work.
 if(wp.y>19.){
  if(wp.y<31.&&dot(wp-eye,wp-eye)<1500.){
   for(int i=0;i<10;i++){
    vec4 source=roadLight[i];
    vec3 rel=source.xyz-wp;
    float r2=dot(rel,rel);
    if(r2>94.||dot(n,rel)<=0.)continue;
    vec3 L=rel*inversesqrt(max(.0001,r2));
    vec3 Li=roadFlux(source,L,r2);
    lo+=Li*brdf(n,L,V,base,met,max(rough,.24),film);
    // Integrate broad strips across the wet top coat to suppress hot pixels.
    float gleam=max(0.,dot(reflect(-L,n),V));
    lo+=Li*film*max(n.y,0.)*.129*pow(gleam,31.);
   }
  }
  vec3 r=reflect(-V,n);
  lo+=film*waterFresnel(dot(n,V))*skyBounce(r)*.92;
 }else for(int g=0;g<24;g++){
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
 #ifdef NEON_STRIPS
 // An extended source softens the direct lobe. The planar mirror still
 // supplies the individual glyphs and parallax on the smoothest pools.
 if(wp.y<12.)for(int i=0;i<NEON_STRIPS;i++){
  if(i>=signCount)break;
  vec3 L;
  vec3 flux=signLight(i,wp,L);
  float nl=dot(n,L);
  if(nl<=0.)continue;
  lo+=flux*brdf(n,L,V,base,met,max(.36,rough),0.);
  if(film>0.){
   float align=max(0.,dot(reflect(-L,n),V));
   float coverage=mix(.32,1.,1.-pool*reflectOn);
   lo+=flux*(coverage*film*nl*(.044+waterFresnel(dot(n,V)))*pow(align,21.));
  }
 }
 #endif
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
`,cr=`// Powered glass, its spill and the image in standing water share one drive.
// Use the physical source position rather than the position being shaded.
float signDrive(vec3 p){
 float gain=feeder(p)*(1.-shed*.74)*mix(1.,flicker,.6);
 if(p.x>20.&&p.x<28.2&&p.z< -5.)gain*=supply;
 if(p.x>20.&&p.x<28.2&&abs(p.z)<5.)gain*=mix(.09,1.,night);
 return gain;
}

#ifdef NEON_STRIPS
uniform int signCount;
uniform vec4 signCenter[NEON_STRIPS], signPanel[NEON_STRIPS], signPower[NEON_STRIPS];
// Evaluate a strip at its representative point on the rectangle. The
// weighted centre keeps normal incidence stable directly under a blade.
// Finite area limits radiance on the bezel. A smooth range cutoff bounds
// work in the packed lanes without an extra shadow map per sign.
vec3 signLight(int i,vec3 p,out vec3 L){
 vec4 source=signCenter[i];
 vec3 d=source.xyz-p;
 float d2=dot(d,d),t=1.-d2*source.w;
 L=vec3(0.);
 if(t<=0.)return vec3(0.);
 vec4 face=signPanel[i];
 float frontDistance=-dot(d.xz,face.xy);
 if(face.z<0.)frontDistance=abs(frontDistance);
 if(frontDistance<-.41)return vec3(0.);
 // Stop light behind the Hẻm 12 walls and the lintels above the openings.
 if(abs(source.z)<15.&&abs(source.x-18.)<10.){
  if((p.x-20.1)*(source.x-20.1)<0.){
   float u=(20.1-p.x)/d.x;
   if(p.y+u*d.y>3.||abs(mod(p.z+u*d.z+5.,10.)-5.)>1.8)return vec3(0.);
  }
  if((p.x-14.22)*(source.x-14.22)<0.)return vec3(0.);
 }
 vec2 axis=vec2(face.y,-face.x);
 float width=abs(face.z);
 vec3 nearest=d;
 nearest.xz-=axis*clamp(dot(d.xz,axis),-width,width);
 nearest.y-=clamp(d.y,-face.w,face.w);
 // Narrow glass edge spill falls on the bayonet screws, brackets and
 // recess behind a single-sided cabinet. Blend the rim into the front
 // lobe so a moving arm cannot cross a hard boundary at the glass.
 float rim=0.;
 if(frontDistance<.12&&face.z>0.){
  vec2 edge=abs(vec2(dot(d.xz,axis),d.y))-face.zw;
  float cutout=smoothstep(-.033,.016,max(edge.x,edge.y));
  if(frontDistance<=0.&&cutout<=0.)return vec3(0.);
  float blend=1.-smoothstep(.0,.12,frontDistance);
  nearest.xz+=face.xy*(.02*blend);
  float rim2=dot(nearest,nearest);
  float fade=max(0.,1.-rim2*5.5);
  rim=fade*fade*cutout*blend*.032/(.046+rim2);
  if(frontDistance<=0.){
   if(rim<=0.)return vec3(0.);
   L=nearest*inversesqrt(rim2+.0001);
   return signPower[i].rgb*(signDrive(source.xyz)*rim);
  }
  d=mix(d,nearest,blend);
 }
 d=mix(d,nearest,.83);
 float inv=inversesqrt(dot(d,d)+.0001);
 L=d*inv;
 float lobe=smoothstep(0.,.095,frontDistance)*(.26+.74*clamp(frontDistance*inv,0.,1.));
 vec4 power=signPower[i];
 return power.rgb*signDrive(source.xyz)*(lobe*t*t/(d2+power.w)+rim);
}
#endif
`,lr=`in vec2 vUv;uniform sampler2D src;out vec4 outC;
// One third resolution. Four bilinear footprints at ±2/3 of a source
// pixel integrate the full 3×3 neighbourhood. A thin tube crossing between
// pixels no longer strobes as the player walks or pans past it.
vec3 highlight(vec2 uv){
 vec3 rgb=texture(src,uv).rgb;
 float peak=max(rgb.r,max(rgb.g,rgb.b));
 float knee=clamp(peak-.46,0.,.72);
 // Soft knee based on the peak channel keeps dim secondary primaries in
 // a cyan or violet halo. Clamp very bright glints by one shared ratio.
 float light=min(7.2,max(knee*knee/1.44,peak-.82));
 return rgb*(light/max(peak,.001));
}
void main(){
 vec2 d=vec2(.66666667)/vec2(textureSize(src,0));
 vec3 a=highlight(vUv+d)+highlight(vUv-d);
 vec3 b=highlight(vUv+vec2(-d.x,d.y))+highlight(vUv+vec2(d.x,-d.y));
 outC=vec4(.25*(a+b),1.);
}
`,fr=`in vec2 vUv;out vec4 color;
uniform sampler2D src,zBuffer,vol,meter,bloom;
uniform vec2 size,sunUV;uniform float flare,t,ev,speed,shutterMix,ldr,focus,edge,roll,hdr;
uniform mat4 previous,clipInv;
float rand(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 filmic(vec3 x){
 // Shoulder, linear segment and gentle toe. Reserve extended values on HDR.
 x=max(x,0.);
 vec3 m=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
 vec3 y=m+hdr*1.4*smoothstep(vec3(1.3),vec3(14.),x);
 // Channel-by-channel rolloff turns a bright green, violet or cobalt tube
 // white long before the shoulder. Gently restore its radiance ratios
 // only above reference white. Keep neutral lights and the toe untouched.
 float peak=max(x.r,max(x.g,x.b));
 float purity=1.-min(x.r,min(x.g,x.b))/max(.001,peak);
 float blend=smoothstep(.79,.987,purity)*smoothstep(.86,3.1,peak);
 y=mix(y,x*(max(y.r,max(y.g,y.b))/max(.001,peak)),.57*blend);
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
 // Spend the available glare energy near the tube, not across the lane.
 // Match the lens radius across changing internal render scales.
 float bias=clamp(log2(size.x/1440.),-.85,1.25);
 vec3 glow=textureLod(bloom,uv,max(0.,.42+bias)).rgb*.073;
 glow+=textureLod(bloom,uv,1.72+bias).rgb*.064;
 glow+=textureLod(bloom,uv,3.07+bias).rgb*.053;
 glow+=textureLod(bloom,uv,4.72+bias).rgb*.031;
 vec3 streak=vec3(0.);
 for(int i=1;i<=3;i++){
  vec2 shift=vec2(.0048*float(i*i),0.);
  float level=.71+.48*float(i)+bias;
  streak+=(textureLod(bloom,uv+shift,level).rgb+textureLod(bloom,uv-shift,level).rgb)*(.014-.0037*float(i));
 }
 float scratch=rand(floor(uv*vec2(278.,193.))); float smear=grime(uv*65.);
 x+=glow+streak+glow*(.17*pow(scratch,12.)+.76*smoothstep(.63,.92,smear))*edge;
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
`,Q=r=>({value:r}),qe=(...r)=>new ke(...r),bt=(r=1,h=1,f=!1,p=!1)=>new sn(r,h,{depthBuffer:f,depthTexture:f?new Jn(r,h,eo):null,type:Xo,generateMipmaps:p,minFilter:p?Qn:bn}),ur="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Ne=(r,h,f=ur,p={})=>new Qe({glslVersion:mn,vertexShader:f,fragmentShader:h,uniforms:r,depthWrite:!1,depthTest:!1,...p});function dr(r,h){return Promise.all([io(r.capture,h),r.capture?xn([512,1024,2048][r.tier]):dn(h)]).catch(f=>({error:f}))}async function zr(r,h,f,p=dr(f),d=()=>{},g=async()=>{}){const n=new Ko({canvas:r,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!n.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const c=new In(64,1,.039,155),e=new Vt,y=new Vt,P=new Un(-1,1,1,-1,0,1),k=new Un(-22.7,22.7,17.025,-17.025,.1,83),b={format:_o,type:Wo};function U(){if(f.capture)return!1;const W=n.getContext(),K=new sn(4,4,{...b,depthBuffer:!1});try{return n.setRenderTarget(K),W.checkFramebufferStatus(W.FRAMEBUFFER)===W.FRAMEBUFFER_COMPLETE}finally{n.setRenderTarget(null),K.dispose()}}const A=U();function w(W,K){const ee=bt(1,1,W,K);return A&&Object.assign(ee.texture,b),ee}const t=w(!0,!1),a=w(!0,!0),i=new sn(1,1,{format:Ho,type:$n,depthTexture:new Jn(1,1,eo)}),u=bt(),m=w(!1,!0),z=bt(64,64,!1,!0);let V=bt(),M=bt(),q=new Ee,x=!0,I=0,C=!0;const O=ar(),F={albedo:Q(null),packedMap:Q(null)};let B=qe(...Uo).normalize(),Z=new Ee,J=new Ee,T=new Ee;const l={roadLight:Q(null),feed:Q(new Bt(1,1)),cupSwing:Q(0),...O.uniforms,...F,rain:Q(0),shower:Q(0),rotor:Q(0),night:Q(0),supply:Q(1),time:Q(0),shed:Q(0),heat:Q(0),wet:Q(.78),flicker:Q(1),quality:Q(f.tier),lamp:Q(0),fog:Q(1),eye:Q(c.position),front:Q(qe()),sun:Q(B),sunlight:Q(qe(10.6,7.27,4.02)),shadow:Q(i.depthTexture),lightMatrix:Q(Z),lampBounds:Q(null),practical:Q([]),power:Q([]),lights:Q(0),splash:Q(0),mirror:Q(null),reflectOn:Q(0),reflectedView:Q(T),clipInv:Q(J),size:Q(new Bt),zBuffer:Q(t.depthTexture),src:Q(t.texture),vol:Q(u.texture),meter:Q(null),bloom:Q(m.texture),ev:Q(0),previous:Q(q),t:Q(0),speed:Q(0),shutterMix:Q(0),focus:Q(6),edge:Q(1),roll:Q(0),hdr:Q(0),flare:Q(0),sunUV:Q(new Bt)},R=za(n.capabilities.maxFragmentUniforms),H=on+`
`+(R?"#define NEON_STRIPS "+R+`
`:"")+cr+`
`,_=H+O.glsl+`
`;Object.assign(l,{signCount:Q(0),signCenter:Q(null),signPanel:Q(null),signPower:Q(null)});const Y=Ne(l,_+qn+Wn,Hn,{depthWrite:!0,depthTest:!0,side:zt}),o=Ne(l,`#define SHARD
`+_+qn+Wn,Hn,{transparent:!0,side:zt,depthTest:!0,forceSinglePass:!0}),G=new ze(new $e(128,32,16),Ne(l,`in vec3 ray;uniform float night;uniform vec3 sun,sunlight;out vec4 color;void main(){
 vec3 v=normalize(ray);float c=dot(v,sun);float horizon=exp(-6.*abs(v.y));
 vec3 sky=mix(vec3(.57,1.12,1.93),vec3(3.95,3.03,2.17),horizon);
 // Same source extinction as the surfaces, haze and flare.
 vec3 disk=sunlight*(.15/(1.014-c)+63.*smoothstep(.999982,.999992,c))/10.6;
 color=vec4(mix(sky,vec3(.013,.022,.062)*(1.+horizon),night)+disk,1.);}`,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:Yo,depthTest:!0}));G.renderOrder=4,e.add(G);let j=194;const L=()=>(j=Math.imul(1664525,j)+1013904223>>>0)/4294967296,E=new jt,N=[];for(let W=0;W<5900;W++)N.push(L()*21-7.8,L()*8,L()*29-14.5);E.setAttribute("position",new Ht(N,3));const s=new Yn(E,Ne(l,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",on.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:rn}));e.add(s);const v=Ne({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:zt,colorWrite:!1}),S=Ne(l,_+sr),D=new ze(new St(2,2),S);D.frustumCulled=!1,y.add(D);function $(W,K){D.material=W,n.setRenderTarget(K),n.render(y,P)}const re=Ne({src:l.src},lr),ge=Ne({src:l.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),he=Ne({avg:Q(z.texture),old:Q(null),dt:Q(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),Se=Ne(l,on+fr),xe=new In,rt=new Cn(qe(0,1,0),-.009),X=l.size.value,fe=new Vt;for(const W of[Y,o,S,re,ge,he,v])fe.add(new ze(D.geometry,W));const je=new Vt;je.add(new ze(D.geometry,Se)),n.setRenderTarget(t);const _e=n.compileAsync(fe,P);n.setRenderTarget(null);const Je=n.compileAsync(je,P),ue=typeof h=="function"?await h():h,Te=ka(ue.events);l.roadLight.value=Te.data;const Ve=ja(e,l,ue.events),it=Ta(ue),st=Pa(ue.labels,R);l.signCenter.value=st.centers,l.signPanel.value=st.panels,l.signPower.value=st.watts,l.practical.value=it.positions,l.power.value=it.power,l.lampBounds.value=it.bounds,l.lights.value=ue.lights.length;const Wt=Da(e,Y),_t=qa(e,Y),Xt=Xa(e,Y);function ve(W){for(const K of[W.index,...Object.values(W.attributes)])K.onUpload(function(){this.array=null})}function Fe(W){var K;return!f.capture&&((K=W==null?void 0:W.image)!=null&&K.data)&&(W.onUpdate=ee=>{ee.image.data=null}),W}const ct=[];for(let[W,K]of ue.draws??ot(ue)){ue.draws&&ve(K);let ee=new ze(K,W==="glass"?o:Y);ee.name=W,ee.frustumCulled=!!ue.draws,ee.renderOrder=W==="glass"?2:W==="out"?1:0,e.add(ee),ct.push(ee)}ue.parts.length=0,d("mesh"),await g();const Yt=Oa(e,l,Ne,L,H);let Ae,De=null;const Zt=new We;async function fo(W){let K=performance.now();De=new We,e.add(De),De.add(Zt),Ae=Ea(W,f);for(let[ee,ie,le,ce,de=0,be=0,Rt=0]of ue.labels){performance.now()-K>25&&(await g(),K=performance.now());const Et=to(ee)?-1:ee.startsWith("nine-")?1.48:/^(skyway-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(ee)?2.2:0,Ot=Ne({...l,luminous:Q(Et),print:Q(null)},_+`uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;flat in vec3 origin;out vec4 c;
   void main(){
    vec4 p=texture(print,tc); if(p.a<.025)discard;
    vec3 N=normalize(wn);vec3 l=probeGI(wp,N,shed)+.3183*sunlight*sunVisibility(wp,N)*max(0.,dot(N,sun));
    float beam=smoothstep(.824,.989,dot(front,normalize(wp-eye)));l+=lamp*beam*vec3(10.,11.,12.)/(.28+dot(wp-eye,wp-eye));
    l+=vec3(.16,.156,.141)/(1.+.23*distance(wp,eye));
    if(luminous<0.){
     // White printed strokes get a lower drive than saturated tubes so
     // their counters stay open. Do not brighten the black glass substrate.
     float peak=max(p.r,max(p.g,p.b)),low=min(p.r,min(p.g,p.b));
     float tube=smoothstep(.11,.64,peak-low)*(1.-smoothstep(.28,.64,low));
     vec3 phosphor=pow(p.rgb,vec3(2.68+.68*tube));
     float current=signDrive(origin)*mix(1.38-.34*night,3.61,tube);
     c=vec4(phosphor*(l*.16+current),p.a);
    }else c=vec4(pow(p.rgb,vec3(2.2))*(l+luminous*feeder(wp)*(1.-.32*shed)),p.a);
   }`,"out vec3 wp,wn;flat out vec3 origin;out vec2 tc;void main(){origin=modelMatrix[3].xyz;wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let Ye=new ze(new St(le,ce),Ot);Ye.position.set(...ie),Ye.rotation.set(Rt,de,be),Ye.renderOrder=1,(ie[1]+ce*.5<7?Zt:De).add(Ye),Ae.bind(Ye,ee,ie[1]>3.2)}d("print"),await yn()}let uo;function yn(){return uo??(uo=po())}async function po(){const W=await p;if(p=null,W.error)throw W.error;const[K,ee]=W;kn(K,ee),await Io,d("gpu"),await g()}function kn(W,K){for(const[ee,ie]of Object.entries({...W.uniforms,...K}))l[ee].value=Fe(ie.value);O.refine=W.refine,O.meta=W.meta}let Xe=0,lt=f.capture?f.tier:0,Tt=!1,At=0,ft=!1;const Kt=new Set;function mo(W){if(f.capture||!O.refine||Kt.has(W))return;Kt.add(W);const K=Ge;O.refine(W).then(ee=>{if(!ee||K!==Ge)return;const{prefix:ie,t:le,meta:ce}=ee,de=l[ie+"fcProbeVolume"];de.value.dispose(),de.value=Fe(le),l[ie+"fcProbeSize"].value.set(...ce.grid),l[ie+"fcProbeStep"].value=ce.step}).catch(ee=>{console.warn("Using compact lighting.",ee.message)})}function ho(){f.capture||!f.body||(f.tier&&mo(f.night>=.5?1:0),lt!==f.tier&&!ft&&$t(f.tier).catch(W=>{W.name!=="AbortError"&&(console.warn("Keeping current materials.",W.message),f.tier=lt,ut())}))}async function $t(W,K=!1){const ee=++Xe;ft=!0;try{await vo(W,ee,Ge,K)}finally{ee===Xe&&(ft=!1)}}async function vo(W,K,ee,ie){if(dt)throw Error("Restoring graphics");if(W===lt){!ie&&f.tier!==W&&(f.tier=W,ut());return}const le=()=>{if(ee!==Ge||K!==Xe)throw new DOMException("Detail selection changed","AbortError")},ce=async be=>{le(),be&&n.initTexture(Fe(be)),await g(),le()},de=W===0?await dn():await xn([512,1024,2048][W],ce,n);if(ee!==Ge||K!==Xe){Object.values(de).forEach(be=>be.value.dispose());return}for(const be of Object.keys(de))l[be].value.dispose(),l[be].value=Fe(de[be].value);lt=W,!ie&&f.tier!==W&&(f.tier=W,ut())}const Mn=Na(),go=fa();let It=1,Ut=!1;function ut(W=!1){W!==!0&&(Mn.reset(),It=1);const K=Math.max(1,r.clientWidth),ee=Math.max(1,r.clientHeight),[ie,le]=ca(K,ee,devicePixelRatio,f.tier,It,f.capture,f.adaptive);X.set(ie,le),c.aspect=K/ee,c.fov=Zo.radToDeg(2*Math.atan(1.196/Math.max(1.12,c.aspect))),c.updateProjectionMatrix(),(r.width!==ie||r.height!==le)&&n.setSize(ie,le,!1),t.setSize(ie,le);const ce=[.33,.485,.705][f.tier],de=f.capture?ce:[.32,.43,.54][f.tier];a.setSize(Math.ceil(ie*ce),Math.ceil(le*ce)),u.setSize(Math.ceil(ie*de),Math.ceil(le*de)),m.setSize(Math.ceil(ie/3),Math.ceil(le/3));const be=f.capture?4096:[2048,3072,4096][f.tier];i.setSize(be,be*.75),W?l.reflectOn.value=0:(C=!0,x=!0)}const bo=Ja(e,Y);Ba(e,l);const zn=ha(e,l,_,!!ue.draws&&!f.capture),Ct=e.getObjectByName("Shift workers"),wo=Qa(Ct,Y),xo=ya(Ct,Y);function yo(){Ct.visible=Yt.group.visible=!1;const W=Ut?qe(-45,6,36):qe(7,4,0);k.position.copy(W).addScaledVector(B,40),k.lookAt(W),k.updateMatrixWorld(),Z.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Ve.visible=s.visible=G.visible=!1,De&&(De.visible=!1),e.overrideMaterial=v,ct.forEach(K=>K.visible=K.name!=="glass"),n.setRenderTarget(i),n.render(e,k),e.overrideMaterial=null,ct.forEach(K=>K.visible=!0),Ve.visible=s.visible=G.visible=!0,De&&(De.visible=!0),C=!1,Yt.group.visible=!0}const Lt=new Ln,ko=new Ln,Mo=new Ee,zo=qe();function Pn(W,K){var ie,le;const ee=K?ko.setFromProjectionMatrix(T):Lt;Ve.visible=!K&&W.position.y>5.5,Zt.visible=W.position.y<15||l.front.value.y<-.54||!((le=(ie=f.body)==null?void 0:ie.bike)!=null&&le.sky);for(const ce of ct){const de=ce.geometry.boundingBox;ce.visible=!(K&&(ce.name==="glass"||ce.name==="detail"))&&!(ce.name==="detail"&&de&&W.position.y>16&&de.max.y<5)&&(!ue.draws||!de||(de.max.x>-30||W.position.x<-17||de.min.z<26||W.position.y>7)&&ee.intersectsBox(de))}}const Qt=qe(),Po=qe(),So=new Cn,Be=new qt,Sn=new qt;function jo(){xe.copy(c),xe.position.y=-2*rt.constant-c.position.y,c.getWorldDirection(Qt),Qt.y*=-1,xe.up.set(0,1,0).applyQuaternion(c.quaternion),xe.up.y*=-1,xe.lookAt(Po.copy(xe.position).add(Qt)),xe.updateMatrixWorld();const W=So.copy(rt).applyMatrix4(xe.matrixWorldInverse);Be.set(W.normal.x,W.normal.y,W.normal.z,W.constant);const K=xe.projectionMatrix.elements;Sn.set((Math.sign(Be.x)+K[8])/K[0],(Math.sign(Be.y)+K[9])/K[5],-1,(1+K[10])/K[14]),Be.multiplyScalar(2/Be.dot(Sn)),K[2]=Be.x,K[6]=Be.y,K[10]=Be.z+1,K[14]=Be.w,T.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),l.mirror.value=null,l.reflectOn.value=0,s.visible=!1,Pn(xe,!0),n.setRenderTarget(a),n.render(e,xe),s.visible=!0,l.mirror.value=a.texture,l.reflectOn.value=1}let Ge=0,dt=!1;ue.draws&&(r.addEventListener("webglcontextlost",W=>{W.preventDefault(),Ge++,dt=!0,Xe++,ft=!1,clearTimeout(At)}),r.addEventListener("webglcontextrestored",async()=>{const W=Ge;try{const[K,ee,ie]=await Promise.all([Co(g,203909,!0),io(!1),dn()]);if(W!==Ge)return;K.draws.forEach(([,le],ce)=>{ve(le),ct[ce].geometry=le}),zn.restore(),ue.draws=K.draws,kn(ee,ie),lt=Xe=0,Kt.clear(),x=C=!0,dt=!1}catch(K){if(W!==Ge)return;console.error("Graphics recovery failed",K);const ee=document.getElementById("fail");ee&&(ee.hidden=!1,ee.textContent="Graphics unavailable. Reload to reconnect.")}}));function No(){if(!dt){Tt=!0,Xe++,ft=!1,clearTimeout(At),lt>0&&(At=setTimeout(()=>{Tt&&!dt&&$t(0,!0).catch(W=>{W.name!=="AbortError"&&console.warn("Could not park materials.",W.message)})},3e3)),l.mirror.value=null,l.reflectOn.value=0,Ae==null||Ae.trim(!0);for(const W of[t,a,i,u,m,z,V,M])W.dispose();x=C=!0}}function To(W,K,ee){var Ye,Jt,jn,Nn,Tn;if(dt)return;Tt&&(Tt=!1,clearTimeout(At),Xe++,ft=!1),I>=3&&ho();const ie=Mn.step(f.pacingDt??K,!f.capture&&!!f.adaptive);ie!==It&&(It=ie,ut(!0));const le=c.position.x<(Ut?-22:-24)&&c.position.z>23;le!==Ut&&(Ut=le,C=!0);const ce=l.feed.value,de=x?1:1-Math.exp(-K*9);ce.x+=((((Ye=ee.served)==null?void 0:Ye.B)===!1?.035:1)-ce.x)*de,ce.y+=((((Jt=ee.served)==null?void 0:Jt.C)===!1?.025:1)-ce.y)*de,it.update(c.position,ee,K,x),Te.update((jn=f.body)==null?void 0:jn.bike),l.signCount.value=De?st.update(c.position,f.tier):0,bo(c.position),c.updateMatrixWorld(),c.getWorldDirection(l.front.value),J.multiplyMatrices(c.matrixWorld,c.projectionMatrixInverse),x&&q.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),l.night.value=f.night??0,l.supply.value=f.supply??1,Ae==null||Ae.begin(I,W,{state:ee,copies:f.copies,licensed:f.licensed,posted:f.posted,cargo:f.cargo,lease:f.lease,exportMW:f.exportMW,arrayMW:f.arrayMW,punk:f.punk,net:f.net,rack:l.supply.value,night:l.night.value,fab:f.fab||{},supply:l.supply.value},n,c),l.rain.value=f.rain||0,l.shower.value=+!!f.shower,Yt.update(),l.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-l.night.value)*(1-.83*(f.cloud||0))),l.rotor.value=go.step(l.supply.value,K),l.shutterMix.value=x?0:la(K),l.time.value=l.t.value=W,l.heat.value=Math.max(0,(ee.temp-90)/60),l.shed.value+=((f.dark??ee.dark)-l.shed.value)*(x?1:1-Math.exp(-K*2.4)),l.flicker.value=.981+.017*Math.sin(47*W)-.25*Math.pow(.5+.5*Math.sin(16.32*W),23)*l.shed.value,l.lamp.value=f.lamp&&!c.userData.monitor?1:0,l.wet.value=Math.min(1,f.wet*(1-.985*(f.summer||0))+l.rain.value),l.ev.value=f.ev+(c.userData.monitorEV||0)+.17*(f.summer||0),l.fog.value=f.fog+.71*l.rain.value,l.quality.value=f.tier,l.speed.value=f.motion??.5,l.focus.value=f.focus||6,l.edge.value=f.lens?1:0,l.splash.value=Math.max(0,1-Math.abs(W%23-8)*.5);const be=f.sunset||0;Math.abs(B.y-(.41-be*.115)/Math.hypot(.84,.41-be*.115,.32))>.0018&&(B.set(-.84,.41-be*.115,-.32).normalize(),C=!0),_t(W),Xt(W,f),Wt((Nn=f.body)==null?void 0:Nn.doors)&&(C=!0),C&&yo(),Ct.visible=!0,Lt.setFromProjectionMatrix(Mo.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),wo(f.body,W,c,Lt.planes);const Rt=f.reflect&&l.wet.value>.015&&c.position.y>=0&&c.position.y<5.6&&!(c.position.z>15&&c.position.y>3.2),Et=Rt&&(x||!l.reflectOn.value||I%oo(f.tier)===0);zn(f.body??null,!!f.third||!!c.userData.monitor,W,l.night.value,f.capture?null:Lt.planes,Et?-rt.constant:null),xo((Tn=f.body)==null?void 0:Tn.daily);const Ot=zo.copy(c.position).addScaledVector(B,50).project(c);l.sunUV.value.set(.5+.5*Ot.x,.5+.5*Ot.y),l.flare.value=c.position.x<7.8&&l.front.value.dot(B)>.48?.087*l.sunlight.value.x/10.6:0,!f.reflect&&l.mirror.value&&(l.mirror.value=null,l.reflectOn.value=0,a.dispose()),Et?jo():Rt||(l.reflectOn.value=0),Pn(c,!1),n.setRenderTarget(t),n.render(e,c),$(S,u),$(re,m),$(ge,z),he.uniforms.old.value=V.texture,he.uniforms.dt.value=x?12:K,$(he,M),l.meter.value=M.texture,[M,V]=[V,M],$(Se,null),Ae==null||Ae.trim(),q.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),x=!1,I++}ut(),n.setRenderTarget(t);const Ao=n.compileAsync(e,c);n.setRenderTarget(null);const Io=Promise.all([Ao,_e,Je]);return f.capture&&await yn(),await g(),{cam:c,renderer:n,render:To,resize:ut,quality:$t,park:No,get gi(){return O.meta},addDecals:fo,uniforms:l,resetMeter(){x=!0},triangles:ct.reduce((W,K)=>W+K.geometry.index.count/3,0)}}export{zr as engine,dr as preload};
