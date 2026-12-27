import{batches as nt,recipes as xt,SUN as Io,generateStaged as Uo}from"./build-CIbx2MCr.js";import{an as Me,c7 as Co,g as Ft,c8 as Ze,c9 as zt,ca as Ce,bC as ot,av as Pt,C as an,cb as yt,cc as kt,cd as dn,V as xe,a as Gt,ce as _n,cf as mt,ak as Ke,bO as mn,cg as Xn,S as Lo,ch as qe,al as St,ci as qt,cj as Yn,bs as rn,ck as Ro,cl as Re,cm as hn,D as Mt,cn as vn,M as Le,bE as gn,co as Zn,cp as Oo,cq as An,am as Eo,cr as Vo,b_ as Do,cs as Kn,i as Fo,U as $n,a3 as bn,bw as Bo,a1 as Go,L as Qn,P as In,ct as Et,bJ as Un,b as sn,n as Jn,aE as qo,m as eo,af as Cn,F as Ln,ax as Ho,aD as Wo,H as _o,B as Xo,c6 as Yo}from"./geometry-C22-t_jF.js";import{W as Zo}from"./webgl-CuduWgN_.js";import{l as Ko,c as $o,i as Rn,f as Qo,p as Jo,t as ea,a as Jt,b as ta,d as na,e as oa,s as cn,g as aa,h as On,j as En,k as ra,m as ia,v as sa,n as ca,r as la}from"./index-Cu1KETGu.js";import{t as fa,c as ua}from"./club-vCORWbY8.js";import{r as Vn,a as pa,s as Je}from"./rail-JjCNR1Ne.js";import{equipment as da}from"./wearables-DpAyOUQf.js";import{h as ma}from"./humans-BZ1zgalE.js";import"./reserve-CLyX8kNe.js";import"./BufferGeometryUtils-BkoqHRr2.js";import"./library-fQGFKLHL.js";const{sin:se,cos:de,PI:et}=Math,en=et*2,pt=(...a)=>new xe(...a),Dn={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},ha=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function va(a,v){const s=a*(.0026+.0157*v);return[-.232*v-.029*s,.09*v-.996*s,-.091*v+.089*s]}function ga(a,v){const s=[];function d(o,f,i=1){s.push({name:o,mat:Dn[o]||xt[o],gain:i,g:f,o:{}})}function h(o,f,i,p,m,P,L,z=0,E=1){d(o,new Ze(1,14,9).scale(m,P,L).rotateZ(z).translate(f,i,p),E)}function b(o,f,i,p,m){d(o,new Ce(i,p,m,32).translate(0,f,0))}function n(o,f,i,p,m=p){const P=pt(...f),L=pt(...i),z=L.clone().sub(P),E=P.add(L).multiplyScalar(.5),G=new Ce(m,p,z.length(),8);G.applyQuaternion(new dn().setFromUnitVectors(pt(0,1,0),z.normalize())),d(o,G.translate(E.x,E.y,E.z))}function c(o,f,i,p=11){const m=new yt(f.map(P=>pt(...P)));d(o,new kt(m,p,i,5))}function e(o,f,i,p){d(o,new zt(i,p,6,36).rotateX(et/2).translate(0,f,0))}const{form:w,id:U}=v,S=w==="broth",M=w==="bread",A=U==="bun"||U==="rieu";if(a==="bowl"){d("porcelain",new Co(ha.map(o=>new Ft(...o)),40),1.32),e("jade",.039,.109,.0032),e("rim",.05,.112,.0021),e("jade",-.045,.052,.0035);for(let o=0;o<22;o++){const f=o*en/22;for(const i of[-1,1]){const p=new Ze(1,6,4).scale(.004,.014,.0015);p.rotateZ(.5*i).rotateX(.31).translate(.0055*i,.016,.104).rotateY(f),d(o%3?"jade":"rim",p)}}if(b(S?A?"chilli":"soup":"milk",.024,.101,.096,.014),S)for(let o=0;o<19;o++){const f=[];for(let i=0;i<=10;i++){const p=.04+.017*se(i*.85+o*.49),m=i*.57+o*.78;f.push([de(m)*p+.011*de(o),.032+.005*se(i+o),se(m)*p+.019*se(o)])}c("milk",f,.002,24)}else{for(let o=0;o<80;o++){const f=o*2.399,i=.081*Math.sqrt(o/80);h(U==="xoi"&&o%3?"yellow":"milk",se(f)*i,.034+.009*de(i*14),i*de(f),.009,.004,.005,se(o))}U!=="xoi"&&(h("porcelain",.038,.046,-.014,.047,.009,.049),h("yellow",.04,.053,-.017,.02,.013,.019))}if(U==="pho"||U==="bun"){for(let o=0;o<5;o++){const f=o*.453-.36,i=o*2.71,p=(z,E,G)=>{const D=.0045*se(z*190+i)+.0019*de(G*307+i);return pt(z,.038+.0015*o+E+D+G*.32,.064+G).applyAxisAngle(pt(0,1,0),f-1.38)},m=new Ze(1,16,8).scale(.026,.0035,.013),P=m.attributes.position;for(let z=0;z<P.count;z++){const E=p(P.getX(z),P.getY(z),P.getZ(z));P.setXYZ(z,E.x,E.y,E.z)}m.computeVertexNormals(),d("brisket",m,.94+.09*(o%3));const L=[];for(let z=-6;z<=6;z++){const E=z/7;L.push(p(.026*E,.0013,.012*Math.sqrt(1-E*E)).toArray())}c("marrow",L,.00128,12)}for(let o=0;o<5;o++){const f=o*2.39;d("onion",new zt(.0055,.00115,5,14).rotateX(1.31+.39*de(f)).rotateZ(.19*se(f)).translate(.04*de(f),.041+.002*se(f),.04*se(f)))}for(let o=0;o<3;o++)d(o===1?"herb":"basil",new Ze(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(o*.84-.78).translate(.04,.04,-.029))}else for(let o=0;o<6;o++){const f=o*.43-.28;h(U==="ca"?"cut":U==="rieu"?"shrimp":U==="meal"||U==="xoi"?"mustard":"pork",-.049*de(f),.046,.06*se(f),.02,.007,.015,o*.52,1.23)}for(let o=0;o<26;o++){const f=o*13.21,i=.053+.03*se(o*4.33);h(o%7===0?"red":o%2?"cuke":"herb",i*de(f),(S?.038:.054)+.004*se(o*3.7),i*se(f),.003,.002,o%3?.005:.011,o*1.76)}if(S)for(let o=0;o<9;o++){const f=o*.31;h("chilli",de(f)*.082,.032,se(f)*.082,.005,.001,.005)}}else if(a==="sticks"){const o=S?2:1;for(let f=0;f<o;f++){const i=S?2*f-1:0,p=z=>va(i,z),m=p(0),P=p(.831),L=p(1);n(S?"cardboard":"metal",m,P,.0022,S?.0042:.006),n(S?"maroon":"brass",P,L,.0042,.0047),S&&n("rim",P,p(.867),.0046)}S||h("metal",-.004,-.003,0,.027,.004,.017,-.29)}else if(a==="mouthful"){if(S)for(let o=0;o<6;o++){const f=.0035*(o-2.5),i=o%2?1:-1,p=-.074-.012*o;c("milk",[[f,-.013,.011],[f,.002,.001],[f,-.009,-.008],[f+i*.005,-.033,-.004+o*.001],[f+.008*de(o),p*.69,-.014+.003*o],[f+.012*se(o*5),p,-.012+.004*o]],.00174,20)}else h("milk",0,.005,0,.017,.007,.013),h(U==="tam"?"pork":"yellow",0,.013,0,.009,.005,.007);h("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(a==="cup"){b("mug",-.033,.044,.033,.087),e("rim",-.074,.032,.002),e("ivory",.009,.044,.0024);for(let o=0;o<26;o++){const f=o*en/26;n("jade",[.033*se(f),-.066,.033*de(f)],[.044*se(f),.009,.044*de(f)],.0012)}e("metal",.075,.047,.002),d("jade",new Ce(.047,.044,.065,36,1,!0).translate(0,.042,0)),e("ivory",.02,.045,.0015);for(let o=0;o<4;o++){const f=o*et/2;n("metal",[.043*se(f),.01,.043*de(f)],[.047*se(f),.075,.047*de(f)],.001)}c("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(a==="liquid"){b(U==="lime"?"cuke":U,.035,.046,.043,.066),U==="coffee"&&e("cut",.063,.044,.002);for(let o=0;o<6;o++){const f=o*en/6;d("ice",new ot(.018,.017,.019).rotateZ(.51*o).rotateX(f).translate(.026*de(f),.069,.026*se(f)))}U==="lime"&&h("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(a==="wrap"){if(M){h("crust",0,.014,-.109,.042,.027,.116,0,1.48),h("crust",0,-.023,-.107,.041,.018,.112,0,1.18),h("cut",0,-.011,-.108,.044,.007,.11);for(let i=0;i<5;i++){const p=-.021-.036*i;h("pork",.002,-.006,p,.044,.008,.021,.06*i),h("cuke",.017,.003,p,.028,.004,.024,-.18),h("shrimp",-.02,0,p,.023,.005,.019,.2),h("cut",.002,.037-.017*((i-2)/2)**2,p-.016,.029,.003,.006);for(const m of[-1,1])h("herb",m*.041,.004,p,.014,.004,.012,m*.53)}}else{h("milk",0,0,-.069,.027,.024,.075);for(let i=0;i<4;i++){const p=-.018-i*.029;h("shrimp",-.006,.012,p,.02,.013,.012),h("cuke",.016,-.006,p,.012,.015,.016),h("herb",.001,.001,p,.012,.023,.016)}}const o=M?.045:.029,f=M?.175:.116;d("paper",new Ce(o+.002,o-.002,M?.112:.072,22,1,!0).rotateX(et/2).translate(0,0,-f),.79),h("chalk",0,0,M?-.231:-.152,o*.96,o*.95,.007,0,.83);for(const[i,p,m]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])d(m,new Ce(o+.0029,o+.0025,p,23,1,!0).rotateX(et/2).translate(0,0,-f*i));for(let i=0;i<4;i++)for(const p of[-1,1]){const m=p*.54+i*.098;h("maroon",o*se(m),o*de(m),-f,.003,.002,.012,-m)}}else if(a==="quilt"){const o=new Pt(1,1,48,44);d("maroon",o,1.52)}const u=nt({parts:s})[0][1],r=u.attributes.params;for(let o=0;o<r.count;o++)r.setX(o,-3);if(a==="quilt"){const o=u.attributes.tint;for(let f=0;f<r.count;f++){const i=f%49,p=Math.floor(f/49),m=p===0||p===3||i===2||i===46,L=p===2&&i%3===1?[7,"b2754b"]:m?Dn.vermilion:xt.maroon,z=1.48+.11*de(i*et/3)*de(p*et/3)+.09*se(i*3.3+p*4.87),E=new an("#"+L[1]).multiplyScalar(z);o.setXYZ(f,E.r,E.g,E.b)}}for(const o of s)o.g.dispose();return u}function ba(a,v){if(a.userData.taken===v.taken)return;const{position:s}=a.attributes;if(!a.userData.tip){const h=a.userData.tip=[],b=v.form==="bread",n=b?.044:.028;for(let c=0;c<s.count;c++){const e=s.getZ(c),w=s.getX(c)/n,U=s.getY(c)/n,S=bt((e+(b?.108:.077))/(b?.101:.071));if(S<=0)continue;const M=1-.23*Math.min(1,w*w+.43*U*U);h.push(c,e,S*M)}}const d=a.userData.tip;for(let h=0;h<d.length;h+=3)s.setZ(d[h],d[h+1]-d[h+2]*v.taken);s.needsUpdate=!0,a.computeVertexNormals(),a.userData.taken=v.taken}function wa(a,v,s){const{position:d}=a.attributes;for(let h=0;h<d.count;h++){const b=h%49/48,n=1-Math.floor(h/49)/44,c=-.51+b*1.17,e=-.983+n*(1.067+v)+.01*de(22*b)-n*n*.093*bt((-c-.1)*5),w=.017*se(35*b-2*n)+.009*de(21*b+11*n)+.007*se(45*b+14*n),U=1-bt((Math.abs(c-.015)-.124)*3.78),S=.077*Math.exp(-((e+.817)**2)*112),M=.121*Math.exp(-((e+.406+.16*c)**2)*36),A=.034*bt((n-.89)*14),u=.034*Math.sin(2.75*s)*Math.max(0,e),o=-.071-.055*bt((-e-.35)*2.2)+U*(.289+M+S+u)+w+A-1.62*Math.max(0,-e-.934,-c-.416);d.setXYZ(h,c,o,e)}d.needsUpdate=!0,a.computeVertexNormals()}const bt=a=>Math.max(0,Math.min(1,a))**2*(3-2*Math.max(0,Math.min(1,a)));function xa(a,v){const s=new Map;let d;return function(b){if(d!==b){for(const n of s.values())a.remove(n),n.geometry.dispose();s.clear(),d=b}if(b)for(const[n,c]of Object.entries(b.tools)){let e=s.get(n);e||(e=new Me(ga(n,b),v),e.name="Lan · "+n,e.matrixAutoUpdate=!1,e.frustumCulled=!1,a.add(e),s.set(n,e)),n==="quilt"&&wa(e.geometry,b.pull,b.t),n==="wrap"&&ba(e.geometry,b),e.visible=n!=="mouthful"||b.swallow<.999,e.matrix.copy(c),e.matrixWorldNeedsUpdate=!0}}}function ya(a){const v=a.filter(e=>e[0]==="skyLamp").map(([,e,w,U,S])=>new Gt(e,w,U,S)),s=Array.from({length:10},()=>new Gt),d=new Float32Array(s.length),{sin:h,cos:b}=Math;function n(e,w,U,S,M,A,u){if(u>=d[w-1])return;let r=w-1;for(;r>e&&u<d[r-1];)s[r].copy(s[r-1]),d[r]=d[r-1],r--;d[r]=u,s[r].set(U,S,M,A)}function c(e){if(!(e!=null&&e.sky)||e.y<10){if(s[0].w!==0)for(const M of s)M.set(0,0,0,0);return}d.fill(1/0);const w=-h(e.yaw),U=-b(e.yaw);for(const M of v){const A=M.x-e.x-4*w,u=M.z-e.z-4*U;n(0,4,M.x,M.y,M.z,M.w,A*A+u*u)}const S=e.pedal?.86:.59;s[4].set(e.x+w*S,e.y+(e.pedal?.765:.986),e.z+U*S,10+e.yaw+e.bar),d[4]=0;for(const M of e.traffic){if(!M.visible)continue;const A=M.x-e.x,u=M.z-e.z,r=A*w+u*U;if(r<-6)continue;const o=M.yaw+M.bar;n(5,10,M.x-.645*h(o),M.y+.94,M.z-.645*b(o),(M.electric?10:-10)+o,A*A+u*u+Math.max(0,-r)*16)}for(let M=0;M<s.length;M++)d[M]===1/0&&s[M].set(0,0,0,0)}return{data:s,update:c}}const ka={danco:[.13,.67,1],repo:[.13,.76,1],power:[1,.43,.21],online:[.13,.4,1],mach:[.18,1,.27],net:[1,.072,.032],im:[.04,.99,.92],pulse:[.027,.45,1],os:[.095,.47,1],ride:[.042,.95,.86],maze:[1,.51,.104],fab:[1,.39,.16]},Ma=a=>a>=288?4:0,to=a=>a==="nine-court"?"maze":a.startsWith("ident-")?a.slice(6):null;function za(a,v=4){const s=[],d=new Float32Array(v*4),h=new Float32Array(v*4),b=new Float32Array(v*4);for(const[w,U,S,M,A=0]of a){const u=ka[to(w)];if(!u||!(S>0&&M>0))continue;const[r,o,f]=U,i=Math.sin(A),p=Math.cos(A),m=s.find(z=>!z.both&&z.rgb===u&&z.w===S&&z.h===M&&z.nx*i+z.nz*p<-.999&&Math.hypot(z.x-r,z.y-o,z.z-f)<.24);if(m){m.both=!0,m.x=.5*(r+m.x),m.y=.5*(o+m.y),m.z=.5*(f+m.z);continue}const P=Math.min(8.5,3.05*S*M),L=Math.min(6.4,2.05+1.6*Math.sqrt(S*M));s.push({x:r,y:o,z:f,w:S,h:M,nx:i,nz:p,rgb:u,power:P,invReach:1/(L*L),both:!1})}const n=new Int32Array(v+1),c=new Float64Array(v+1);function e(w,U){if(!v)return 0;const S=U===0?Math.min(3,v):v;c.fill(196);for(let u=0;u<s.length;u++){const r=s[u],o=(r.x-w.x)**2+(r.y-w.y)**2+(r.z-w.z)**2;if(o>=c[S])continue;let f=S;for(;f&&c[f-1]>o;)c[f]=c[f-1],n[f]=n[f-1],f--;c[f]=o,n[f]=u}let M=0;const A=Math.sqrt(c[S]);for(;M<S&&c[M]<c[S];M++){const u=s[n[M]],r=M*4,o=Math.min(1,(A-Math.sqrt(c[M]))/1.9),f=u.power*o*o*(3-2*o);d[r]=u.x,d[r+1]=u.y,d[r+2]=u.z,d[r+3]=u.invReach,h[r]=u.nx,h[r+1]=u.nz,h[r+2]=(u.both?-.5:.5)*u.w,h[r+3]=.5*u.h,b[r]=u.rgb[0]*f,b[r+1]=u.rgb[1]*f,b[r+2]=u.rgb[2]*f,b[r+3]=.13+.305*u.w*u.h}return M}return{centers:d,panels:h,watts:b,update:e}}function Pa(){if(typeof document>"u")return null;const a=document.createElement("canvas");a.width=512,a.height=1536;const v=a.getContext("2d"),s=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[h,b]of s.entries())v.save(),v.translate(0,h*128),v.fillStyle=["#320f10","#042025","#041824","#211010"][h%4],v.fillRect(0,0,512,128),v.strokeStyle=v.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][h%4],v.lineWidth=4,v.strokeRect(5,6,502,116),v.font="800 76px Arial",v.textAlign="center",v.fillText(b,256,92,458),v.restore();const d=new Xn(a);return d.anisotropy=4,d.colorSpace=Lo,d}function Sa(a,v,s){const d=[],h=[];let b=47178;const n=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,c=(r,o,f,i,p,m,P,L=n())=>{d.push(r,o,f,L),h.push(i,p,m,P)};function e(r,o,f,i,p){const m=n();c(r,o+.17,f,i+.14,.34,p+.14,1,m),c(r+i*.24,o+.94,f-.48,i*.31,1.56,p*.44,1,m);for(let P=0;P<2;P++)c(r-i*.28,o+.83,f+.59-P*1.42,1.06,1.21,1.07,2),c(r-i*.28,o+1.45,f+.59-P*1.42,1.12,.087,1.13,1,m);if(m>.31){const P=r+i*.3,L=f-.8,z=2+4.3*m;c(P,o+z*.5+1.68,L,.089,z,.089,1),c(P+.06,o+z+1.42,L,1.53,.132,.11,1),c(P,o+z+1.75,L,.149,.21,.151,3,m)}m>.45&&(c(r,o+.668,f+p*.46,i*.76,.83,.39,4,m),c(r,o+.668,f-p*.46,i*.79,.83,.39,4,m))}function w(r,o,f,i){e(r,o,f,6.85,6.34);const p=i>=40,m=p?r>0?-1:1:f>0?-1:1,P=p?3.43:3.165,L=n();function z(G,D,O,C,H,_,$=1,ee=L){const I=(P+O)*m;p?c(r+I,D,f-G*m,_,H,C,$,ee):c(r+G*m,D,f+I,C,H,_,$,ee)}c(r,o*.5,f,6.91,o,6.38,6,L);for(const G of[-1,1])z(2.98*G,o*.5,.32,.14,o,.15,2),z(3.04*G,o*.5,.18,.29,o,.34);const E=Math.min(7,Math.floor((o-.45)/2.781));for(let G=0;G<E;G++){const D=o-.91-G*2.781,O=n();if(z(0,D,.24,5.99,1.64,.22,7,O),z(0,D+.86,.39,6.1,.137,.82,1),O>.33){z(0,D-.57,.86,5.96,.116,.67,1),z(0,D-.13,1.14,5.91,.82,.035,8,O),z(0,D+.294,1.14,5.91,.057,.066);for(let C=-1;C<=1;C++)z(2.91*C,D-.13,1.14,.059,.87,.062);O>.61&&z(1.67,D-.18,1.18,1.25,.74,.08,4)}O<.48&&z(O<.25?1.67:-1.86,D+.23,.62,1.07,.61,.534,9,O),O>.69&&G>0&&z(-.94,D+.73,.75,3.59,.25,1.29,10,O)}if(i%4===1||i%7===2){const G=o<=24||L>.61,D=G?o+1.32:o-3.72,O=G?.3:1.43;for(const C of[-2.13,2.13])z(C,D-.35,O,.115,2.46,.17,1);z(0,D,O+.18,5.62,1.405,.24,11,((i*5+3)%12+.5)/12)}}let U=0;for(const[r,o,f,i]of s)r==="rimRoof"&&w(o,f,i,U++);function S(r,o,f,i,p,m=!1){const P=n(),L=p>39;if(c(r,p*.5-3,o,f,p+6,i,0,P),L||m){if(c(r+f*.37,p*.51,o,f*.35,p*1.05,i*.49,1,P),c(r,p+1.8,o,f*.86,3.96,i*.81,0,P),c(r,p+3.9,o,f*.9,.23,i*.84,P>.52?5:1,P),P>.46)for(const z of[-1,1])c(r+z*f*.415,p*.51,o-i*.505,.34,p*1.021,.39,1,P),c(r+z*f*.44,p*.51,o+i*.505,.39,p*1.021,.39,1,P);if(m){for(let z=0;z<3;z++){const E=.68-z*.16;c(r,p+7+z*5.99,o,f*E,6,i*E,0,P),c(r,p+10+z*5.99,o,f*E+.24,.25,i*E+.24,5,P)}c(r,p+27,o,.32,10,.32,1,P),c(r,p+32.3,o,.37,.46,.37,3,P)}else e(r,p+4,o,f*.78,i*.74)}else e(r,p,o,f,i)}for(let r=-10;r<=12;r++)for(let o=-10;o<=10;o++){const f=10.65*r+1.6*(n()-.5),i=10.65*o+1.7*(n()-.5);if(f>-81&&f<89&&i>-59&&i<60)continue;const p=Math.max(Math.abs(f-6)*.77,Math.abs(i)),m=p>79,P=m&&(r===2&&o===8||r===-10&&o===1||r===-1&&o===-9||r===9&&o===-8);if(!P&&m&&n()<.49)continue;const L=P?65:Math.floor((m?13:4)+(m?10:11)*n()**1.5)*2.81;S(f,i,6.2+3.7*n(),6.7+3.3*n(),L,P)}const M=new _n().copy(new ot);M.setAttribute("block",new mt(new Float32Array(d),4)),M.setAttribute("span",new mt(new Float32Array(h),4)),M.instanceCount=d.length/4;const A=new Ke({glslVersion:mn,uniforms:{...v,roofPrint:{value:Pa()}},vertexShader:`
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
   }`}),u=new Me(M,A);return u.name="Saigon · Distant wards",u.frustumCulled=!1,u.renderOrder=2,a.add(u),u}const Fn=[1,.86,.73];function ja(){let a=0,v=0,s=0,d=0,h=0,b=.6,n=9,c=0;function e(w){v=s=d=h=0,b=w}return{reset(){a=0,n=9,c=0,e(.6)},step(w,U){return U?(!(w>0)||w>.12||(c=Math.max(0,c-w),b>0?b-=w:(v+=w,h++,s+=w>.024,d+=w<.019,v>=1.15&&h>=18&&(s>h*.08&&s>=3&&a<2?(c>0&&(n=Math.min(36,n*1.5)),a++,c=0,e(1.35)):a&&d>h*.97&&v>=n?(a--,c=5,e(2)):(d<=h*.97||!a)&&e(0)))),Fn[a]):(this.reset(),1)}}}const Vt=96,ht=4,Dt=Math.sqrt(54)+.001;function Na({lights:a,events:v}){if(a.length>Vt)throw Error("Practical light budget exceeded");const s=new Float32Array(4*Vt),d=new Float32Array(3*Vt),h=new Float32Array(4*Vt/ht),b=a.slice(),n=Uint8Array.from(a,(i,p)=>p),c=new Uint8Array(a.length);function e(i,p,m=0,P=1){s[4*i]=p[0],s[4*i+1]=p[1],s[4*i+2]=p[2],s[4*i+3]=p[6],d[3*i]=(p[3]+m*.86)*P,d[3*i+1]=p[4]*(1-m*.89)*P,d[3*i+2]=p[5]*(1-m*.98)*P}function w(i,p){let m=1/0,P=-1/0,L=1/0,z=-1/0;for(let D=i;D<p;D++){const[O,,C]=b[n[D]];m=Math.min(O,m),P=Math.max(O,P),L=Math.min(C,L),z=Math.max(C,z)}if(p-i<=ht){const D=i/ht*4;h[D]=m-Dt,h[D+1]=L-Dt,h[D+2]=P+Dt,h[D+3]=z+Dt;for(let O=i;O<p;O++){const C=n[O];c[C]=O,e(O,b[C])}return}const E=P-m>z-L?0:2;n.subarray(i,p).sort((D,O)=>b[D][E]-b[O][E]||D-O);const G=i+ht*Math.ceil((p-i)/(2*ht));w(i,G),w(G,p)}const U=v.filter(i=>i[0]==="courtLight").map(i=>i.slice(1)),S=v.filter(i=>i[0]==="careLight").map(i=>i.slice(1)),M=a.map((i,p)=>i[0]>30?p:-1).filter(i=>i>=0),A=M.slice(U.length).sort((i,p)=>a[p][0]-a[i][0]);if(M.length<U.length+S.length)throw Error("Missing replacement light slots");let u=1,r=!1,o=!1;w(0,a.length);function f({x:i,z:p},m,P,L){const z=i<1&&p>19,E=Math.max(0,Math.min(1,(24-i)/5,(i+2)/6,(p+14)/6,(20-p)/6)),G=E>0;(z!==r||G!==o)&&(r=z,o=G,U.forEach((D,O)=>{b[M[O]]=z?D:a[M[O]]}),S.forEach((D,O)=>{b[A[O]]=G?D:a[A[O]]}),w(0,a.length)),u+=((m.voice===!1?0:1)-u)*(L?1:1-Math.exp(-P*9)),G&&S.forEach((D,O)=>e(c[A[O]],D,O===1?1-u:0,E))}return{positions:s,power:d,bounds:h,update:f}}const Ta=new Set(["mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),Aa=(a,v)=>"./prints/"+a+"-"+v+".webp";function Ia(a){const v=document.createElement("canvas");v.width=640,v.height=252;const s=v.getContext("2d");let d;function h(b,{state:n}={}){var o;const c=a.startsWith("run-copper"),e=a==="run-spur"||a==="run-back",w=n!=null&&n.relays?Ko(n):"house",U=a.slice(-1),S=e||(c?(o=n==null?void 0:n.relays)==null?void 0:o.has(U):!!w),M=e?"NHÀ TRỰC":c?"H-3   /   "+U:"H-3   ·   "+$o[w].toUpperCase(),A=e?"BANK  1    /    CONTROL":c?S?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":n!=null&&n.answered?"MẸ NGHE RỒI":S?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(d===M+A)return!1;d=M+A;const u=S?"#72ffe5":"#ff965b";s.fillStyle="#071c21",s.fillRect(0,0,640,252),s.lineWidth=6,s.strokeStyle=u,s.strokeRect(10,10,620,232);function r(f,i,p,m,P,L){s.fillStyle=P,s.font="bold "+p+"px Arial",s.textAlign="center",s.fillText(m,f,i,L)}return e&&r(100,167,122,a==="run-back"?"→":"←",u,136),r(e?390:320,125,e?83:76,M,"#f5f4d9",e?432:562),r(e?390:320,201,44,A,u,e?425:558),!0}return h(),{canvas:v,update:h}}const{sin:ne,cos:ge,PI:Bt,abs:vt,floor:Ie}=Math,Te=Bt*2,Ye=a=>Math.min(1,Math.max(0,Number.isFinite(a)?a:0)),dt=a=>String(Ie(a)).padStart(2,"0"),Ae="#08151c",J="#8af4cf",Ue="#65caff",ze="#fa537d",oe="#ffc266",Q="#f3ebd6",me="#87abb1",tn=["laser","mill","print","repair","matter"],Ua=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function Ca(a){if(/^run-(spur|back|voice|copper[ABC])$/.test(a))return Ia(a);const v=/^run-([0-9]|1[0-5])$/.exec(a),s=a.startsWith("link-neon-m"),d=a==="club-screenOS",h=a==="club-screenFlow",b=d?Rn("ident-os",228):s?Rn("ident-net",145):null,n=a.startsWith("fab-")?tn.indexOf(a.slice(4)):-1;if(!s&&!v&&!d&&!h&&n<0)return null;const c=v?Number(v[1]):-1,e=document.createElement("canvas"),w=e.getContext("2d",{alpha:!1}),U=640,S=n>=0?400:h?698:d?364:350;e.width=d?960:U,e.height=d?546:S,w.scale(e.width/U,e.height/S);const M="ui-monospace,Menlo,Consolas,monospace",A="Arial, sans-serif",u=(t,k,N,j,g)=>{w.fillStyle=t,w.fillRect(k,N,j,g)};function r(t,k,N,j,g=15,x=640,y="left",T=M){w.font="bold "+g+"px "+T,w.fillStyle=t,w.textAlign=y,w.fillText(k,N,j,x)}function o(t,k,N,j,g=0){w.beginPath(),w.arc(k,N,j,0,Te),g?(w.strokeStyle=t,w.lineWidth=g,w.stroke()):(w.fillStyle=t,w.fill())}function f(t,k,N=0){w.beginPath();for(const[j,g]of k)w.lineTo(j,g);N?(w.lineWidth=N,w.strokeStyle=t,w.stroke()):(w.fillStyle=t,w.fill())}const i=(t,k,N,j)=>f(t,Array.from({length:N+1},(g,x)=>j(x/N,x)),k),p=(t,k,N,j,g,x,y)=>i(t,2,48,T=>[k+j*ge(x+(y-x)*T),N+g*ne(x+(y-x)*T)]);function m(t,k,N,j){const g=w.createLinearGradient(0,N,0,N+j);g.addColorStop(0,t),g.addColorStop(1,k),u(g,0,N,U,j)}function P(t,k,N,j,g=23){for(let x=0;x<N;x+=g)u("#d1ffff19",t+x,k,1,j);for(let x=0;x<j;x+=g)u("#d1ffff19",t,k+x,N,1)}function L(t,k,N,j,g,x=7){u("#97b9cc36",k,N,j,x),u(t,k,N,j*Ye(g),x)}function z(t,k,N="MÁY  "+dt(9+c%8)){u("#14232c",0,0,U,38),u(k,0,37,U,2),f(k,[[13,19],[24,8],[35,19],[24,30]]),f(Ae,[[20,19],[24,15],[28,19],[24,23]]),r(Q,t,46,26,18,381),r(k,N,622,25,15,186,"right")}function E(t,k,N,j,g,x,y){i(t,2.3,82,T=>[k+T*j,N+g*(1-Ye(y*(.75+.13*ne(15*T+x)+.1*ge(33*T+x)+.11*ne(57*T+2*x))))])}function G(t,k){const N=Ie(131+8*ge(t*.71)+5*ne(t*1.76));if(k){z("BẾN ĐUA    /    VÒNG 03",oe,"TÂN PHÚ TRUNG"),r(oe,"01",24,125,70),r(Q,"LỤC BÌNH",120,98,28,180,"left",A),r(me,"CỰ LY   1.8 km",122,127,16);for(let x=0;x<4;x++){const y=180+x*41;r(me,dt(x+2),24,y,20),r(Q,["HỒNG","MÈO MƯA","QUÂN","BẮC"][x],73,y,19),r(oe,"+"+(1.2+x*2.8+.28*ne(t+x)).toFixed(2),243,y,18),u("#29515a",22,y+9,268,1)}const g=x=>[463+106*ne(Te*x)+26*ne(3*Te*x+.31),173+93*ge(Te*x)+31*ne(Te*2*x)];i("#274358",18,86,g),i(Ue,2,86,g);for(let x=4;x>=0;x--)o(x?ze:oe,...g((t*.043-x*.048)%1),x?5:9);r(oe,N+"  km/h",465,328,25,190,"center");return}m("#2a175a","#ff9165",0,174),o("#ffe384",345,131,86);for(let g=0;g<13;g++)u("#f05d68",254,76+g*8,184,1+g*.22);for(let g=0;g<49;g++){const x=12+vt(ne(g*1.57+.2)*ne(g*23))*117*Math.min(1,vt(g-25)/17);u("#271333",g*13,174-x,14,x),u("#784894",g*13,177-x,2,x);for(let y=0;y<x/9-1;y++)u(y%4?oe:ze,4+13*g,172-x+y*9,4,2)}m("#8f3363","#180f3e",173,179);for(let g=-12;g<=12;g++)f("#e68eff68",[[320+g*9,174],[320+g*78,350]],1);for(let g=0;g<13;g++){const x=(g+t*4)%13/13;u("#f5749d",0,174+176*x*x,640,1+x);for(const y of[-1,1])u(Ue,320+y*(21+290*x*x),172+176*x*x,3+8*x,1+4*x)}const j=315+107*ne(t*.68);for(let g of[-1,1])f("#71eff4aa",[[j+22*g,271],[j+77*g,350],[j+159*g,350]]),f(Ae,[[j,208],[j+53*g,277],[j+43*g,302],[j,309]]),f(ze,[[j,218],[j+48*g,275],[j+26*g,279]]),u(oe,j+(g<0?-42:18),284,24,7);r(Q,"BẾN ĐUA",18,41,28,206,"left",A),r(Q,"01 / 05",621,41,24,185,"right"),r(Q,N+" km/h",618,328,24,195,"right")}function D(t,k){if(k){z("CORTEX    /    VOICE",J,"NHÀ    •    H-3"),P(20,64,600,181);for(let N=0;N<130;N++){const j=N/130,x=5+(.12+.48*ne(10*j)**2+.37*ge(j*21)**2)*(18+59*vt(ne(N*73.34+t*3)));u(j<t*.15%1?J:"#428285",22+4.57*N,151-x,2.91,x*2)}u(oe,22+594*(t*.15%1),55,2,196),r(Q,"“Mẹ ơi, con đây.”",22,302,34,422,"left",A),r(oe,"00:0"+Ie(t%6.667),614,302,21,113,"right")}else{z("HẺM   /   CORTEX     •   mai.h3",Ue);const N=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],j=Ie(t*11)%106;u("#122630",0,39,56,284),N.forEach((g,x)=>{const y=76+30*x;r("#567179",dt(x+1),14,y,16),r([me,Ue,ze,oe,J,ze,me,Q][x],x===7?g.slice(0,j):g,77,y,19,483)}),u(J,77+Math.min(j,N[7].length)*11.5,268,9,19),u("#18506a",0,319,640,31),r(Q,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function O(t,k){const N=[ze,oe,J,Ue,"#aa99ff","#f789ac"];z("TẦNG SỐ    /    "+(k?"MIX":"TRACKS"),ze,"128 BPM    •    4/4");for(let j=0;j<(k?12:6);j++){const g=N[j%6],x=t*128/60,y=.5+.5*ge((x+j*.23)*Te/(1+j%4));if(k){const T=23+j*50;for(let F=0;F<19;F++)u(F<y*9+6?F>12?ze:g:"#183742",T,231-F*9,36,6);o("#224757",T+17,271,18),f(Q,[[T+17,271],[T+17+14*ne(j),271-14*ge(j)]],3),r(g,dt(j+1),T+17,321,18,34,"center")}else{const T=65+j*43;u("#162737",13,T,613,39),u(g,13,T,5,39),r(g,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][j],29,T+25,15);for(let F=0;F<16;F++){const te=108+32*F,ae=(F+2*j)%(j<3?4:3)===0||j>3&&F%7===1;if(u(ae?g:"#2b3e54",te,T+4,29,30),ae)for(let re=0;re<8;re++){const ye=1+11*vt(ne(re*34+j));u("#132133a0",te+re*3+3,T+19-ye,2,ye*2)}}u(Q,108+32*(x%16),T-2,3,43)}}}function C(t,k,N){if(k){z("MẠNG XÓM    /    HẺM 12",oe,"4   ONLINE");const y=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[T,[F,te]]of y.entries()){const ae=T%2?215:23,re=57+T*60,ye=T%2?oe:J;u(T%2?"#3d3232":"#14393a",ae,re,405,52),o(ye,ae+24,re+26,13),r(ye,F,ae+48,re+33,15),r(Q,te,ae+102,re+32,19,283,"left",A)}r(me,"TÂN",24,332);for(let T=0;T<3;T++)o(J,91+T*15,326-3*ne(t*4-T),4);return}const j=N>.5;m(j?"#231853":"#226db2",j?"#ee8587":"#ffe7a3",0,197),o(j?"#ffeeca":"#ffdc69",451,94,42),j&&o("#493065",435,85,36);for(let y=0;y<3;y++){const T=Ie((y*257+t*(6+y))%831)-167,F=64+y*28;u("#ffe1c6ae",T,F,151,12),u("#ffe1c6ae",T+26,F-12,79,12)}for(let y=0;y<3;y++)for(let T=0;T<80;T++){const F=129+24*y+8*Ie(3*ne(T*.15+y)+ge(T*.71));u(["#616594","#325678","#123d4e"][y],T*8,F,8,205-F)}m("#427f90","#0c263d",192,158);for(let y=0;y<79;y++)u(y%4?"#71c4b6":"#f9b57d",Ie((y*393+t*9)%640),197+y*43%151,7+y%27,3);const g=208+Ie(53*ne(.35*t)),x=229+Ie(3*ne(2*t));for(const y of[-1,1])for(let T=0;T<3;T++)u("#50262f",g+y*(72-T*7)-(y<0?0:72),x+T*6,73-T*7,6);u("#be5132",g-13,x-34,24,34),u("#ee9361",g-7,x-47,16,14),f("#ffdf95",[[g-25,x-44],[g,x-67],[g+26,x-44]]),f(Ae,[[g+6,x-16],[g+93,x-84],[g+126,x-79]],4),f(Q,[[g+126,x-79],[g+141,x+16]],1),o(ze,g+141,x+16,5),r(Q,"BẾN VẮNG",22,36,23),r(Q,"03   /   12",614,36,18,170,"right")}function H(t,k,N,j){if(k){z("TẢI GPU    /    RACK 02",Ue,"TÂN PHÚ TRUNG"),r(Q,"GPU",23,77,18);for(let g=0;g<8;g++){const x=107+g*29,y=Ye(N*(1+.037*ne(t+g)));r(J,dt(g+1),23,x,17),L(g<6?J:oe,63,x-13,162,y,13),r(Q,Math.round(100*y)+"%",288,x,17,56,"right")}P(329,73,281,182),E(Ue,329,72,281,180,t,j),E(oe,329,72,281,180,t+2,N*.73),r(Q,Math.round(N*100)+"%",333,307,41),r(Ue,"LOAD",606,303,22,115,"right")}else{z("MẠNG XÓM   /   MESH",J,"H-3   ↔   CÁT LÁI");for(let y=-9;y<33;y++)f("#142c35",[[0,64+y*26],[640,y*26-240]],5),f("#1c3339",[[y*32,39],[193+y*32,350]],3);const g=y=>[y*640,192+83*ne(y*6.1+1)+21*ge(y*9)];i("#357499",49,61,g),i("#18516d",46,61,g);const x=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];f(Ae,x,10),f(J,x,4);for(let y=0;y<6;y++){const T=x[y],F=x[y+1],te=(t*.65+y*.27)%1;o(Q,T[0]+(F[0]-T[0])*te,T[1]+(F[1]-T[1])*te,4)}for(const[y,[T,F]]of x.entries())o(Ae,T,F,13),o(y%2?oe:J,T,F,7),r(Q,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][y],T,F-20,16,90,"center");u(Ae,22,299,234,37),r(J,"7 NODES   •   MESH",33,325,17)}}function _(t,k,N){if(z("XƯỞNG MỞ    /    "+(k?"JOBS":"CAD   293"),oe),k)for(const[j,g]of tn.entries()){const x=Ye(N[g]),y=83+j*54;r(me,dt(j+1),20,y,18),r(Q,Ua[j],69,y,19,174),L(x===1?J:oe,246,y-12,240,x,13),r(x?J:me,x?Math.round(x*100)+"%":"WAIT",609,y,18,101,"right")}else{P(8,41,640,320);for(let j=0;j<13;j++){const g=226-j*7,x=t*.32+j*.028;i(j===12?Q:j%4?"#367784":Ue,1.8,88,(y,T)=>{const F=T%8<4?122:148;return[281+ge(x+Te*y)*F,g+ne(x+Te*y)*F*.51]}),p(j===12?Q:oe,281,g-17,51,27,0,Te)}r(oe,"ROTOR",479,103,27),r(me,"11 FINS",482,135,17),r(Q,"Ø 458",482,167,19),f(oe,[[399,146],[430,182],[476,182]],2),r(me,"ISO    /    Z+",24,328,16)}}function $(t,k){if(z("TUTOR    /    "+(k?"PHẢN HỒI":"HÌNH HỌC"),k?J:oe),k){const N=[[106,138],[316,138],[525,138]];f(me,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let j=0;j<3;j++){const g=(t*.18+j/3)%1,x=106+Math.min(419,Math.max(0,Math.min(g*1088,1088-g*1088-125))),y=138+Math.min(125,Math.max(0,Math.min(g*1088-419,1088-g*1088)));o(oe,x,y,7)}for(const[j,[g,x]]of N.entries())o(Ae,g,x,58),o(J,g,x,55,3),r(Q,["SENSE","COMPARE","ACT"][j],g,x+7,18,94,"center");r(J,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{m("#502c58","#c86254",39,312),o("#ffb467",336,188,120);const N=156+ne(2*t)*42;f("#d6765d",[[282,197],[405,N-23],[343,225]]),f("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),f("#733859",[[246,179],[303,146],[365,226]]),f("#fff1c1",[[243,191],[248,103],[299,187]]),f("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),f(Q,[[301,221],[516,N-41],[419,N+57],[359,246]]),f("#eeb591",[[299,223],[518,N-42],[359,245]]),r(Q,"HẠC GIẤY",20,319,23),r(Q,"08 / 12",618,319,19,180,"right")}}function ee(t,k){z("QUỸ ĐẠO   /   "+(k?"TRACKING":"FLIGHT"),ze);for(let g=0;g<82;g++)u(g%3?me:Q,g*31.71%640,42+(g*227+t*(8+g%18))%309,2,2);const N=314+177*ge(t*.7),j=194+90*ne(t*.7);for(let g=0;g<4;g++)p(g===2?J:"#27576a",314,194,89+44*g,44+23*g,0,Te);o("#4676ae",314,194,50),o("#192548",333,199,41),o(oe,314+133*ge(t),194+67*ne(t),12),k?(f(J,[[0,j],[640,j]],1),f(J,[[N,39],[N,350]],1),o(Q,N,j,14,2),r(J,"X  "+Ie(N),22,304,18),r(J,"Y  "+Ie(j),22,328,18)):(w.save(),w.translate(N,j),w.rotate(Math.atan2(90*ge(.7*t),-177*ne(.7*t))),f(ze,[[-12,-5],[-44,0],[-12,6]]),f(Q,[[-23,-17],[28,0],[-23,17],[-10,0]]),o(Ae,3,0,5),w.restore(),r(Q,"01",20,79,25),L(ze,65,63,116,.72+.12*ne(t),16))}function I(t,k,N){m("#174346","#111525",0,S),w.save(),w.translate(376,189),w.rotate(-.41),w.scale(1,.79);for(let g=0;g<24;g++){const x=t*.071+g*.123,y=45+g*8;p(g%4?"#598987":"#dd985e",0,0,y,y,x,x+4.54),o(g%6?J:oe,y*ge(x),y*ne(x),g%3?1:3)}w.restore(),z("HẺM / OS    4.7.1",J,N?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03"),w.drawImage(b,467,110,155,71);const j=["Dispatch","Power","Mesh","Cortex","Files"];for(let g=0;g<5;g++){const x=74+g*56;u("#0c1e28",21,x-18,36,31),g?g===4?f(oe,[[27,x-10],[35,x-10],[38,x-7],[51,x-7],[51,x+6],[27,x+6]]):o(g===1?oe:J,39,x-2,9,2):f(J,[[30,x-10],[38,x-4],[30,x+3]],2),r(Q,j[g],39,x+27,12,74,"center")}if(u("#07151bf2",99,77,352,214),u("#284048",99,77,352,31),u(oe,99,77,4,31),r(Q,N?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),r(me,"×",431,100,18),r(Q,N?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",A),N){r(J,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let g=0;g<72;g++){const x=3+27*vt(ne(g*43.7)*ne(g*.18));u(g<72*(t%7)/7?oe:J,124+4*g,232-x,2.2,2*x)}}else r(J,"H-3    •    08 GPU",121,189,18),L(oe,122,216,252,k,18),r(Q,Math.round(100*k)+"%",422,233,17,44,"right"),r(me,"CÀ PHÊ NET    /    MÁY 03",122,267,14);u(Ae,0,330,640,34),r(me,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),r(J,"GPU   "+Math.round(100*k)+"%",621,352,15,179,"right")}function l(t,k){z("TÂN PHÚ TRUNG",J,"H-3"),r(Q,"LOOP  01",320,119,41,580,"center");for(let N=0;N<2;N++){const j=166+N*309,g=N?ze:J,x=26+(N?11:3)*k+.32*ne(t*.51+N)*k;o("#253844",j,312,116,20),p(g,j,312,116,116,Bt*.75,Bt*(.75+x/50*1.5));for(let y=0;y<31;y++){const T=Bt*(.75+y*.05);f(me,[[j+94*ge(T),312+94*ne(T)],[j+101*ge(T),312+101*ne(T)]],2)}r(Q,x.toFixed(1)+"°",j,328,46,186,"center"),r(g,N?"RETURN":"FLOW",j,493,30,240,"center")}L(J,47,558,546,k,20),r(Q,k>.01?"COOLANT   •   "+Math.round(100*k)+"%":"STANDBY",320,642,33,565,"center")}const R=n<0?null:Qo(a);function B(t,k){if(w.drawImage(R,0,0),!k)return;const N=n%2?"#ffc044":"#85f1cd";u("#112627",20,209,345,129);for(let x=0;x<10;x++)L(N,31+x*30,231,23,k*10-x,40);r("#ffeac1",k===1?"DONE":Math.floor(k*100)+"%",30,328,31);const j=278-131*k,g=492+58*ge(t*1.9);u(N,390,j,208,2),o(N,g,j,6),o(N,g,j,13,2)}const q=[G,D,O,C,H,_,$,ee];function Z(t=0,k={}){var j;const N=Ye(k.rack??k.supply??1);if(n>=0){B(t,Ye((j=k.fab)==null?void 0:j[tn[n]]));return}if(u(Ae,0,0,U,S),s){P(0,0,U,S);const g=k.net,x=a.endsWith("meter"),y=x?g==null?void 0:g.fiber:g==null?void 0:g.ready;if(z(x?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",y?J:oe,x?"TÂN   /   03":"VỆ TINH"),x){w.drawImage(b,475,51,138,63);const T=(g==null?void 0:g.repair)||0;i(oe,4,80,F=>[38+F*554,105+F*48+6*ne(F*40+t)+(F>.48&&T<2?100:0)]),r(Q,["LOS","BREAK  84m","TEST","LINK  OK"][T],32,310,54,572)}else{for(let T=0;T<4;T++)p(me,164,194,36+T*29,36+T*29,0,Te);f(me,[[39,194],[289,194]],2),f(me,[[164,69],[164,319]],2);for(let T=0;T<7;T++)o(T?Ue:J,40+(((g==null?void 0:g.pass)||0)*250+T*38)%250,100+(T*66+79)%183,T?5:11);r(oe,"MÂY  "+((g==null?void 0:g.number)||317),326,113,36),r(Q,(g==null?void 0:g.path)||"Satellite",326,180,43),r(J,(g==null?void 0:g.status)||"TRACKING",326,226,22,289),r(me,"AUTO  /  H-3",326,298,17),w.drawImage(b,481,258,138,63)}return}if(d?I(t,N,k.home):h?l(t,N):c%8===5?_(t,c>=8,k.fab||{}):c%8===3?C(t,c>=8,Ye(k.night)):q[c%8](t,c>=8,N,Ye(k.supply??N)),k.net&&(v||d)){const g=k.net;u(Ae,U-227,S-31,227,31),r(g.ready?J:ze,g.path.toUpperCase()+(g.ready?"   "+g.delay+" ms":"   LAN"),U-14,S-9,17,203,"right")}}return Z(),{canvas:e,update:Z}}const nn=new xe,no=a=>a===2?1:a===1?2:4;function La(a,v){if(a.width<=v)return a;const s=document.createElement("canvas");s.width=v,s.height=Math.max(1,Math.round(v*a.height/a.width));const d=s.getContext("2d");return d.imageSmoothingQuality="high",d.drawImage(a,0,0,s.width,s.height),a.width=a.height=0,s}function Ra(a,v){const s=new Map;let d,h,b,n=0;function c(u){var r,o;u.pending=null,u.tex&&(u.tex.dispose(),u.photo?(o=(r=u.tex.image).close)==null||o.call(r):u.tex.image.width=u.tex.image.height=0,n-=u.bytes,u.tex=u.model=null,u.slot.value=null)}function e(u,r,o,f=!1){u.tex=new Xn(r),u.tex.anisotropy=4,u.width=o,u.slot.value=u.tex,u.photo=f,u.bytes=r.width*r.height*4,n+=u.bytes,u.updated=-1/0}async function w(u){if(typeof createImageBitmap=="function"){const o=await fetch(u);if(!o.ok)throw Error("Unavailable print");return createImageBitmap(await o.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const r=new Image;return r.decoding="async",r.src=u,await r.decode(),r}function U(u,r){var f;if(((f=u.pending)==null?void 0:f.width)>=r)return;const o={width:r};u.pending=o,w(Aa(u.name,r)).then(i=>{var p;if(u.pending!==o){(p=i.close)==null||p.call(i);return}c(u),e(u,i,r,!0)}).catch(()=>{u.pending===o&&(u.pending=null,u.fallback=!0)})}function S(u,r,o){const f=r+(r==="club-screenOS"&&o?"@home":"");s.has(f)||s.set(f,{name:r,home:o,slot:{value:null},last:-1});const i=s.get(f),p=!v.capture&&typeof Image<"u"&&Image.prototype.decode&&Ta.has(r);u.material.uniforms.print=i.slot;const m=u.geometry.parameters.width,P=new xe(0,0,1).applyQuaternion(u.quaternion);u.onBeforeRender=(L,z,E)=>{var _;if(nn.subVectors(E.position,u.position),nn.dot(P)<0)return;const G=Math.max(.1,nn.length()),D=m*L.domElement.height*E.projectionMatrix.elements[5]/(2*G),O=v.capture?1/0:p?D>736?2048:D>330?768:D>156?384:192:D>290?2048:D>125?768:D>50?384:192,C=i;C.last=h;const H=C.tex&&!C.model&&O>C.width&&D>C.width*.6;if(p&&!C.fallback){(!C.tex||H)&&U(C,O);return}if(H&&c(C),!C.tex){C.model=r.startsWith("nine-")?fa(r):Ca(r);const $=((_=C.model)==null?void 0:_.canvas)??La(a(r,O),O);e(C,$,O)}C.model&&(C.updated===-1/0||d<C.updated||G<14&&d-C.updated>(G<4?.083:.204))&&(C.updated=d,C.model.update(d,{...b,home:o})!==!1&&(C.tex.needsUpdate=!0))}}function M(u,r,o){h=u,d=r,b=o}function A(u=!1){if(u){for(const i of s.values())c(i);return}const r=[14,32,60][v.tier]*1048576;if(n<=r)return;const o=h-no(v.tier),f=[...s.values()].filter(i=>i.tex&&i.last<=o).sort((i,p)=>i.last-p.last);for(const i of f)if(c(i),n<=r)break}return{bind:S,begin:M,trim:A}}function Oa(a,v,s,d,h){const b=new qe;b.name="Street rain and bathroom plumbing",a.add(b);function n(M,A){const u=[];for(let f=0;f<M;f++){let i,p,m=d();if(A){let P=d()*6.2832,L=Math.sqrt(d())*.119;i=L*Math.cos(P),p=L*Math.sin(P)}else f%3===0?(i=3+d()*27,p=-24.07-d()*16):(i=15.45+d()*3.52,p=-14.89+d()*29.73);u.push(i,m,p,i,m,p)}const r=new St;r.setAttribute("position",new qt(u,3));const o=new Ro(r,s(v,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",h+`uniform float rain,shower;
   uniform vec4 lampBounds[24];uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
   out float strength;out vec3 glint;
   void main(){
    float tip=float(gl_VertexID%2);float seed=fract(43.329*position.x+15.274*position.z);
    vec3 p;glint=vec3(.61,.8,1.);
    ${A?`// Downward nozzle velocity, ballistic flight to the shower floor.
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
   }`,{depthTest:!0,transparent:!0,blending:rn}));return o.frustumCulled=!1,o.renderOrder=3,b.add(o),o}const c=n(7100,!1),e=n(1220,!0),w=new St,U=[];for(let M=0;M<72;M++)U.push(d(),d(),d());w.setAttribute("position",new qt(U,3));const S=new Yn(w,s(v,"in float alpha;out vec4 col;void main(){vec2 p=gl_PointCoord-.5;col=vec4(1.,.84,.69,alpha*(1.-smoothstep(.0,.25,dot(p,p))));}",`uniform float time;out float alpha;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   vec3 pos=vec3(15.736,1.12,5.604)+vec3(.145*cos(a)*position.x+h*h*.153,h*.735,.14*sin(a)*position.x+.047*sin(time*2.+a+h*3.2));
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.028*(1.-h)*smoothstep(0.,.14,h);
  }`,{depthTest:!0,transparent:!0,blending:rn}));return S.frustumCulled=!1,S.renderOrder=3,b.add(S),{group:b,update(){c.visible=v.rain.value>.002,e.visible=v.shower.value>.01}}}const Ea={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1]};function Va(a,v){const s=[],d=[];let h=0,b=0,n=0;const{w:c,h:e,finish:w,kind:U}=a,S=c/2,M=U==="roller",A=U==="frosted",u=U==="panel",r=U==="bamboo",o=a.axis==="x"?-Math.PI/2:0;function f(C,H,_,$,ee){C.translate(_,$,ee).rotateY(o).translate(a.x,a.y,a.z);const I=.92+.13*(.5+.5*Math.sin(1.82*h));s.push({g:C,o:{},mat:Ea[H],gain:I}),h+=C.attributes.position.count}function i(C,H,_,$,ee,I,l,R=0){const B=new ot(ee,I,l);R&&B.rotateX(R),f(B,C,H,_,$)}function p(C,H,_,$,ee,I,l="n",R=8){const B=new Ce(ee,ee,I,R);l==="n"&&B.rotateX(Math.PI/2),l==="u"&&B.rotateZ(Math.PI/2),f(B,C,H,_,$)}function m(C){n=C,b=h}function P(){d.push({leaf:n,first:3*b,last:3*h})}i(M?"dark":"metal",0,e-.036,0,c+.065,.078,M?.198:.118);for(const C of[-1,1]){const H=C*(S+.008);i("dark",H,e*.5,0,.031,e,.081),i(A?"silver":r?"wood":w,H,e*.5,0,.023,e,.097),i("dark",0,e-.08,C*.037,c,.015,.022),M&&i("metal",H,e-.126,0,.062,.21,.163)}if(M){m(0);const C=Math.ceil((e-.101)/.097),H=(e-.101)/C;for(let _=0;_<C;_++){const $=.095+H*(_+.5);i(_===4||_===5?"cream":_===6?"rust":w,0,$,0,c-.018,H+.001,.034,.082),i(_%9===7?"rust":"metal",0,$-H*.406,0,c-.025,.014,.052);for(const I of[-1,1])if(_%4===1&&p("dark",I*(S-.043),$,0,.008,.048,"n",6),_>C-6&&_<C-2)for(let l=1;l<14;l++)i("dark",I*S*(l-.083)/14,$,0,S/18,.021,.041)}i("metal",0,.071,0,c-.012,.087,.084),i("rubber",0,.019,0,c-.022,.031,.042),p("brass",0,.073,0,.034,.108,"n",12);for(const _ of[-1,1]){for(const $ of[-.36,.36]){for(const ee of[-1,1])p("rust",$+.09*ee,.079,.059*_,.013,.048);p("silver",$,.079,.083*_,.014,.202,"u")}i("rubber",0,.073,_*.055,.022,.004,.007)}P()}else for(const C of r?[1]:[-1,1]){m(C);const H=r?c-.019:S-.013,_=r?0:C*(S*.5+.002),$=A?C*.038:0,ee=A?"silver":r?"wood":U==="gate"?"dark":w;if(U==="gate"){for(let l=1;l<=13;l++){const R=_+H*(l/14-.5);i(l%4?"metal":"rust",R,e*.5,0,.024,e-.131,.025),i("ochre",R,e-.237,0,.032,.163,.036)}for(const l of[.22,.9,1.12,e-.33])i(w,_,l,0,H,.06,.051);i("metal",_,1,0,H,.165,.029);for(let l=0;l<10;l++)i(l%2?"dark":"ochre",_+H*((l+.5)/10-.5),1,0,H*.097,.154,.036)}else if(A){i("frosted",_,e*.5,$,H-.05,e-.099,.017);for(let l=1;l<=12;l++)i("frosted",_+H*(l/13-.5),e*.5,$,.009,e-.103,.024);for(let l=0;l<3;l++)i("cream",_,1.31+.043*l,$,H-.028,.018,.027)}else if(r){i("wood",_,e/2,0,H-.022,e-.045,.019);const l=H/19;for(let R=0;R<19;R++){const B=_+l*(R-9);i("wood",B,.567,0,l-.003,1.03,.031),i("wood",B,1.681,0,.023,e-1.18,.034),R%2===1&&i("mint",B,1.54,0,.032,.195,.037)}for(const R of[.157,.902,1.094,1.492,1.586,2.08])i("wood",_,R,0,H,.047,.044);for(let R=0;R<15;R++)i("wood",_,1.198+R*.069,0,H-.045,.046,.03,.397)}else{i(u?"wood":w,_,e/2,0,H-.025,e-.056,.039);for(const l of[-1,1]){const R=l*.026,B=u?"wood":"metal";i(w,_,.588,R,H-.106,.914,.021),i(w,_,(e+1.059)/2,R,H-.106,e-1.25,.02);for(const q of[.135,1.041,e-.112])i(B,_,q,l*.038,H-.069,.032,.018);u||i("cream",_,1.197,l*.038,H-.056,.067,.012),i("dark",_,e-.526,l*.04,H*.71,.548,.014);for(let q=0;q<8;q++)i(q===6&&!u?"rust":w,_,e-.743+q*.064,l*.056,H*.697,.045,.021,.423*l);for(let q=0;q<3;q++)i("metal",_+(q-1)*H*.24,.616,l*.036,.015,.707,.013);for(const q of[-1,1])for(const Z of[.18,.993,e-.155])p("brass",_+q*(H*.5-.091),Z,l*.038,.008,.011,"n",6)}}for(const l of[-1,1])i(ee,_+l*(H/2-.021),e/2,$,.042,e-.025,A?.03:.075),i(ee,_,l<0?.061:e-.049,$,H,.076,A?.036:.076);const I=r?S-.106:A?_-H*.5+.061:C*.092;if(!A||C===-1)for(const l of[-1,1]){const R=A?"silver":"brass";i("dark",I,1.036,$+l*.04,.059,.372,.016);for(const B of[.9,1.175])p(R,I,B,$+l*.065,.016,.052);p(R,I,1.037,$+l*.091,.015,.318,"v",10),A||p("brass",I,.805,l*.044,.022,.019,"n",12)}P()}const[[,L]]=nt({parts:s}),z=L.attributes.position,E=z.array.slice();z.setUsage(Re),L.boundingSphere=new hn(new xe(a.x,a.y+e/2,a.z),Math.hypot(c*(r?1.53:1.04),e*.55));const G=new Me(L,v);G.name="Door • "+a.name;let D=-1;function O(C){if(C===D)return!1;D=C;const H=M?1:a.axis==="x"?2:0;for(const{leaf:_,first:$,last:ee}of d){const I=ea(a,_,C);for(let l=$+H;l<ee;l+=3)z.array[l]=M?Math.min(E[l]+I,a.y+e-.024):E[l]+I}return z.clearUpdateRanges(),z.addUpdateRange(d[0].first,z.array.length-d[0].first),z.needsUpdate=!0,C===0||C===1}return O(1),{mesh:G,move:O}}function Da(a,v){const s=Jo.map(h=>Va(h,v)),d=new qe;d.name="Shutters and gates";for(const{mesh:h}of s)d.add(h);return a.add(d),function(b){var c;let n=!1;for(let e=0;e<s.length;e++)s[e].move(((c=b==null?void 0:b.list[e])==null?void 0:c.f)??1)&&(n=!0);return n}}function Fa(a,v){const s=new _n().copy(new Pt(.315,.315));let d=[];for(let n of[-1,1])for(let c=0;c<5;c++)d.push(21.43+c*1.11,2.524,-10+n*2.693);s.setAttribute("centre",new mt(new Float32Array(d),3)),s.instanceCount=10;const h=new Me(s,new Ke({uniforms:v,side:Mt,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
 void main(){float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);float blade=smoothstep(-.025,.015,sin(7.*(a+.74*r-rotor*(1.+.017*sin(delay))+delay)));
 float screen=step(.89,cos(31.*r))+step(.995,cos(a*6.));vec3 x=mix(vec3(.008),vec3(.05,.11,.13)*(1.+.6*cos(a-1.)),blade);
 if(r<.23||r>.935||screen>.3)x=vec3(.044,.053,.056)*(1.+.8*cos(a));
 if(r>.88&&r<.925)x=vec3(.018,1.6,2.3)*supply;gl_FragColor=vec4(x,1.);}`}));h.frustumCulled=!1,a.add(h);const b=new vn(new Ce(.092,.092,2.39,20),new Ke({uniforms:v,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let n=0;n<2;n++)b.setMatrixAt(n,new Le().makeTranslation(26.84,1.705,-10+(n?-.677:.677)));a.add(b)}const Ba={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function Ga(a,v){const s=[],d=[],h=Math.PI;let b=0;function n(m,P){P.translate(Vn,0,0),s.push({g:P,o:{},mat:Ba[m],gain:.932+.061*Math.cos(b)}),b+=P.attributes.position.count}function c(m,P,L,z,E,G,D,O=0,C=0,H=0){const _=new ot(E,G,D);(O||C||H)&&_.applyMatrix4(new Le().makeRotationFromEuler(new gn(O,C,H))),n(m,_.translate(P,L,z))}function e(m,P,L,z,E=7){const G=new xe(...L).sub(new xe(...P)),D=new Ce(z,z,G.length(),E);D.applyQuaternion(new dn().setFromUnitVectors(new xe(0,1,0),G.normalize())),n(m,D.translate(...P.map((O,C)=>(O+L[C])*.5)))}function w(m,P,L,z,E,G,D=!1){const O=new zt(E,G,4,16);D&&O.rotateY(h/2),n(m,O.translate(P,L,z))}c("black",0,1.043,0,2.042,.276,8.379),c("blue",0,1.189,0,2.264,.143,8.611),c("cream",0,1.255,0,2.299,.053,8.61),c("black",0,.712,0,1.652,.592,2.419),c("oxblood",0,2.172,-1.597,1.686,1.831,5.105),c("cream",0,2.056,-1.615,1.714,.202,5.115),c("metal",0,3.106,-1.611,1.771,.109,5.236),c("black",0,3.181,-.311,.55,.116,.511),e("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),e("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const m of[-3.282,-1.956]){e("black",[0,3.132,m],[0,3.199,m],.571,16);for(let P=-6;P<=6;P++)c("metal",P*.079,3.205,m,.029,.042,2*Math.sqrt(.296-(P*.079)**2))}c("red",0,2.421,2.143,2.107,2.309,2.361),c("metal",0,3.604,2.166,2.236,.116,2.688),c("cream",0,2.05,2.141,2.144,.217,2.395),c("red",0,1.854,3.735,2.005,1.151,.923),c("cream",0,2.384,3.756,2.026,.093,.936),c("red",0,3.629,3.401,2.281,.061,.404,-.116),c("black",0,2.995,3.355,1.914,.881,.08);for(const m of[-1,1]){c("glass",m*.473,2.997,3.401,.864,.789,.025),c("black",m*1.075,2.994,2.437,.067,.908,1.363),c("glass",m*1.118,2.995,2.437,.033,.804,1.261),c("silver",m*1.136,2.987,2.477,.026,.828,.047),c("metal",m*1.084,2.417,1.384,.094,1.989,.638),c("blue",m*1.147,2.418,1.384,.037,1.947,.574),c("glass",m*1.172,2.965,1.384,.023,.819,.453),e("silver",[m*1.178,2.163,1.538],[m*1.178,2.163,1.296],.019),e("black",[m*.799,2.574,3.432],[m*.32,3.124,3.432],.016),e("metal",[m*.194,2.971,3.434],[m*.548,3.349,3.434],.017),e("cream",[m*.805,3.636,2.69],[m*.805,3.712,2.69],.061),e("brass",[m*.805,3.736,2.526],[m*.805,3.736,2.996],.052),e("black",[m*.805,3.736,2.996],[m*.805,3.736,3.081],.093),c("cream",m*.471,1.859,4.209,1.043,.172,.029,0,0,m*.376),c("cream",1.013*m,2.045,3.755,.035,.212,.913);const P=.692*m;e("black",[P,2.146,4.18],[P,2.146,4.288],.138,12),w("silver",P,2.146,4.296,.132,.021),e("lamp",[P,2.146,4.284],[P,2.146,4.303],.113,12),e("black",[P,1.658,4.212],[P,1.658,4.271],.068,10),e("marker",[P,1.658,4.261],[P,1.658,4.274],.049,10),e("marker",[P,2.774,-4.219],[P,2.774,-4.134],.084,10);for(let z=0;z<5;z++){const E=.457-z*.998;c("metal",m*.864,2.588,E,.046,.764,.904),c("black",m*.897,2.588,E,.022,.671,.824),c("red",m*.866,1.632,E,.056,.537,.906);for(let G=0;G<7;G++)c(G===1?"rust":"blue",m*.921,2.319+.091*G,E,.064,.035,.785,0,0,.28*m);c("silver",m*.899,1.823,E,.023,.031,.21)}for(let z=0;z<7;z++){const E=.823-.802*z;e("metal",[1.095*m,1.263,E],[1.095*m,2.105,E],.019),e("rust",[1.095*m,1.27,E],[1.095*m,1.407,E],.047)}e("yellow",[m*1.095,2.105,-4.067],[m*1.095,2.105,.839],.026);for(let z=0;z<4;z++)c("silver",m*1.134,.518+z*.201,1.396,.127,.047,.534);e("yellow",[m*1.185,1.154,1.829],[m*1.185,2.396,1.829],.022),e("rust",[m*.89,.671,-1.051],[m*.89,.671,1.05],.155,10),c("red",0,.856,m*4.206,2.164,.589,.174),c("black",0,.529,m*4.259,1.917,.182,.099),c("black",0,.785,m*4.484,.324,.35,.453),c("rust",0,.782,m*4.669,.42,.29,.129);for(let z=-4;z<=4;z++)c(z%2?"yellow":"black",z*.226,.661,m*4.311,.222,.19,.037,0,0,-.482);for(const z of[-1,1])e("black",[z*.698,.965,m*4.27],[z*.698,.965,m*4.511],.088),e("metal",[z*.698,.965,m*4.506],[z*.698,.965,m*4.57],.15,10),e("rubber",[z*.392,.939,m*4.26],[z*.346,.536,m*4.497],.027),e("brass",[z*.346,.526,m*4.497],[z*.386,.484,m*4.468],.038);const L=m*2.537;c("metal",0,.8,L,1.673,.248,2.286);for(const z of[-1,1]){c("metal",z*.94,.621,L,.145,.232,1.751);for(let E=0;E<4;E++)c("rust",z*.951,.711+E*.063,L,.174,.037,.726-E*.097);c("metal",z*.929,.848,L,.212,.097,.434)}}c("black",0,2.108,4.242,.778,.323,.061);for(const m of[-1,1]){const P=m*.139;for(const L of[1.99,2.225])c("cream",P,L,4.282,.18,.033,.026);c("cream",P+.085,2.107,4.283,.032,.238,.024),m<0?c("cream",P-.085,2.107,4.283,.032,.238,.024):c("cream",P,2.107,4.283,.181,.028,.022)}const U=.397,S=.219+U;for(const m of[-3.319,-1.755,1.755,3.319]){const P=b*3;e("black",[-.718,S,m],[.718,S,m],.087,8);for(const L of[-1,1]){e("black",[.465*L,S,m],[.654*L,S,m],U,16),w("silver",L*.604,S,m,.368,.032,!0),e("rust",[.652*L,S,m],[.745*L,S,m],.148,9);for(let z=0;z<8;z++){const E=z*h/4;e("metal",[L*.691,S+.134*Math.sin(E),m+.134*Math.cos(E)],[L*.691,S+.344*Math.sin(E),m+.344*Math.cos(E)],.033,5)}c("yellow",.716*L,S+.276,m,.022,.094,.062)}d.push({first:P,last:b*3,z:m})}const[[,M]]=nt({parts:s}),A=M.attributes.position,u=M.attributes.normal,r=A.array.slice(),o=u.array.slice();A.setUsage(Re),u.setUsage(Re),M.boundingSphere=new hn(new xe(Vn,1.92,0),5.38);const f=new Me(M,v);f.name="Hẻm Tàu • 03",a.add(f);let i=NaN;function p(m,P){const{z:L}=pa(m);if(i===L)return;const z=(L+33.81)/U,E=Math.cos(z),G=Math.sin(z);for(let D=2;D<d[0].first;D+=3)A.array[D]=r[D]+L;for(const D of d)for(let O=D.first+1;O<D.last;O+=3){const C=r[O]-S,H=r[O+1]-D.z;A.array[O]=S+E*C-G*H,A.array[O+1]=L+D.z+E*H+G*C,u.array[O]=E*o[O]-G*o[O+1],u.array[O+1]=E*o[O+1]+G*o[O]}u.clearUpdateRanges(),u.addUpdateRange(d[0].first,u.array.length-d[0].first),A.needsUpdate=u.needsUpdate=!0,M.boundingSphere.center.z=L,i=L}return p(0),p}const qa={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},wt=.646,ln=.636,tt=(...a)=>new xe(...a),Ge=(a,v,s)=>{const d=Math.min(1,Math.max(0,(s-a)/(v-a)));return d*d*(3-2*d)};function Ha(){const a=[],v=[];let s=0;function d(S,M,A,u,r){S.translate(A,u,r),a.push({g:S,mat:qa[M],gain:1,o:{}}),s+=S.attributes.position.count*3}function h(S,M,A,u,r,o,f){d(new ot(r,o,f),S,M,A,u)}function b(S,M,A,u,r,o,f=!1,i=12){const p=new Ce(r,r,o,i);f&&p.rotateZ(Math.PI/2),d(p,S,M,A,u)}function n(S){const M=s,A=new Le;return S(),v.push({start:M,end:s,m:A}),A}const c=ua.map((S,M)=>{const A=M%2?"orange":"yellow",u=n(()=>{b("iron",0,-.098,0,.179,.188),h(A,0,-.013,0,.284,.184,.213),b("wire",0,0,0,.14,.324,!0,18);for(const p of[-1,1])b("silver",p*.162,0,0,.103,.038,!0)}),r=[wt,ln].map((p,m)=>n(()=>{h(A,0,p/2,0,.144,p,.118),h("iron",0,p*.518,-.067,.099,p*.639,.022),b("wire",-.084,p*.516,.017,.018,p*.839,!1,7),b("silver",.094,p*.509,0,.022,p*.712,!1,7),b("brass",.094,p*.647,0,.028,p*.215);for(const P of[.135,p-.139])h("wire",0,P,0,.218,.03,.129);b("iron",0,p,0,m?.099:.128,.206,!0,16);for(const P of[-1,1])b(A,P*.113,p,0,m?.073:.109,.033,!0),b("silver",P*.133,p,0,.049,.021,!0),b("wire",P*.149,p,0,.022,.013,!0,6)})),o=n(()=>{b("iron",0,-.088,0,.076,.114),b("silver",0,-.143,0,.069,.066),h("wire",0,-.183,0,.234,.064,.143),h("led",0,-.182,.073,.057,.014,.006),h("led",0,-.182,-.073,.057,.014,.006)}),f=[-1,1].map(p=>n(()=>{h("silver",0,-.238,0,.026,.105,.059),h("brass",-p*.01,-.28,0,.02,.023,.059)})),i=n(()=>{h("wire",0,0,0,.138,.025,.133),h("silver",0,.014,0,.103,.006,.092);for(const p of[-1,1])h("brass",0,0,p*.066,.104,.012,.007)});return{cell:S,base:u,links:r,wrist:o,fingers:f,die:i}}),e=[-1,1].map(S=>n(()=>{h("face",0,1.2,0,.104,2.388,.937);for(const M of[-1,1]){h("enamel",M*.052,.626,0,.028,.952,.81),h("wire",M*.052,1.794,0,.031,.744,.805);for(let A=0;A<8;A++)h("iron",M*.075,1.51+A*.082,0,.032,.047,.769);h("chalk",M*.057,1.27,0,.024,.089,.942),h("wire",M*.081,1.269,0,.027,.021,.941);for(let A=0;A<8;A++)h(A%2?"yellow":"wire",M*.057,.12,(A-3.5)*.111,.03,.087,.111);h("brass",M*.087,.911,-S*.337,.038,.332,.039),h("hot",M*.058,2.229,-S*.301,.015,.018,.236)}h("wire",0,1.2,-S*.472,.114,2.395,.022)})),w=n(()=>{for(let S=0;S<5;S++){const M=S*.127;h(S===0?"led":"silver",.532*Math.cos(M),.532*Math.sin(M),0,.034,.048,.049)}}),[[,U]]=nt({parts:a});return U.boundingSphere=new hn(tt(38.16,1.43,29.15),9.87),{g:U,bones:v,arms:c,door:e,halo:w}}function Wa(a,v){const{base:s,links:d,wrist:h,fingers:b,die:n,cell:[c,e,w]}=a,U=Ge(.035,.081,v)-Ge(.532,.58,v),S=Ge(.143,.449,v)-Ge(.641,.951,v),M=Ge(.082,.207,v)-Ge(.385,.509,v)+Ge(.582,.708,v)-Ge(.891,1,v),A=tt(c,1.495,e-.417*w),u=tt(c+1.028*(S-.5),1.419+.316*M,e+.295*w),r=u.clone().sub(A),o=r.length();r.divideScalar(o);const f=tt(r.z,0,-r.x).normalize(),i=tt().crossVectors(r,f),p=(wt*wt-ln*ln+o*o)/(2*o),m=A.clone().addScaledVector(r,p).addScaledVector(i,Math.sqrt(Math.max(0,wt*wt-p*p)));function P(z,E,G){const D=tt().subVectors(G,E).normalize();z.makeBasis(f,D,tt().crossVectors(f,D)).setPosition(E)}s.makeRotationY(Math.atan2(r.x,r.z)).setPosition(A),P(d[0],A,m),P(d[1],m,u),h.makeTranslation(u.x,u.y,u.z);for(let z=0;z<2;z++)b[z].makeTranslation(u.x+(z*2-1)*(.116-.027*U),u.y,u.z);const L=v>.065&&v<.551;n.makeTranslation(L?u.x:c-.514,L?u.y-.297:1.12,u.z)}function _a(a,v){const{g:s,bones:d,arms:h,door:b,halo:n}=Ha(),c=new Me(s,v);c.name="Assembly • two-link arms, transfer halo and secure sliding gate",a.add(c);const{position:e,normal:w}=s.attributes;e.setUsage(Re),w.setUsage(Re);const U=e.array,S=w.array,M=U.slice(),A=S.slice();let u=null,r=0,o=0,f=0,i=!0;function p(m,P={}){var O;const L=u===null?0:Math.min(.12,Math.max(0,m-u));u=m;const z=P.authorized?1:0,E=f;f+=Math.max(-L*1.73,Math.min(L*1.73,z-f));const G=Math.min(1,Math.max(0,P.supply??1));o+=L*G*(P.chips?.364:.214),r+=L*G*(P.upload?3.3:.415);const D=(O=P.body)==null?void 0:O.p;if(!(!i&&D&&(D.x<21||D.z<10||D.z>46))&&!(!i&&!G&&f===E)){i=!1;for(let C=0;C<h.length;C++)Wa(h[C],(o+C*.284)%1);for(let C=0;C<2;C++)b[C].makeTranslation(45.6,0,29+(C*2-1)*(.475+Ge(0,1,f)*.979));n.makeRotationZ(r).setPosition(40.593,1.5,32.592);for(const{start:C,end:H,m:_}of d){const $=_.elements;for(let ee=C;ee<H;ee+=3){const I=M[ee],l=M[ee+1],R=M[ee+2],B=A[ee],q=A[ee+1],Z=A[ee+2];for(let t=0;t<3;t++)U[ee+t]=I*$[t]+l*$[t+4]+R*$[t+8]+$[t+12],S[ee+t]=B*$[t]+q*$[t+4]+Z*$[t+8]}}e.needsUpdate=w.needsUpdate=!0}}return p(0),p}function Xa(a,v,s){const d=[],h=[];function b(M,A,u,r){d.push(...A,...u,...r),h.push(M,M,M)}function n(M,A,u,r){const o=r.map(([i,p])=>[A-u/2,p,i]),f=r.map(([i,p])=>[A+u/2,p,i]);for(let i=0;i<o.length;i++){const p=(i+1)%o.length;b(M,o[i],f[i],f[p]),b(M,o[i],f[p],o[p]),i>0&&p>0&&(b(M,o[0],o[i],o[p]),b(M,f[0],f[p],f[i]))}}for(const M of[-.59,.59])n(0,0,.119,[[M-.225,.13],[M,0],[M+.225,.13],[M+.225,.39],[M,.52],[M-.225,.39]]);n(1,0,.342,[[-.315,.225],[.115,.225],[.746,.54],[.746,.71],[.024,.73]]),n(1,0,.246,[[-.662,.24],[-.326,.37],[-.406,1.022],[-.612,1.022]]),n(2,0,.377,[[-.045,.725],[.237,.714],[.108,1.304],[-.15,1.304]]);for(const M of[-1,1])n(0,M*.173,.102,[[-.153,.259],[.155,.717],[-.236,.573]]),n(2,M*.181,.106,[[-.468,1.007],[-.116,1.03],[-.067,1.306]]);n(3,0,.238,[[-.165,1.304],[.081,1.304],[.115,1.48],[.04,1.603],[-.12,1.603],[-.195,1.49]]),n(4,0,.495,[[.477,.707],[.883,.707],[.883,1.182],[.477,1.182]]);function c(M,A,u,r,o,f){const i=[-r/2,u-o/2,A],p=[r/2,u-o/2,A],m=[r/2,u+o/2,A],P=[-r/2,u+o/2,A];b(M,i,p,m),b(M,m,P,i),b(M,i,P,[-r/2,u,A-f*.106]),b(M,m,p,[r/2,u,A-f*.106])}c(5,-.634,.946,.262,.118,-1),c(6,.765,.613,.252,.098,1);const e=new St;e.setAttribute("position",new qt(d,3)),e.setAttribute("piece",new Zn(h,1)),e.computeVertexNormals();const w=M=>new mt(new Float32Array(s*M),M).setUsage(Re);e.setAttribute("trim",w(2));const U=new Ke({glslVersion:mn,side:Mt,uniforms:v,vertexShader:`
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
   void main(){color=vec4(lit,1.);}`}),S=new vn(e,U,s);return S.name="Skyway · distant",S.count=0,S.frustumCulled=!1,S.instanceColor=w(3),S.instanceMatrix.setUsage(Re),a.add(S),S}function Ya(a){if(a.userData.monitor)return!1;const{x:v,y:s,z:d}=a.position;return s>=8?!0:!(a.matrixWorld.elements[9]>(s<3.2?0:.08)||d>-15&&d<15&&(v>-8&&v<14.1||v>20.1&&v<28.1||v>32&&v<42)||d>15&&d<23&&v>14&&v<20.1&&(s<3.2||d>17)||d>24&&v>28||d>23&&v>-8&&v<13.15&&(d<29||d>39))}function Za(){const a=oa(cn[0],cn[0]).traffic,v=Math.ceil(On),s=On/v;for(const d of[-1,1]){const h=new Float32Array(v+1);for(let b=0;b<v;b++)h[b+1]=h[b]+s/Math.min(d>0?7.38:7.71,aa((b+.5)*s,d));for(const b of a)if(b.dir===d){const n=Math.floor(b.s/s);b.clock=h,b.phase=h[n]+(h[n+1]-h[n])*(b.s/s-n)}}return d=>{for(const h of a){const b=h.clock,n=b[v],c=((h.phase+d*h.dir)%n+n)%n;let e=0,w=v;for(;w-e>1;){const U=e+w>>1;b[U]<=c?e=U:w=U}h.speed=s/(b[w]-b[e]),h.s=s*e+(c-b[e])*h.speed}return a}}function Ka(a,v,s,d){const h={},b={},n={},c=new gn(0,0,0,"YXZ"),e=new Le;let w,U;return(S,M,A,u)=>{if(w&&(w.visible=!1,w.count=0),!A||!u||!Ya(A))return;const r=(S==null?void 0:S.traffic)??(U??(U=Za()))(M);for(const o of r){if(o.visible)continue;const{s:f,dir:i,style:p,speed:m}=o,P=.078*Math.sin(p*13.18)+.032*Math.sin(f*.32);if(Jt(f,i*(ta+P),i,h),!na(u,h.x,h.y+.82,h.z,null))continue;Jt(f+i*.59,0,i,b),Jt(f-i*.59,0,i,n);const L=Math.asin((b.y-n.y)/1.18),z=b.yaw-n.yaw,E=Math.atan2(Math.sin(z),Math.cos(z))/1.18,G=Math.atan(m*m*E/9.81);e.makeRotationFromEuler(c.set(L,h.yaw,G)).setPosition(h.x,h.y,h.z),w??(w=Xa(a,v,s.length));const D=w.count++;w.setMatrixAt(D,e),w.setColorAt(D,s[p]);const O=o.kind==="delivery"?2:o.kind==="scooter"?1:0;w.geometry.attributes.trim.setXY(D,O*3+p%3,d(o,M))}w!=null&&w.count&&(w.visible=!0,w.instanceMatrix.needsUpdate=w.instanceColor.needsUpdate=w.geometry.attributes.trim.needsUpdate=!0)}}const ke=Math.PI,we=(...a)=>new xe(...a);function $a(a,v){const s=new Ke({glslVersion:v.glslVersion,uniforms:v.uniforms,side:v.side,fragmentShader:v.fragmentShader});s.vertexShader=v.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const d=[];function h(I,l){d.push({g:l,mat:xt[I],o:{},gain:1})}function b(I){const l=new Me(nt({parts:d})[0][1],s);return I.add(l),d.length=0,l}const n=(I,l,R,B,q,Z,t,k=0)=>h(I,new ot(q,Z,t).rotateX(k).translate(l,R,B)),c=(I,l,R,B,q,Z,t,k=0)=>h(I,new Ze(1,18,10).scale(q,Z,t).rotateX(k).translate(l,R,B));function e(I,l,R,B,q=10){const Z=we(...R).sub(we(...l)),t=we(...l).lerp(we(...R),.5);h(I,new Ce(B,B,Z.length(),q).applyQuaternion(new dn().setFromUnitVectors(we(0,1,0),Z.normalize())).translate(...t.toArray()))}function w(I,l,R,B,q,Z,t=ke*2){h(I,new zt(q,Z,9,36,t).rotateY(ke/2).translate(l,R,B))}const U=new Me(new Pt(1.02,2.16).rotateX(-ke/2),new Ke({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function S(I){const l=new qe,R=new qe,B=new qe;l.name=I,R.name="frame",B.name="steer",a.add(l),l.add(R),R.add(B),B.position.z=-.59;const q=U.clone();return q.position.y=.012,l.add(q),{root:l,frame:R,steer:B}}function M(I,l){const R=b(I.frame),B=R.clone();I.steer.add(B),R.position.set(0,l,.59),B.position.set(0,l,0),R.name="back",B.name="front",I.back=R,I.front=B}function A(I){const l=I?"paint":"red",R=I?"led":"brass",B=S(En[I][2]),{frame:q,steer:Z}=B;w("rubber",0,0,0,.206,.054),w("metal",0,0,0,.154,.013);for(let t=0;t<36;t++){const k=t*ke/18,N=Math.sin(k),j=Math.cos(k);n("black",0,j*.258,N*.258,.063,.006,.014,k),t%3===0&&e(I?"black":"metal",[0,0,0],[0,j*.154,N*.154],I?.012:.006,6)}e("ash",[-.032,0,0],[.032,0,0],.087,18),e("brass",[-.072,0,0],[.072,0,0],.034);for(const t of[-1,1])w(R,t*.034,0,0,.155,.004);M(B,.26);for(const t of[-1,1])e("black",[t*.075,.27,0],[t*.075,.69,.104],.029),e("metal",[t*.075,.29,0],[t*.075,.425,.034],.031),e("black",[t*.075,.57,.07],[t*.075,.998,.142],.023),e("metal",[0,1,.142],[t*.32,1.01,.166],.017),e("rubber",[t*.202,1.01,.166],[t*.33,1.01,.166],.026),e("metal",[t*.193,1.03,.154],[t*.292,1.18,.074],.008),c("black",t*.29,1.18,.06,.073,.047,.026),c("metal",t*.29,1.18,.074,.064,.039,.017),c("mustard",t*.125,.92,.06,.034,.026,.055);w(l,0,.26,0,.298,.062,ke*.924),c(l,0,.69,.122,.172,.304,.081,.23),c("black",0,.981,.089,.145,.114,.112),c(I?"led":"bulb",0,.986,.007,.101,I?.036:.077,.05),n("metal",0,1.038,.17,.152,.071,.07,-.49),n("led",0,1.052,.199,.128,.042,.007,-.49);for(let t=0;t<6;t++)n("black",-.049+t*.019,1.052,.204,.008,.019,.005,-.49);b(Z),n("black",0,.238,-.058,.394,.089,.653),n(l,0,.326,-.36,.28,.109,.31,.61),c(l,0,.509,.318,.227,.21,.478,-.074),c("black",0,.68,.295,.212,.091,.422,-.063),c("rubber",0,.703,.297,.199,.082,.411,-.064),c("alarm",0,.59,.751,.135,.046,.034),n("ivory",0,.449,.813,.162,.103,.015,-.24);for(let t=0;t<7;t++)n("black",-.066+.022*t,.448,.823,.012,.04,.008,-.24);for(const t of[-1,1]){e("metal",[t*.084,.26,.59],[t*.084,.32,.032],.032),e("metal",[t*.12,.26,.59],[t*.12,.627,.46],.021),e("rebar",[t*.18,.702,.584],[t*.18,.817,.856],.016);for(let k=0;k<8;k++)w("metal",t*.121,.338+k*.022,.57-k*.008,.026,.005),n("black",t*.213,.464,.209+k*.027,.009,.055,.013,-.4);e(R,[t*.219,.551,.115],[t*.219,.566,.451],.008),n("rubber",t*.192,.275,-.11,.088,.018,.267)}for(let t=0;t<5;t++)e("metal",[-.18,.759+t*.014,.76+t*.024],[.18,.759+t*.014,.76+t*.024],.009);if(I){n("midnight",0,.407,.043,.36,.24,.21);for(let t=0;t<4;t++)n("led",0,.421+t*.024,-.066,.096,.011,.007)}else{e("metal",[.148,.211,.185],[.148,.343,.807],.065,16),e("black",[.148,.343,.807],[.148,.352,.845],.044);for(let t=0;t<6;t++)n("metal",0,.317+.023*t,.06,.306,.013,.191)}return b(q),B}function u(){const I=S("Skyway · Xe đạp điện"),{frame:l,steer:R}=I;w("rubber",0,0,0,.294,.033),w("metal",0,0,0,.263,.012),e("midnight",[-.048,0,0],[.048,0,0],.074,20),e("metal",[-.079,0,0],[.079,0,0],.018),w("metal",-.058,0,0,.094,.009);for(let t=0;t<8;t++){const k=t*.25*ke,N=Math.cos(k),j=Math.sin(k);e("ash",[-.058,.063*N,.063*j],[-.058,.092*N,.092*j],.007,5),e("black",[-.068,.094*N,.094*j],[-.065,.094*N,.094*j],.004,5)}for(let t=0;t<32;t++){const k=t*ke/16;n("black",t%2?.013:-.013,.322*Math.cos(k),.322*Math.sin(k),.018,.006,.012,k)}for(const t of[-1,1]){w("cream",t*.029,0,0,.28,.003),w("brass",t*.046,0,0,.064,.005);for(let k=0;k<12;k++){const N=(k*2+(t+1)/2)*ke/12,j=N+(k%2?-.44:.44);e("metal",[t*.033,.067*Math.cos(j),.067*Math.sin(j)],[0,.26*Math.cos(N),.26*Math.sin(N)],.0022,4)}n("mustard",0,t*.218,0,.014,.023,.068)}M(I,.327);for(const t of[-1,1]){e("mustard",[t*.064,.327,0],[t*.054,.71,.055],.017),e("metal",[t*.054,.71,.055],[0,.755,.074],.016),e("black",[0,.795,.078],[t*.099,.778,.002],.009,6),e("metal",[0,.985,.119],[t*.218,1.023,.166],.014),e("rubber",[t*.206,1.023,.166],[t*.334,1.023,.166],.021),e("brass",[t*.33,1.023,.166],[t*.338,1.023,.166],.022),e("metal",[t*.186,1.023,.159],[t*.278,1.008,.111],.006);const k=new yt([[t*.195,1.018,.147],[t*.12,.972,.042],[t*.071,.823,.064],[t*.063,.454,.026]].map(N=>we(...N)));h("rubber",new kt(k,9,.004,4)),e("rebar",[t*.064,.327,0],[t*.086,.741,-.122],.007,6);for(const N of[-.245,.002])e("black",[t*.151,.742,N],[t*.151,.95,N],.007,6)}e("black",[0,.713,.055],[0,.986,.119],.022),n("midnight",-.058,.416,.025,.035,.052,.061,-.23),n("brass",-.079,.424,.026,.008,.029,.039,-.23),e("metal",[-.059,.418,.042],[-.059,.451,.025],.011,6);for(const t of[-1,1]){for(let k=0;k<5;k++){const N=t*(.222+k*.022);e("black",[N,1.023,.166],[N+t*.005,1.023,.166],.022,8)}n("midnight",t*.203,1.028,.163,.042,.047,.049),n(t===1?"red":"green",t*.203,1.039,.189,.026,.014,.007)}w("paint",0,.327,0,.344,.013,ke),n("paint",0,.74,-.121,.313,.022,.257);for(const t of[.78,.83,.88,.945])for(const k of[-1,1])n("metal",k*.151,t,-.121,.008,.008,.25),n(t===.945?"mustard":"metal",0,t,-.121+k*.124,.31,.009,.009);for(let t=-3;t<=3;t++){n("metal",t*.04,.843,-.245,.004,.205,.004);for(const k of[-1,1])n("metal",k*.151,.843,-.121+.031*t,.004,.205,.004)}e("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),e("led",[0,.765,-.265],[0,.765,-.271],.038,16),n("black",0,1.015,.111,.118,.074,.033,-.64),n("glass",0,1.026,.125,.108,.065,.005,-.64);for(let t=0;t<5;t++)n(t===4?"ash":"led",t*.019-.038,1.038,.124,.013,.019,.005,-.64);b(R),n("ember",.047,0,0,.094,.006,.006,-.64),I.gauge=b(R),I.gauge.name="Én · speed",I.gauge.position.set(-.047,1.012,.139),e("black",[0,0,0],[.074,0,.007],.007,8),e("metal",[.054,0,.005],[.081,0,.011],.008,8);const B=b(R);I.levers=[B,B.clone()],R.add(I.levers[1]),I.levers.forEach((t,k)=>{t.scale.x=k?1:-1,t.position.set((k?1:-1)*.271,1.009,.113)}),w("paint",0,.327,.59,.344,.013,ke);for(const t of[-1,1]){e("midnight",[t*.064,.327,.59],[t*.051,.306,0],.016),e("paint",[t*.065,.327,.59],[t*.035,.713,.126],.013),e("metal",[t*.026,.669,.101],[t*.086,.704,.328],.009),e("metal",[t*.065,.327,.59],[t*.086,.704,.76],.008),e("metal",[t*.086,.704,.76],[t*.086,.704,.311],.009),e("black",[t*.047,.702,.751],[t*.047,.67,.809],.009,6),n("navy",t*.132,.561,.62,.122,.262,.311,-.112),n("mustard",t*.132,.657,.61,.131,.085,.318,-.112),e("rubber",[t*.133,.686,.44],[t*.133,.686,.78],.027),e("mustard",[t*.133,.686,.774],[t*.133,.686,.784],.019),n("midnight",t*.132,.46,.624,.126,.05,.314,-.112),n("ivory",t*.132,.491,.786,.09,.024,.006,-.112);for(const k of[.515,.694])n("black",t*.2,.62,k,.012,.155,.024,-.112),n("brass",t*.207,.572,k+.005,.006,.03,.032)}for(let t=0;t<6;t++)n("metal",0,.702,.324+t*.088,.19,.012,.022);n("black",0,.67,.808,.177,.052,.034),n("alarm",0,.671,.828,.132,.027,.008),e("metal",[0,.306,0],[0,.863,.151],.02),e("paint",[0,.306,0],[0,.724,.113],.032),e("metal",[-.088,.307,0],[.087,.307,0],.042,12),n("midnight",-.058,.403,.55,.035,.051,.057,.27),n("brass",-.079,.413,.552,.008,.027,.036,.27),e("metal",[-.058,.402,.545],[-.064,.358,.554],.011,6),h("rubber",new kt(new yt([we(-.069,.411,.548),we(-.054,.53,.347),we(-.034,.723,.094),we(-.033,.796,-.46)]),12,.005,5)),h("red",new kt(new yt([we(.041,.429,-.078),we(.035,.351,.078),we(.051,.353,.505),we(.06,.327,.59)]),12,.005,5)),e("mustard",[0,.69,.104],[0,.731,.115],.034),c("black",0,.849,.158,.083,.032,.1),c("rubber",0,.873,.186,.091,.025,.099),c("rubber",0,.875,.074,.045,.022,.102,-.054),e("paint",[0,.306,0],[0,.728,-.52],.048,12),e("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),e("paint",[0,.697,-.533],[0,.869,-.494],.037),e("cream",[0,.743,-.523],[0,.785,-.513],.038),e("midnight",[0,.485,.051],[0,.821,-.505],.019),n("black",0,.559,-.224,.121,.087,.378,.682),n("navy",0,.573,-.213,.124,.069,.326,.682),n("rust",0,.452,-.091,.132,.092,.031,.682),n("cream",0,.645,-.317,.124,.074,.032,.682),e("metal",[-.064,.571,-.217],[-.073,.571,-.217],.018,8),e("brass",[-.073,.571,-.217],[-.075,.571,-.217],.009,8),e("black",[-.066,.303,.093],[-.084,.303,.093],.024,8),e("metal",[-.082,.303,.093],[-.082,.322,.377],.008,6),n("rubber",-.082,.322,.387,.024,.029,.05);for(const t of[-1,1]){n("metal",t*.063,.641,-.289,.008,.053,.022,.682);for(let k=0;k<4;k++)n("led",t*.064,.52+k*.012,-.15-k*.015,.005,.015,.009,.682)}w("black",.081,.327,.59,.043,.008);for(const t of[-1,1])e("rubber",[.081,.306+t*.097,0],[.081,.327+t*.043,.59],.005,6);b(l),n("alarm",0,0,0,.16,.043,.012),I.stop=b(l),I.stop.name="Én · brake lamp",I.stop.position.set(0,.669,.833),w("black",.081,0,0,.097,.009);for(let t=0;t<5;t++){const k=t*ke*.4;e("metal",[.081,0,0],[.081,.097*Math.cos(k),.097*Math.sin(k)],.009,6)}e("metal",[-.117,0,0],[.117,0,0],.027);for(const t of[-1,1])e("black",[t*.102,0,0],[t*.102,t*.167,0],.012),e("metal",[t*.102,t*.167,0],[t*.148,t*.167,0],.009);I.crank=b(l),I.crank.name="crank",I.crank.position.y=.306,n("rubber",0,0,0,.092,.024,.074),n("mustard",0,0,.038,.062,.012,.004);const q=b(I.crank),Z=q.clone();return q.position.set(.148,.167,0),Z.position.set(-.148,-.167,0),I.crank.add(Z),I.pedals=[Z,q],I}function r(I){const l=I.root.clone();l.name="Skyway · Xe máy điện",a.add(l);const R=l.getObjectByName("frame");n("midnight",0,.863,.701,.371,.159,.264),n("mustard",0,.944,.701,.382,.036,.275),n("rubber",0,.921,.702,.38,.012,.273),n("metal",0,.905,.845,.061,.047,.009),n("alarm",0,.828,.835,.254,.018,.005);for(const B of[-1,1]){n("cream",B*.191,.864,.701,.008,.027,.216),c("mustard",B*.2,.504,.328,.031,.096,.232,-.06);for(const q of[.267,.313])n("ivory",B*.231,.509,q,.004,.092,.022,.54);n("led",B*.231,.473,.41,.006,.013,.122)}return b(R),{root:l,frame:R,steer:l.getObjectByName("steer"),back:l.getObjectByName("back"),front:l.getObjectByName("front")}}function o(){const I=new qe;I.name="Skyway · carriage bank",a.add(I),n("black",0,-.091,0,1.17,.154,2.14),n("metal",0,-.012,0,2*Je.halfWidth-.006,.024,2*Je.halfLength-.006);for(const y of[-1,1]){n("mustard",y*.554,-.041,0,.084,.09,2.18),n("mustard",0,-.041,y*1.052,1.024,.09,.076),n("rubber",y*.332,.002,0,.279,.004,1.968),n("black",y*.114,.002,0,.017,.004,1.955),n("metal",y*.489,-.121,0,.145,.133,2.032);for(const T of[-.82,0,.82])n("ember",y*.557,.006,T,.03,.005,.251),n("ember",y*.5975,-.046,T,.005,.021,.254);for(let T=-5;T<=5;T++)n("ash",y*.332,.005,T*.183,.235,.003,.021);for(const T of[-.929,.929])e("brass",[y*.558,.003,T],[y*.558,.008,T],.018,6)}e("midnight",[0,-.244,0],[0,-.163,0],.312,12),e("brass",[0,-.249,0],[0,-.211,0],.269,12);const l=b(I),R=cn.map(y=>{const T=y.id?l.clone():l;return T.name="Skyway · berth "+y.number,y.id&&I.add(T),T.position.set(y.deckX,y.y-Je.drop,y.deckZ),T.rotation.y=y.yaw,T}),B=new qe;I.add(B),B.visible=!1;const q=5;for(let y=0;y<q;y++){const T=y/q,F=(y+1)/q,te=.194-.021*y;e(y?"metal":"midnight",[0,T,0],[0,F,0],te,10),e("rust",[0,F-.008,0],[0,F-.002,0],te+.028,10),e("brass",[0,F-.002,0],[0,F,0],te+.024,10)}const Z=b(B);Z.name="Skyway · ram",e("metal",[0,0,0],[0,1,0],.098,8),e("mustard",[0,0,0],[0,.52,0],.135,8),e("black",[0,.44,0],[0,.471,0],.14,8);const t=b(B);t.name="Skyway · transfer arm";const k=we(0,1,0),N=we(0,0,0);for(const y of[-1,1]){for(const T of[-.81,.81])e("black",[.54*y,0,T],[.54*y,.394,T],.028,7),e("metal",[.54*y,.388,T],[.54*y,.793,T],.018,7),e("mustard",[.54*y,.35,T],[.54*y,.412,T],.032,7);e("mustard",[.54*y,.793,-.83],[.54*y,.793,.83],.027,8),e("black",[.54*y,.793,-.368],[.54*y,.793,.368],.029,8),e("metal",[.54*y,.38,-.81],[.54*y,.38,.81],.016,6);for(const T of[-.74,.74])n("ember",y*.54,.814,T,.042,.019,.081)}const j=b(B);j.name="Skyway · interlocks";let g=null;function x(y){const T=R[y.id];T.position.set(y.deckX,y.y-Je.drop,y.deckZ),T.rotation.y=y.yaw}return y=>{const T=y!=null&&y.lift?y.station:null;if(g&&g!==T&&x(g),B.visible=!!T,g=T,!T)return;const F=R[T.id],te=ra(T);F.position.set(y.x,y.y,y.z),F.rotation.y=y.yaw;const ae=Math.max(0,y.y-te);Z.visible=ae>.613,Z.position.set(T.x,te,T.z),Z.scale.y=Math.max(.001,ae-.61),t.visible=ae>.225,t.position.set(T.x,y.y-.61,T.z),N.set(y.x-T.x,.401,y.z-T.z),t.scale.y=N.length(),t.quaternion.setFromUnitVectors(k,N.normalize());const re=Math.max(0,Math.min(1,ae/.54,(T.y-Je.drop-y.y)/.54));j.visible=re>.012,j.scale.y=Math.max(.001,re*re*(3-2*re)),j.position.copy(F.position),j.rotation.y=y.yaw}}function f(I,l){var j;const{root:R,frame:B,steer:q,back:Z,front:t,crank:k,pedals:N}=I;if(R.visible=!0,R.position.set(l.x,l.y,l.z),R.rotation.set(l.grade||0,l.yaw,0,"YXZ"),B.rotation.z=l.lean,q.rotation.y=l.bar,Z.rotation.x=t.rotation.x=l.spin,k){k.rotation.x=l.crank,N[0].rotation.x=N[1].rotation.x=-l.crank;const g=E(l,((j=v.uniforms.time)==null?void 0:j.value)??0);I.gauge.scale.x=Math.max(.02,Math.min(1,l.speed/9)),I.levers[0].rotation.y=.4*g,I.levers[1].rotation.y=-.4*g,I.stop.visible=g>.2&&l.phase!=="mount"}}const i=En.map((I,l)=>A(l));function p(I,l){function R(t,k,N=!1){const j=d.length;k();for(let g=j;g<d.length;g++)d[g].o.joint=4+t+(N?3:0)}function B(t){n("metal",0,.823,.655,t,.042,.36);for(const k of[-1,1])e("metal",[k*.133,.67,.68],[k*.175,.821,.763],.014,4)}function q(t,k,N,j,g,x,y,T=0){h(t,(l?new Ze(1,7,4):new Vo(1,0)).scale(g,x,y).rotateZ(T).translate(k,N,j))}function Z(t,k){if(n(t,0,k,.654,.516,.172,.342),n(t,0,k+.087,.654,.542,.026,.365),!!l){n("midnight",0,k+.008,.828,.471,.083,.007);for(let N=-4;N<=4;N++)n(t,.053*N,k+.008,.833,.022,.094,.007);for(const N of[-1,1])n("black",N*.259,k+.019,.654,.005,.045,.117)}}I==="motorbike"?(R(0,()=>{B(.521),e("tarp",[-.292,.938,.634],[.292,.938,.634],.105,l?10:6);for(const t of[-1,1])n("navy",t*.225,.644,.575,.149,.333,.359,-.067),n("mustard",t*.225,.739,.571,.165,.127,.362,-.067),n("chalk",t*.225,.595,.763,.109,.023,.008,-.067),e("black",[t*.162,.938,.634],[t*.19,.938,.634],.11,l?10:6),l&&(e("midnight",[t*.292,.938,.634],[t*.297,.938,.634],.065,8),n("rubber",t*.176,.876,.746,.026,.143,.012),n("brass",t*.176,.873,.755,.035,.028,.01),n("black",t*.225,.725,.761,.03,.167,.015,-.067),n("metal",t*.225,.699,.77,.041,.034,.01))}),R(1,()=>{B(.484),n("cardboard",0,.96,.653,.504,.231,.367),n("cardboard",.014,1.16,.644,.413,.168,.344),n("cream",0,.962,.839,.069,.222,.005),n("cream",.014,1.158,.819,.061,.16,.005),n("cream",.014,1.246,.644,.061,.005,.342);for(const t of[-1,1])if(e("red",[t*.211,.815,.846],[t*.143,1.248,.821],.01,4),n("red",t*.143,1.248,.644,.018,.012,.358),l){e("red",[t*.211,.815,.459],[t*.143,1.248,.465],.01,4),n("ivory",t*.253,.964,.632,.006,.089,.148);for(const k of[-1,1])n("black",t*.258,.965+k*.017,.624,.004,.012,.109)}})):I==="scooter"?(R(0,()=>{B(.534),Z("red",.93);for(const t of[-1,1])n("linen",t*.187,.935,.842,.018,.238,.012),q("plant",t*.114,1.089,.659,.145,.124,.165),q("leaves",t*.226,1.114,.661,.084,.186,.062,-t*.67);for(let t=0;t<(l?9:5);t++){const k=t*2.4,N=Math.cos(k)*(.09+.117*(t%2)),j=.643+Math.sin(k)*.129,g=1.214+.051*Math.sin(k*.6)-.053*(t%2);q(t%3?"yellow":"orange",N,g,j,.083,.074,.084),l&&e("green",[.83*N,1.032,j],[N,g,j],.009,4)}}),R(1,()=>{n("black",0,.641,-.692,.343,.015,.258),q("fabric",0,.749,-.705,.172,.128,.125),q("leaves",-.096,.841,-.728,.085,.126,.061,.35),q("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const t of[-1,1])e("metal",[t*.079,.598,-.528],[t*.146,.643,-.744],.009,4),n("brass",t*.169,.714,-.811,.01,.156,.011),n("brass",t*.169,.79,-.688,.01,.012,.259);if(n("brass",0,.79,-.814,.341,.016,.012),l){for(let t=-3;t<=3;t++)n("metal",t*.044,.714,-.811,.005,.152,.006);for(const t of[.684,.738])n("metal",0,t,-.814,.342,.007,.006)}},!0)):(R(0,()=>{B(.549);for(const t of[-1,1]){const k=t*.132;if(e("tarp",[k,.844,.668],[k,1.144,.668],.127,l?10:6),q("tarp",k,1.142,.668,.131,.097,.131),e("tarp",[k,1.211,.668],[k,1.27,.668],.046,6),e("ivory",[k,1.264,.668],[k,1.294,.668],.052,6),l){for(const N of[.875,1.086])e("bluePaint",[k,N,.668],[k,N+.018,.668],.131,10);n("black",t*.266,.988,.664,.013,.044,.238),n("metal",t*.265,.906,.775,.018,.191,.016)}}n("black",0,.988,.793,.54,.044,.017),n("cream",0,.99,.806,.123,.062,.01)}),R(1,()=>{B(.542),Z("green",.93),Z("green",1.116),n("tarp",0,1.232,.655,.548,.061,.369);for(const t of[-1,1])n("mustard",t*.156,1.04,.847,.019,.454,.012),n("mustard",t*.156,1.269,.654,.019,.011,.393),l&&n("metal",t*.156,1.113,.856,.033,.042,.011)}),R(2,()=>{B(.43),n("paint",0,.994,.694,.457,.309,.352),n("black",0,1.144,.694,.464,.018,.364),n("chalk",0,1.162,.694,.469,.024,.366),n("chalk",0,1.038,.874,.452,.051,.009);for(const t of[-1,1])n("chalk",.23*t,1.038,.694,.009,.051,.356),m(.164*t,.927,.874,.074,.043,.011),l&&(n("black",.147*t,.996,.881,.019,.311,.008),n("metal",.147*t,1.078,.887,.04,.042,.009),n("rubber",.147*t,1.176,.694,.019,.009,.37))}))}function m(...I){n("alarm",...I),d[d.length-1].o.stop=!0}function P(I,l){var at;const R=I==="motorbike",B=l?10:6,q=(W,fe,Pe,We,Qe,ue,je,Oe=0)=>h(W,new Ze(1,B,l?6:4).scale(Qe,ue,je).rotateX(Oe).translate(fe,Pe,We)),Z=(W,fe,Pe,We,Qe,ue=ke*2)=>h(W,new zt(We,Qe,l?6:4,l?20:12,ue).rotateY(ke/2).translate(0,fe,Pe)),t=W=>{if(Z("rubber",.26,W,.206,.054),l){Z("metal",.26,W,.15,.013),n("mustard",0,.378,W,.027,.036,.023);for(let fe=0;fe<6;fe++){const Pe=fe*ke/3;e("metal",[0,.26,W],[0,.26+.15*Math.cos(Pe),W+.15*Math.sin(Pe)],.012,4)}}e("black",[-.06,.26,W],[.06,.26,W],l?.085:.161,B),l&&e("brass",[-.086,.26,W],[.086,.26,W],.03,8)};t(.59);const k=d.length;t(-.59);const N=d.length;Z("paint",.26,-.59,.298,R?.021:.046,ke);for(const W of[-1,1])e(R?"brass":"metal",[W*.079,.26,-.59],[W*.065,.94,-.45],.024,6),e("rubber",[0,.991,-.448],[W*.33,1.01,-.424],.022,6),l&&(e("metal",[W*.079,.26,-.59],[W*.074,.448,-.55],.03,6),e("metal",[W*.19,1.013,-.434],[W*.297,1.163,-.52],.008,4),q("black",W*.297,1.163,-.523,.066,.045,.021),q("metal",W*.297,1.163,-.509,.059,.036,.012),e("black",[W*.069,.921,-.485],[W*.154,.919,-.53],.013,4),q("ember",W*.155,.919,-.54,.029,.024,.036));if(R)e("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),e("midnight",[0,.94,-.425],[0,.94,-.612],.116,B),e("metal",[0,.94,-.611],[0,.94,-.641],.119,l?16:10),e("bulb",[0,.94,-.642],[0,.94,-.65],.093,l?16:10),l&&n("black",0,.94,-.651,.19,.01,.005);else if(q("paint",0,.684,-.472,.173,.312,.089,.243),q("paint",0,.956,-.517,.177,.104,.11),n("black",0,.944,-.602,.275,.095,.065),n("led",0,.95,-.638,.237,.048,.014),l){n("metal",0,.948,-.651,.024,.066,.014);for(const W of[-1,1])n("chalk",W*.066,.697,-.556,.028,.196,.012,.24)}const j=d.length;q("rubber",0,.706,.311,.188,.079,.414,-.071),n("black",0,.633,.588,.319,.094,.29),n("alarm",0,.616,.748,.178,.046,.051),m(0,.658,.739,.287,.019,.026);for(const W of[-1,1])e("metal",[W*.084,.26,.59],[W*.078,.326,.006],.032,6),e("black",[W*.092,.26,.59],[W*.118,.624,.408],.024,6),l&&(e("metal",[W*.094,.29,.575],[W*.109,.513,.463],.032,6),n("rubber",W*.198,.261,-.085,.095,.03,.137),q("ember",W*.144,.601,.719,.027,.022,.036));if(R){q("paint",0,.684,-.197,.162,.139,.266,-.211),q("paint",0,.554,.264,.154,.134,.291,-.092),n("black",0,.431,-.066,.22,.224,.27),e("metal",[.13,.211,.171],[.13,.383,.801],.065,B);for(const W of[-1,1])e("black",[W*.073,.315,-.196],[W*.063,.798,-.444],.023,6),e("black",[W*.117,.292,-.162],[W*.141,.651,.331],.021,6),l&&(e("metal",[W*.107,.358,-.117],[W*.197,.26,-.085],.016,5),e("chalk",[W*.152,.711,-.289],[W*.162,.693,-.191],.012,5),e("chalk",[W*.162,.693,-.191],[W*.14,.672,-.064],.012,5),e("metal",[W*.149,.677,.45],[W*.14,.788,.687],.011,5));if(l){e("metal",[0,.799,-.227],[0,.835,-.227],.041,10),e("black",[.13,.375,.779],[.13,.39,.817],.043,10),e("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),e("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let W=0;W<5;W++)n("metal",0,.384+.027*W,-.086,.272,.011,.249)}}else if(n("black",0,.238,-.058,.394,.083,.65),n("paint",0,.365,-.309,.265,.137,.345,.91),q("paint",0,.487,.278,.224,.207,.471,-.109),n("midnight",0,.41,.06,.339,.238,.202),l)for(const W of[-1,1]){e("chalk",[W*.218,.521,.19],[W*.225,.509,.313],.012,5);for(let fe=0;fe<4;fe++)n("black",W*.22,.465,.263+fe*.026,.009,.049,.009,-.47)}if(l){n("black",0,.552,.693,.111,.109,.031,-.21),n("ivory",0,.512,.721,.149,.096,.021,-.21);for(let W=-2;W<=2;W++)n("black",.023*W,.512,.731,.012,.039,.008,-.21)}p(I,l);let g=0,x=0;for(const{g:W}of d)g+=W.attributes.position.count,x+=((at=W.index)==null?void 0:at.count)??W.attributes.position.count;const y=new St,T=new Uint16Array(x),F=new Oo(g*3,3),te=new An(g*4,4,!0),ae=new Zn(g*4,4),re=new An(g*4,4),ye=new an,He=W=>Math.round(Math.sqrt(W)*255);let $e=0,be=0;for(let W=0;W<d.length;W++){const{mat:fe,g:Pe,o:We}=d[W],Qe=fe===xt.paint?-2:fe===xt.chalk?-3:-1,ue=We.joint??(W<k?1:W<N?2:W<j?3:0),{position:je,normal:Oe}=Pe.attributes;ye.set("#"+fe[1]);const rt=He(ye.r),it=He(ye.g),Ht=He(ye.b),Wt=Math.round((fe[2]||0)*100),_t=We.stop?6:fe[3]||0;for(let he=0;he<je.count;he++){const Ee=$e+he;F.setXYZ(Ee,je.getX(he),je.getY(he),je.getZ(he)),te.setXYZ(Ee,Oe.getX(he),Oe.getY(he),Oe.getZ(he)),ae.setXYZW(Ee,rt,it,Ht,fe[0]),re.setXYZW(Ee,Qe,ue,Wt,_t)}if(Pe.index)for(const he of Pe.index.array)T[be++]=$e+he;else for(let he=0;he<je.count;he++)T[be++]=$e+he;$e+=je.count}return y.setAttribute("position",F),y.setAttribute("normal",te),y.setAttribute("tint",ae),y.setAttribute("params",re),y.setIndex(new Eo(T,1)),d.length=0,y}const L=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5"].map(I=>new an("#"+I)),z=new WeakMap;function E(I,l){let R=z.get(I);R||(R={time:l,speed:I.speed,until:-1},z.set(I,R));const B=l-R.time;return B<0||B>.25?R.until=-1:B>0&&R.speed-I.speed>1.1*B&&(R.until=l+.21),R.time=l,R.speed=I.speed,I.speed<.16?1:Math.max(0,Math.min(1,(R.until-l)/.09))}function G(){const l=[Object.create(null),Object.create(null)],R=[],B=new Ke({glslVersion:v.glslVersion,uniforms:v.uniforms,side:v.side,vertexShader:`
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
    ${v.fragmentShader}
    #undef main
    void main(){
     if(props.w<.5){bodySurface();return;}
     float facing=max(0.,dot(normalize(wn),normalize(cameraPosition-wp)));
     float intensity=props.w<2.5?3.+9.*facing*facing:props.w==4.?3.6:2.4;
     color=vec4(pigments.rgb*intensity,1.);
    }`});function q(x,y,T){const F=new vn(y,T,32);return F.name=x,F.count=0,F.visible=!1,F.instanceMatrix.setUsage(Re),F.frustumCulled=!1,a.add(F),F}const Z=U.material.clone();Z.vertexShader=Z.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const t=q("Skyway · contacts",U.geometry,Z);function k(x,y){const T=l[+y];if(T[x.kind])return T[x.kind];const F=x.kind+(y?".near":".far"),te=q("Skyway · "+F,P(x.kind,y),B),ae=re=>new mt(new Float32Array(re*32),re).setUsage(Re);return te.geometry.setAttribute("drive",ae(4)),te.geometry.setAttribute("payload",new mt(new Uint8Array(32),1).setUsage(Re)),te.instanceColor=ae(3),R.push(te),T[x.kind]=te,te}const N=new Le,j=new gn(0,0,0,"YXZ");function g(x){x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0,x.geometry.attributes.drive.needsUpdate=!0,x.geometry.attributes.payload.needsUpdate=!0))}return x=>{var T;const y=((T=v.uniforms.time)==null?void 0:T.value)??0;t.count=0;for(const F of R)F.count=0;if(x){for(const F of x.traffic)if(F.visible){const te=(x.x-F.x)**2+(x.y-F.y)**2+(x.z-F.z)**2,ae=k(F,te<169),re=ae.count++;N.makeRotationFromEuler(j.set(F.grade,F.yaw,F.lean)).setPosition(F.x,F.y,F.z),ae.setMatrixAt(re,N),ae.setColorAt(re,L[F.style]),ae.geometry.attributes.drive.setXYZW(re,Math.cos(F.spin),Math.sin(F.spin),Math.sin(F.bar),E(F,y)),ae.geometry.attributes.payload.setX(re,F.style%3),N.makeRotationFromEuler(j.set(F.grade,F.yaw,0)).setPosition(F.x,F.y+.012,F.z),t.setMatrixAt(t.count++,N)}}g(t);for(const F of R)g(F)}}let D,O,C,H;const _=o(),$=Ka(a,v.uniforms,L,E);function ee(I,l,R){if((I==null?void 0:I.phase)==="dismount"){if((H==null?void 0:H.station)!==I.station){const{station:g,x,y,z:T,yaw:F,dir:te,pedal:ae,spin:re,crank:ye}=I;H={station:g,x,y,z:T,yaw:F,dir:te,pedal:ae,spin:re,crank:ye,lean:0,bar:0,speed:0,phase:"up",clock:0,lift:!0}}return H.time=R,H.ready=R+1,I}if(I||!l||!H||R<H.time)return H=null,I;const B=H.station,q=Math.cos(B.dockYaw),Z=Math.sin(B.dockYaw),t=l.x-B.x,k=l.z-B.z,N=Math.abs(t*q-k*Z),j=Math.abs(t*Z+k*q);return H.y<l.y+1.8&&N<.35&&j<1||(H.clock||R>=H.ready&&(N>Je.halfWidth+.25||j>Je.halfLength+.25))&&(ia(H,Math.min(.1,R-H.time)),!H.lift)?(H=null,null):(H.time=R,H)}return(I,l=0,R,B)=>{var k,N;const q=(k=I==null?void 0:I.bike)!=null&&k.sky?I.bike:null,Z=(N=I==null?void 0:I.fleet)==null?void 0:N.bikes;if(Z)for(let j=0;j<i.length;j++)Z[j]===q?i[j].root.visible=!1:f(i[j],Z[j]);D&&(D.root.visible=!1),O&&(O.root.visible=!1);const t=ee(q,I==null?void 0:I.p,l);_(t),q!=null&&q.traffic?(C??(C=G()))(q):C==null||C(null),$(q,l,R,B),t&&f(t.pedal?D??(D=u()):O??(O=r(i[1])),t)}}function Qa(a,v){const s=[];function d(h,b,n,c,e,w=!1){const U=[],S=new xe(h,b,n);function M(p,m="17242a",P=.36,L=0){p.rotateY(c),p.translate(h,b,n),U.push({g:p,mat:[L?10:P>.4?11:12,m,P,L],gain:1,o:{}})}const A=(p,m,P,L,z,E,G,D,O)=>M(new ot(p,m,P).translate(L,z,E),G,D,O),u=w?.26:.3;e===4&&A(.17,1.02,.16,0,-.51,0,"657974",.71),A(u,.033,.19,0,.018,0),A(u-.025,.006,.17,0,.037,0,"95a8a6",.8),A(u*.63,.006,.002,0,.018,.096,"80fff9",0,3);for(let p=0;p<6;p++)A(.009,.008,.01,-u*.4+p*.022,.042,.07,p%2?"25222a":"d47b3a");const r=da(e),o=e===0?.154:e===5?.255:e===1?.19:.118;A(.025,o,.024,0,o/2,-.052,"b38957",.75),A(.085,.025,.085,0,o,-.026);for(const p of r.children){const m=p.geometry,P=p.material;P.name==="steel"&&m.attributes.position.count>27e3||(e===0&&m.rotateX(.5),e===5&&m.rotateZ(Math.PI),m.translate(0,o,0),M(m,P.color.getHexString(),P.metalness,P.emissiveIntensity>1?2:0),P.dispose())}if(w){const p=[[0,.051,.014],[-.1,.042,.114],[-.08,.018,.159],[.1,.018,.185],[.21,.016,.134],[.19,.06,.048],[.11,.116,.006]];M(new kt(new yt(p.map(m=>new xe(...m))),31,.006,7),"eb7731")}const[[,f]]=nt({parts:U}),i=new Me(f,v);i.name="Display "+e,a.add(i),s.push([i,S])}return d(24.365,.775,6.47,.28,0,!0),d(26.981,1.287,21.144,-Math.PI/2,5),d(26.971,1.287,22.74,-Math.PI/2,1),d(41.305,1.023,30.942,Math.PI,4),d(24.887,1.105,41.075,Math.PI,3),h=>{for(const[b,n]of s)b.visible=n.distanceToSquared(h)<83}}const Bn=`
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
`;function oo(a){return a.minFilter=a.magFilter=bn,a.generateMipmaps=!1,a.needsUpdate=!0,{value:a}}const Ja="./",er="?b=134fa267e88a";async function jt(a,v="auto"){const s=await fetch(Ja+a+er,{priority:v});if(!s.ok)throw Error(a+" HTTP "+s.status);return s}function wn(a){if(a.version!==1||!Number.isInteger(a.size)||a.size<1||a.grid.length!==3||!a.grid.every(v=>Number.isInteger(v)&&v>0)||!(a.step>0))throw Error("Wrong GI format")}async function fn(a){const v=await(await jt(a+"bake.json")).json();wn(v);const[s,d,h]=await Promise.all(["lit","shed","sh"].map(async b=>new Uint8Array(await(await jt(a+b+".bin")).arrayBuffer())));return{meta:v,lit:s,off:d,volume:h}}async function tr(a,v){if(!globalThis.DecompressionStream)return fn(a);try{const d=(await jt("fast/"+v+".pack")).body.pipeThrough(new DecompressionStream("gzip")),h=new Uint8Array(await new Response(d).arrayBuffer()),b=h.indexOf(10);if(b<1||b>4096)throw Error("Missing bake header");const n=JSON.parse(new TextDecoder().decode(h.subarray(0,b)));wn(n);const c=b+1,e=n.size*n.size*4;if(h.length!==c+e*2+n.grid.reduce((w,U)=>w*U,24))throw Error("Invalid bake length");return{meta:n,lit:h.subarray(c,c+e),off:h.subarray(c+e,c+e*2),volume:h.subarray(c+e*2)}}catch(s){return console.warn("Retrying from original lightmaps.",s.message),fn(a)}}function ao(a,v){const[s,d,h]=a.grid;if(v.length!==s*d*h*24)throw Error("Wrong probe count");const b=s*d*4,n=new Uint8Array(b),c=new Uint8Array(h*6),e=w=>w%6*h+Math.floor(w/6);for(let w=0;w<c.length;w++){if(c[w]||e(w)===w)continue;n.set(v.subarray(w*b,(w+1)*b));let U=w;for(;;){const S=e(U);if(c[U]=1,S===w)break;v.copyWithin(U*b,S*b,(S+1)*b),U=S}v.set(n,U*b)}return oo(new Do(v,s,d*6,h))}function nr({meta:a,lit:v,off:s,volume:d}){const{size:h}=a;if(v.length!==h*h*4||s.length!==v.length)throw Error("Wrong lightmap size");const b=n=>oo(new Kn(n,h,h,Fo,$n));return{fcLightmapLit:b(v),fcLightmapShed:b(s),fcProbeVolume:ao(a,d),fcProbeOrigin:{value:new xe(...a.origin)},fcProbeSize:{value:new xe(...a.grid)},fcProbeStep:{value:a.step}}}function or(){let v=(d=>d.replace(/fc[A-Z]\w*/g,h=>"d"+h).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(Bn)+Bn.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const s={};for(const d of["","d"])for(const h of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])s[d+"fc"+h]={value:null};return{glsl:v,uniforms:s}}async function ro(a=!1,v=()=>{}){const s=await Promise.all(["day","night"].map(async(b,n)=>{const c=n?"gi/night/":"gi/",e=await(a?fn(c):tr(c,b)),w=nr(e);return v(b),{path:c,meta:e.meta,uniforms:w}})),d={...s[0].uniforms,...Object.fromEntries(Object.entries(s[1].uniforms).map(([b,n])=>["d"+b,n]))};async function h(b){const n=s[b],c=n.meta;if(a||c.step<=.625)return;const e=await(await jt(n.path+"bake.json","low")).json();if(wn(e),e.step>=c.step||e.origin.join()!==c.origin.join()||e.grid.some((M,A)=>(M-1)*e.step!==(c.grid[A]-1)*c.step))return;const w=await(await jt(n.path+"sh.bin","low")).arrayBuffer(),U=ao(e,new Uint8Array(w));return{prefix:b?"d":"",t:U.value,meta:e}}return{uniforms:d,meta:s[0].meta,refine:h}}function un(a,v,s){const d=new Bo(a,v,v,s);return d.wrapS=d.wrapT=Go,d.magFilter=bn,d.minFilter=Qn,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,{value:d}}function ar(a,v,s,d,h,b,n,c){const e=d-1,w=d*4,U=h*d/(510*b);let S=n*w;for(let M=n;M<c;M++){const A=M*w,u=(M-1&e)*w,r=(M+1&e)*w;for(let o=0;o<d;o++){const f=o*4+1,i=A+f,p=a[i];v[S++]=2*a[i-1]-p,v[S++]=2*a[i+1]-p,v[S++]=p;const m=(a[A+(o-1&e)*4+1]-a[A+(o+1&e)*4+1])*U,P=(a[u+f]-a[r+f])*U,L=127.5/Math.sqrt(1+m*m+P*P);s[S]=128+m*L,v[S++]=Math.trunc(128+P*L)}}}async function io(a){if(typeof createImageBitmap!="function")return a;const v=await fetch(a);if(!v.ok)throw Error("Unable to load "+a);return v.blob()}async function so(a){if(typeof a!="string")return createImageBitmap(a);const v=new Image;return v.src=a,await v.decode(),v}function co(a){a.close?a.close():a.removeAttribute("src")}async function pn(a=()=>{}){const v=document.createElement("canvas");try{const h=["alb","nrm","arh"],b=await Promise.all(h.map(w=>io("./fast/"+w+".webp"))),n=new Uint8Array(13*512*512*4),c=new Uint8Array(n.length);v.width=v.height=512;const e=v.getContext("2d",{willReadFrequently:!0});for(const[w,U]of h.entries()){const S=await so(b[w]);try{if(S.width!==2048||S.height!==2048)throw Error("Material sheet size");for(let M=0;M<13;M++){e.drawImage(S,M%4*512,(M>>2)*512,512,512,0,0,512,512);const A=e.getImageData(0,0,512,512).data,u=M*512*512*4;if(w===1)for(let r=0;r<A.length;r+=4)n[u+r+3]=A[r],c[u+r+3]=A[r+1];else rr(w===0?n:c,A,u)}}finally{co(S)}a(U)}return{albedo:un(n,512,13),packedMap:un(c,512,13)}}catch(s){console.warn("Retrying with separate materials.",s.message);const d=await xn(512);for(const h of["alb","nrm","arh"])a(h);return d}finally{v.width=v.height=0}}function rr(a,v,s){for(let d=0;d<v.length;d+=4)a[s+d]=v[d],a[s+d+1]=v[d+1],a[s+d+2]=v[d+2]}const Gn=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);async function xn(a,v,s){const d=await(await fetch("./textures/sets.json")).json(),h=!!(v&&(s!=null&&s.copyTextureToTexture)),b=document.createElement("canvas");b.width=b.height=a;const n=b.getContext("2d",{willReadFrequently:!0});async function c(r){const o=await so(await io(r));try{if(a===2048&&(o.width!==a||o.height!==a))throw Error("Invalid Ultra resolution: "+r);return n.drawImage(o,0,0,a,a),n.getImageData(0,0,a,a).data}finally{co(o)}}const e=h?new Kn(null,a,a):null,w=new xe,U=d.length,S=a*a*4,M=()=>un(h?null:new Uint8Array(S*U),a,U),A={packedMap:M(),albedo:M()};async function u(r,o,f){if(!h){r.image.data.set(o,f*S);return}await v(),e.image.data=Gn(o),r.generateMipmaps=f===U-1,s.copyTextureToTexture(e,r,null,w.set(0,0,f)),e.image.data=null}try{if(h)for(const{value:f}of Object.values(A))f.source.dataReady=!1,await v(f);const r=a===2048,o=r?new Uint8ClampedArray(S):null;for(const[f,[i,,,p,m]]of d.entries()){const P=(r?"./hi/":"./textures/")+i+"-",L=r?["alb","relief"]:["alb","arh","nrm"],z=await Promise.allSettled(L.map(O=>c(P+O+".webp"))),E=z.find(O=>O.status==="rejected");if(E)throw E.reason;const G=Gn(z[0].value),D=z[1].value;if(r){let O=performance.now();for(let C=0;C<a;C+=128)ar(D,o,G,a,p,m,C,C+128),h&&performance.now()-O>5&&(await v(),O=performance.now())}else{const O=z[2].value;for(let C=0;C<S;C+=4)G[C+3]=O[C],D[C+3]=O[C+1]}await u(A.packedMap.value,r?o:D,f),await u(A.albedo.value,G,f)}if(v&&!h)for(const{value:f}of Object.values(A))await v(f);return A}catch(r){for(const{value:o}of Object.values(A))o.dispose();throw r}finally{e&&(e.image.data=null,e.dispose()),b.width=b.height=0}}const on=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
`,ir=`in vec2 vUv;out vec4 color;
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
`,sr=`// Powered glass, its spill and the image in standing water share one drive.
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
`,cr=`in vec2 vUv;uniform sampler2D src;out vec4 outC;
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
`,lr=`in vec2 vUv;out vec4 color;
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
`,Y=a=>({value:a}),Be=(...a)=>new xe(...a),gt=(a=1,v=1,s=!1,d=!1)=>new sn(a,v,{depthBuffer:s,depthTexture:s?new Jn(a,v,eo):null,type:_o,generateMipmaps:d,minFilter:d?Qn:bn}),fr="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Se=(a,v,s=fr,d={})=>new Ke({glslVersion:mn,vertexShader:s,fragmentShader:v,uniforms:a,depthWrite:!1,depthTest:!1,...d});function ur(a,v){return Promise.all([ro(a.capture,v),a.capture?xn([512,1024,2048][a.tier]):pn(v)]).catch(s=>({error:s}))}async function Mr(a,v,s,d=ur(s),h=()=>{},b=async()=>{}){const n=new Zo({canvas:a,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!n.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const c=new In(64,1,.039,155),e=new Et,w=new Et,U=new Un(-1,1,1,-1,0,1),S=new Un(-22.7,22.7,17.025,-17.025,.1,83),M={format:Wo,type:Ho};function A(){if(s.capture)return!1;const V=n.getContext(),X=new sn(4,4,{...M,depthBuffer:!1});try{return n.setRenderTarget(X),V.checkFramebufferStatus(V.FRAMEBUFFER)===V.FRAMEBUFFER_COMPLETE}finally{n.setRenderTarget(null),X.dispose()}}const u=A();function r(V,X){const K=gt(1,1,V,X);return u&&Object.assign(K.texture,M),K}const o=r(!0,!1),f=r(!0,!0),i=new sn(1,1,{format:qo,type:$n,depthTexture:new Jn(1,1,eo)}),p=gt(),m=r(!1,!0),P=gt(64,64,!1,!0);let L=gt(),z=gt(),E=new Le,G=!0,D=0,O=!0;const C=or(),H={albedo:Y(null),packedMap:Y(null)};let _=Be(...Io).normalize(),$=new Le,ee=new Le,I=new Le;const l={roadLight:Y(null),feed:Y(new Ft(1,1)),cupSwing:Y(0),...C.uniforms,...H,rain:Y(0),shower:Y(0),rotor:Y(0),night:Y(0),supply:Y(1),time:Y(0),shed:Y(0),heat:Y(0),wet:Y(.78),flicker:Y(1),quality:Y(s.tier),lamp:Y(0),fog:Y(1),eye:Y(c.position),front:Y(Be()),sun:Y(_),sunlight:Y(Be(10.6,7.27,4.02)),shadow:Y(i.depthTexture),lightMatrix:Y($),lampBounds:Y(null),practical:Y([]),power:Y([]),lights:Y(0),splash:Y(0),mirror:Y(null),reflectOn:Y(0),reflectedView:Y(I),clipInv:Y(ee),size:Y(new Ft),zBuffer:Y(o.depthTexture),src:Y(o.texture),vol:Y(p.texture),meter:Y(null),bloom:Y(m.texture),ev:Y(0),previous:Y(E),t:Y(0),speed:Y(0),shutterMix:Y(0),focus:Y(6),edge:Y(1),roll:Y(0),hdr:Y(0),flare:Y(0),sunUV:Y(new Ft)},R=Ma(n.capabilities.maxFragmentUniforms),B=on+`
`+(R?"#define NEON_STRIPS "+R+`
`:"")+sr+`
`,q=B+C.glsl+`
`;Object.assign(l,{signCount:Y(0),signCenter:Y(null),signPanel:Y(null),signPower:Y(null)});const Z=Se(l,q+qn+Wn,Hn,{depthWrite:!0,depthTest:!0,side:Mt}),t=Se(l,`#define SHARD
`+q+qn+Wn,Hn,{transparent:!0,side:Mt,depthTest:!0,forceSinglePass:!0}),k=new Me(new Ze(128,32,16),Se(l,`in vec3 ray;uniform float night;uniform vec3 sun,sunlight;out vec4 color;void main(){
 vec3 v=normalize(ray);float c=dot(v,sun);float horizon=exp(-6.*abs(v.y));
 vec3 sky=mix(vec3(.57,1.12,1.93),vec3(3.95,3.03,2.17),horizon);
 // Same source extinction as the surfaces, haze and flare.
 vec3 disk=sunlight*(.15/(1.014-c)+63.*smoothstep(.999982,.999992,c))/10.6;
 color=vec4(mix(sky,vec3(.013,.022,.062)*(1.+horizon),night)+disk,1.);}`,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:Xo,depthTest:!0}));k.renderOrder=4,e.add(k);let N=194;const j=()=>(N=Math.imul(1664525,N)+1013904223>>>0)/4294967296,g=new St,x=[];for(let V=0;V<5900;V++)x.push(j()*21-7.8,j()*8,j()*29-14.5);g.setAttribute("position",new qt(x,3));const y=new Yn(g,Se(l,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",on.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:rn}));e.add(y);const T=Se({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:Mt,colorWrite:!1}),F=Se(l,q+ir),te=new Me(new Pt(2,2),F);te.frustumCulled=!1,w.add(te);function ae(V,X){te.material=V,n.setRenderTarget(X),n.render(w,U)}const re=Se({src:l.src},cr),ye=Se({src:l.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),He=Se({avg:Y(P.texture),old:Y(null),dt:Y(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),$e=Se(l,on+lr),be=new In,at=new Cn(Be(0,1,0),-.009),W=l.size.value,fe=new Et;for(const V of[Z,t,F,re,ye,He,T])fe.add(new Me(te.geometry,V));const Pe=new Et;Pe.add(new Me(te.geometry,$e)),n.setRenderTarget(o);const We=n.compileAsync(fe,U);n.setRenderTarget(null);const Qe=n.compileAsync(Pe,U),ue=typeof v=="function"?await v():v,je=ya(ue.events);l.roadLight.value=je.data;const Oe=Sa(e,l,ue.events),rt=Na(ue),it=za(ue.labels,R);l.signCenter.value=it.centers,l.signPanel.value=it.panels,l.signPower.value=it.watts,l.practical.value=rt.positions,l.power.value=rt.power,l.lampBounds.value=rt.bounds,l.lights.value=ue.lights.length;const Ht=Da(e,Z),Wt=Ga(e,Z),_t=_a(e,Z);function he(V){for(const X of[V.index,...Object.values(V.attributes)])X.onUpload(function(){this.array=null})}function Ee(V){var X;return!s.capture&&((X=V==null?void 0:V.image)!=null&&X.data)&&(V.onUpdate=K=>{K.image.data=null}),V}const st=[];for(let[V,X]of ue.draws??nt(ue)){ue.draws&&he(X);let K=new Me(X,V==="glass"?t:Z);K.name=V,K.frustumCulled=!!ue.draws,K.renderOrder=V==="glass"?2:V==="out"?1:0,e.add(K),st.push(K)}ue.parts.length=0,h("mesh"),await b();const Xt=Oa(e,l,Se,j,B);let Ne,Ve=null;const Yt=new qe;async function lo(V){let X=performance.now();Ve=new qe,e.add(Ve),Ve.add(Yt),Ne=Ra(V,s);for(let[K,ie,le,ce,pe=0,ve=0,Lt=0]of ue.labels){performance.now()-X>25&&(await b(),X=performance.now());const Rt=to(K)?-1:K.startsWith("nine-")?1.48:/^(skyway-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(K)?2.2:0,Ot=Se({...l,luminous:Y(Rt),print:Y(null)},q+`uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;flat in vec3 origin;out vec4 c;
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
   }`,"out vec3 wp,wn;flat out vec3 origin;out vec2 tc;void main(){origin=modelMatrix[3].xyz;wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let Xe=new Me(new Pt(le,ce),Ot);Xe.position.set(...ie),Xe.rotation.set(Lt,pe,ve),Xe.renderOrder=1,(ie[1]+ce*.5<7?Yt:Ve).add(Xe),Ne.bind(Xe,K,ie[1]>3.2)}h("print"),await yn()}let fo;function yn(){return fo??(fo=uo())}async function uo(){const V=await d;if(d=null,V.error)throw V.error;const[X,K]=V;kn(X,K),await Ao,h("gpu"),await b()}function kn(V,X){for(const[K,ie]of Object.entries({...V.uniforms,...X}))l[K].value=Ee(ie.value);C.refine=V.refine,C.meta=V.meta}let _e=0,ct=s.capture?s.tier:0,Nt=!1,Tt=0,lt=!1;const Zt=new Set;function po(V){if(s.capture||!C.refine||Zt.has(V))return;Zt.add(V);const X=Fe;C.refine(V).then(K=>{if(!K||X!==Fe)return;const{prefix:ie,t:le,meta:ce}=K,pe=l[ie+"fcProbeVolume"];pe.value.dispose(),pe.value=Ee(le),l[ie+"fcProbeSize"].value.set(...ce.grid),l[ie+"fcProbeStep"].value=ce.step}).catch(K=>{console.warn("Using compact lighting.",K.message)})}function mo(){s.capture||!s.body||(s.tier&&po(s.night>=.5?1:0),ct!==s.tier&&!lt&&Kt(s.tier).catch(V=>{V.name!=="AbortError"&&(console.warn("Keeping current materials.",V.message),s.tier=ct,ft())}))}async function Kt(V,X=!1){const K=++_e;lt=!0;try{await ho(V,K,Fe,X)}finally{K===_e&&(lt=!1)}}async function ho(V,X,K,ie){if(ut)throw Error("Restoring graphics");if(V===ct){!ie&&s.tier!==V&&(s.tier=V,ft());return}const le=()=>{if(K!==Fe||X!==_e)throw new DOMException("Detail selection changed","AbortError")},ce=async ve=>{le(),ve&&n.initTexture(Ee(ve)),await b(),le()},pe=V===0?await pn():await xn([512,1024,2048][V],ce,n);if(K!==Fe||X!==_e){Object.values(pe).forEach(ve=>ve.value.dispose());return}for(const ve of Object.keys(pe))l[ve].value.dispose(),l[ve].value=Ee(pe[ve].value);ct=V,!ie&&s.tier!==V&&(s.tier=V,ft())}const Mn=ja(),vo=la();let At=1,It=!1;function ft(V=!1){V!==!0&&(Mn.reset(),At=1);const X=Math.max(1,a.clientWidth),K=Math.max(1,a.clientHeight),[ie,le]=sa(X,K,devicePixelRatio,s.tier,At,s.capture,s.adaptive);W.set(ie,le),c.aspect=X/K,c.fov=Yo.radToDeg(2*Math.atan(1.196/Math.max(1.12,c.aspect))),c.updateProjectionMatrix(),(a.width!==ie||a.height!==le)&&n.setSize(ie,le,!1),o.setSize(ie,le);const ce=[.33,.485,.705][s.tier],pe=s.capture?ce:[.32,.43,.54][s.tier];f.setSize(Math.ceil(ie*ce),Math.ceil(le*ce)),p.setSize(Math.ceil(ie*pe),Math.ceil(le*pe)),m.setSize(Math.ceil(ie/3),Math.ceil(le/3));const ve=s.capture?4096:[2048,3072,4096][s.tier];i.setSize(ve,ve*.75),V?l.reflectOn.value=0:(O=!0,G=!0)}const go=Qa(e,Z);Fa(e,l);const zn=ma(e,l,q,!!ue.draws&&!s.capture),Ut=e.getObjectByName("Shift workers"),bo=$a(Ut,Z),wo=xa(Ut,Z);function xo(){Ut.visible=Xt.group.visible=!1;const V=It?Be(-45,6,36):Be(7,4,0);S.position.copy(V).addScaledVector(_,40),S.lookAt(V),S.updateMatrixWorld(),$.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),Oe.visible=y.visible=k.visible=!1,Ve&&(Ve.visible=!1),e.overrideMaterial=T,st.forEach(X=>X.visible=X.name!=="glass"),n.setRenderTarget(i),n.render(e,S),e.overrideMaterial=null,st.forEach(X=>X.visible=!0),Oe.visible=y.visible=k.visible=!0,Ve&&(Ve.visible=!0),O=!1,Xt.group.visible=!0}const Ct=new Ln,yo=new Ln,ko=new Le,Mo=Be();function Pn(V,X){var ie,le;const K=X?yo.setFromProjectionMatrix(I):Ct;Oe.visible=!X&&V.position.y>5.5,Yt.visible=V.position.y<15||l.front.value.y<-.54||!((le=(ie=s.body)==null?void 0:ie.bike)!=null&&le.sky);for(const ce of st){const pe=ce.geometry.boundingBox;ce.visible=!(X&&(ce.name==="glass"||ce.name==="detail"))&&!(ce.name==="detail"&&pe&&V.position.y>16&&pe.max.y<5)&&(!ue.draws||!pe||(pe.max.x>-30||V.position.x<-17||pe.min.z<26||V.position.y>7)&&K.intersectsBox(pe))}}const $t=Be(),zo=Be(),Po=new Cn,De=new Gt,Sn=new Gt;function So(){be.copy(c),be.position.y=-2*at.constant-c.position.y,c.getWorldDirection($t),$t.y*=-1,be.up.set(0,1,0).applyQuaternion(c.quaternion),be.up.y*=-1,be.lookAt(zo.copy(be.position).add($t)),be.updateMatrixWorld();const V=Po.copy(at).applyMatrix4(be.matrixWorldInverse);De.set(V.normal.x,V.normal.y,V.normal.z,V.constant);const X=be.projectionMatrix.elements;Sn.set((Math.sign(De.x)+X[8])/X[0],(Math.sign(De.y)+X[9])/X[5],-1,(1+X[10])/X[14]),De.multiplyScalar(2/De.dot(Sn)),X[2]=De.x,X[6]=De.y,X[10]=De.z+1,X[14]=De.w,I.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),l.mirror.value=null,l.reflectOn.value=0,y.visible=!1,Pn(be,!0),n.setRenderTarget(f),n.render(e,be),y.visible=!0,l.mirror.value=f.texture,l.reflectOn.value=1}let Fe=0,ut=!1;ue.draws&&(a.addEventListener("webglcontextlost",V=>{V.preventDefault(),Fe++,ut=!0,_e++,lt=!1,clearTimeout(Tt)}),a.addEventListener("webglcontextrestored",async()=>{const V=Fe;try{const[X,K,ie]=await Promise.all([Uo(b,203909,!0),ro(!1),pn()]);if(V!==Fe)return;X.draws.forEach(([,le],ce)=>{he(le),st[ce].geometry=le}),zn.restore(),ue.draws=X.draws,kn(K,ie),ct=_e=0,Zt.clear(),G=O=!0,ut=!1}catch(X){if(V!==Fe)return;console.error("Graphics recovery failed",X);const K=document.getElementById("fail");K&&(K.hidden=!1,K.textContent="Graphics unavailable. Reload to reconnect.")}}));function jo(){if(!ut){Nt=!0,_e++,lt=!1,clearTimeout(Tt),ct>0&&(Tt=setTimeout(()=>{Nt&&!ut&&Kt(0,!0).catch(V=>{V.name!=="AbortError"&&console.warn("Could not park materials.",V.message)})},3e3)),l.mirror.value=null,l.reflectOn.value=0,Ne==null||Ne.trim(!0);for(const V of[o,f,i,p,m,P,L,z])V.dispose();G=O=!0}}function No(V,X,K){var Xe,Qt,jn,Nn,Tn;if(ut)return;Nt&&(Nt=!1,clearTimeout(Tt),_e++,lt=!1),D>=3&&mo();const ie=Mn.step(s.pacingDt??X,!s.capture&&!!s.adaptive);ie!==At&&(At=ie,ft(!0));const le=c.position.x<(It?-22:-24)&&c.position.z>23;le!==It&&(It=le,O=!0);const ce=l.feed.value,pe=G?1:1-Math.exp(-X*9);ce.x+=((((Xe=K.served)==null?void 0:Xe.B)===!1?.035:1)-ce.x)*pe,ce.y+=((((Qt=K.served)==null?void 0:Qt.C)===!1?.025:1)-ce.y)*pe,rt.update(c.position,K,X,G),je.update((jn=s.body)==null?void 0:jn.bike),l.signCount.value=Ve?it.update(c.position,s.tier):0,go(c.position),c.updateMatrixWorld(),c.getWorldDirection(l.front.value),ee.multiplyMatrices(c.matrixWorld,c.projectionMatrixInverse),G&&E.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),l.night.value=s.night??0,l.supply.value=s.supply??1,Ne==null||Ne.begin(D,V,{state:K,copies:s.copies,licensed:s.licensed,posted:s.posted,cargo:s.cargo,lease:s.lease,exportMW:s.exportMW,arrayMW:s.arrayMW,punk:s.punk,net:s.net,rack:l.supply.value,night:l.night.value,fab:s.fab||{},supply:l.supply.value}),l.rain.value=s.rain||0,l.shower.value=+!!s.shower,Xt.update(),l.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-l.night.value)*(1-.83*(s.cloud||0))),l.rotor.value=vo.step(l.supply.value,X),l.shutterMix.value=G?0:ca(X),l.time.value=l.t.value=V,l.heat.value=Math.max(0,(K.temp-90)/60),l.shed.value+=((s.dark??K.dark)-l.shed.value)*(G?1:1-Math.exp(-X*2.4)),l.flicker.value=.981+.017*Math.sin(47*V)-.25*Math.pow(.5+.5*Math.sin(16.32*V),23)*l.shed.value,l.lamp.value=s.lamp&&!c.userData.monitor?1:0,l.wet.value=Math.min(1,s.wet*(1-.985*(s.summer||0))+l.rain.value),l.ev.value=s.ev+(c.userData.monitorEV||0)+.17*(s.summer||0),l.fog.value=s.fog+.71*l.rain.value,l.quality.value=s.tier,l.speed.value=s.motion??.5,l.focus.value=s.focus||6,l.edge.value=s.lens?1:0,l.splash.value=Math.max(0,1-Math.abs(V%23-8)*.5);const ve=s.sunset||0;Math.abs(_.y-(.41-ve*.115)/Math.hypot(.84,.41-ve*.115,.32))>.0018&&(_.set(-.84,.41-ve*.115,-.32).normalize(),O=!0),Wt(V),_t(V,s),Ht((Nn=s.body)==null?void 0:Nn.doors)&&(O=!0),O&&xo(),Ut.visible=!0,Ct.setFromProjectionMatrix(ko.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),bo(s.body,V,c,Ct.planes);const Lt=s.reflect&&l.wet.value>.015&&c.position.y>=0&&c.position.y<5.6&&!(c.position.z>15&&c.position.y>3.2),Rt=Lt&&(G||!l.reflectOn.value||D%no(s.tier)===0);zn(s.body??null,!!s.third||!!c.userData.monitor,V,l.night.value,s.capture?null:Ct.planes,Rt?-at.constant:null),wo((Tn=s.body)==null?void 0:Tn.daily);const Ot=Mo.copy(c.position).addScaledVector(_,50).project(c);l.sunUV.value.set(.5+.5*Ot.x,.5+.5*Ot.y),l.flare.value=c.position.x<7.8&&l.front.value.dot(_)>.48?.087*l.sunlight.value.x/10.6:0,!s.reflect&&l.mirror.value&&(l.mirror.value=null,l.reflectOn.value=0,f.dispose()),Rt?So():Lt||(l.reflectOn.value=0),Pn(c,!1),n.setRenderTarget(o),n.render(e,c),ae(F,p),ae(re,m),ae(ye,P),He.uniforms.old.value=L.texture,He.uniforms.dt.value=G?12:X,ae(He,z),l.meter.value=z.texture,[z,L]=[L,z],ae($e,null),Ne==null||Ne.trim(),E.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),G=!1,D++}ft(),n.setRenderTarget(o);const To=n.compileAsync(e,c);n.setRenderTarget(null);const Ao=Promise.all([To,We,Qe]);return s.capture&&await yn(),await b(),{cam:c,renderer:n,render:No,resize:ft,quality:Kt,park:jo,get gi(){return C.meta},addDecals:lo,uniforms:l,resetMeter(){G=!0},triangles:st.reduce((V,X)=>V+X.geometry.index.count/3,0)}}export{Mr as engine,ur as preload};
