import{batches as Qe,recipes as ht,SUN as Po,generateStaged as jo}from"./build-Cl7M5CnN.js";import{an as we,c7 as So,g as Ct,c8 as We,c9 as gt,ca as Ue,bC as Je,av as bt,C as $t,cb as an,cc as rn,cd as sn,V as be,a as Lt,ce as Dn,cf as lt,ak as Xe,bO as cn,cg as Gn,S as To,ch as $e,al as wt,ci as Vt,cj as Hn,bs as Qt,ck as Ao,cl as Re,cm as ln,D as vt,cn as fn,M as Ce,bE as un,co as qn,cp as No,cq as Pn,am as Io,cr as Uo,b_ as Co,cs as Wn,i as Ro,U as Xn,a3 as pn,bw as Lo,a1 as Vo,L as Yn,P as jn,ct as Nt,bJ as Sn,b as Jt,n as _n,aE as Eo,m as Zn,af as Tn,F as An,ax as Oo,aD as Fo,H as Bo,B as Do,c6 as Go}from"./geometry-iZZpXL4n.js";import{W as Ho}from"./webgl--ffDDW16.js";import{l as qo,c as Wo,f as Xo,p as Yo,t as _o,a as Xt,b as Zo,d as Ko,e as $o,s as Nn,g as Qo,h as In,i as Un,v as Jo,j as ea,r as ta}from"./index-e65uq0FM.js";import{t as na,c as oa}from"./club-BX9W04Ld.js";import{r as Cn,a as aa}from"./rail-COzuhD88.js";import{equipment as ra}from"./wearables-KsRmS2HF.js";import{h as ia}from"./humans-1_wQRhPd.js";import"./reserve-BVmFV2zS.js";import"./BufferGeometryUtils-CMFkwlbe.js";import"./library-Byh5U_mj.js";const{sin:ae,cos:fe,PI:Ze}=Math,Yt=Ze*2,it=(...o)=>new be(...o),Rn={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},sa=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function ca(o,h){const r=o*(.0026+.0157*h);return[-.232*h-.029*r,.09*h-.996*r,-.091*h+.089*r]}function la(o,h){const r=[];function l(t,m,a=1){r.push({name:t,mat:Rn[t]||ht[t],gain:a,g:m,o:{}})}function f(t,m,a,c,d,k,R,P=0,H=1){l(t,new We(1,14,9).scale(d,k,R).rotateZ(P).translate(m,a,c),H)}function b(t,m,a,c,d){l(t,new Ue(a,c,d,32).translate(0,m,0))}function n(t,m,a,c,d=c){const k=it(...m),R=it(...a),P=R.clone().sub(k),H=k.add(R).multiplyScalar(.5),q=new Ue(d,c,P.length(),8);q.applyQuaternion(new sn().setFromUnitVectors(it(0,1,0),P.normalize())),l(t,q.translate(H.x,H.y,H.z))}function i(t,m,a,c=11){const d=new an(m.map(k=>it(...k)));l(t,new rn(d,c,a,5))}function e(t,m,a,c){l(t,new gt(a,c,6,36).rotateX(Ze/2).translate(0,m,0))}const{form:z,id:L}=h,T=z==="broth",y=z==="bread",w=L==="bun"||L==="rieu";if(o==="bowl"){l("porcelain",new So(sa.map(t=>new Ct(...t)),40),1.32),e("jade",.039,.109,.0032),e("rim",.05,.112,.0021),e("jade",-.045,.052,.0035);for(let t=0;t<22;t++){const m=t*Yt/22;for(const a of[-1,1]){const c=new We(1,6,4).scale(.004,.014,.0015);c.rotateZ(.5*a).rotateX(.31).translate(.0055*a,.016,.104).rotateY(m),l(t%3?"jade":"rim",c)}}if(b(T?w?"chilli":"soup":"milk",.024,.101,.096,.014),T)for(let t=0;t<19;t++){const m=[];for(let a=0;a<=10;a++){const c=.04+.017*ae(a*.85+t*.49),d=a*.57+t*.78;m.push([fe(d)*c+.011*fe(t),.032+.005*ae(a+t),ae(d)*c+.019*ae(t)])}i("milk",m,.002,24)}else{for(let t=0;t<80;t++){const m=t*2.399,a=.081*Math.sqrt(t/80);f(L==="xoi"&&t%3?"yellow":"milk",ae(m)*a,.034+.009*fe(a*14),a*fe(m),.009,.004,.005,ae(t))}L!=="xoi"&&(f("porcelain",.038,.046,-.014,.047,.009,.049),f("yellow",.04,.053,-.017,.02,.013,.019))}if(L==="pho"||L==="bun"){for(let t=0;t<5;t++){const m=t*.453-.36,a=t*2.71,c=(P,H,q)=>{const G=.0045*ae(P*190+a)+.0019*fe(q*307+a);return it(P,.038+.0015*t+H+G+q*.32,.064+q).applyAxisAngle(it(0,1,0),m-1.38)},d=new We(1,16,8).scale(.026,.0035,.013),k=d.attributes.position;for(let P=0;P<k.count;P++){const H=c(k.getX(P),k.getY(P),k.getZ(P));k.setXYZ(P,H.x,H.y,H.z)}d.computeVertexNormals(),l("brisket",d,.94+.09*(t%3));const R=[];for(let P=-6;P<=6;P++){const H=P/7;R.push(c(.026*H,.0013,.012*Math.sqrt(1-H*H)).toArray())}i("marrow",R,.00128,12)}for(let t=0;t<5;t++){const m=t*2.39;l("onion",new gt(.0055,.00115,5,14).rotateX(1.31+.39*fe(m)).rotateZ(.19*ae(m)).translate(.04*fe(m),.041+.002*ae(m),.04*ae(m)))}for(let t=0;t<3;t++)l(t===1?"herb":"basil",new We(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(t*.84-.78).translate(.04,.04,-.029))}else for(let t=0;t<6;t++){const m=t*.43-.28;f(L==="ca"?"cut":L==="rieu"?"shrimp":L==="meal"||L==="xoi"?"mustard":"pork",-.049*fe(m),.046,.06*ae(m),.02,.007,.015,t*.52,1.23)}for(let t=0;t<26;t++){const m=t*13.21,a=.053+.03*ae(t*4.33);f(t%7===0?"red":t%2?"cuke":"herb",a*fe(m),(T?.038:.054)+.004*ae(t*3.7),a*ae(m),.003,.002,t%3?.005:.011,t*1.76)}if(T)for(let t=0;t<9;t++){const m=t*.31;f("chilli",fe(m)*.082,.032,ae(m)*.082,.005,.001,.005)}}else if(o==="sticks"){const t=T?2:1;for(let m=0;m<t;m++){const a=T?2*m-1:0,c=P=>ca(a,P),d=c(0),k=c(.831),R=c(1);n(T?"cardboard":"metal",d,k,.0022,T?.0042:.006),n(T?"maroon":"brass",k,R,.0042,.0047),T&&n("rim",k,c(.867),.0046)}T||f("metal",-.004,-.003,0,.027,.004,.017,-.29)}else if(o==="mouthful"){if(T)for(let t=0;t<6;t++){const m=.0035*(t-2.5),a=t%2?1:-1,c=-.074-.012*t;i("milk",[[m,-.013,.011],[m,.002,.001],[m,-.009,-.008],[m+a*.005,-.033,-.004+t*.001],[m+.008*fe(t),c*.69,-.014+.003*t],[m+.012*ae(t*5),c,-.012+.004*t]],.00174,20)}else f("milk",0,.005,0,.017,.007,.013),f(L==="tam"?"pork":"yellow",0,.013,0,.009,.005,.007);f("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(o==="cup"){b("mug",-.033,.044,.033,.087),e("rim",-.074,.032,.002),e("ivory",.009,.044,.0024);for(let t=0;t<26;t++){const m=t*Yt/26;n("jade",[.033*ae(m),-.066,.033*fe(m)],[.044*ae(m),.009,.044*fe(m)],.0012)}e("metal",.075,.047,.002),l("jade",new Ue(.047,.044,.065,36,1,!0).translate(0,.042,0)),e("ivory",.02,.045,.0015);for(let t=0;t<4;t++){const m=t*Ze/2;n("metal",[.043*ae(m),.01,.043*fe(m)],[.047*ae(m),.075,.047*fe(m)],.001)}i("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(o==="liquid"){b(L==="lime"?"cuke":L,.035,.046,.043,.066),L==="coffee"&&e("cut",.063,.044,.002);for(let t=0;t<6;t++){const m=t*Yt/6;l("ice",new Je(.018,.017,.019).rotateZ(.51*t).rotateX(m).translate(.026*fe(m),.069,.026*ae(m)))}L==="lime"&&f("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(o==="wrap"){if(y){f("crust",0,.014,-.109,.042,.027,.116,0,1.48),f("crust",0,-.023,-.107,.041,.018,.112,0,1.18),f("cut",0,-.011,-.108,.044,.007,.11);for(let a=0;a<5;a++){const c=-.021-.036*a;f("pork",.002,-.006,c,.044,.008,.021,.06*a),f("cuke",.017,.003,c,.028,.004,.024,-.18),f("shrimp",-.02,0,c,.023,.005,.019,.2),f("cut",.002,.037-.017*((a-2)/2)**2,c-.016,.029,.003,.006);for(const d of[-1,1])f("herb",d*.041,.004,c,.014,.004,.012,d*.53)}}else{f("milk",0,0,-.069,.027,.024,.075);for(let a=0;a<4;a++){const c=-.018-a*.029;f("shrimp",-.006,.012,c,.02,.013,.012),f("cuke",.016,-.006,c,.012,.015,.016),f("herb",.001,.001,c,.012,.023,.016)}}const t=y?.045:.029,m=y?.175:.116;l("paper",new Ue(t+.002,t-.002,y?.112:.072,22,1,!0).rotateX(Ze/2).translate(0,0,-m),.79),f("chalk",0,0,y?-.231:-.152,t*.96,t*.95,.007,0,.83);for(const[a,c,d]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])l(d,new Ue(t+.0029,t+.0025,c,23,1,!0).rotateX(Ze/2).translate(0,0,-m*a));for(let a=0;a<4;a++)for(const c of[-1,1]){const d=c*.54+a*.098;f("maroon",t*ae(d),t*fe(d),-m,.003,.002,.012,-d)}}else if(o==="quilt"){const t=new bt(1,1,48,44);l("maroon",t,1.52)}const s=Qe({parts:r})[0][1],u=s.attributes.params;for(let t=0;t<u.count;t++)u.setX(t,-3);if(o==="quilt"){const t=s.attributes.tint;for(let m=0;m<u.count;m++){const a=m%49,c=Math.floor(m/49),d=c===0||c===3||a===2||a===46,R=c===2&&a%3===1?[7,"b2754b"]:d?Rn.vermilion:ht.maroon,P=1.48+.11*fe(a*Ze/3)*fe(c*Ze/3)+.09*ae(a*3.3+c*4.87),H=new $t("#"+R[1]).multiplyScalar(P);t.setXYZ(m,H.r,H.g,H.b)}}for(const t of r)t.g.dispose();return s}function fa(o,h){if(o.userData.taken===h.taken)return;const{position:r}=o.attributes;if(!o.userData.tip){const f=o.userData.tip=[],b=h.form==="bread",n=b?.044:.028;for(let i=0;i<r.count;i++){const e=r.getZ(i),z=r.getX(i)/n,L=r.getY(i)/n,T=dt((e+(b?.108:.077))/(b?.101:.071));if(T<=0)continue;const y=1-.23*Math.min(1,z*z+.43*L*L);f.push(i,e,T*y)}}const l=o.userData.tip;for(let f=0;f<l.length;f+=3)r.setZ(l[f],l[f+1]-l[f+2]*h.taken);r.needsUpdate=!0,o.computeVertexNormals(),o.userData.taken=h.taken}function ua(o,h,r){const{position:l}=o.attributes;for(let f=0;f<l.count;f++){const b=f%49/48,n=1-Math.floor(f/49)/44,i=-.51+b*1.17,e=-.983+n*(1.067+h)+.01*fe(22*b)-n*n*.093*dt((-i-.1)*5),z=.017*ae(35*b-2*n)+.009*fe(21*b+11*n)+.007*ae(45*b+14*n),L=1-dt((Math.abs(i-.015)-.124)*3.78),T=.077*Math.exp(-((e+.817)**2)*112),y=.121*Math.exp(-((e+.406+.16*i)**2)*36),w=.034*dt((n-.89)*14),s=.034*Math.sin(2.75*r)*Math.max(0,e),t=-.071-.055*dt((-e-.35)*2.2)+L*(.289+y+T+s)+z+w-1.62*Math.max(0,-e-.934,-i-.416);l.setXYZ(f,i,t,e)}l.needsUpdate=!0,o.computeVertexNormals()}const dt=o=>Math.max(0,Math.min(1,o))**2*(3-2*Math.max(0,Math.min(1,o)));function pa(o,h){const r=new Map;let l;return function(b){if(l!==b){for(const n of r.values())o.remove(n),n.geometry.dispose();r.clear(),l=b}if(b)for(const[n,i]of Object.entries(b.tools)){let e=r.get(n);e||(e=new we(la(n,b),h),e.name="Lan · "+n,e.matrixAutoUpdate=!1,e.frustumCulled=!1,o.add(e),r.set(n,e)),n==="quilt"&&ua(e.geometry,b.pull,b.t),n==="wrap"&&fa(e.geometry,b),e.visible=n!=="mouthful"||b.swallow<.999,e.matrix.copy(i),e.matrixWorldNeedsUpdate=!0}}}function da(o){const h=o.filter(e=>e[0]==="skyLamp").map(([,e,z,L,T])=>new Lt(e,z,L,T)),r=Array.from({length:10},()=>new Lt),l=new Float32Array(r.length),{sin:f,cos:b}=Math;function n(e,z,L,T,y,w,s){if(s>=l[z-1])return;let u=z-1;for(;u>e&&s<l[u-1];)r[u].copy(r[u-1]),l[u]=l[u-1],u--;l[u]=s,r[u].set(L,T,y,w)}function i(e){if(!(e!=null&&e.sky)||e.y<10){if(r[0].w!==0)for(const y of r)y.set(0,0,0,0);return}l.fill(1/0);const z=-f(e.yaw),L=-b(e.yaw);for(const y of h){const w=y.x-e.x-4*z,s=y.z-e.z-4*L;n(0,4,y.x,y.y,y.z,y.w,w*w+s*s)}const T=e.pedal?.86:.59;r[4].set(e.x+z*T,e.y+(e.pedal?.765:.986),e.z+L*T,10+e.yaw+e.bar),l[4]=0;for(const y of e.traffic){if(!y.visible)continue;const w=y.x-e.x,s=y.z-e.z,u=w*z+s*L;if(u<-6)continue;const t=y.yaw+y.bar;n(5,10,y.x-.645*f(t),y.y+.94,y.z-.645*b(t),(y.electric?10:-10)+t,w*w+s*s+Math.max(0,-u)*16)}for(let y=0;y<r.length;y++)l[y]===1/0&&r[y].set(0,0,0,0)}return{data:r,update:i}}function ma(){if(typeof document>"u")return null;const o=document.createElement("canvas");o.width=512,o.height=1536;const h=o.getContext("2d"),r=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[f,b]of r.entries())h.save(),h.translate(0,f*128),h.fillStyle=["#320f10","#042025","#041824","#211010"][f%4],h.fillRect(0,0,512,128),h.strokeStyle=h.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][f%4],h.lineWidth=4,h.strokeRect(5,6,502,116),h.font="800 76px Arial",h.textAlign="center",h.fillText(b,256,92,458),h.restore();const l=new Gn(o);return l.anisotropy=4,l.colorSpace=To,l}function ha(o,h,r){const l=[],f=[];let b=47178;const n=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,i=(u,t,m,a,c,d,k,R=n())=>{l.push(u,t,m,R),f.push(a,c,d,k)};function e(u,t,m,a,c){const d=n();i(u,t+.17,m,a+.14,.34,c+.14,1,d),i(u+a*.24,t+.94,m-.48,a*.31,1.56,c*.44,1,d);for(let k=0;k<2;k++)i(u-a*.28,t+.83,m+.59-k*1.42,1.06,1.21,1.07,2),i(u-a*.28,t+1.45,m+.59-k*1.42,1.12,.087,1.13,1,d);if(d>.31){const k=u+a*.3,R=m-.8,P=2+4.3*d;i(k,t+P*.5+1.68,R,.089,P,.089,1),i(k+.06,t+P+1.42,R,1.53,.132,.11,1),i(k,t+P+1.75,R,.149,.21,.151,3,d)}d>.45&&(i(u,t+.668,m+c*.46,a*.76,.83,.39,4,d),i(u,t+.668,m-c*.46,a*.79,.83,.39,4,d))}function z(u,t,m,a){e(u,t,m,6.85,6.34);const c=a>=40,d=c?u>0?-1:1:m>0?-1:1,k=c?3.43:3.165,R=n();function P(q,G,F,U,_,X,C=1,S=R){const O=(k+F)*d;c?i(u+O,G,m-q*d,X,_,U,C,S):i(u+q*d,G,m+O,U,_,X,C,S)}i(u,t*.5,m,6.91,t,6.38,6,R);for(const q of[-1,1])P(2.98*q,t*.5,.32,.14,t,.15,2),P(3.04*q,t*.5,.18,.29,t,.34);const H=Math.min(7,Math.floor((t-.45)/2.781));for(let q=0;q<H;q++){const G=t-.91-q*2.781,F=n();if(P(0,G,.24,5.99,1.64,.22,7,F),P(0,G+.86,.39,6.1,.137,.82,1),F>.33){P(0,G-.57,.86,5.96,.116,.67,1),P(0,G-.13,1.14,5.91,.82,.035,8,F),P(0,G+.294,1.14,5.91,.057,.066);for(let U=-1;U<=1;U++)P(2.91*U,G-.13,1.14,.059,.87,.062);F>.61&&P(1.67,G-.18,1.18,1.25,.74,.08,4)}F<.48&&P(F<.25?1.67:-1.86,G+.23,.62,1.07,.61,.534,9,F),F>.69&&q>0&&P(-.94,G+.73,.75,3.59,.25,1.29,10,F)}if(a%4===1||a%7===2){const q=t<=24||R>.61,G=q?t+1.32:t-3.72,F=q?.3:1.43;for(const U of[-2.13,2.13])P(U,G-.35,F,.115,2.46,.17,1);P(0,G,F+.18,5.62,1.405,.24,11,((a*5+3)%12+.5)/12)}}let L=0;for(const[u,t,m,a]of r)u==="rimRoof"&&z(t,m,a,L++);function T(u,t,m,a,c,d=!1){const k=n(),R=c>39;if(i(u,c*.5-3,t,m,c+6,a,0,k),R||d){if(i(u+m*.37,c*.51,t,m*.35,c*1.05,a*.49,1,k),i(u,c+1.8,t,m*.86,3.96,a*.81,0,k),i(u,c+3.9,t,m*.9,.23,a*.84,k>.52?5:1,k),k>.46)for(const P of[-1,1])i(u+P*m*.415,c*.51,t-a*.505,.34,c*1.021,.39,1,k),i(u+P*m*.44,c*.51,t+a*.505,.39,c*1.021,.39,1,k);if(d){for(let P=0;P<3;P++){const H=.68-P*.16;i(u,c+7+P*5.99,t,m*H,6,a*H,0,k),i(u,c+10+P*5.99,t,m*H+.24,.25,a*H+.24,5,k)}i(u,c+27,t,.32,10,.32,1,k),i(u,c+32.3,t,.37,.46,.37,3,k)}else e(u,c+4,t,m*.78,a*.74)}else e(u,c,t,m,a)}for(let u=-10;u<=12;u++)for(let t=-10;t<=10;t++){const m=10.65*u+1.6*(n()-.5),a=10.65*t+1.7*(n()-.5);if(m>-81&&m<89&&a>-59&&a<60)continue;const c=Math.max(Math.abs(m-6)*.77,Math.abs(a)),d=c>79,k=d&&(u===2&&t===8||u===-10&&t===1||u===-1&&t===-9||u===9&&t===-8);if(!k&&d&&n()<.49)continue;const R=k?65:Math.floor((d?13:4)+(d?10:11)*n()**1.5)*2.81;T(m,a,6.2+3.7*n(),6.7+3.3*n(),R,k)}const y=new Dn().copy(new Je);y.setAttribute("block",new lt(new Float32Array(l),4)),y.setAttribute("span",new lt(new Float32Array(f),4)),y.instanceCount=l.length/4;const w=new Xe({glslVersion:cn,uniforms:{...h,roofPrint:{value:ma()}},vertexShader:`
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
   }`}),s=new we(y,w);return s.name="Saigon · Distant wards",s.frustumCulled=!1,s.renderOrder=2,o.add(s),s}const Ln=[1,.86,.73];function va(){let o=0,h=0,r=0,l=0,f=0,b=.6,n=9,i=0;function e(z){h=r=l=f=0,b=z}return{reset(){o=0,n=9,i=0,e(.6)},step(z,L){return L?(!(z>0)||z>.12||(i=Math.max(0,i-z),b>0?b-=z:(h+=z,f++,r+=z>.024,l+=z<.019,h>=1.15&&f>=18&&(r>f*.08&&r>=3&&o<2?(i>0&&(n=Math.min(36,n*1.5)),o++,i=0,e(1.35)):o&&l>f*.97&&h>=n?(o--,i=5,e(2)):(l<=f*.97||!o)&&e(0)))),Ln[o]):(this.reset(),1)}}}const It=96,ft=4,Ut=Math.sqrt(54)+.001;function ga({lights:o,events:h}){if(o.length>It)throw Error("Practical light budget exceeded");const r=new Float32Array(4*It),l=new Float32Array(3*It),f=new Float32Array(4*It/ft),b=o.slice(),n=Uint8Array.from(o,(a,c)=>c),i=new Uint8Array(o.length);function e(a,c,d=0,k=1){r[4*a]=c[0],r[4*a+1]=c[1],r[4*a+2]=c[2],r[4*a+3]=c[6],l[3*a]=(c[3]+d*.86)*k,l[3*a+1]=c[4]*(1-d*.89)*k,l[3*a+2]=c[5]*(1-d*.98)*k}function z(a,c){let d=1/0,k=-1/0,R=1/0,P=-1/0;for(let G=a;G<c;G++){const[F,,U]=b[n[G]];d=Math.min(F,d),k=Math.max(F,k),R=Math.min(U,R),P=Math.max(U,P)}if(c-a<=ft){const G=a/ft*4;f[G]=d-Ut,f[G+1]=R-Ut,f[G+2]=k+Ut,f[G+3]=P+Ut;for(let F=a;F<c;F++){const U=n[F];i[U]=F,e(F,b[U])}return}const H=k-d>P-R?0:2;n.subarray(a,c).sort((G,F)=>b[G][H]-b[F][H]||G-F);const q=a+ft*Math.ceil((c-a)/(2*ft));z(a,q),z(q,c)}const L=h.filter(a=>a[0]==="courtLight").map(a=>a.slice(1)),T=h.filter(a=>a[0]==="careLight").map(a=>a.slice(1)),y=o.map((a,c)=>a[0]>30?c:-1).filter(a=>a>=0),w=y.slice(L.length).sort((a,c)=>o[c][0]-o[a][0]);if(y.length<L.length+T.length)throw Error("Missing replacement light slots");let s=1,u=!1,t=!1;z(0,o.length);function m({x:a,z:c},d,k,R){const P=a<1&&c>19,H=Math.max(0,Math.min(1,(24-a)/5,(a+2)/6,(c+14)/6,(20-c)/6)),q=H>0;(P!==u||q!==t)&&(u=P,t=q,L.forEach((G,F)=>{b[y[F]]=P?G:o[y[F]]}),T.forEach((G,F)=>{b[w[F]]=q?G:o[w[F]]}),z(0,o.length)),s+=((d.voice===!1?0:1)-s)*(R?1:1-Math.exp(-k*9)),q&&T.forEach((G,F)=>e(i[w[F]],G,F===1?1-s:0,H))}return{positions:r,power:l,bounds:f,update:m}}const ba=new Set(["mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),wa=(o,h)=>"./prints/"+o+"-"+h+".webp";function xa(o){const h=document.createElement("canvas");h.width=640,h.height=252;const r=h.getContext("2d");let l;function f(b,{state:n}={}){var t;const i=o.startsWith("run-copper"),e=o==="run-spur"||o==="run-back",z=n!=null&&n.relays?qo(n):"house",L=o.slice(-1),T=e||(i?(t=n==null?void 0:n.relays)==null?void 0:t.has(L):!!z),y=e?"NHÀ TRỰC":i?"H-3   /   "+L:"H-3   ·   "+Wo[z].toUpperCase(),w=e?"BANK  1    /    CONTROL":i?T?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":n!=null&&n.answered?"MẸ NGHE RỒI":T?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(l===y+w)return!1;l=y+w;const s=T?"#72ffe5":"#ff965b";r.fillStyle="#071c21",r.fillRect(0,0,640,252),r.lineWidth=6,r.strokeStyle=s,r.strokeRect(10,10,620,232);function u(m,a,c,d,k,R){r.fillStyle=k,r.font="bold "+c+"px Arial",r.textAlign="center",r.fillText(d,m,a,R)}return e&&u(100,167,122,o==="run-back"?"→":"←",s,136),u(e?390:320,125,e?83:76,y,"#f5f4d9",e?432:562),u(e?390:320,201,44,w,s,e?425:558),!0}return f(),{canvas:h,update:f}}const{sin:ee,cos:ve,PI:Rt,abs:ut,floor:Ne}=Math,Te=Rt*2,qe=o=>Math.min(1,Math.max(0,Number.isFinite(o)?o:0)),st=o=>String(Ne(o)).padStart(2,"0"),Ae="#08151c",J="#8af4cf",Ie="#65caff",ye="#fa537d",te="#ffc266",Q="#f3ebd6",de="#87abb1",_t=["laser","mill","print","repair","matter"],ya=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function ka(o){if(/^run-(spur|back|voice|copper[ABC])$/.test(o))return xa(o);const h=/^run-([0-9]|1[0-5])$/.exec(o),r=o.startsWith("link-neon-m"),l=o==="club-screenOS",f=o==="club-screenFlow",b=o.startsWith("fab-")?_t.indexOf(o.slice(4)):-1;if(!r&&!h&&!l&&!f&&b<0)return null;const n=h?Number(h[1]):-1,i=document.createElement("canvas"),e=i.getContext("2d",{alpha:!1}),z=640,L=b>=0?400:f?698:l?364:350;i.width=l?960:z,i.height=l?546:L,e.scale(i.width/z,i.height/L);const T="ui-monospace,Menlo,Consolas,monospace",y="Arial, sans-serif",w=(M,A,E,N,p)=>{e.fillStyle=M,e.fillRect(A,E,N,p)};function s(M,A,E,N,p=15,x=640,V="left",I=T){e.font="bold "+p+"px "+I,e.fillStyle=M,e.textAlign=V,e.fillText(A,E,N,x)}function u(M,A,E,N,p=0){e.beginPath(),e.arc(A,E,N,0,Te),p?(e.strokeStyle=M,e.lineWidth=p,e.stroke()):(e.fillStyle=M,e.fill())}function t(M,A,E=0){e.beginPath();for(const[N,p]of A)e.lineTo(N,p);E?(e.lineWidth=E,e.strokeStyle=M,e.stroke()):(e.fillStyle=M,e.fill())}const m=(M,A,E,N)=>t(M,Array.from({length:E+1},(p,x)=>N(x/E,x)),A),a=(M,A,E,N,p,x,V)=>m(M,2,48,I=>[A+N*ve(x+(V-x)*I),E+p*ee(x+(V-x)*I)]);function c(M,A,E,N){const p=e.createLinearGradient(0,E,0,E+N);p.addColorStop(0,M),p.addColorStop(1,A),w(p,0,E,z,N)}function d(M,A,E,N,p=23){for(let x=0;x<E;x+=p)w("#d1ffff19",M+x,A,1,N);for(let x=0;x<N;x+=p)w("#d1ffff19",M,A+x,E,1)}function k(M,A,E,N,p,x=7){w("#97b9cc36",A,E,N,x),w(M,A,E,N*qe(p),x)}function R(M,A,E="MÁY  "+st(9+n%8)){w("#14232c",0,0,z,38),w(A,0,37,z,2),t(A,[[13,19],[24,8],[35,19],[24,30]]),t(Ae,[[20,19],[24,15],[28,19],[24,23]]),s(Q,M,46,26,18,381),s(A,E,622,25,15,186,"right")}function P(M,A,E,N,p,x,V){m(M,2.3,82,I=>[A+I*N,E+p*(1-qe(V*(.75+.13*ee(15*I+x)+.1*ve(33*I+x)+.11*ee(57*I+2*x))))])}function H(M,A){const E=Ne(131+8*ve(M*.71)+5*ee(M*1.76));if(A){R("BẾN ĐUA    /    VÒNG 03",te,"TÂN PHÚ TRUNG"),s(te,"01",24,125,70),s(Q,"LỤC BÌNH",120,98,28,180,"left",y),s(de,"CỰ LY   1.8 km",122,127,16);for(let x=0;x<4;x++){const V=180+x*41;s(de,st(x+2),24,V,20),s(Q,["HỒNG","MÈO MƯA","QUÂN","BẮC"][x],73,V,19),s(te,"+"+(1.2+x*2.8+.28*ee(M+x)).toFixed(2),243,V,18),w("#29515a",22,V+9,268,1)}const p=x=>[463+106*ee(Te*x)+26*ee(3*Te*x+.31),173+93*ve(Te*x)+31*ee(Te*2*x)];m("#274358",18,86,p),m(Ie,2,86,p);for(let x=4;x>=0;x--)u(x?ye:te,...p((M*.043-x*.048)%1),x?5:9);s(te,E+"  km/h",465,328,25,190,"center");return}c("#2a175a","#ff9165",0,174),u("#ffe384",345,131,86);for(let p=0;p<13;p++)w("#f05d68",254,76+p*8,184,1+p*.22);for(let p=0;p<49;p++){const x=12+ut(ee(p*1.57+.2)*ee(p*23))*117*Math.min(1,ut(p-25)/17);w("#271333",p*13,174-x,14,x),w("#784894",p*13,177-x,2,x);for(let V=0;V<x/9-1;V++)w(V%4?te:ye,4+13*p,172-x+V*9,4,2)}c("#8f3363","#180f3e",173,179);for(let p=-12;p<=12;p++)t("#e68eff68",[[320+p*9,174],[320+p*78,350]],1);for(let p=0;p<13;p++){const x=(p+M*4)%13/13;w("#f5749d",0,174+176*x*x,640,1+x);for(const V of[-1,1])w(Ie,320+V*(21+290*x*x),172+176*x*x,3+8*x,1+4*x)}const N=315+107*ee(M*.68);for(let p of[-1,1])t("#71eff4aa",[[N+22*p,271],[N+77*p,350],[N+159*p,350]]),t(Ae,[[N,208],[N+53*p,277],[N+43*p,302],[N,309]]),t(ye,[[N,218],[N+48*p,275],[N+26*p,279]]),w(te,N+(p<0?-42:18),284,24,7);s(Q,"BẾN ĐUA",18,41,28,206,"left",y),s(Q,"01 / 05",621,41,24,185,"right"),s(Q,E+" km/h",618,328,24,195,"right")}function q(M,A){if(A){R("CORTEX    /    VOICE",J,"NHÀ    •    H-3"),d(20,64,600,181);for(let E=0;E<130;E++){const N=E/130,x=5+(.12+.48*ee(10*N)**2+.37*ve(N*21)**2)*(18+59*ut(ee(E*73.34+M*3)));w(N<M*.15%1?J:"#428285",22+4.57*E,151-x,2.91,x*2)}w(te,22+594*(M*.15%1),55,2,196),s(Q,"“Mẹ ơi, con đây.”",22,302,34,422,"left",y),s(te,"00:0"+Ne(M%6.667),614,302,21,113,"right")}else{R("HẺM   /   CORTEX     •   mai.h3",Ie);const E=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],N=Ne(M*11)%106;w("#122630",0,39,56,284),E.forEach((p,x)=>{const V=76+30*x;s("#567179",st(x+1),14,V,16),s([de,Ie,ye,te,J,ye,de,Q][x],x===7?p.slice(0,N):p,77,V,19,483)}),w(J,77+Math.min(N,E[7].length)*11.5,268,9,19),w("#18506a",0,319,640,31),s(Q,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function G(M,A){const E=[ye,te,J,Ie,"#aa99ff","#f789ac"];R("TẦNG SỐ    /    "+(A?"MIX":"TRACKS"),ye,"128 BPM    •    4/4");for(let N=0;N<(A?12:6);N++){const p=E[N%6],x=M*128/60,V=.5+.5*ve((x+N*.23)*Te/(1+N%4));if(A){const I=23+N*50;for(let K=0;K<19;K++)w(K<V*9+6?K>12?ye:p:"#183742",I,231-K*9,36,6);u("#224757",I+17,271,18),t(Q,[[I+17,271],[I+17+14*ee(N),271-14*ve(N)]],3),s(p,st(N+1),I+17,321,18,34,"center")}else{const I=65+N*43;w("#162737",13,I,613,39),w(p,13,I,5,39),s(p,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][N],29,I+25,15);for(let K=0;K<16;K++){const oe=108+32*K,se=(K+2*N)%(N<3?4:3)===0||N>3&&K%7===1;if(w(se?p:"#2b3e54",oe,I+4,29,30),se)for(let me=0;me<8;me++){const xe=1+11*ut(ee(me*34+N));w("#132133a0",oe+me*3+3,I+19-xe,2,xe*2)}}w(Q,108+32*(x%16),I-2,3,43)}}}function F(M,A,E){if(A){R("MẠNG XÓM    /    HẺM 12",te,"4   ONLINE");const V=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[I,[K,oe]]of V.entries()){const se=I%2?215:23,me=57+I*60,xe=I%2?te:J;w(I%2?"#3d3232":"#14393a",se,me,405,52),u(xe,se+24,me+26,13),s(xe,K,se+48,me+33,15),s(Q,oe,se+102,me+32,19,283,"left",y)}s(de,"TÂN",24,332);for(let I=0;I<3;I++)u(J,91+I*15,326-3*ee(M*4-I),4);return}const N=E>.5;c(N?"#231853":"#226db2",N?"#ee8587":"#ffe7a3",0,197),u(N?"#ffeeca":"#ffdc69",451,94,42),N&&u("#493065",435,85,36);for(let V=0;V<3;V++){const I=Ne((V*257+M*(6+V))%831)-167,K=64+V*28;w("#ffe1c6ae",I,K,151,12),w("#ffe1c6ae",I+26,K-12,79,12)}for(let V=0;V<3;V++)for(let I=0;I<80;I++){const K=129+24*V+8*Ne(3*ee(I*.15+V)+ve(I*.71));w(["#616594","#325678","#123d4e"][V],I*8,K,8,205-K)}c("#427f90","#0c263d",192,158);for(let V=0;V<79;V++)w(V%4?"#71c4b6":"#f9b57d",Ne((V*393+M*9)%640),197+V*43%151,7+V%27,3);const p=208+Ne(53*ee(.35*M)),x=229+Ne(3*ee(2*M));for(const V of[-1,1])for(let I=0;I<3;I++)w("#50262f",p+V*(72-I*7)-(V<0?0:72),x+I*6,73-I*7,6);w("#be5132",p-13,x-34,24,34),w("#ee9361",p-7,x-47,16,14),t("#ffdf95",[[p-25,x-44],[p,x-67],[p+26,x-44]]),t(Ae,[[p+6,x-16],[p+93,x-84],[p+126,x-79]],4),t(Q,[[p+126,x-79],[p+141,x+16]],1),u(ye,p+141,x+16,5),s(Q,"BẾN VẮNG",22,36,23),s(Q,"03   /   12",614,36,18,170,"right")}function U(M,A,E,N){if(A){R("TẢI GPU    /    RACK 02",Ie,"TÂN PHÚ TRUNG"),s(Q,"GPU",23,77,18);for(let p=0;p<8;p++){const x=107+p*29,V=qe(E*(1+.037*ee(M+p)));s(J,st(p+1),23,x,17),k(p<6?J:te,63,x-13,162,V,13),s(Q,Math.round(100*V)+"%",288,x,17,56,"right")}d(329,73,281,182),P(Ie,329,72,281,180,M,N),P(te,329,72,281,180,M+2,E*.73),s(Q,Math.round(E*100)+"%",333,307,41),s(Ie,"LOAD",606,303,22,115,"right")}else{R("MẠNG XÓM   /   MESH",J,"H-3   ↔   CÁT LÁI");for(let V=-9;V<33;V++)t("#142c35",[[0,64+V*26],[640,V*26-240]],5),t("#1c3339",[[V*32,39],[193+V*32,350]],3);const p=V=>[V*640,192+83*ee(V*6.1+1)+21*ve(V*9)];m("#357499",49,61,p),m("#18516d",46,61,p);const x=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];t(Ae,x,10),t(J,x,4);for(let V=0;V<6;V++){const I=x[V],K=x[V+1],oe=(M*.65+V*.27)%1;u(Q,I[0]+(K[0]-I[0])*oe,I[1]+(K[1]-I[1])*oe,4)}for(const[V,[I,K]]of x.entries())u(Ae,I,K,13),u(V%2?te:J,I,K,7),s(Q,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][V],I,K-20,16,90,"center");w(Ae,22,299,234,37),s(J,"7 NODES   •   MESH",33,325,17)}}function _(M,A,E){if(R("XƯỞNG MỞ    /    "+(A?"JOBS":"CAD   293"),te),A)for(const[N,p]of _t.entries()){const x=qe(E[p]),V=83+N*54;s(de,st(N+1),20,V,18),s(Q,ya[N],69,V,19,174),k(x===1?J:te,246,V-12,240,x,13),s(x?J:de,x?Math.round(x*100)+"%":"WAIT",609,V,18,101,"right")}else{d(8,41,640,320);for(let N=0;N<13;N++){const p=226-N*7,x=M*.32+N*.028;m(N===12?Q:N%4?"#367784":Ie,1.8,88,(V,I)=>{const K=I%8<4?122:148;return[281+ve(x+Te*V)*K,p+ee(x+Te*V)*K*.51]}),a(N===12?Q:te,281,p-17,51,27,0,Te)}s(te,"ROTOR",479,103,27),s(de,"11 FINS",482,135,17),s(Q,"Ø 458",482,167,19),t(te,[[399,146],[430,182],[476,182]],2),s(de,"ISO    /    Z+",24,328,16)}}function X(M,A){if(R("TUTOR    /    "+(A?"PHẢN HỒI":"HÌNH HỌC"),A?J:te),A){const E=[[106,138],[316,138],[525,138]];t(de,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let N=0;N<3;N++){const p=(M*.18+N/3)%1,x=106+Math.min(419,Math.max(0,Math.min(p*1088,1088-p*1088-125))),V=138+Math.min(125,Math.max(0,Math.min(p*1088-419,1088-p*1088)));u(te,x,V,7)}for(const[N,[p,x]]of E.entries())u(Ae,p,x,58),u(J,p,x,55,3),s(Q,["SENSE","COMPARE","ACT"][N],p,x+7,18,94,"center");s(J,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{c("#502c58","#c86254",39,312),u("#ffb467",336,188,120);const E=156+ee(2*M)*42;t("#d6765d",[[282,197],[405,E-23],[343,225]]),t("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),t("#733859",[[246,179],[303,146],[365,226]]),t("#fff1c1",[[243,191],[248,103],[299,187]]),t("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),t(Q,[[301,221],[516,E-41],[419,E+57],[359,246]]),t("#eeb591",[[299,223],[518,E-42],[359,245]]),s(Q,"HẠC GIẤY",20,319,23),s(Q,"08 / 12",618,319,19,180,"right")}}function C(M,A){R("QUỸ ĐẠO   /   "+(A?"TRACKING":"FLIGHT"),ye);for(let p=0;p<82;p++)w(p%3?de:Q,p*31.71%640,42+(p*227+M*(8+p%18))%309,2,2);const E=314+177*ve(M*.7),N=194+90*ee(M*.7);for(let p=0;p<4;p++)a(p===2?J:"#27576a",314,194,89+44*p,44+23*p,0,Te);u("#4676ae",314,194,50),u("#192548",333,199,41),u(te,314+133*ve(M),194+67*ee(M),12),A?(t(J,[[0,N],[640,N]],1),t(J,[[E,39],[E,350]],1),u(Q,E,N,14,2),s(J,"X  "+Ne(E),22,304,18),s(J,"Y  "+Ne(N),22,328,18)):(e.save(),e.translate(E,N),e.rotate(Math.atan2(90*ve(.7*M),-177*ee(.7*M))),t(ye,[[-12,-5],[-44,0],[-12,6]]),t(Q,[[-23,-17],[28,0],[-23,17],[-10,0]]),u(Ae,3,0,5),e.restore(),s(Q,"01",20,79,25),k(ye,65,63,116,.72+.12*ee(M),16))}function S(M,A,E){c("#174346","#111525",0,L),e.save(),e.translate(376,189),e.rotate(-.41),e.scale(1,.79);for(let p=0;p<24;p++){const x=M*.071+p*.123,V=45+p*8;a(p%4?"#598987":"#dd985e",0,0,V,V,x,x+4.54),u(p%6?J:te,V*ve(x),V*ee(x),p%3?1:3)}e.restore(),R("HẺM / OS    4.7.1",J,E?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03");const N=["Dispatch","Power","Mesh","Cortex","Files"];for(let p=0;p<5;p++){const x=74+p*56;w("#0c1e28",21,x-18,36,31),p?p===4?t(te,[[27,x-10],[35,x-10],[38,x-7],[51,x-7],[51,x+6],[27,x+6]]):u(p===1?te:J,39,x-2,9,2):t(J,[[30,x-10],[38,x-4],[30,x+3]],2),s(Q,N[p],39,x+27,12,74,"center")}if(w("#07151bf2",99,77,352,214),w("#284048",99,77,352,31),w(te,99,77,4,31),s(Q,E?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),s(de,"×",431,100,18),s(Q,E?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",y),E){s(J,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let p=0;p<72;p++){const x=3+27*ut(ee(p*43.7)*ee(p*.18));w(p<72*(M%7)/7?te:J,124+4*p,232-x,2.2,2*x)}}else s(J,"H-3    •    08 GPU",121,189,18),k(te,122,216,252,A,18),s(Q,Math.round(100*A)+"%",422,233,17,44,"right"),s(de,"CÀ PHÊ NET    /    MÁY 03",122,267,14);w(Ae,0,330,640,34),s(de,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),s(J,"GPU   "+Math.round(100*A)+"%",621,352,15,179,"right")}function O(M,A){R("TÂN PHÚ TRUNG",J,"H-3"),s(Q,"LOOP  01",320,119,41,580,"center");for(let E=0;E<2;E++){const N=166+E*309,p=E?ye:J,x=26+(E?11:3)*A+.32*ee(M*.51+E)*A;u("#253844",N,312,116,20),a(p,N,312,116,116,Rt*.75,Rt*(.75+x/50*1.5));for(let V=0;V<31;V++){const I=Rt*(.75+V*.05);t(de,[[N+94*ve(I),312+94*ee(I)],[N+101*ve(I),312+101*ee(I)]],2)}s(Q,x.toFixed(1)+"°",N,328,46,186,"center"),s(p,E?"RETURN":"FLOW",N,493,30,240,"center")}k(J,47,558,546,A,20),s(Q,A>.01?"COOLANT   •   "+Math.round(100*A)+"%":"STANDBY",320,642,33,565,"center")}const v=b<0?null:Xo(o);function B(M,A){if(e.drawImage(v,0,0),!A)return;const E=b%2?"#ffc044":"#85f1cd";w("#112627",20,209,345,129);for(let x=0;x<10;x++)k(E,31+x*30,231,23,A*10-x,40);s("#ffeac1",A===1?"DONE":Math.floor(A*100)+"%",30,328,31);const N=278-131*A,p=492+58*ve(M*1.9);w(E,390,N,208,2),u(E,p,N,6),u(E,p,N,13,2)}const j=[H,q,G,F,U,_,X,C];function g(M=0,A={}){var N;const E=qe(A.rack??A.supply??1);if(b>=0){B(M,qe((N=A.fab)==null?void 0:N[_t[b]]));return}if(w(Ae,0,0,z,L),r){d(0,0,z,L);const p=A.net,x=o.endsWith("meter"),V=x?p==null?void 0:p.fiber:p==null?void 0:p.ready;if(R(x?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",V?J:te,x?"TÂN   /   03":"VỆ TINH"),x){const I=(p==null?void 0:p.repair)||0;m(te,4,80,K=>[38+K*554,105+K*48+6*ee(K*40+M)+(K>.48&&I<2?100:0)]),s(Q,["LOS","BREAK  84m","TEST","LINK  OK"][I],32,310,54,572)}else{for(let I=0;I<4;I++)a(de,164,194,36+I*29,36+I*29,0,Te);t(de,[[39,194],[289,194]],2),t(de,[[164,69],[164,319]],2);for(let I=0;I<7;I++)u(I?Ie:J,40+(((p==null?void 0:p.pass)||0)*250+I*38)%250,100+(I*66+79)%183,I?5:11);s(te,"MÂY  "+((p==null?void 0:p.number)||317),326,113,36),s(Q,(p==null?void 0:p.path)||"Satellite",326,180,43),s(J,(p==null?void 0:p.status)||"TRACKING",326,226,22,289),s(de,"AUTO  /  HẺM 12",326,298,24)}return}if(l?S(M,E,A.home):f?O(M,E):n%8===5?_(M,n>=8,A.fab||{}):n%8===3?F(M,n>=8,qe(A.night)):j[n%8](M,n>=8,E,qe(A.supply??E)),A.net&&(h||l)){const p=A.net;w(Ae,z-227,L-31,227,31),s(p.ready?J:ye,p.path.toUpperCase()+(p.ready?"   "+p.delay+" ms":"   LAN"),z-14,L-9,17,203,"right")}}return g(),{canvas:i,update:g}}const Zt=new be,Kn=o=>o===2?1:o===1?2:4;function Ma(o,h){if(o.width<=h)return o;const r=document.createElement("canvas");r.width=h,r.height=Math.max(1,Math.round(h*o.height/o.width));const l=r.getContext("2d");return l.imageSmoothingQuality="high",l.drawImage(o,0,0,r.width,r.height),o.width=o.height=0,r}function za(o,h){const r=new Map;let l,f,b,n=0;function i(s){var u,t;s.pending=null,s.tex&&(s.tex.dispose(),s.photo?(t=(u=s.tex.image).close)==null||t.call(u):s.tex.image.width=s.tex.image.height=0,n-=s.bytes,s.tex=s.model=null,s.slot.value=null)}function e(s,u,t,m=!1){s.tex=new Gn(u),s.tex.anisotropy=4,s.width=t,s.slot.value=s.tex,s.photo=m,s.bytes=u.width*u.height*4,n+=s.bytes,s.updated=-1/0}async function z(s){if(typeof createImageBitmap=="function"){const t=await fetch(s);if(!t.ok)throw Error("Unavailable print");return createImageBitmap(await t.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const u=new Image;return u.decoding="async",u.src=s,await u.decode(),u}function L(s,u){var m;if(((m=s.pending)==null?void 0:m.width)>=u)return;const t={width:u};s.pending=t,z(wa(s.name,u)).then(a=>{var c;if(s.pending!==t){(c=a.close)==null||c.call(a);return}i(s),e(s,a,u,!0)}).catch(()=>{s.pending===t&&(s.pending=null,s.fallback=!0)})}function T(s,u,t){const m=u+(u==="club-screenOS"&&t?"@home":"");r.has(m)||r.set(m,{name:u,home:t,slot:{value:null},last:-1});const a=r.get(m),c=!h.capture&&typeof Image<"u"&&Image.prototype.decode&&ba.has(u);s.material.uniforms.print=a.slot;const d=s.geometry.parameters.width,k=new be(0,0,1).applyQuaternion(s.quaternion);s.onBeforeRender=(R,P,H)=>{var X;if(Zt.subVectors(H.position,s.position),Zt.dot(k)<0)return;const q=Math.max(.1,Zt.length()),G=d*R.domElement.height*H.projectionMatrix.elements[5]/(2*q),F=h.capture?1/0:c?G>736?2048:G>330?768:G>156?384:192:G>290?2048:G>125?768:G>50?384:192,U=a;U.last=f;const _=U.tex&&!U.model&&F>U.width&&G>U.width*.6;if(c&&!U.fallback){(!U.tex||_)&&L(U,F);return}if(_&&i(U),!U.tex){U.model=u.startsWith("nine-")?na(u):ka(u);const C=((X=U.model)==null?void 0:X.canvas)??Ma(o(u),F);e(U,C,F)}U.model&&(U.updated===-1/0||l<U.updated||q<14&&l-U.updated>(q<4?.083:.204))&&(U.updated=l,U.model.update(l,{...b,home:t})!==!1&&(U.tex.needsUpdate=!0))}}function y(s,u,t){f=s,l=u,b=t}function w(s=!1){if(s){for(const a of r.values())i(a);return}const u=[14,32,60][h.tier]*1048576;if(n<=u)return;const t=f-Kn(h.tier),m=[...r.values()].filter(a=>a.tex&&a.last<=t).sort((a,c)=>a.last-c.last);for(const a of m)if(i(a),n<=u)break}return{bind:T,begin:y,trim:w}}function Pa(o,h,r,l){const f=new $e;f.name="Street rain and bathroom plumbing",o.add(f);function b(T,y){const w=[];for(let t=0;t<T;t++){let m,a,c=l();if(y){let d=l()*6.2832,k=Math.sqrt(l())*.119;m=k*Math.cos(d),a=k*Math.sin(d)}else t%3===0?(m=3+l()*27,a=-24.07-l()*16):(m=15.45+l()*3.52,a=-14.89+l()*29.73);w.push(m,c,a,m,c,a)}const s=new wt;s.setAttribute("position",new Vt(w,3));const u=new Ao(s,r(h,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",`uniform float time,rain,shower,shed,night,supply;
   uniform vec4 lampBounds[24];uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
   out float strength;out vec3 glint;
   void main(){
    float tip=float(gl_VertexID%2);float seed=fract(43.329*position.x+15.274*position.z);
    vec3 p;glint=vec3(.61,.8,1.);
    ${y?`// Downward nozzle velocity, ballistic flight to the shower floor.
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
   }`,{depthTest:!0,transparent:!0,blending:Qt}));return u.frustumCulled=!1,u.renderOrder=3,f.add(u),u}const n=b(7100,!1),i=b(1220,!0),e=new wt,z=[];for(let T=0;T<72;T++)z.push(l(),l(),l());e.setAttribute("position",new Vt(z,3));const L=new Hn(e,r(h,"in float alpha;out vec4 col;void main(){vec2 p=gl_PointCoord-.5;col=vec4(1.,.84,.69,alpha*(1.-smoothstep(.0,.25,dot(p,p))));}",`uniform float time;out float alpha;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   vec3 pos=vec3(15.736,1.12,5.604)+vec3(.145*cos(a)*position.x+h*h*.153,h*.735,.14*sin(a)*position.x+.047*sin(time*2.+a+h*3.2));
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.028*(1.-h)*smoothstep(0.,.14,h);
  }`,{depthTest:!0,transparent:!0,blending:Qt}));return L.frustumCulled=!1,L.renderOrder=3,f.add(L),{group:f,update(){n.visible=h.rain.value>.002,i.visible=h.shower.value>.01}}}const ja={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1]};function Sa(o,h){const r=[],l=[];let f=0,b=0,n=0;const{w:i,h:e,finish:z,kind:L}=o,T=i/2,y=L==="roller",w=L==="frosted",s=L==="panel",u=L==="bamboo",t=o.axis==="x"?-Math.PI/2:0;function m(U,_,X,C,S){U.translate(X,C,S).rotateY(t).translate(o.x,o.y,o.z);const O=.92+.13*(.5+.5*Math.sin(1.82*f));r.push({g:U,o:{},mat:ja[_],gain:O}),f+=U.attributes.position.count}function a(U,_,X,C,S,O,v,B=0){const j=new Je(S,O,v);B&&j.rotateX(B),m(j,U,_,X,C)}function c(U,_,X,C,S,O,v="n",B=8){const j=new Ue(S,S,O,B);v==="n"&&j.rotateX(Math.PI/2),v==="u"&&j.rotateZ(Math.PI/2),m(j,U,_,X,C)}function d(U){n=U,b=f}function k(){l.push({leaf:n,first:3*b,last:3*f})}a(y?"dark":"metal",0,e-.036,0,i+.065,.078,y?.198:.118);for(const U of[-1,1]){const _=U*(T+.008);a("dark",_,e*.5,0,.031,e,.081),a(w?"silver":u?"wood":z,_,e*.5,0,.023,e,.097),a("dark",0,e-.08,U*.037,i,.015,.022),y&&a("metal",_,e-.126,0,.062,.21,.163)}if(y){d(0);const U=Math.ceil((e-.101)/.097),_=(e-.101)/U;for(let X=0;X<U;X++){const C=.095+_*(X+.5);a(X===4||X===5?"cream":X===6?"rust":z,0,C,0,i-.018,_+.001,.034,.082),a(X%9===7?"rust":"metal",0,C-_*.406,0,i-.025,.014,.052);for(const O of[-1,1])if(X%4===1&&c("dark",O*(T-.043),C,0,.008,.048,"n",6),X>U-6&&X<U-2)for(let v=1;v<14;v++)a("dark",O*T*(v-.083)/14,C,0,T/18,.021,.041)}a("metal",0,.071,0,i-.012,.087,.084),a("rubber",0,.019,0,i-.022,.031,.042),c("brass",0,.073,0,.034,.108,"n",12);for(const X of[-1,1]){for(const C of[-.36,.36]){for(const S of[-1,1])c("rust",C+.09*S,.079,.059*X,.013,.048);c("silver",C,.079,.083*X,.014,.202,"u")}a("rubber",0,.073,X*.055,.022,.004,.007)}k()}else for(const U of u?[1]:[-1,1]){d(U);const _=u?i-.019:T-.013,X=u?0:U*(T*.5+.002),C=w?U*.038:0,S=w?"silver":u?"wood":L==="gate"?"dark":z;if(L==="gate"){for(let v=1;v<=13;v++){const B=X+_*(v/14-.5);a(v%4?"metal":"rust",B,e*.5,0,.024,e-.131,.025),a("ochre",B,e-.237,0,.032,.163,.036)}for(const v of[.22,.9,1.12,e-.33])a(z,X,v,0,_,.06,.051);a("metal",X,1,0,_,.165,.029);for(let v=0;v<10;v++)a(v%2?"dark":"ochre",X+_*((v+.5)/10-.5),1,0,_*.097,.154,.036)}else if(w){a("frosted",X,e*.5,C,_-.05,e-.099,.017);for(let v=1;v<=12;v++)a("frosted",X+_*(v/13-.5),e*.5,C,.009,e-.103,.024);for(let v=0;v<3;v++)a("cream",X,1.31+.043*v,C,_-.028,.018,.027)}else if(u){a("wood",X,e/2,0,_-.022,e-.045,.019);const v=_/19;for(let B=0;B<19;B++){const j=X+v*(B-9);a("wood",j,.567,0,v-.003,1.03,.031),a("wood",j,1.681,0,.023,e-1.18,.034),B%2===1&&a("mint",j,1.54,0,.032,.195,.037)}for(const B of[.157,.902,1.094,1.492,1.586,2.08])a("wood",X,B,0,_,.047,.044);for(let B=0;B<15;B++)a("wood",X,1.198+B*.069,0,_-.045,.046,.03,.397)}else{a(s?"wood":z,X,e/2,0,_-.025,e-.056,.039);for(const v of[-1,1]){const B=v*.026,j=s?"wood":"metal";a(z,X,.588,B,_-.106,.914,.021),a(z,X,(e+1.059)/2,B,_-.106,e-1.25,.02);for(const g of[.135,1.041,e-.112])a(j,X,g,v*.038,_-.069,.032,.018);s||a("cream",X,1.197,v*.038,_-.056,.067,.012),a("dark",X,e-.526,v*.04,_*.71,.548,.014);for(let g=0;g<8;g++)a(g===6&&!s?"rust":z,X,e-.743+g*.064,v*.056,_*.697,.045,.021,.423*v);for(let g=0;g<3;g++)a("metal",X+(g-1)*_*.24,.616,v*.036,.015,.707,.013);for(const g of[-1,1])for(const M of[.18,.993,e-.155])c("brass",X+g*(_*.5-.091),M,v*.038,.008,.011,"n",6)}}for(const v of[-1,1])a(S,X+v*(_/2-.021),e/2,C,.042,e-.025,w?.03:.075),a(S,X,v<0?.061:e-.049,C,_,.076,w?.036:.076);const O=u?T-.106:w?X-_*.5+.061:U*.092;if(!w||U===-1)for(const v of[-1,1]){const B=w?"silver":"brass";a("dark",O,1.036,C+v*.04,.059,.372,.016);for(const j of[.9,1.175])c(B,O,j,C+v*.065,.016,.052);c(B,O,1.037,C+v*.091,.015,.318,"v",10),w||c("brass",O,.805,v*.044,.022,.019,"n",12)}k()}const[[,R]]=Qe({parts:r}),P=R.attributes.position,H=P.array.slice();P.setUsage(Re),R.boundingSphere=new ln(new be(o.x,o.y+e/2,o.z),Math.hypot(i*(u?1.53:1.04),e*.55));const q=new we(R,h);q.name="Door • "+o.name;let G=-1;function F(U){if(U===G)return!1;G=U;const _=y?1:o.axis==="x"?2:0;for(const{leaf:X,first:C,last:S}of l){const O=_o(o,X,U);for(let v=C+_;v<S;v+=3)P.array[v]=y?Math.min(H[v]+O,o.y+e-.024):H[v]+O}return P.clearUpdateRanges(),P.addUpdateRange(l[0].first,P.array.length-l[0].first),P.needsUpdate=!0,U===0||U===1}return F(1),{mesh:q,move:F}}function Ta(o,h){const r=Yo.map(f=>Sa(f,h)),l=new $e;l.name="Shutters and gates";for(const{mesh:f}of r)l.add(f);return o.add(l),function(b){var i;let n=!1;for(let e=0;e<r.length;e++)r[e].move(((i=b==null?void 0:b.list[e])==null?void 0:i.f)??1)&&(n=!0);return n}}function Aa(o,h){const r=new Dn().copy(new bt(.315,.315));let l=[];for(let n of[-1,1])for(let i=0;i<5;i++)l.push(21.43+i*1.11,2.524,-10+n*2.693);r.setAttribute("centre",new lt(new Float32Array(l),3)),r.instanceCount=10;const f=new we(r,new Xe({uniforms:h,side:vt,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
 void main(){float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);float blade=smoothstep(-.025,.015,sin(7.*(a+.74*r-rotor*(1.+.017*sin(delay))+delay)));
 float screen=step(.89,cos(31.*r))+step(.995,cos(a*6.));vec3 x=mix(vec3(.008),vec3(.05,.11,.13)*(1.+.6*cos(a-1.)),blade);
 if(r<.23||r>.935||screen>.3)x=vec3(.044,.053,.056)*(1.+.8*cos(a));
 if(r>.88&&r<.925)x=vec3(.018,1.6,2.3)*supply;gl_FragColor=vec4(x,1.);}`}));f.frustumCulled=!1,o.add(f);const b=new fn(new Ue(.092,.092,2.39,20),new Xe({uniforms:h,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let n=0;n<2;n++)b.setMatrixAt(n,new Ce().makeTranslation(26.84,1.705,-10+(n?-.677:.677)));o.add(b)}const Na={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function Ia(o,h){const r=[],l=[],f=Math.PI;let b=0;function n(d,k){k.translate(Cn,0,0),r.push({g:k,o:{},mat:Na[d],gain:.932+.061*Math.cos(b)}),b+=k.attributes.position.count}function i(d,k,R,P,H,q,G,F=0,U=0,_=0){const X=new Je(H,q,G);(F||U||_)&&X.applyMatrix4(new Ce().makeRotationFromEuler(new un(F,U,_))),n(d,X.translate(k,R,P))}function e(d,k,R,P,H=7){const q=new be(...R).sub(new be(...k)),G=new Ue(P,P,q.length(),H);G.applyQuaternion(new sn().setFromUnitVectors(new be(0,1,0),q.normalize())),n(d,G.translate(...k.map((F,U)=>(F+R[U])*.5)))}function z(d,k,R,P,H,q,G=!1){const F=new gt(H,q,4,16);G&&F.rotateY(f/2),n(d,F.translate(k,R,P))}i("black",0,1.043,0,2.042,.276,8.379),i("blue",0,1.189,0,2.264,.143,8.611),i("cream",0,1.255,0,2.299,.053,8.61),i("black",0,.712,0,1.652,.592,2.419),i("oxblood",0,2.172,-1.597,1.686,1.831,5.105),i("cream",0,2.056,-1.615,1.714,.202,5.115),i("metal",0,3.106,-1.611,1.771,.109,5.236),i("black",0,3.181,-.311,.55,.116,.511),e("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),e("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const d of[-3.282,-1.956]){e("black",[0,3.132,d],[0,3.199,d],.571,16);for(let k=-6;k<=6;k++)i("metal",k*.079,3.205,d,.029,.042,2*Math.sqrt(.296-(k*.079)**2))}i("red",0,2.421,2.143,2.107,2.309,2.361),i("metal",0,3.604,2.166,2.236,.116,2.688),i("cream",0,2.05,2.141,2.144,.217,2.395),i("red",0,1.854,3.735,2.005,1.151,.923),i("cream",0,2.384,3.756,2.026,.093,.936),i("red",0,3.629,3.401,2.281,.061,.404,-.116),i("black",0,2.995,3.355,1.914,.881,.08);for(const d of[-1,1]){i("glass",d*.473,2.997,3.401,.864,.789,.025),i("black",d*1.075,2.994,2.437,.067,.908,1.363),i("glass",d*1.118,2.995,2.437,.033,.804,1.261),i("silver",d*1.136,2.987,2.477,.026,.828,.047),i("metal",d*1.084,2.417,1.384,.094,1.989,.638),i("blue",d*1.147,2.418,1.384,.037,1.947,.574),i("glass",d*1.172,2.965,1.384,.023,.819,.453),e("silver",[d*1.178,2.163,1.538],[d*1.178,2.163,1.296],.019),e("black",[d*.799,2.574,3.432],[d*.32,3.124,3.432],.016),e("metal",[d*.194,2.971,3.434],[d*.548,3.349,3.434],.017),e("cream",[d*.805,3.636,2.69],[d*.805,3.712,2.69],.061),e("brass",[d*.805,3.736,2.526],[d*.805,3.736,2.996],.052),e("black",[d*.805,3.736,2.996],[d*.805,3.736,3.081],.093),i("cream",d*.471,1.859,4.209,1.043,.172,.029,0,0,d*.376),i("cream",1.013*d,2.045,3.755,.035,.212,.913);const k=.692*d;e("black",[k,2.146,4.18],[k,2.146,4.288],.138,12),z("silver",k,2.146,4.296,.132,.021),e("lamp",[k,2.146,4.284],[k,2.146,4.303],.113,12),e("black",[k,1.658,4.212],[k,1.658,4.271],.068,10),e("marker",[k,1.658,4.261],[k,1.658,4.274],.049,10),e("marker",[k,2.774,-4.219],[k,2.774,-4.134],.084,10);for(let P=0;P<5;P++){const H=.457-P*.998;i("metal",d*.864,2.588,H,.046,.764,.904),i("black",d*.897,2.588,H,.022,.671,.824),i("red",d*.866,1.632,H,.056,.537,.906);for(let q=0;q<7;q++)i(q===1?"rust":"blue",d*.921,2.319+.091*q,H,.064,.035,.785,0,0,.28*d);i("silver",d*.899,1.823,H,.023,.031,.21)}for(let P=0;P<7;P++){const H=.823-.802*P;e("metal",[1.095*d,1.263,H],[1.095*d,2.105,H],.019),e("rust",[1.095*d,1.27,H],[1.095*d,1.407,H],.047)}e("yellow",[d*1.095,2.105,-4.067],[d*1.095,2.105,.839],.026);for(let P=0;P<4;P++)i("silver",d*1.134,.518+P*.201,1.396,.127,.047,.534);e("yellow",[d*1.185,1.154,1.829],[d*1.185,2.396,1.829],.022),e("rust",[d*.89,.671,-1.051],[d*.89,.671,1.05],.155,10),i("red",0,.856,d*4.206,2.164,.589,.174),i("black",0,.529,d*4.259,1.917,.182,.099),i("black",0,.785,d*4.484,.324,.35,.453),i("rust",0,.782,d*4.669,.42,.29,.129);for(let P=-4;P<=4;P++)i(P%2?"yellow":"black",P*.226,.661,d*4.311,.222,.19,.037,0,0,-.482);for(const P of[-1,1])e("black",[P*.698,.965,d*4.27],[P*.698,.965,d*4.511],.088),e("metal",[P*.698,.965,d*4.506],[P*.698,.965,d*4.57],.15,10),e("rubber",[P*.392,.939,d*4.26],[P*.346,.536,d*4.497],.027),e("brass",[P*.346,.526,d*4.497],[P*.386,.484,d*4.468],.038);const R=d*2.537;i("metal",0,.8,R,1.673,.248,2.286);for(const P of[-1,1]){i("metal",P*.94,.621,R,.145,.232,1.751);for(let H=0;H<4;H++)i("rust",P*.951,.711+H*.063,R,.174,.037,.726-H*.097);i("metal",P*.929,.848,R,.212,.097,.434)}}i("black",0,2.108,4.242,.778,.323,.061);for(const d of[-1,1]){const k=d*.139;for(const R of[1.99,2.225])i("cream",k,R,4.282,.18,.033,.026);i("cream",k+.085,2.107,4.283,.032,.238,.024),d<0?i("cream",k-.085,2.107,4.283,.032,.238,.024):i("cream",k,2.107,4.283,.181,.028,.022)}const L=.397,T=.219+L;for(const d of[-3.319,-1.755,1.755,3.319]){const k=b*3;e("black",[-.718,T,d],[.718,T,d],.087,8);for(const R of[-1,1]){e("black",[.465*R,T,d],[.654*R,T,d],L,16),z("silver",R*.604,T,d,.368,.032,!0),e("rust",[.652*R,T,d],[.745*R,T,d],.148,9);for(let P=0;P<8;P++){const H=P*f/4;e("metal",[R*.691,T+.134*Math.sin(H),d+.134*Math.cos(H)],[R*.691,T+.344*Math.sin(H),d+.344*Math.cos(H)],.033,5)}i("yellow",.716*R,T+.276,d,.022,.094,.062)}l.push({first:k,last:b*3,z:d})}const[[,y]]=Qe({parts:r}),w=y.attributes.position,s=y.attributes.normal,u=w.array.slice(),t=s.array.slice();w.setUsage(Re),s.setUsage(Re),y.boundingSphere=new ln(new be(Cn,1.92,0),5.38);const m=new we(y,h);m.name="Hẻm Tàu • 03",o.add(m);let a=NaN;function c(d,k){const{z:R}=aa(d);if(a===R)return;const P=(R+33.81)/L,H=Math.cos(P),q=Math.sin(P);for(let G=2;G<l[0].first;G+=3)w.array[G]=u[G]+R;for(const G of l)for(let F=G.first+1;F<G.last;F+=3){const U=u[F]-T,_=u[F+1]-G.z;w.array[F]=T+H*U-q*_,w.array[F+1]=R+G.z+H*_+q*U,s.array[F]=H*t[F]-q*t[F+1],s.array[F+1]=H*t[F+1]+q*t[F]}s.clearUpdateRanges(),s.addUpdateRange(l[0].first,s.array.length-l[0].first),w.needsUpdate=s.needsUpdate=!0,y.boundingSphere.center.z=R,a=R}return c(0),c}const Ua={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},mt=.646,en=.636,Ke=(...o)=>new be(...o),Fe=(o,h,r)=>{const l=Math.min(1,Math.max(0,(r-o)/(h-o)));return l*l*(3-2*l)};function Ca(){const o=[],h=[];let r=0;function l(T,y,w,s,u){T.translate(w,s,u),o.push({g:T,mat:Ua[y],gain:1,o:{}}),r+=T.attributes.position.count*3}function f(T,y,w,s,u,t,m){l(new Je(u,t,m),T,y,w,s)}function b(T,y,w,s,u,t,m=!1,a=12){const c=new Ue(u,u,t,a);m&&c.rotateZ(Math.PI/2),l(c,T,y,w,s)}function n(T){const y=r,w=new Ce;return T(),h.push({start:y,end:r,m:w}),w}const i=oa.map((T,y)=>{const w=y%2?"orange":"yellow",s=n(()=>{b("iron",0,-.098,0,.179,.188),f(w,0,-.013,0,.284,.184,.213),b("wire",0,0,0,.14,.324,!0,18);for(const c of[-1,1])b("silver",c*.162,0,0,.103,.038,!0)}),u=[mt,en].map((c,d)=>n(()=>{f(w,0,c/2,0,.144,c,.118),f("iron",0,c*.518,-.067,.099,c*.639,.022),b("wire",-.084,c*.516,.017,.018,c*.839,!1,7),b("silver",.094,c*.509,0,.022,c*.712,!1,7),b("brass",.094,c*.647,0,.028,c*.215);for(const k of[.135,c-.139])f("wire",0,k,0,.218,.03,.129);b("iron",0,c,0,d?.099:.128,.206,!0,16);for(const k of[-1,1])b(w,k*.113,c,0,d?.073:.109,.033,!0),b("silver",k*.133,c,0,.049,.021,!0),b("wire",k*.149,c,0,.022,.013,!0,6)})),t=n(()=>{b("iron",0,-.088,0,.076,.114),b("silver",0,-.143,0,.069,.066),f("wire",0,-.183,0,.234,.064,.143),f("led",0,-.182,.073,.057,.014,.006),f("led",0,-.182,-.073,.057,.014,.006)}),m=[-1,1].map(c=>n(()=>{f("silver",0,-.238,0,.026,.105,.059),f("brass",-c*.01,-.28,0,.02,.023,.059)})),a=n(()=>{f("wire",0,0,0,.138,.025,.133),f("silver",0,.014,0,.103,.006,.092);for(const c of[-1,1])f("brass",0,0,c*.066,.104,.012,.007)});return{cell:T,base:s,links:u,wrist:t,fingers:m,die:a}}),e=[-1,1].map(T=>n(()=>{f("face",0,1.2,0,.104,2.388,.937);for(const y of[-1,1]){f("enamel",y*.052,.626,0,.028,.952,.81),f("wire",y*.052,1.794,0,.031,.744,.805);for(let w=0;w<8;w++)f("iron",y*.075,1.51+w*.082,0,.032,.047,.769);f("chalk",y*.057,1.27,0,.024,.089,.942),f("wire",y*.081,1.269,0,.027,.021,.941);for(let w=0;w<8;w++)f(w%2?"yellow":"wire",y*.057,.12,(w-3.5)*.111,.03,.087,.111);f("brass",y*.087,.911,-T*.337,.038,.332,.039),f("hot",y*.058,2.229,-T*.301,.015,.018,.236)}f("wire",0,1.2,-T*.472,.114,2.395,.022)})),z=n(()=>{for(let T=0;T<5;T++){const y=T*.127;f(T===0?"led":"silver",.532*Math.cos(y),.532*Math.sin(y),0,.034,.048,.049)}}),[[,L]]=Qe({parts:o});return L.boundingSphere=new ln(Ke(38.16,1.43,29.15),9.87),{g:L,bones:h,arms:i,door:e,halo:z}}function Ra(o,h){const{base:r,links:l,wrist:f,fingers:b,die:n,cell:[i,e,z]}=o,L=Fe(.035,.081,h)-Fe(.532,.58,h),T=Fe(.143,.449,h)-Fe(.641,.951,h),y=Fe(.082,.207,h)-Fe(.385,.509,h)+Fe(.582,.708,h)-Fe(.891,1,h),w=Ke(i,1.495,e-.417*z),s=Ke(i+1.028*(T-.5),1.419+.316*y,e+.295*z),u=s.clone().sub(w),t=u.length();u.divideScalar(t);const m=Ke(u.z,0,-u.x).normalize(),a=Ke().crossVectors(u,m),c=(mt*mt-en*en+t*t)/(2*t),d=w.clone().addScaledVector(u,c).addScaledVector(a,Math.sqrt(Math.max(0,mt*mt-c*c)));function k(P,H,q){const G=Ke().subVectors(q,H).normalize();P.makeBasis(m,G,Ke().crossVectors(m,G)).setPosition(H)}r.makeRotationY(Math.atan2(u.x,u.z)).setPosition(w),k(l[0],w,d),k(l[1],d,s),f.makeTranslation(s.x,s.y,s.z);for(let P=0;P<2;P++)b[P].makeTranslation(s.x+(P*2-1)*(.116-.027*L),s.y,s.z);const R=h>.065&&h<.551;n.makeTranslation(R?s.x:i-.514,R?s.y-.297:1.12,s.z)}function La(o,h){const{g:r,bones:l,arms:f,door:b,halo:n}=Ca(),i=new we(r,h);i.name="Assembly • two-link arms, transfer halo and secure sliding gate",o.add(i);const{position:e,normal:z}=r.attributes;e.setUsage(Re),z.setUsage(Re);const L=e.array,T=z.array,y=L.slice(),w=T.slice();let s=null,u=0,t=0,m=0,a=!0;function c(d,k={}){var F;const R=s===null?0:Math.min(.12,Math.max(0,d-s));s=d;const P=k.authorized?1:0,H=m;m+=Math.max(-R*1.73,Math.min(R*1.73,P-m));const q=Math.min(1,Math.max(0,k.supply??1));t+=R*q*(k.chips?.364:.214),u+=R*q*(k.upload?3.3:.415);const G=(F=k.body)==null?void 0:F.p;if(!(!a&&G&&(G.x<21||G.z<10||G.z>46))&&!(!a&&!q&&m===H)){a=!1;for(let U=0;U<f.length;U++)Ra(f[U],(t+U*.284)%1);for(let U=0;U<2;U++)b[U].makeTranslation(45.6,0,29+(U*2-1)*(.475+Fe(0,1,m)*.979));n.makeRotationZ(u).setPosition(40.593,1.5,32.592);for(const{start:U,end:_,m:X}of l){const C=X.elements;for(let S=U;S<_;S+=3){const O=y[S],v=y[S+1],B=y[S+2],j=w[S],g=w[S+1],M=w[S+2];for(let A=0;A<3;A++)L[S+A]=O*C[A]+v*C[A+4]+B*C[A+8]+C[A+12],T[S+A]=j*C[A]+g*C[A+4]+M*C[A+8]}}e.needsUpdate=z.needsUpdate=!0}}return c(0),c}function Va(o,h,r){const l=[],f=[];function b(y,w,s,u){l.push(...w,...s,...u),f.push(y,y,y)}function n(y,w,s,u){const t=u.map(([a,c])=>[w-s/2,c,a]),m=u.map(([a,c])=>[w+s/2,c,a]);for(let a=0;a<t.length;a++){const c=(a+1)%t.length;b(y,t[a],m[a],m[c]),b(y,t[a],m[c],t[c]),a>0&&c>0&&(b(y,t[0],t[a],t[c]),b(y,m[0],m[c],m[a]))}}for(const y of[-.59,.59])n(0,0,.119,[[y-.225,.13],[y,0],[y+.225,.13],[y+.225,.39],[y,.52],[y-.225,.39]]);n(1,0,.342,[[-.315,.225],[.115,.225],[.746,.54],[.746,.71],[.024,.73]]),n(1,0,.246,[[-.662,.24],[-.326,.37],[-.406,1.022],[-.612,1.022]]),n(2,0,.377,[[-.045,.725],[.237,.714],[.108,1.304],[-.15,1.304]]);for(const y of[-1,1])n(0,y*.173,.102,[[-.153,.259],[.155,.717],[-.236,.573]]),n(2,y*.181,.106,[[-.468,1.007],[-.116,1.03],[-.067,1.306]]);n(3,0,.238,[[-.165,1.304],[.081,1.304],[.115,1.48],[.04,1.603],[-.12,1.603],[-.195,1.49]]),n(4,0,.495,[[.477,.707],[.883,.707],[.883,1.182],[.477,1.182]]);function i(y,w,s,u,t,m){const a=[-u/2,s-t/2,w],c=[u/2,s-t/2,w],d=[u/2,s+t/2,w],k=[-u/2,s+t/2,w];b(y,a,c,d),b(y,d,k,a),b(y,a,k,[-u/2,s,w-m*.106]),b(y,d,c,[u/2,s,w-m*.106])}i(5,-.634,.946,.262,.118,-1),i(6,.765,.613,.252,.098,1);const e=new wt;e.setAttribute("position",new Vt(l,3)),e.setAttribute("piece",new qn(f,1)),e.computeVertexNormals();const z=y=>new lt(new Float32Array(r*y),y).setUsage(Re);e.setAttribute("trim",z(2));const L=new Xe({glslVersion:cn,side:vt,uniforms:h,vertexShader:`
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
   void main(){color=vec4(lit,1.);}`}),T=new fn(e,L,r);return T.name="Skyway · distant",T.count=0,T.frustumCulled=!1,T.instanceColor=z(3),T.instanceMatrix.setUsage(Re),o.add(T),T}function Ea(o){if(o.userData.monitor)return!1;const{x:h,y:r,z:l}=o.position;return r>=8?!0:!(o.matrixWorld.elements[9]>(r<3.2?0:.08)||l>-15&&l<15&&(h>-8&&h<14.1||h>20.1&&h<28.1||h>32&&h<42)||l>15&&l<23&&h>14&&h<20.1&&(r<3.2||l>17)||l>24&&h>28||l>23&&h>-8&&h<13.15&&(l<29||l>39))}function Oa(){const o=$o(Nn[0],Nn[0]).traffic,h=Math.ceil(In),r=In/h;for(const l of[-1,1]){const f=new Float32Array(h+1);for(let b=0;b<h;b++)f[b+1]=f[b]+r/Math.min(l>0?7.38:7.71,Qo((b+.5)*r,l));for(const b of o)if(b.dir===l){const n=Math.floor(b.s/r);b.clock=f,b.phase=f[n]+(f[n+1]-f[n])*(b.s/r-n)}}return l=>{for(const f of o){const b=f.clock,n=b[h],i=((f.phase+l*f.dir)%n+n)%n;let e=0,z=h;for(;z-e>1;){const L=e+z>>1;b[L]<=i?e=L:z=L}f.speed=r/(b[z]-b[e]),f.s=r*e+(i-b[e])*f.speed}return o}}function Fa(o,h,r,l){const f={},b={},n={},i=new un(0,0,0,"YXZ"),e=new Ce;let z,L;return(T,y,w,s)=>{if(z&&(z.visible=!1,z.count=0),!w||!s||!Ea(w))return;const u=(T==null?void 0:T.traffic)??(L??(L=Oa()))(y);for(const t of u){if(t.visible)continue;const{s:m,dir:a,style:c,speed:d}=t,k=.078*Math.sin(c*13.18)+.032*Math.sin(m*.32);if(Xt(m,a*(Zo+k),a,f),!Ko(s,f.x,f.y+.82,f.z,null))continue;Xt(m+a*.59,0,a,b),Xt(m-a*.59,0,a,n);const R=Math.asin((b.y-n.y)/1.18),P=b.yaw-n.yaw,H=Math.atan2(Math.sin(P),Math.cos(P))/1.18,q=Math.atan(d*d*H/9.81);e.makeRotationFromEuler(i.set(R,f.yaw,q)).setPosition(f.x,f.y,f.z),z??(z=Va(o,h,r.length));const G=z.count++;z.setMatrixAt(G,e),z.setColorAt(G,r[c]);const F=t.kind==="delivery"?2:t.kind==="scooter"?1:0;z.geometry.attributes.trim.setXY(G,F*3+c%3,l(t,y))}z!=null&&z.count&&(z.visible=!0,z.instanceMatrix.needsUpdate=z.instanceColor.needsUpdate=z.geometry.attributes.trim.needsUpdate=!0)}}const Me=Math.PI,ct=(...o)=>new be(...o);function Ba(o,h){const r=new Xe({glslVersion:h.glslVersion,uniforms:h.uniforms,side:h.side,fragmentShader:h.fragmentShader});r.vertexShader=h.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const l=[];function f(C,S){l.push({g:S,mat:ht[C],o:{},gain:1})}function b(C){const S=new we(Qe({parts:l})[0][1],r);return C.add(S),l.length=0,S}const n=(C,S,O,v,B,j,g,M=0)=>f(C,new Je(B,j,g).rotateX(M).translate(S,O,v)),i=(C,S,O,v,B,j,g,M=0)=>f(C,new We(1,18,10).scale(B,j,g).rotateX(M).translate(S,O,v));function e(C,S,O,v,B=10){const j=ct(...O).sub(ct(...S)),g=ct(...S).lerp(ct(...O),.5);f(C,new Ue(v,v,j.length(),B).applyQuaternion(new sn().setFromUnitVectors(ct(0,1,0),j.normalize())).translate(...g.toArray()))}function z(C,S,O,v,B,j,g=Me*2){f(C,new gt(B,j,9,36,g).rotateY(Me/2).translate(S,O,v))}const L=new we(new bt(1.02,2.16).rotateX(-Me/2),new Xe({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function T(C){const S=new $e,O=new $e,v=new $e;S.name=C,O.name="frame",v.name="steer",o.add(S),S.add(O),O.add(v),v.position.z=-.59;const B=L.clone();return B.position.y=.012,S.add(B),{root:S,frame:O,steer:v}}function y(C,S){const O=b(C.frame),v=O.clone();C.steer.add(v),O.position.set(0,S,.59),v.position.set(0,S,0),O.name="back",v.name="front",C.back=O,C.front=v}function w(C){const S=C?"paint":"red",O=C?"led":"brass",v=T(Un[C][2]),{frame:B,steer:j}=v;z("rubber",0,0,0,.206,.054),z("metal",0,0,0,.154,.013);for(let g=0;g<36;g++){const M=g*Me/18,A=Math.sin(M),E=Math.cos(M);n("black",0,E*.258,A*.258,.063,.006,.014,M),g%3===0&&e(C?"black":"metal",[0,0,0],[0,E*.154,A*.154],C?.012:.006,6)}e("ash",[-.032,0,0],[.032,0,0],.087,18),e("brass",[-.072,0,0],[.072,0,0],.034);for(const g of[-1,1])z(O,g*.034,0,0,.155,.004);y(v,.26);for(const g of[-1,1])e("black",[g*.075,.27,0],[g*.075,.69,.104],.029),e("metal",[g*.075,.29,0],[g*.075,.425,.034],.031),e("black",[g*.075,.57,.07],[g*.075,.998,.142],.023),e("metal",[0,1,.142],[g*.32,1.01,.166],.017),e("rubber",[g*.202,1.01,.166],[g*.33,1.01,.166],.026),e("metal",[g*.193,1.03,.154],[g*.292,1.18,.074],.008),i("black",g*.29,1.18,.06,.073,.047,.026),i("metal",g*.29,1.18,.074,.064,.039,.017),i("mustard",g*.125,.92,.06,.034,.026,.055);z(S,0,.26,0,.298,.062,Me*.924),i(S,0,.69,.122,.172,.304,.081,.23),i("black",0,.981,.089,.145,.114,.112),i(C?"led":"bulb",0,.986,.007,.101,C?.036:.077,.05),n("metal",0,1.038,.17,.152,.071,.07,-.49),n("led",0,1.052,.199,.128,.042,.007,-.49);for(let g=0;g<6;g++)n("black",-.049+g*.019,1.052,.204,.008,.019,.005,-.49);b(j),n("black",0,.238,-.058,.394,.089,.653),n(S,0,.326,-.36,.28,.109,.31,.61),i(S,0,.509,.318,.227,.21,.478,-.074),i("black",0,.68,.295,.212,.091,.422,-.063),i("rubber",0,.703,.297,.199,.082,.411,-.064),i("alarm",0,.59,.751,.135,.046,.034),n("ivory",0,.449,.813,.162,.103,.015,-.24);for(let g=0;g<7;g++)n("black",-.066+.022*g,.448,.823,.012,.04,.008,-.24);for(const g of[-1,1]){e("metal",[g*.084,.26,.59],[g*.084,.32,.032],.032),e("metal",[g*.12,.26,.59],[g*.12,.627,.46],.021),e("rebar",[g*.18,.702,.584],[g*.18,.817,.856],.016);for(let M=0;M<8;M++)z("metal",g*.121,.338+M*.022,.57-M*.008,.026,.005),n("black",g*.213,.464,.209+M*.027,.009,.055,.013,-.4);e(O,[g*.219,.551,.115],[g*.219,.566,.451],.008),n("rubber",g*.192,.275,-.11,.088,.018,.267)}for(let g=0;g<5;g++)e("metal",[-.18,.759+g*.014,.76+g*.024],[.18,.759+g*.014,.76+g*.024],.009);if(C){n("midnight",0,.407,.043,.36,.24,.21);for(let g=0;g<4;g++)n("led",0,.421+g*.024,-.066,.096,.011,.007)}else{e("metal",[.148,.211,.185],[.148,.343,.807],.065,16),e("black",[.148,.343,.807],[.148,.352,.845],.044);for(let g=0;g<6;g++)n("metal",0,.317+.023*g,.06,.306,.013,.191)}return b(B),v}function s(){const C=T("Skyway · Xe đạp điện"),{frame:S,steer:O}=C;z("rubber",0,0,0,.294,.033),z("metal",0,0,0,.263,.012),e("midnight",[-.048,0,0],[.048,0,0],.074,20),e("metal",[-.079,0,0],[.079,0,0],.018);for(const j of[-1,1]){z("cream",j*.029,0,0,.28,.003),z("brass",j*.046,0,0,.064,.005);for(let g=0;g<12;g++){const M=(g*2+(j+1)/2)*Me/12,A=M+(g%2?-.44:.44);e("metal",[j*.033,.067*Math.cos(A),.067*Math.sin(A)],[0,.26*Math.cos(M),.26*Math.sin(M)],.0022,4)}n("mustard",0,j*.218,0,.014,.023,.068)}y(C,.327);for(const j of[-1,1]){e("mustard",[j*.064,.327,0],[j*.054,.71,.055],.017),e("metal",[j*.054,.71,.055],[0,.755,.074],.016),e("black",[0,.795,.078],[j*.099,.778,.002],.009,6),e("metal",[0,.985,.119],[j*.218,1.023,.166],.014),e("rubber",[j*.206,1.023,.166],[j*.334,1.023,.166],.021),e("brass",[j*.33,1.023,.166],[j*.338,1.023,.166],.022),e("metal",[j*.186,1.023,.159],[j*.278,1.008,.111],.006);const g=new an([[j*.195,1.018,.147],[j*.12,.972,.042],[j*.071,.823,.064],[j*.063,.454,.026]].map(M=>ct(...M)));f("rubber",new rn(g,9,.004,4)),e("rebar",[j*.064,.327,0],[j*.086,.741,-.122],.007,6);for(const M of[-.245,.002])e("black",[j*.151,.742,M],[j*.151,.95,M],.007,6)}e("black",[0,.713,.055],[0,.986,.119],.022),z("paint",0,.327,0,.344,.013,Me),n("paint",0,.74,-.121,.313,.022,.257);for(const j of[.78,.83,.88,.945])for(const g of[-1,1])n("metal",g*.151,j,-.121,.008,.008,.25),n(j===.945?"mustard":"metal",0,j,-.121+g*.124,.31,.009,.009);for(let j=-3;j<=3;j++){n("metal",j*.04,.843,-.245,.004,.205,.004);for(const g of[-1,1])n("metal",g*.151,.843,-.121+.031*j,.004,.205,.004)}e("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),e("led",[0,.765,-.265],[0,.765,-.271],.038,16),n("black",0,1.015,.111,.118,.074,.033,-.64),n("glass",0,1.026,.125,.108,.065,.005,-.64);for(let j=0;j<5;j++)n(j===4?"ash":"led",j*.019-.038,1.028,.128,.013,.03,.004,-.64);b(O),z("paint",0,.327,.59,.344,.013,Me);for(const j of[-1,1]){e("midnight",[j*.064,.327,.59],[j*.051,.306,0],.016),e("paint",[j*.065,.327,.59],[j*.035,.713,.126],.013),e("metal",[j*.026,.669,.101],[j*.086,.704,.328],.009),e("metal",[j*.065,.327,.59],[j*.086,.704,.76],.008),e("metal",[j*.086,.704,.76],[j*.086,.704,.311],.009),e("black",[j*.047,.702,.751],[j*.047,.67,.809],.009,6),n("navy",j*.132,.561,.62,.122,.262,.311,-.112),n("mustard",j*.132,.657,.61,.131,.085,.318,-.112),e("rubber",[j*.133,.686,.44],[j*.133,.686,.78],.027),e("mustard",[j*.133,.686,.774],[j*.133,.686,.784],.019),n("midnight",j*.132,.46,.624,.126,.05,.314,-.112),n("ivory",j*.132,.491,.786,.09,.024,.006,-.112);for(const g of[.515,.694])n("black",j*.2,.62,g,.012,.155,.024,-.112),n("brass",j*.207,.572,g+.005,.006,.03,.032)}for(let j=0;j<6;j++)n("metal",0,.702,.324+j*.088,.19,.012,.022);n("black",0,.67,.808,.177,.052,.034),n("alarm",0,.671,.828,.132,.027,.008),e("metal",[0,.306,0],[0,.863,.151],.02),e("paint",[0,.306,0],[0,.724,.113],.032),e("mustard",[0,.69,.104],[0,.731,.115],.034),i("black",0,.849,.158,.083,.032,.1),i("rubber",0,.873,.186,.091,.025,.099),i("rubber",0,.875,.074,.045,.022,.102,-.054),e("paint",[0,.306,0],[0,.728,-.52],.048,12),e("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),e("paint",[0,.697,-.533],[0,.869,-.494],.037),e("cream",[0,.743,-.523],[0,.785,-.513],.038),e("midnight",[0,.485,.051],[0,.821,-.505],.019),n("black",0,.559,-.224,.121,.087,.378,.682),n("navy",0,.573,-.213,.124,.069,.326,.682);for(const j of[-1,1]){n("metal",j*.063,.641,-.289,.008,.053,.022,.682);for(let g=0;g<4;g++)n("led",j*.064,.52+g*.012,-.15-g*.015,.005,.015,.009,.682)}z("black",.081,.327,.59,.043,.008);for(const j of[-1,1])e("rubber",[.081,.306+j*.097,0],[.081,.327+j*.043,.59],.005,6);b(S),z("black",.081,0,0,.097,.009);for(let j=0;j<5;j++){const g=j*Me*.4;e("metal",[.081,0,0],[.081,.097*Math.cos(g),.097*Math.sin(g)],.009,6)}e("metal",[-.117,0,0],[.117,0,0],.027);for(const j of[-1,1])e("black",[j*.102,0,0],[j*.102,j*.167,0],.012),e("metal",[j*.102,j*.167,0],[j*.148,j*.167,0],.009);C.crank=b(S),C.crank.name="crank",C.crank.position.y=.306,n("rubber",0,0,0,.092,.024,.074),n("mustard",0,0,.038,.062,.012,.004);const v=b(C.crank),B=v.clone();return v.position.set(.148,.167,0),B.position.set(-.148,-.167,0),C.crank.add(B),C.pedals=[B,v],C}function u(C){const S=C.root.clone();S.name="Skyway · Xe máy điện",o.add(S);const O=S.getObjectByName("frame");n("midnight",0,.863,.701,.371,.159,.264),n("mustard",0,.944,.701,.382,.036,.275),n("rubber",0,.921,.702,.38,.012,.273),n("metal",0,.905,.845,.061,.047,.009),n("alarm",0,.828,.835,.254,.018,.005);for(const v of[-1,1]){n("cream",v*.191,.864,.701,.008,.027,.216),i("mustard",v*.2,.504,.328,.031,.096,.232,-.06);for(const B of[.267,.313])n("ivory",v*.231,.509,B,.004,.092,.022,.54);n("led",v*.231,.473,.41,.006,.013,.122)}return b(O),{root:S,frame:O,steer:S.getObjectByName("steer"),back:S.getObjectByName("back"),front:S.getObjectByName("front")}}function t(){n("black",0,-.091,0,1.17,.154,2.14),n("metal",0,-.012,0,1.2,.024,2.164);for(const S of[-1,1]){n("mustard",S*.554,-.041,0,.084,.09,2.18),n("mustard",0,-.041,S*1.052,1.024,.09,.076),n("rubber",S*.332,.002,0,.279,.004,1.968),n("black",S*.114,.002,0,.017,.004,1.955),n("metal",S*.489,-.121,0,.145,.133,2.032);for(const O of[-.82,0,.82])n("ember",S*.557,.006,O,.03,.005,.251),n("ember",S*.5975,-.046,O,.005,.021,.254);for(let O=-5;O<=5;O++)n("ash",S*.332,.005,O*.183,.235,.003,.021);for(const O of[-.929,.929])e("brass",[S*.558,.003,O],[S*.558,.008,O],.018,6)}const C=b(o);return C.name="Skyway · lift",C}function m(C,S){const{root:O,frame:v,steer:B,back:j,front:g,crank:M,pedals:A}=C;O.visible=!0,O.position.set(S.x,S.y,S.z),O.rotation.set(S.grade||0,S.yaw,0,"YXZ"),v.rotation.z=S.lean,B.rotation.y=S.bar,j.rotation.x=g.rotation.x=S.spin,M&&(M.rotation.x=S.crank,A[0].rotation.x=A[1].rotation.x=-S.crank)}const a=Un.map((C,S)=>w(S));function c(C,S){function O(g,M,A=!1){const E=l.length;M();for(let N=E;N<l.length;N++)l[N].o.joint=4+g+(A?3:0)}function v(g){n("metal",0,.823,.655,g,.042,.36);for(const M of[-1,1])e("metal",[M*.133,.67,.68],[M*.175,.821,.763],.014,4)}function B(g,M,A,E,N,p,x,V=0){f(g,(S?new We(1,7,4):new Uo(1,0)).scale(N,p,x).rotateZ(V).translate(M,A,E))}function j(g,M){if(n(g,0,M,.654,.516,.172,.342),n(g,0,M+.087,.654,.542,.026,.365),!!S){n("midnight",0,M+.008,.828,.471,.083,.007);for(let A=-4;A<=4;A++)n(g,.053*A,M+.008,.833,.022,.094,.007);for(const A of[-1,1])n("black",A*.259,M+.019,.654,.005,.045,.117)}}C==="motorbike"?(O(0,()=>{v(.521),e("tarp",[-.292,.938,.634],[.292,.938,.634],.105,S?10:6);for(const g of[-1,1])n("navy",g*.225,.644,.575,.149,.333,.359,-.067),n("mustard",g*.225,.739,.571,.165,.127,.362,-.067),n("chalk",g*.225,.595,.763,.109,.023,.008,-.067),e("black",[g*.162,.938,.634],[g*.19,.938,.634],.11,S?10:6),S&&(e("midnight",[g*.292,.938,.634],[g*.297,.938,.634],.065,8),n("rubber",g*.176,.876,.746,.026,.143,.012),n("brass",g*.176,.873,.755,.035,.028,.01),n("black",g*.225,.725,.761,.03,.167,.015,-.067),n("metal",g*.225,.699,.77,.041,.034,.01))}),O(1,()=>{v(.484),n("cardboard",0,.96,.653,.504,.231,.367),n("cardboard",.014,1.16,.644,.413,.168,.344),n("cream",0,.962,.839,.069,.222,.005),n("cream",.014,1.158,.819,.061,.16,.005),n("cream",.014,1.246,.644,.061,.005,.342);for(const g of[-1,1])if(e("red",[g*.211,.815,.846],[g*.143,1.248,.821],.01,4),n("red",g*.143,1.248,.644,.018,.012,.358),S){e("red",[g*.211,.815,.459],[g*.143,1.248,.465],.01,4),n("ivory",g*.253,.964,.632,.006,.089,.148);for(const M of[-1,1])n("black",g*.258,.965+M*.017,.624,.004,.012,.109)}})):C==="scooter"?(O(0,()=>{v(.534),j("red",.93);for(const g of[-1,1])n("linen",g*.187,.935,.842,.018,.238,.012),B("plant",g*.114,1.089,.659,.145,.124,.165),B("leaves",g*.226,1.114,.661,.084,.186,.062,-g*.67);for(let g=0;g<(S?9:5);g++){const M=g*2.4,A=Math.cos(M)*(.09+.117*(g%2)),E=.643+Math.sin(M)*.129,N=1.214+.051*Math.sin(M*.6)-.053*(g%2);B(g%3?"yellow":"orange",A,N,E,.083,.074,.084),S&&e("green",[.83*A,1.032,E],[A,N,E],.009,4)}}),O(1,()=>{n("black",0,.641,-.692,.343,.015,.258),B("fabric",0,.749,-.705,.172,.128,.125),B("leaves",-.096,.841,-.728,.085,.126,.061,.35),B("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const g of[-1,1])e("metal",[g*.079,.598,-.528],[g*.146,.643,-.744],.009,4),n("brass",g*.169,.714,-.811,.01,.156,.011),n("brass",g*.169,.79,-.688,.01,.012,.259);if(n("brass",0,.79,-.814,.341,.016,.012),S){for(let g=-3;g<=3;g++)n("metal",g*.044,.714,-.811,.005,.152,.006);for(const g of[.684,.738])n("metal",0,g,-.814,.342,.007,.006)}},!0)):(O(0,()=>{v(.549);for(const g of[-1,1]){const M=g*.132;if(e("tarp",[M,.844,.668],[M,1.144,.668],.127,S?10:6),B("tarp",M,1.142,.668,.131,.097,.131),e("tarp",[M,1.211,.668],[M,1.27,.668],.046,6),e("ivory",[M,1.264,.668],[M,1.294,.668],.052,6),S){for(const A of[.875,1.086])e("bluePaint",[M,A,.668],[M,A+.018,.668],.131,10);n("black",g*.266,.988,.664,.013,.044,.238),n("metal",g*.265,.906,.775,.018,.191,.016)}}n("black",0,.988,.793,.54,.044,.017),n("cream",0,.99,.806,.123,.062,.01)}),O(1,()=>{v(.542),j("green",.93),j("green",1.116),n("tarp",0,1.232,.655,.548,.061,.369);for(const g of[-1,1])n("mustard",g*.156,1.04,.847,.019,.454,.012),n("mustard",g*.156,1.269,.654,.019,.011,.393),S&&n("metal",g*.156,1.113,.856,.033,.042,.011)}),O(2,()=>{v(.43),n("paint",0,.994,.694,.457,.309,.352),n("black",0,1.144,.694,.464,.018,.364),n("chalk",0,1.162,.694,.469,.024,.366),n("chalk",0,1.038,.874,.452,.051,.009);for(const g of[-1,1])n("chalk",.23*g,1.038,.694,.009,.051,.356),d(.164*g,.927,.874,.074,.043,.011),S&&(n("black",.147*g,.996,.881,.019,.311,.008),n("metal",.147*g,1.078,.887,.04,.042,.009),n("rubber",.147*g,1.176,.694,.019,.009,.37))}))}function d(...C){n("alarm",...C),l[l.length-1].o.stop=!0}function k(C,S){var et;const O=C==="motorbike",v=S?10:6,B=(W,ce,ke,Be,_e,ue,Pe,Le=0)=>f(W,new We(1,v,S?6:4).scale(_e,ue,Pe).rotateX(Le).translate(ce,ke,Be)),j=(W,ce,ke,Be,_e,ue=Me*2)=>f(W,new gt(Be,_e,S?6:4,S?20:12,ue).rotateY(Me/2).translate(0,ce,ke)),g=W=>{if(j("rubber",.26,W,.206,.054),S){j("metal",.26,W,.15,.013),n("mustard",0,.378,W,.027,.036,.023);for(let ce=0;ce<6;ce++){const ke=ce*Me/3;e("metal",[0,.26,W],[0,.26+.15*Math.cos(ke),W+.15*Math.sin(ke)],.012,4)}}e("black",[-.06,.26,W],[.06,.26,W],S?.085:.161,v),S&&e("brass",[-.086,.26,W],[.086,.26,W],.03,8)};g(.59);const M=l.length;g(-.59);const A=l.length;j("paint",.26,-.59,.298,O?.021:.046,Me);for(const W of[-1,1])e(O?"brass":"metal",[W*.079,.26,-.59],[W*.065,.94,-.45],.024,6),e("rubber",[0,.991,-.448],[W*.33,1.01,-.424],.022,6),S&&(e("metal",[W*.079,.26,-.59],[W*.074,.448,-.55],.03,6),e("metal",[W*.19,1.013,-.434],[W*.297,1.163,-.52],.008,4),B("black",W*.297,1.163,-.523,.066,.045,.021),B("metal",W*.297,1.163,-.509,.059,.036,.012),e("black",[W*.069,.921,-.485],[W*.154,.919,-.53],.013,4),B("ember",W*.155,.919,-.54,.029,.024,.036));if(O)e("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),e("midnight",[0,.94,-.425],[0,.94,-.612],.116,v),e("metal",[0,.94,-.611],[0,.94,-.641],.119,S?16:10),e("bulb",[0,.94,-.642],[0,.94,-.65],.093,S?16:10),S&&n("black",0,.94,-.651,.19,.01,.005);else if(B("paint",0,.684,-.472,.173,.312,.089,.243),B("paint",0,.956,-.517,.177,.104,.11),n("black",0,.944,-.602,.275,.095,.065),n("led",0,.95,-.638,.237,.048,.014),S){n("metal",0,.948,-.651,.024,.066,.014);for(const W of[-1,1])n("chalk",W*.066,.697,-.556,.028,.196,.012,.24)}const E=l.length;B("rubber",0,.706,.311,.188,.079,.414,-.071),n("black",0,.633,.588,.319,.094,.29),n("alarm",0,.616,.748,.178,.046,.051),d(0,.658,.739,.287,.019,.026);for(const W of[-1,1])e("metal",[W*.084,.26,.59],[W*.078,.326,.006],.032,6),e("black",[W*.092,.26,.59],[W*.118,.624,.408],.024,6),S&&(e("metal",[W*.094,.29,.575],[W*.109,.513,.463],.032,6),n("rubber",W*.198,.261,-.085,.095,.03,.137),B("ember",W*.144,.601,.719,.027,.022,.036));if(O){B("paint",0,.684,-.197,.162,.139,.266,-.211),B("paint",0,.554,.264,.154,.134,.291,-.092),n("black",0,.431,-.066,.22,.224,.27),e("metal",[.13,.211,.171],[.13,.383,.801],.065,v);for(const W of[-1,1])e("black",[W*.073,.315,-.196],[W*.063,.798,-.444],.023,6),e("black",[W*.117,.292,-.162],[W*.141,.651,.331],.021,6),S&&(e("metal",[W*.107,.358,-.117],[W*.197,.26,-.085],.016,5),e("chalk",[W*.152,.711,-.289],[W*.162,.693,-.191],.012,5),e("chalk",[W*.162,.693,-.191],[W*.14,.672,-.064],.012,5),e("metal",[W*.149,.677,.45],[W*.14,.788,.687],.011,5));if(S){e("metal",[0,.799,-.227],[0,.835,-.227],.041,10),e("black",[.13,.375,.779],[.13,.39,.817],.043,10),e("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),e("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let W=0;W<5;W++)n("metal",0,.384+.027*W,-.086,.272,.011,.249)}}else if(n("black",0,.238,-.058,.394,.083,.65),n("paint",0,.365,-.309,.265,.137,.345,.91),B("paint",0,.487,.278,.224,.207,.471,-.109),n("midnight",0,.41,.06,.339,.238,.202),S)for(const W of[-1,1]){e("chalk",[W*.218,.521,.19],[W*.225,.509,.313],.012,5);for(let ce=0;ce<4;ce++)n("black",W*.22,.465,.263+ce*.026,.009,.049,.009,-.47)}if(S){n("black",0,.552,.693,.111,.109,.031,-.21),n("ivory",0,.512,.721,.149,.096,.021,-.21);for(let W=-2;W<=2;W++)n("black",.023*W,.512,.731,.012,.039,.008,-.21)}c(C,S);let N=0,p=0;for(const{g:W}of l)N+=W.attributes.position.count,p+=((et=W.index)==null?void 0:et.count)??W.attributes.position.count;const x=new wt,V=new Uint16Array(p),I=new No(N*3,3),K=new Pn(N*4,4,!0),oe=new qn(N*4,4),se=new Pn(N*4,4),me=new $t,xe=W=>Math.round(Math.sqrt(W)*255);let Ye=0,ge=0;for(let W=0;W<l.length;W++){const{mat:ce,g:ke,o:Be}=l[W],_e=ce===ht.paint?-2:ce===ht.chalk?-3:-1,ue=Be.joint??(W<M?1:W<A?2:W<E?3:0),{position:Pe,normal:Le}=ke.attributes;me.set("#"+ce[1]);const tt=xe(me.r),Et=xe(me.g),Ot=xe(me.b),Ft=Math.round((ce[2]||0)*100),yt=Be.stop?6:ce[3]||0;for(let pe=0;pe<Pe.count;pe++){const je=Ye+pe;I.setXYZ(je,Pe.getX(pe),Pe.getY(pe),Pe.getZ(pe)),K.setXYZ(je,Le.getX(pe),Le.getY(pe),Le.getZ(pe)),oe.setXYZW(je,tt,Et,Ot,ce[0]),se.setXYZW(je,_e,ue,Ft,yt)}if(ke.index)for(const pe of ke.index.array)V[ge++]=Ye+pe;else for(let pe=0;pe<Pe.count;pe++)V[ge++]=Ye+pe;Ye+=Pe.count}return x.setAttribute("position",I),x.setAttribute("normal",K),x.setAttribute("tint",oe),x.setAttribute("params",se),x.setIndex(new Io(V,1)),l.length=0,x}const R=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5"].map(C=>new $t("#"+C)),P=new WeakMap;function H(C,S){let O=P.get(C);O||(O={time:S,speed:C.speed,until:-1},P.set(C,O));const v=S-O.time;return v<0||v>.25?O.until=-1:v>0&&O.speed-C.speed>1.1*v&&(O.until=S+.21),O.time=S,O.speed=C.speed,C.speed<.16?1:Math.max(0,Math.min(1,(O.until-S)/.09))}function q(){const S=[Object.create(null),Object.create(null)],O=[],v=new Xe({glslVersion:h.glslVersion,uniforms:h.uniforms,side:h.side,vertexShader:`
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
    }`});function B(p,x,V){const I=new fn(x,V,32);return I.name=p,I.count=0,I.visible=!1,I.instanceMatrix.setUsage(Re),I.frustumCulled=!1,o.add(I),I}const j=L.material.clone();j.vertexShader=j.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const g=B("Skyway · contacts",L.geometry,j);function M(p,x){const V=S[+x];if(V[p.kind])return V[p.kind];const I=p.kind+(x?".near":".far"),K=B("Skyway · "+I,k(p.kind,x),v),oe=se=>new lt(new Float32Array(se*32),se).setUsage(Re);return K.geometry.setAttribute("drive",oe(4)),K.geometry.setAttribute("payload",new lt(new Uint8Array(32),1).setUsage(Re)),K.instanceColor=oe(3),O.push(K),V[p.kind]=K,K}const A=new Ce,E=new un(0,0,0,"YXZ");function N(p){p.visible=p.count>0,p.visible&&(p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0,p.geometry.attributes.drive.needsUpdate=!0,p.geometry.attributes.payload.needsUpdate=!0))}return p=>{var V;const x=((V=h.uniforms.time)==null?void 0:V.value)??0;g.count=0;for(const I of O)I.count=0;if(p){for(const I of p.traffic)if(I.visible){const K=(p.x-I.x)**2+(p.y-I.y)**2+(p.z-I.z)**2,oe=M(I,K<169),se=oe.count++;A.makeRotationFromEuler(E.set(I.grade,I.yaw,I.lean)).setPosition(I.x,I.y,I.z),oe.setMatrixAt(se,A),oe.setColorAt(se,R[I.style]),oe.geometry.attributes.drive.setXYZW(se,Math.cos(I.spin),Math.sin(I.spin),Math.sin(I.bar),H(I,x)),oe.geometry.attributes.payload.setX(se,I.style%3),A.makeRotationFromEuler(E.set(I.grade,I.yaw,0)).setPosition(I.x,I.y+.012,I.z),g.setMatrixAt(g.count++,A)}}N(g);for(const I of O)N(I)}}let G,F,U,_;const X=Fa(o,h.uniforms,R,H);return(C,S=0,O,v)=>{var g,M;const B=(g=C==null?void 0:C.bike)!=null&&g.sky?C.bike:null,j=(M=C==null?void 0:C.fleet)==null?void 0:M.bikes;if(j)for(let A=0;A<a.length;A++)j[A]===B?a[A].root.visible=!1:m(a[A],j[A]);G&&(G.root.visible=!1),F&&(F.root.visible=!1),U&&(U.visible=!1),B!=null&&B.traffic?(_??(_=q()))(B):_==null||_(null),X(B,S,O,v),B&&(m(B.pedal?G??(G=s()):F??(F=u(a[1])),B),B.lift&&(U??(U=t()),U.visible=!0,U.position.set(B.x,B.y,B.z),U.rotation.set(B.grade||0,B.yaw,0,"YXZ")))}}function Da(o,h){const r=[];function l(f,b,n,i,e,z=!1){const L=[],T=new be(f,b,n);function y(c,d="17242a",k=.36,R=0){c.rotateY(i),c.translate(f,b,n),L.push({g:c,mat:[R?10:k>.4?11:12,d,k,R],gain:1,o:{}})}const w=(c,d,k,R,P,H,q,G,F)=>y(new Je(c,d,k).translate(R,P,H),q,G,F),s=z?.26:.3;e===4&&w(.17,1.02,.16,0,-.51,0,"657974",.71),w(s,.033,.19,0,.018,0),w(s-.025,.006,.17,0,.037,0,"95a8a6",.8),w(s*.63,.006,.002,0,.018,.096,"80fff9",0,3);for(let c=0;c<6;c++)w(.009,.008,.01,-s*.4+c*.022,.042,.07,c%2?"25222a":"d47b3a");const u=ra(e),t=e===0?.154:e===5?.255:e===1?.19:.118;w(.025,t,.024,0,t/2,-.052,"b38957",.75),w(.085,.025,.085,0,t,-.026);for(const c of u.children){const d=c.geometry,k=c.material;k.name==="steel"&&d.attributes.position.count>27e3||(e===0&&d.rotateX(.5),e===5&&d.rotateZ(Math.PI),d.translate(0,t,0),y(d,k.color.getHexString(),k.metalness,k.emissiveIntensity>1?2:0),k.dispose())}if(z){const c=[[0,.051,.014],[-.1,.042,.114],[-.08,.018,.159],[.1,.018,.185],[.21,.016,.134],[.19,.06,.048],[.11,.116,.006]];y(new rn(new an(c.map(d=>new be(...d))),31,.006,7),"eb7731")}const[[,m]]=Qe({parts:L}),a=new we(m,h);a.name="Display "+e,o.add(a),r.push([a,T])}return l(24.365,.775,6.47,.28,0,!0),l(26.981,1.287,21.144,-Math.PI/2,5),l(26.971,1.287,22.74,-Math.PI/2,1),l(41.305,1.023,30.942,Math.PI,4),l(24.887,1.105,41.075,Math.PI,3),f=>{for(const[b,n]of r)b.visible=n.distanceToSquared(f)<83}}const Vn=`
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
`;function $n(o){return o.minFilter=o.magFilter=pn,o.generateMipmaps=!1,o.needsUpdate=!0,{value:o}}const Ga="./",Ha="?b=134fa267e88a";async function xt(o,h="auto"){const r=await fetch(Ga+o+Ha,{priority:h});if(!r.ok)throw Error(o+" HTTP "+r.status);return r}function dn(o){if(o.version!==1||!Number.isInteger(o.size)||o.size<1||o.grid.length!==3||!o.grid.every(h=>Number.isInteger(h)&&h>0)||!(o.step>0))throw Error("Wrong GI format")}async function tn(o){const h=await(await xt(o+"bake.json")).json();dn(h);const[r,l,f]=await Promise.all(["lit","shed","sh"].map(async b=>new Uint8Array(await(await xt(o+b+".bin")).arrayBuffer())));return{meta:h,lit:r,off:l,volume:f}}async function qa(o,h){if(!globalThis.DecompressionStream)return tn(o);try{const l=(await xt("fast/"+h+".pack")).body.pipeThrough(new DecompressionStream("gzip")),f=new Uint8Array(await new Response(l).arrayBuffer()),b=f.indexOf(10);if(b<1||b>4096)throw Error("Missing bake header");const n=JSON.parse(new TextDecoder().decode(f.subarray(0,b)));dn(n);const i=b+1,e=n.size*n.size*4;if(f.length!==i+e*2+n.grid.reduce((z,L)=>z*L,24))throw Error("Invalid bake length");return{meta:n,lit:f.subarray(i,i+e),off:f.subarray(i+e,i+e*2),volume:f.subarray(i+e*2)}}catch(r){return console.warn("Retrying from original lightmaps.",r.message),tn(o)}}function Qn(o,h){const[r,l,f]=o.grid;if(h.length!==r*l*f*24)throw Error("Wrong probe count");const b=r*l*4,n=new Uint8Array(b),i=new Uint8Array(f*6),e=z=>z%6*f+Math.floor(z/6);for(let z=0;z<i.length;z++){if(i[z]||e(z)===z)continue;n.set(h.subarray(z*b,(z+1)*b));let L=z;for(;;){const T=e(L);if(i[L]=1,T===z)break;h.copyWithin(L*b,T*b,(T+1)*b),L=T}h.set(n,L*b)}return $n(new Co(h,r,l*6,f))}function Wa({meta:o,lit:h,off:r,volume:l}){const{size:f}=o;if(h.length!==f*f*4||r.length!==h.length)throw Error("Wrong lightmap size");const b=n=>$n(new Wn(n,f,f,Ro,Xn));return{fcLightmapLit:b(h),fcLightmapShed:b(r),fcProbeVolume:Qn(o,l),fcProbeOrigin:{value:new be(...o.origin)},fcProbeSize:{value:new be(...o.grid)},fcProbeStep:{value:o.step}}}function Xa(){let h=(l=>l.replace(/fc[A-Z]\w*/g,f=>"d"+f).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(Vn)+Vn.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const r={};for(const l of["","d"])for(const f of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])r[l+"fc"+f]={value:null};return{glsl:h,uniforms:r}}async function Jn(o=!1,h=()=>{}){const r=await Promise.all(["day","night"].map(async(b,n)=>{const i=n?"gi/night/":"gi/",e=await(o?tn(i):qa(i,b)),z=Wa(e);return h(b),{path:i,meta:e.meta,uniforms:z}})),l={...r[0].uniforms,...Object.fromEntries(Object.entries(r[1].uniforms).map(([b,n])=>["d"+b,n]))};async function f(b){const n=r[b],i=n.meta;if(o||i.step<=.625)return;const e=await(await xt(n.path+"bake.json","low")).json();if(dn(e),e.step>=i.step||e.origin.join()!==i.origin.join()||e.grid.some((y,w)=>(y-1)*e.step!==(i.grid[w]-1)*i.step))return;const z=await(await xt(n.path+"sh.bin","low")).arrayBuffer(),L=Qn(e,new Uint8Array(z));return{prefix:b?"d":"",t:L.value,meta:e}}return{uniforms:l,meta:r[0].meta,refine:f}}function nn(o,h,r){const l=new Lo(o,h,h,r);return l.wrapS=l.wrapT=Vo,l.magFilter=pn,l.minFilter=Yn,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,{value:l}}function Ya(o,h,r,l,f,b,n,i){const e=l-1,z=l*4,L=f*l/(510*b);let T=n*z;for(let y=n;y<i;y++){const w=y*z,s=(y-1&e)*z,u=(y+1&e)*z;for(let t=0;t<l;t++){const m=t*4+1,a=w+m,c=o[a];h[T++]=2*o[a-1]-c,h[T++]=2*o[a+1]-c,h[T++]=c;const d=(o[w+(t-1&e)*4+1]-o[w+(t+1&e)*4+1])*L,k=(o[s+m]-o[u+m])*L,R=127.5/Math.sqrt(1+d*d+k*k);r[T]=128+d*R,h[T++]=Math.trunc(128+k*R)}}}async function eo(o){if(typeof createImageBitmap!="function")return o;const h=await fetch(o);if(!h.ok)throw Error("Unable to load "+o);return h.blob()}async function to(o){if(typeof o!="string")return createImageBitmap(o);const h=new Image;return h.src=o,await h.decode(),h}function no(o){o.close?o.close():o.removeAttribute("src")}async function on(o=()=>{}){const h=document.createElement("canvas");try{const f=["alb","nrm","arh"],b=await Promise.all(f.map(z=>eo("./fast/"+z+".webp"))),n=new Uint8Array(13*512*512*4),i=new Uint8Array(n.length);h.width=h.height=512;const e=h.getContext("2d",{willReadFrequently:!0});for(const[z,L]of f.entries()){const T=await to(b[z]);try{if(T.width!==2048||T.height!==2048)throw Error("Material sheet size");for(let y=0;y<13;y++){e.drawImage(T,y%4*512,(y>>2)*512,512,512,0,0,512,512);const w=e.getImageData(0,0,512,512).data,s=y*512*512*4;if(z===1)for(let u=0;u<w.length;u+=4)n[s+u+3]=w[u],i[s+u+3]=w[u+1];else _a(z===0?n:i,w,s)}}finally{no(T)}o(L)}return{albedo:nn(n,512,13),packedMap:nn(i,512,13)}}catch(r){console.warn("Retrying with separate materials.",r.message);const l=await mn(512);for(const f of["alb","nrm","arh"])o(f);return l}finally{h.width=h.height=0}}function _a(o,h,r){for(let l=0;l<h.length;l+=4)o[r+l]=h[l],o[r+l+1]=h[l+1],o[r+l+2]=h[l+2]}const En=o=>new Uint8Array(o.buffer,o.byteOffset,o.byteLength);async function mn(o,h,r){const l=await(await fetch("./textures/sets.json")).json(),f=!!(h&&(r!=null&&r.copyTextureToTexture)),b=document.createElement("canvas");b.width=b.height=o;const n=b.getContext("2d",{willReadFrequently:!0});async function i(u){const t=await to(await eo(u));try{if(o===2048&&(t.width!==o||t.height!==o))throw Error("Invalid Ultra resolution: "+u);return n.drawImage(t,0,0,o,o),n.getImageData(0,0,o,o).data}finally{no(t)}}const e=f?new Wn(null,o,o):null,z=new be,L=l.length,T=o*o*4,y=()=>nn(f?null:new Uint8Array(T*L),o,L),w={packedMap:y(),albedo:y()};async function s(u,t,m){if(!f){u.image.data.set(t,m*T);return}await h(),e.image.data=En(t),u.generateMipmaps=m===L-1,r.copyTextureToTexture(e,u,null,z.set(0,0,m)),e.image.data=null}try{if(f)for(const{value:m}of Object.values(w))m.source.dataReady=!1,await h(m);const u=o===2048,t=u?new Uint8ClampedArray(T):null;for(const[m,[a,,,c,d]]of l.entries()){const k=(u?"./hi/":"./textures/")+a+"-",R=u?["alb","relief"]:["alb","arh","nrm"],P=await Promise.allSettled(R.map(F=>i(k+F+".webp"))),H=P.find(F=>F.status==="rejected");if(H)throw H.reason;const q=En(P[0].value),G=P[1].value;if(u){let F=performance.now();for(let U=0;U<o;U+=128)Ya(G,t,q,o,c,d,U,U+128),f&&performance.now()-F>5&&(await h(),F=performance.now())}else{const F=P[2].value;for(let U=0;U<T;U+=4)q[U+3]=F[U],G[U+3]=F[U+1]}await s(w.packedMap.value,u?t:G,m),await s(w.albedo.value,q,m)}if(h&&!f)for(const{value:m}of Object.values(w))await h(m);return w}catch(u){for(const{value:t}of Object.values(w))t.dispose();throw u}finally{e&&(e.image.data=null,e.dispose()),b.width=b.height=0}}const Kt=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
`,On=`const float INV_PI=.318309886;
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
`,Fn=`in vec4 tint,params;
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
`,Bn=`in vec4 pigments,props; in vec3 wp,wn;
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
`,Za=`in vec2 vUv;out vec4 color;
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
`,Ka=`in vec2 vUv;out vec4 color;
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
`,Z=o=>({value:o}),Oe=(...o)=>new be(...o),pt=(o=1,h=1,r=!1,l=!1)=>new Jt(o,h,{depthBuffer:r,depthTexture:r?new _n(o,h,Zn):null,type:Bo,generateMipmaps:l,minFilter:l?Yn:pn}),$a="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",ze=(o,h,r=$a,l={})=>new Xe({glslVersion:cn,vertexShader:r,fragmentShader:h,uniforms:o,depthWrite:!1,depthTest:!1,...l});function Qa(o,h){return Promise.all([Jn(o.capture,h),o.capture?mn([512,1024,2048][o.tier]):on(h)]).catch(r=>({error:r}))}async function fr(o,h,r,l=Qa(r),f=()=>{},b=async()=>{}){const n=new Ho({canvas:o,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!n.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const i=new jn(64,1,.039,155),e=new Nt,z=new Nt,L=new Sn(-1,1,1,-1,0,1),T=new Sn(-22.7,22.7,17.025,-17.025,.1,83),y={format:Fo,type:Oo};function w(){if(r.capture)return!1;const D=n.getContext(),Y=new Jt(4,4,{...y,depthBuffer:!1});try{return n.setRenderTarget(Y),D.checkFramebufferStatus(D.FRAMEBUFFER)===D.FRAMEBUFFER_COMPLETE}finally{n.setRenderTarget(null),Y.dispose()}}const s=w();function u(D,Y){const $=pt(1,1,D,Y);return s&&Object.assign($.texture,y),$}const t=u(!0,!1),m=u(!0,!0),a=new Jt(1,1,{format:Eo,type:Xn,depthTexture:new _n(1,1,Zn)}),c=pt(),d=u(!1,!0),k=pt(64,64,!1,!0);let R=pt(),P=pt(),H=new Ce,q=!0,G=0,F=!0;const U=Xa(),_={albedo:Z(null),packedMap:Z(null)};let X=Oe(...Po).normalize(),C=new Ce,S=new Ce,O=new Ce;const v={roadLight:Z(null),feed:Z(new Ct(1,1)),cupSwing:Z(0),...U.uniforms,..._,rain:Z(0),shower:Z(0),rotor:Z(0),night:Z(0),supply:Z(1),time:Z(0),shed:Z(0),heat:Z(0),wet:Z(.78),flicker:Z(1),quality:Z(r.tier),lamp:Z(0),fog:Z(1),eye:Z(i.position),front:Z(Oe()),sun:Z(X),sunlight:Z(Oe(10.6,7.27,4.02)),shadow:Z(a.depthTexture),lightMatrix:Z(C),lampBounds:Z(null),practical:Z([]),power:Z([]),lights:Z(0),splash:Z(0),mirror:Z(null),reflectOn:Z(0),reflectedView:Z(O),clipInv:Z(S),size:Z(new Ct),zBuffer:Z(t.depthTexture),src:Z(t.texture),vol:Z(c.texture),meter:Z(null),bloom:Z(d.texture),ev:Z(0),previous:Z(H),t:Z(0),speed:Z(0),shutterMix:Z(0),focus:Z(6),edge:Z(1),roll:Z(0),hdr:Z(0),flare:Z(0),sunUV:Z(new Ct)},B=Kt+`
`+U.glsl+`
`,j=ze(v,B+On+Bn,Fn,{depthWrite:!0,depthTest:!0,side:vt}),g=ze(v,`#define SHARD
`+B+On+Bn,Fn,{transparent:!0,side:vt,depthTest:!0,forceSinglePass:!0}),M=new we(new We(128,32,16),ze(v,`in vec3 ray;uniform float night;uniform vec3 sun,sunlight;out vec4 color;void main(){
 vec3 v=normalize(ray);float c=dot(v,sun);float horizon=exp(-6.*abs(v.y));
 vec3 sky=mix(vec3(.57,1.12,1.93),vec3(3.95,3.03,2.17),horizon);
 // Same source extinction as the surfaces, haze and flare.
 vec3 disk=sunlight*(.15/(1.014-c)+63.*smoothstep(.999982,.999992,c))/10.6;
 color=vec4(mix(sky,vec3(.013,.022,.062)*(1.+horizon),night)+disk,1.);}`,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:Do,depthTest:!0}));M.renderOrder=4,e.add(M);let A=194;const E=()=>(A=Math.imul(1664525,A)+1013904223>>>0)/4294967296,N=new wt,p=[];for(let D=0;D<5900;D++)p.push(E()*21-7.8,E()*8,E()*29-14.5);N.setAttribute("position",new Vt(p,3));const x=new Hn(N,ze(v,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",Kt.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:Qt}));e.add(x);const V=ze({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:vt,colorWrite:!1}),I=ze(v,B+Za),K=new we(new bt(2,2),I);K.frustumCulled=!1,z.add(K);function oe(D,Y){K.material=D,n.setRenderTarget(Y),n.render(z,L)}const se=ze({src:v.src},`in vec2 vUv; uniform sampler2D src;out vec4 outC;
 void main(){vec3 x=min(texture(src,vUv).rgb,vec3(8.));outC=vec4(max(x-.825,0.),1.);}`),me=ze({src:v.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),xe=ze({avg:Z(k.texture),old:Z(null),dt:Z(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),Ye=ze(v,Kt+Ka),ge=new jn,et=new Tn(Oe(0,1,0),-.009),W=v.size.value,ce=new Nt;for(const D of[j,g,I,se,me,xe,V])ce.add(new we(K.geometry,D));const ke=new Nt;ke.add(new we(K.geometry,Ye)),n.setRenderTarget(t);const Be=n.compileAsync(ce,L);n.setRenderTarget(null);const _e=n.compileAsync(ke,L),ue=typeof h=="function"?await h():h,Pe=da(ue.events);v.roadLight.value=Pe.data;const Le=ha(e,v,ue.events),tt=ga(ue);v.practical.value=tt.positions,v.power.value=tt.power,v.lampBounds.value=tt.bounds,v.lights.value=ue.lights.length;const Et=Ta(e,j),Ot=Ia(e,j),Ft=La(e,j);function yt(D){for(const Y of[D.index,...Object.values(D.attributes)])Y.onUpload(function(){this.array=null})}function pe(D){var Y;return!r.capture&&((Y=D==null?void 0:D.image)!=null&&Y.data)&&(D.onUpdate=$=>{$.image.data=null}),D}const je=[];for(let[D,Y]of ue.draws??Qe(ue)){ue.draws&&yt(Y);let $=new we(Y,D==="glass"?g:j);$.name=D,$.frustumCulled=!!ue.draws,$.renderOrder=D==="glass"?2:D==="out"?1:0,e.add($),je.push($)}ue.parts.length=0,f("mesh"),await b();const Bt=Pa(e,v,ze,E);let Se,De=null;const Dt=new $e;async function oo(D){let Y=performance.now();De=new $e,e.add(De),De.add(Dt),Se=za(D,r);for(let[$,ne,ie,re,le=0,he=0,Tt=0]of ue.labels){performance.now()-Y>25&&(await b(),Y=performance.now());const At=ze({...v,luminous:Z(/^(skyway-|nine-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test($)?2.2:0),print:Z(null)},B+`uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;out vec4 c;
   void main(){
    vec4 p=texture(print,tc); if(p.a<.025)discard;
    vec3 N=normalize(wn);vec3 l=probeGI(wp,N,shed)+.3183*sunlight*sunVisibility(wp,N)*max(0.,dot(N,sun));
    float beam=smoothstep(.824,.989,dot(front,normalize(wp-eye)));l+=lamp*beam*vec3(10.,11.,12.)/(.28+dot(wp-eye,wp-eye));
    l+=vec3(.16,.156,.141)/(1.+.23*distance(wp,eye));
    c=vec4(pow(p.rgb,vec3(2.2))*(l+luminous*feeder(wp)*(1.-.32*shed)),p.a);
   }`,"out vec3 wp,wn;out vec2 tc;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let He=new we(new bt(ie,re),At);He.position.set(...ne),He.rotation.set(Tt,le,he),He.renderOrder=1,(ne[1]+re*.5<7?Dt:De).add(He),Se.bind(He,$,ne[1]>3.2)}f("print"),await hn()}let ao;function hn(){return ao??(ao=ro())}async function ro(){const D=await l;if(l=null,D.error)throw D.error;const[Y,$]=D;vn(Y,$),await zo,f("gpu"),await b()}function vn(D,Y){for(const[$,ne]of Object.entries({...D.uniforms,...Y}))v[$].value=pe(ne.value);U.refine=D.refine,U.meta=D.meta}let Ge=0,nt=r.capture?r.tier:0,kt=!1,Mt=0,ot=!1;const Gt=new Set;function io(D){if(r.capture||!U.refine||Gt.has(D))return;Gt.add(D);const Y=Ee;U.refine(D).then($=>{if(!$||Y!==Ee)return;const{prefix:ne,t:ie,meta:re}=$,le=v[ne+"fcProbeVolume"];le.value.dispose(),le.value=pe(ie),v[ne+"fcProbeSize"].value.set(...re.grid),v[ne+"fcProbeStep"].value=re.step}).catch($=>{console.warn("Using compact lighting.",$.message)})}function so(){r.capture||!r.body||(r.tier&&io(r.night>=.5?1:0),nt!==r.tier&&!ot&&Ht(r.tier).catch(D=>{D.name!=="AbortError"&&(console.warn("Keeping current materials.",D.message),r.tier=nt,at())}))}async function Ht(D,Y=!1){const $=++Ge;ot=!0;try{await co(D,$,Ee,Y)}finally{$===Ge&&(ot=!1)}}async function co(D,Y,$,ne){if(rt)throw Error("Restoring graphics");if(D===nt){!ne&&r.tier!==D&&(r.tier=D,at());return}const ie=()=>{if($!==Ee||Y!==Ge)throw new DOMException("Detail selection changed","AbortError")},re=async he=>{ie(),he&&n.initTexture(pe(he)),await b(),ie()},le=D===0?await on():await mn([512,1024,2048][D],re,n);if($!==Ee||Y!==Ge){Object.values(le).forEach(he=>he.value.dispose());return}for(const he of Object.keys(le))v[he].value.dispose(),v[he].value=pe(le[he].value);nt=D,!ne&&r.tier!==D&&(r.tier=D,at())}const gn=va(),lo=ta();let zt=1,Pt=!1;function at(D=!1){D!==!0&&(gn.reset(),zt=1);const Y=Math.max(1,o.clientWidth),$=Math.max(1,o.clientHeight),[ne,ie]=Jo(Y,$,devicePixelRatio,r.tier,zt,r.capture,r.adaptive);W.set(ne,ie),i.aspect=Y/$,i.fov=Go.radToDeg(2*Math.atan(1.196/Math.max(1.12,i.aspect))),i.updateProjectionMatrix(),(o.width!==ne||o.height!==ie)&&n.setSize(ne,ie,!1),t.setSize(ne,ie);const re=[.33,.485,.705][r.tier],le=r.capture?re:[.32,.43,.54][r.tier];m.setSize(Math.ceil(ne*re),Math.ceil(ie*re)),c.setSize(Math.ceil(ne*le),Math.ceil(ie*le)),d.setSize(Math.ceil(ne/3),Math.ceil(ie/3));const he=r.capture?4096:[2048,3072,4096][r.tier];a.setSize(he,he*.75),D?v.reflectOn.value=0:(F=!0,q=!0)}const fo=Da(e,j);Aa(e,v);const bn=ia(e,v,B,!!ue.draws&&!r.capture),jt=e.getObjectByName("Shift workers"),uo=Ba(jt,j),po=pa(jt,j);function mo(){jt.visible=Bt.group.visible=!1;const D=Pt?Oe(-45,6,36):Oe(7,4,0);T.position.copy(D).addScaledVector(X,40),T.lookAt(D),T.updateMatrixWorld(),C.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),Le.visible=x.visible=M.visible=!1,De&&(De.visible=!1),e.overrideMaterial=V,je.forEach(Y=>Y.visible=Y.name!=="glass"),n.setRenderTarget(a),n.render(e,T),e.overrideMaterial=null,je.forEach(Y=>Y.visible=!0),Le.visible=x.visible=M.visible=!0,De&&(De.visible=!0),F=!1,Bt.group.visible=!0}const St=new An,ho=new An,vo=new Ce,go=Oe();function wn(D,Y){var ne,ie;const $=Y?ho.setFromProjectionMatrix(O):St;Le.visible=!Y&&D.position.y>5.5,Dt.visible=D.position.y<15||v.front.value.y<-.54||!((ie=(ne=r.body)==null?void 0:ne.bike)!=null&&ie.sky);for(const re of je){const le=re.geometry.boundingBox;re.visible=!(Y&&(re.name==="glass"||re.name==="detail"))&&!(re.name==="detail"&&le&&D.position.y>16&&le.max.y<5)&&(!ue.draws||!le||(le.max.x>-30||D.position.x<-17||le.min.z<26||D.position.y>7)&&$.intersectsBox(le))}}const qt=Oe(),bo=Oe(),wo=new Tn,Ve=new Lt,xn=new Lt;function xo(){ge.copy(i),ge.position.y=-2*et.constant-i.position.y,i.getWorldDirection(qt),qt.y*=-1,ge.up.set(0,1,0).applyQuaternion(i.quaternion),ge.up.y*=-1,ge.lookAt(bo.copy(ge.position).add(qt)),ge.updateMatrixWorld();const D=wo.copy(et).applyMatrix4(ge.matrixWorldInverse);Ve.set(D.normal.x,D.normal.y,D.normal.z,D.constant);const Y=ge.projectionMatrix.elements;xn.set((Math.sign(Ve.x)+Y[8])/Y[0],(Math.sign(Ve.y)+Y[9])/Y[5],-1,(1+Y[10])/Y[14]),Ve.multiplyScalar(2/Ve.dot(xn)),Y[2]=Ve.x,Y[6]=Ve.y,Y[10]=Ve.z+1,Y[14]=Ve.w,O.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),v.mirror.value=null,v.reflectOn.value=0,x.visible=!1,wn(ge,!0),n.setRenderTarget(m),n.render(e,ge),x.visible=!0,v.mirror.value=m.texture,v.reflectOn.value=1}let Ee=0,rt=!1;ue.draws&&(o.addEventListener("webglcontextlost",D=>{D.preventDefault(),Ee++,rt=!0,Ge++,ot=!1,clearTimeout(Mt)}),o.addEventListener("webglcontextrestored",async()=>{const D=Ee;try{const[Y,$,ne]=await Promise.all([jo(b,203909,!0),Jn(!1),on()]);if(D!==Ee)return;Y.draws.forEach(([,ie],re)=>{yt(ie),je[re].geometry=ie}),bn.restore(),ue.draws=Y.draws,vn($,ne),nt=Ge=0,Gt.clear(),q=F=!0,rt=!1}catch(Y){if(D!==Ee)return;console.error("Graphics recovery failed",Y);const $=document.getElementById("fail");$&&($.hidden=!1,$.textContent="Graphics unavailable. Reload to reconnect.")}}));function yo(){if(!rt){kt=!0,Ge++,ot=!1,clearTimeout(Mt),nt>0&&(Mt=setTimeout(()=>{kt&&!rt&&Ht(0,!0).catch(D=>{D.name!=="AbortError"&&console.warn("Could not park materials.",D.message)})},3e3)),v.mirror.value=null,v.reflectOn.value=0,Se==null||Se.trim(!0);for(const D of[t,m,a,c,d,k,R,P])D.dispose();q=F=!0}}function ko(D,Y,$){var Wt,yn,kn,Mn,zn;if(rt)return;kt&&(kt=!1,clearTimeout(Mt),Ge++,ot=!1),G>=3&&so();const ne=gn.step(r.pacingDt??Y,!r.capture&&!!r.adaptive);ne!==zt&&(zt=ne,at(!0));const ie=i.position.x<(Pt?-22:-24)&&i.position.z>23;ie!==Pt&&(Pt=ie,F=!0);const re=v.feed.value,le=q?1:1-Math.exp(-Y*9);re.x+=((((Wt=$.served)==null?void 0:Wt.B)===!1?.035:1)-re.x)*le,re.y+=((((yn=$.served)==null?void 0:yn.C)===!1?.025:1)-re.y)*le,tt.update(i.position,$,Y,q),Pe.update((kn=r.body)==null?void 0:kn.bike),fo(i.position),i.updateMatrixWorld(),i.getWorldDirection(v.front.value),S.multiplyMatrices(i.matrixWorld,i.projectionMatrixInverse),q&&H.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),v.night.value=r.night??0,v.supply.value=r.supply??1,Se==null||Se.begin(G,D,{state:$,copies:r.copies,licensed:r.licensed,posted:r.posted,cargo:r.cargo,lease:r.lease,exportMW:r.exportMW,arrayMW:r.arrayMW,punk:r.punk,net:r.net,rack:v.supply.value,night:v.night.value,fab:r.fab||{},supply:v.supply.value}),v.rain.value=r.rain||0,v.shower.value=+!!r.shower,Bt.update(),v.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-v.night.value)*(1-.83*(r.cloud||0))),v.rotor.value=lo.step(v.supply.value,Y),v.shutterMix.value=q?0:ea(Y),v.time.value=v.t.value=D,v.heat.value=Math.max(0,($.temp-90)/60),v.shed.value+=((r.dark??$.dark)-v.shed.value)*(q?1:1-Math.exp(-Y*2.4)),v.flicker.value=.981+.017*Math.sin(47*D)-.25*Math.pow(.5+.5*Math.sin(16.32*D),23)*v.shed.value,v.lamp.value=r.lamp&&!i.userData.monitor?1:0,v.wet.value=Math.min(1,r.wet*(1-.985*(r.summer||0))+v.rain.value),v.ev.value=r.ev+(i.userData.monitorEV||0)+.17*(r.summer||0),v.fog.value=r.fog+.71*v.rain.value,v.quality.value=r.tier,v.speed.value=r.motion??.5,v.focus.value=r.focus||6,v.edge.value=r.lens?1:0,v.splash.value=Math.max(0,1-Math.abs(D%23-8)*.5);const he=r.sunset||0;Math.abs(X.y-(.41-he*.115)/Math.hypot(.84,.41-he*.115,.32))>.0018&&(X.set(-.84,.41-he*.115,-.32).normalize(),F=!0),Ot(D),Ft(D,r),Et((Mn=r.body)==null?void 0:Mn.doors)&&(F=!0),F&&mo(),jt.visible=!0,St.setFromProjectionMatrix(vo.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),uo(r.body,D,i,St.planes);const Tt=r.reflect&&v.wet.value>.015&&i.position.y>=0&&i.position.y<5.6&&!(i.position.z>15&&i.position.y>3.2),At=Tt&&(q||!v.reflectOn.value||G%Kn(r.tier)===0);bn(r.body??null,!!r.third||!!i.userData.monitor,D,v.night.value,r.capture?null:St.planes,At?-et.constant:null),po((zn=r.body)==null?void 0:zn.daily);const He=go.copy(i.position).addScaledVector(X,50).project(i);v.sunUV.value.set(.5+.5*He.x,.5+.5*He.y),v.flare.value=i.position.x<7.8&&v.front.value.dot(X)>.48?.087*v.sunlight.value.x/10.6:0,!r.reflect&&v.mirror.value&&(v.mirror.value=null,v.reflectOn.value=0,m.dispose()),At?xo():Tt||(v.reflectOn.value=0),wn(i,!1),n.setRenderTarget(t),n.render(e,i),oe(I,c),oe(se,d),oe(me,k),xe.uniforms.old.value=R.texture,xe.uniforms.dt.value=q?12:Y,oe(xe,P),v.meter.value=P.texture,[P,R]=[R,P],oe(Ye,null),Se==null||Se.trim(),H.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),q=!1,G++}at(),n.setRenderTarget(t);const Mo=n.compileAsync(e,i);n.setRenderTarget(null);const zo=Promise.all([Mo,Be,_e]);return r.capture&&await hn(),await b(),{cam:i,renderer:n,render:ko,resize:at,quality:Ht,park:yo,get gi(){return U.meta},addDecals:oo,uniforms:v,resetMeter(){q=!0},triangles:je.reduce((D,Y)=>D+Y.geometry.index.count/3,0)}}export{fr as engine,Qa as preload};
