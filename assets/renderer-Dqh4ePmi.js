import{batches as $e,recipes as dt,SUN as Po,generateStaged as jo}from"./build-DtGYyxv7.js";import{an as we,c7 as So,g as Ut,c8 as st,c9 as Ue,bC as Qe,av as ht,C as $t,ca as Rt,cb as an,cc as rn,cd as sn,V as be,a as Lt,ce as Gn,cf as ct,ak as We,bO as cn,cg as Dn,S as To,ch as Ke,al as vt,ci as Vt,cj as Hn,bs as Qt,ck as No,cl as Re,cm as ln,D as mt,cn as fn,M as Ce,bE as un,co as qn,cp as Ao,cq as Pn,am as Io,cr as Uo,b_ as Co,cs as Wn,i as Ro,U as Yn,a3 as pn,bw as Lo,a1 as Vo,L as Xn,P as jn,ct as St,bJ as Sn,b as Jt,n as _n,aE as Eo,m as Zn,af as Tn,F as Nn,ax as Oo,aD as Fo,H as Bo,B as Go,c6 as Do}from"./geometry-B9yY9-oi.js";import{W as Ho}from"./webgl-Dl9gMWxn.js";import{l as qo,c as Wo,f as Yo,p as Xo,t as _o,a as Yt,b as Zo,d as Ko,e as $o,s as An,g as Qo,h as In,i as Un,v as Jo,j as ea,r as ta}from"./index-D8CCo9EJ.js";import{t as na,c as oa}from"./club-CjdsgBxk.js";import{r as Cn,a as aa}from"./rail-COzuhD88.js";import{equipment as ra}from"./wearables-D3uLfRUP.js";import{h as ia}from"./humans-DinKQs6Z.js";import"./reserve-CjzroFXv.js";import"./BufferGeometryUtils-54GQJp9j.js";import"./library-BcVxGXcO.js";const{sin:ue,cos:ve,PI:_e}=Math,Xt=_e*2,Tt=(...a)=>new be(...a),Rn={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]};function sa(a,v){const r=[];function d(o,c,n=1){r.push({name:o,mat:Rn[o]||dt[o],gain:n,g:c,o:{}})}function m(o,c,n,l,p,M,L,N=0,H=1){d(o,new st(1,14,9).scale(p,M,L).rotateZ(N).translate(c,n,l),H)}function b(o,c,n,l,p){d(o,new Ue(n,l,p,32).translate(0,c,0))}function t(o,c,n,l,p=l){const M=Tt(...c),L=Tt(...n),N=L.clone().sub(M),H=M.add(L).multiplyScalar(.5),q=new Ue(p,l,N.length(),8);q.applyQuaternion(new sn().setFromUnitVectors(Tt(0,1,0),N.normalize())),d(o,q.translate(H.x,H.y,H.z))}function i(o,c,n,l=11){const p=new an(c.map(M=>Tt(...M)));d(o,new rn(p,l,n,5))}function e(o,c,n,l){d(o,new Rt(n,l,6,36).rotateX(_e/2).translate(0,c,0))}const{form:z,id:E}=v,S=z==="broth",y=z==="bread",w=E==="bun"||E==="rieu";if(a==="bowl"){const o=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];d("porcelain",new So(o.map(c=>new Ut(...c)),40),1.32),e("jade",.039,.109,.0032),e("rim",.05,.112,.0021),e("jade",-.045,.052,.0035);for(let c=0;c<22;c++){const n=c*Xt/22;for(const l of[-1,1]){const p=new st(1,6,4).scale(.004,.014,.0015);p.rotateZ(.5*l).rotateX(.31).translate(.0055*l,.016,.104).rotateY(n),d(c%3?"jade":"rim",p)}}if(b(S?w?"chilli":"soup":"milk",.024,.101,.096,.014),S)for(let c=0;c<19;c++){const n=[];for(let l=0;l<=10;l++){const p=.04+.017*ue(l*.85+c*.49),M=l*.57+c*.78;n.push([ve(M)*p+.011*ve(c),.032+.005*ue(l+c),ue(M)*p+.019*ue(c)])}i("milk",n,.002,24)}else{for(let c=0;c<80;c++){const n=c*2.399,l=.081*Math.sqrt(c/80);m(E==="xoi"&&c%3?"yellow":"milk",ue(n)*l,.034+.009*ve(l*14),l*ve(n),.009,.004,.005,ue(c))}E!=="xoi"&&(m("porcelain",.038,.046,-.014,.047,.009,.049),m("yellow",.04,.053,-.017,.02,.013,.019))}for(let c=0;c<6;c++){const n=c*.43-.28;m(E==="ca"?"cut":E==="rieu"?"shrimp":E==="meal"||E==="xoi"?"mustard":"pork",-.049*ve(n),.046,.06*ue(n),.02,.007,.015,c*.52,1.23)}for(let c=0;c<26;c++){const n=c*13.21,l=.053+.03*ue(c*4.33);m(c%7===0?"red":c%2?"cuke":"herb",l*ve(n),.054+.006*ue(c*3.7),l*ue(n),.003,.002,c%3?.005:.011,c*1.76)}if(S)for(let c=0;c<9;c++){const n=c*.31;m("chilli",ve(n)*.082,.032,ue(n)*.082,.005,.001,.005)}}else if(a==="sticks"){const o=S?2:1;for(let c=0;c<o;c++){const n=S?2*c-1:0,l=[0,0,.003*n],p=[-.193,.075,-.076+n*.018],M=[-.232,.09,-.091+n*.022];t(S?"cardboard":"metal",l,p,.0022,S?.0042:.006),t(S?"maroon":"brass",p,M,.0042,.0047),S&&t("rim",p,[-.201,.078,-.079+n*.019],.0046)}S||m("metal",-.004,-.003,0,.027,.004,.017,-.29)}else if(a==="mouthful"){if(S)for(let o=0;o<6;o++){const c=.004*(o-2);i("milk",[[c,-.011,.012],[c,.004,.003],[c,-.008,-.008],[c-.008,-.051,-.004],[c+.008,-.095+o*.003,-.007],[c-.005,-.12+o*.007,.001]],.00195,19)}else m("milk",0,.005,0,.017,.007,.013),m(E==="tam"?"pork":"yellow",0,.013,0,.009,.005,.007);m("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(a==="cup"){b("mug",-.033,.044,.033,.087),e("rim",-.074,.032,.002),e("ivory",.009,.044,.0024);for(let o=0;o<26;o++){const c=o*Xt/26;t("jade",[.033*ue(c),-.066,.033*ve(c)],[.044*ue(c),.009,.044*ve(c)],.0012)}e("metal",.075,.047,.002),d("jade",new Ue(.047,.044,.065,36,1,!0).translate(0,.042,0)),e("ivory",.02,.045,.0015);for(let o=0;o<4;o++){const c=o*_e/2;t("metal",[.043*ue(c),.01,.043*ve(c)],[.047*ue(c),.075,.047*ve(c)],.001)}i("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(a==="liquid"){b(E==="lime"?"cuke":E,.035,.046,.043,.066),E==="coffee"&&e("cut",.063,.044,.002);for(let o=0;o<6;o++){const c=o*Xt/6;d("ice",new Qe(.018,.017,.019).rotateZ(.51*o).rotateX(c).translate(.026*ve(c),.069,.026*ue(c)))}E==="lime"&&m("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(a==="wrap"){if(y){m("crust",0,.014,-.109,.042,.027,.116,0,1.48),m("crust",0,-.023,-.107,.041,.018,.112,0,1.18),m("cut",0,-.011,-.108,.044,.007,.11);for(let n=0;n<5;n++){const l=-.021-.036*n;m("pork",.002,-.006,l,.044,.008,.021,.06*n),m("cuke",.017,.003,l,.028,.004,.024,-.18),m("shrimp",-.02,0,l,.023,.005,.019,.2),m("cut",.002,.037-.017*((n-2)/2)**2,l-.016,.029,.003,.006);for(const p of[-1,1])m("herb",p*.041,.004,l,.014,.004,.012,p*.53)}}else{m("milk",0,0,-.069,.027,.024,.075);for(let n=0;n<4;n++){const l=-.018-n*.029;m("shrimp",-.006,.012,l,.02,.013,.012),m("cuke",.016,-.006,l,.012,.015,.016),m("herb",.001,.001,l,.012,.023,.016)}}const o=y?.045:.029,c=y?.175:.116;d("paper",new Ue(o+.002,o-.002,y?.112:.072,22,1,!0).rotateX(_e/2).translate(0,0,-c),.79),m("chalk",0,0,y?-.231:-.152,o*.96,o*.95,.007,0,.83);for(const[n,l,p]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])d(p,new Ue(o+.0029,o+.0025,l,23,1,!0).rotateX(_e/2).translate(0,0,-c*n));for(let n=0;n<4;n++)for(const l of[-1,1]){const p=l*.54+n*.098;m("maroon",o*ue(p),o*ve(p),-c,.003,.002,.012,-p)}}else if(a==="quilt"){const o=new ht(1,1,48,44);d("maroon",o,1.52)}const s=$e({parts:r})[0][1],f=s.attributes.params;for(let o=0;o<f.count;o++)f.setX(o,-3);if(a==="quilt"){const o=s.attributes.tint;for(let c=0;c<f.count;c++){const n=c%49,l=Math.floor(c/49),p=l===0||l===3||n===2||n===46,L=l===2&&n%3===1?[7,"b2754b"]:p?Rn.vermilion:dt.maroon,N=1.48+.11*ve(n*_e/3)*ve(l*_e/3)+.09*ue(n*3.3+l*4.87),H=new $t("#"+L[1]).multiplyScalar(N);o.setXYZ(c,H.r,H.g,H.b)}}for(const o of r)o.g.dispose();return s}function ca(a,v,r){const{position:d}=a.attributes;for(let m=0;m<d.count;m++){const b=m%49/48,t=1-Math.floor(m/49)/44,i=-.51+b*1.17,e=-.983+t*(1.067+v)+.01*ve(22*b)-t*t*.093*Nt((-i-.1)*5),z=.017*ue(35*b-2*t)+.009*ve(21*b+11*t)+.007*ue(45*b+14*t),E=1-Nt((Math.abs(i-.015)-.124)*3.78),S=.077*Math.exp(-((e+.817)**2)*112),y=.121*Math.exp(-((e+.406+.16*i)**2)*36),w=.034*Nt((t-.89)*14),s=.034*Math.sin(2.75*r)*Math.max(0,e),o=-.071-.055*Nt((-e-.35)*2.2)+E*(.289+y+S+s)+z+w-1.62*Math.max(0,-e-.934,-i-.416);d.setXYZ(m,i,o,e)}d.needsUpdate=!0,a.computeVertexNormals()}const Nt=a=>Math.max(0,Math.min(1,a))**2*(3-2*Math.max(0,Math.min(1,a)));function la(a,v){const r=new Map;let d;return function(b){if(d!==b){for(const t of r.values())a.remove(t),t.geometry.dispose();r.clear(),d=b}if(b)for(const[t,i]of Object.entries(b.tools)){let e=r.get(t);e||(e=new we(sa(t,b),v),e.name="Lan · "+t,e.matrixAutoUpdate=!1,e.frustumCulled=!1,a.add(e),r.set(t,e)),t==="quilt"&&ca(e.geometry,b.pull,b.t),e.visible=t!=="mouthful"||b.swallow<.999,e.matrix.copy(i),e.matrixWorldNeedsUpdate=!0}}}function fa(a){const v=a.filter(e=>e[0]==="skyLamp").map(([,e,z,E,S])=>new Lt(e,z,E,S)),r=Array.from({length:10},()=>new Lt),d=new Float32Array(r.length),{sin:m,cos:b}=Math;function t(e,z,E,S,y,w,s){if(s>=d[z-1])return;let f=z-1;for(;f>e&&s<d[f-1];)r[f].copy(r[f-1]),d[f]=d[f-1],f--;d[f]=s,r[f].set(E,S,y,w)}function i(e){if(!(e!=null&&e.sky)||e.y<10){if(r[0].w!==0)for(const y of r)y.set(0,0,0,0);return}d.fill(1/0);const z=-m(e.yaw),E=-b(e.yaw);for(const y of v){const w=y.x-e.x-4*z,s=y.z-e.z-4*E;t(0,4,y.x,y.y,y.z,y.w,w*w+s*s)}const S=e.pedal?.86:.59;r[4].set(e.x+z*S,e.y+(e.pedal?.765:.986),e.z+E*S,10+e.yaw+e.bar),d[4]=0;for(const y of e.traffic){if(!y.visible)continue;const w=y.x-e.x,s=y.z-e.z,f=w*z+s*E;if(f<-6)continue;const o=y.yaw+y.bar;t(5,10,y.x-.645*m(o),y.y+.94,y.z-.645*b(o),(y.electric?10:-10)+o,w*w+s*s+Math.max(0,-f)*16)}for(let y=0;y<r.length;y++)d[y]===1/0&&r[y].set(0,0,0,0)}return{data:r,update:i}}function ua(){if(typeof document>"u")return null;const a=document.createElement("canvas");a.width=512,a.height=1536;const v=a.getContext("2d"),r=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[m,b]of r.entries())v.save(),v.translate(0,m*128),v.fillStyle=["#320f10","#042025","#041824","#211010"][m%4],v.fillRect(0,0,512,128),v.strokeStyle=v.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][m%4],v.lineWidth=4,v.strokeRect(5,6,502,116),v.font="800 76px Arial",v.textAlign="center",v.fillText(b,256,92,458),v.restore();const d=new Dn(a);return d.anisotropy=4,d.colorSpace=To,d}function pa(a,v,r){const d=[],m=[];let b=47178;const t=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,i=(f,o,c,n,l,p,M,L=t())=>{d.push(f,o,c,L),m.push(n,l,p,M)};function e(f,o,c,n,l){const p=t();i(f,o+.17,c,n+.14,.34,l+.14,1,p),i(f+n*.24,o+.94,c-.48,n*.31,1.56,l*.44,1,p);for(let M=0;M<2;M++)i(f-n*.28,o+.83,c+.59-M*1.42,1.06,1.21,1.07,2),i(f-n*.28,o+1.45,c+.59-M*1.42,1.12,.087,1.13,1,p);if(p>.31){const M=f+n*.3,L=c-.8,N=2+4.3*p;i(M,o+N*.5+1.68,L,.089,N,.089,1),i(M+.06,o+N+1.42,L,1.53,.132,.11,1),i(M,o+N+1.75,L,.149,.21,.151,3,p)}p>.45&&(i(f,o+.668,c+l*.46,n*.76,.83,.39,4,p),i(f,o+.668,c-l*.46,n*.79,.83,.39,4,p))}function z(f,o,c,n){e(f,o,c,6.85,6.34);const l=n>=40,p=l?f>0?-1:1:c>0?-1:1,M=l?3.43:3.165,L=t();function N(q,D,F,U,_,Y,C=1,j=L){const O=(M+F)*p;l?i(f+O,D,c-q*p,Y,_,U,C,j):i(f+q*p,D,c+O,U,_,Y,C,j)}i(f,o*.5,c,6.91,o,6.38,6,L);for(const q of[-1,1])N(2.98*q,o*.5,.32,.14,o,.15,2),N(3.04*q,o*.5,.18,.29,o,.34);const H=Math.min(7,Math.floor((o-.45)/2.781));for(let q=0;q<H;q++){const D=o-.91-q*2.781,F=t();if(N(0,D,.24,5.99,1.64,.22,7,F),N(0,D+.86,.39,6.1,.137,.82,1),F>.33){N(0,D-.57,.86,5.96,.116,.67,1),N(0,D-.13,1.14,5.91,.82,.035,8,F),N(0,D+.294,1.14,5.91,.057,.066);for(let U=-1;U<=1;U++)N(2.91*U,D-.13,1.14,.059,.87,.062);F>.61&&N(1.67,D-.18,1.18,1.25,.74,.08,4)}F<.48&&N(F<.25?1.67:-1.86,D+.23,.62,1.07,.61,.534,9,F),F>.69&&q>0&&N(-.94,D+.73,.75,3.59,.25,1.29,10,F)}if(n%4===1||n%7===2){const q=o<=24||L>.61,D=q?o+1.32:o-3.72,F=q?.3:1.43;for(const U of[-2.13,2.13])N(U,D-.35,F,.115,2.46,.17,1);N(0,D,F+.18,5.62,1.405,.24,11,((n*5+3)%12+.5)/12)}}let E=0;for(const[f,o,c,n]of r)f==="rimRoof"&&z(o,c,n,E++);function S(f,o,c,n,l,p=!1){const M=t(),L=l>39;if(i(f,l*.5-3,o,c,l+6,n,0,M),L||p){if(i(f+c*.37,l*.51,o,c*.35,l*1.05,n*.49,1,M),i(f,l+1.8,o,c*.86,3.96,n*.81,0,M),i(f,l+3.9,o,c*.9,.23,n*.84,M>.52?5:1,M),M>.46)for(const N of[-1,1])i(f+N*c*.415,l*.51,o-n*.505,.34,l*1.021,.39,1,M),i(f+N*c*.44,l*.51,o+n*.505,.39,l*1.021,.39,1,M);if(p){for(let N=0;N<3;N++){const H=.68-N*.16;i(f,l+7+N*5.99,o,c*H,6,n*H,0,M),i(f,l+10+N*5.99,o,c*H+.24,.25,n*H+.24,5,M)}i(f,l+27,o,.32,10,.32,1,M),i(f,l+32.3,o,.37,.46,.37,3,M)}else e(f,l+4,o,c*.78,n*.74)}else e(f,l,o,c,n)}for(let f=-10;f<=12;f++)for(let o=-10;o<=10;o++){const c=10.65*f+1.6*(t()-.5),n=10.65*o+1.7*(t()-.5);if(c>-81&&c<89&&n>-59&&n<60)continue;const l=Math.max(Math.abs(c-6)*.77,Math.abs(n)),p=l>79,M=p&&(f===2&&o===8||f===-10&&o===1||f===-1&&o===-9||f===9&&o===-8);if(!M&&p&&t()<.49)continue;const L=M?65:Math.floor((p?13:4)+(p?10:11)*t()**1.5)*2.81;S(c,n,6.2+3.7*t(),6.7+3.3*t(),L,M)}const y=new Gn().copy(new Qe);y.setAttribute("block",new ct(new Float32Array(d),4)),y.setAttribute("span",new ct(new Float32Array(m),4)),y.instanceCount=d.length/4;const w=new We({glslVersion:cn,uniforms:{...v,roofPrint:{value:ua()}},vertexShader:`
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
   }`}),s=new we(y,w);return s.name="Saigon · Distant wards",s.frustumCulled=!1,s.renderOrder=2,a.add(s),s}const Ln=[1,.86,.73];function da(){let a=0,v=0,r=0,d=0,m=0,b=.6,t=9,i=0;function e(z){v=r=d=m=0,b=z}return{reset(){a=0,t=9,i=0,e(.6)},step(z,E){return E?(!(z>0)||z>.12||(i=Math.max(0,i-z),b>0?b-=z:(v+=z,m++,r+=z>.024,d+=z<.019,v>=1.15&&m>=18&&(r>m*.08&&r>=3&&a<2?(i>0&&(t=Math.min(36,t*1.5)),a++,i=0,e(1.35)):a&&d>m*.97&&v>=t?(a--,i=5,e(2)):(d<=m*.97||!a)&&e(0)))),Ln[a]):(this.reset(),1)}}}const At=96,lt=4,It=Math.sqrt(54)+.001;function ma({lights:a,events:v}){if(a.length>At)throw Error("Practical light budget exceeded");const r=new Float32Array(4*At),d=new Float32Array(3*At),m=new Float32Array(4*At/lt),b=a.slice(),t=Uint8Array.from(a,(n,l)=>l),i=new Uint8Array(a.length);function e(n,l,p=0,M=1){r[4*n]=l[0],r[4*n+1]=l[1],r[4*n+2]=l[2],r[4*n+3]=l[6],d[3*n]=(l[3]+p*.86)*M,d[3*n+1]=l[4]*(1-p*.89)*M,d[3*n+2]=l[5]*(1-p*.98)*M}function z(n,l){let p=1/0,M=-1/0,L=1/0,N=-1/0;for(let D=n;D<l;D++){const[F,,U]=b[t[D]];p=Math.min(F,p),M=Math.max(F,M),L=Math.min(U,L),N=Math.max(U,N)}if(l-n<=lt){const D=n/lt*4;m[D]=p-It,m[D+1]=L-It,m[D+2]=M+It,m[D+3]=N+It;for(let F=n;F<l;F++){const U=t[F];i[U]=F,e(F,b[U])}return}const H=M-p>N-L?0:2;t.subarray(n,l).sort((D,F)=>b[D][H]-b[F][H]||D-F);const q=n+lt*Math.ceil((l-n)/(2*lt));z(n,q),z(q,l)}const E=v.filter(n=>n[0]==="courtLight").map(n=>n.slice(1)),S=v.filter(n=>n[0]==="careLight").map(n=>n.slice(1)),y=a.map((n,l)=>n[0]>30?l:-1).filter(n=>n>=0),w=y.slice(E.length).sort((n,l)=>a[l][0]-a[n][0]);if(y.length<E.length+S.length)throw Error("Missing replacement light slots");let s=1,f=!1,o=!1;z(0,a.length);function c({x:n,z:l},p,M,L){const N=n<1&&l>19,H=Math.max(0,Math.min(1,(24-n)/5,(n+2)/6,(l+14)/6,(20-l)/6)),q=H>0;(N!==f||q!==o)&&(f=N,o=q,E.forEach((D,F)=>{b[y[F]]=N?D:a[y[F]]}),S.forEach((D,F)=>{b[w[F]]=q?D:a[w[F]]}),z(0,a.length)),s+=((p.voice===!1?0:1)-s)*(L?1:1-Math.exp(-M*9)),q&&S.forEach((D,F)=>e(i[w[F]],D,F===1?1-s:0,H))}return{positions:r,power:d,bounds:m,update:c}}const ha=new Set(["mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),va=(a,v)=>"./prints/"+a+"-"+v+".webp";function ga(a){const v=document.createElement("canvas");v.width=640,v.height=252;const r=v.getContext("2d");let d;function m(b,{state:t}={}){var o;const i=a.startsWith("run-copper"),e=a==="run-spur"||a==="run-back",z=t!=null&&t.relays?qo(t):"house",E=a.slice(-1),S=e||(i?(o=t==null?void 0:t.relays)==null?void 0:o.has(E):!!z),y=e?"NHÀ TRỰC":i?"H-3   /   "+E:"H-3   ·   "+Wo[z].toUpperCase(),w=e?"BANK  1    /    CONTROL":i?S?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":t!=null&&t.answered?"MẸ NGHE RỒI":S?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(d===y+w)return!1;d=y+w;const s=S?"#72ffe5":"#ff965b";r.fillStyle="#071c21",r.fillRect(0,0,640,252),r.lineWidth=6,r.strokeStyle=s,r.strokeRect(10,10,620,232);function f(c,n,l,p,M,L){r.fillStyle=M,r.font="bold "+l+"px Arial",r.textAlign="center",r.fillText(p,c,n,L)}return e&&f(100,167,122,a==="run-back"?"→":"←",s,136),f(e?390:320,125,e?83:76,y,"#f5f4d9",e?432:562),f(e?390:320,201,44,w,s,e?425:558),!0}return m(),{canvas:v,update:m}}const{sin:ee,cos:he,PI:Ct,abs:ft,floor:Ae}=Math,Te=Ct*2,qe=a=>Math.min(1,Math.max(0,Number.isFinite(a)?a:0)),rt=a=>String(Ae(a)).padStart(2,"0"),Ne="#08151c",J="#8af4cf",Ie="#65caff",ye="#fa537d",te="#ffc266",Q="#f3ebd6",pe="#87abb1",_t=["laser","mill","print","repair","matter"],ba=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function wa(a){if(/^run-(spur|back|voice|copper[ABC])$/.test(a))return ga(a);const v=/^run-([0-9]|1[0-5])$/.exec(a),r=a.startsWith("link-neon-m"),d=a==="club-screenOS",m=a==="club-screenFlow",b=a.startsWith("fab-")?_t.indexOf(a.slice(4)):-1;if(!r&&!v&&!d&&!m&&b<0)return null;const t=v?Number(v[1]):-1,i=document.createElement("canvas"),e=i.getContext("2d",{alpha:!1}),z=640,E=b>=0?400:m?698:d?364:350;i.width=d?960:z,i.height=d?546:E,e.scale(i.width/z,i.height/E);const S="ui-monospace,Menlo,Consolas,monospace",y="Arial, sans-serif",w=(k,T,V,A,u)=>{e.fillStyle=k,e.fillRect(T,V,A,u)};function s(k,T,V,A,u=15,x=640,R="left",I=S){e.font="bold "+u+"px "+I,e.fillStyle=k,e.textAlign=R,e.fillText(T,V,A,x)}function f(k,T,V,A,u=0){e.beginPath(),e.arc(T,V,A,0,Te),u?(e.strokeStyle=k,e.lineWidth=u,e.stroke()):(e.fillStyle=k,e.fill())}function o(k,T,V=0){e.beginPath();for(const[A,u]of T)e.lineTo(A,u);V?(e.lineWidth=V,e.strokeStyle=k,e.stroke()):(e.fillStyle=k,e.fill())}const c=(k,T,V,A)=>o(k,Array.from({length:V+1},(u,x)=>A(x/V,x)),T),n=(k,T,V,A,u,x,R)=>c(k,2,48,I=>[T+A*he(x+(R-x)*I),V+u*ee(x+(R-x)*I)]);function l(k,T,V,A){const u=e.createLinearGradient(0,V,0,V+A);u.addColorStop(0,k),u.addColorStop(1,T),w(u,0,V,z,A)}function p(k,T,V,A,u=23){for(let x=0;x<V;x+=u)w("#d1ffff19",k+x,T,1,A);for(let x=0;x<A;x+=u)w("#d1ffff19",k,T+x,V,1)}function M(k,T,V,A,u,x=7){w("#97b9cc36",T,V,A,x),w(k,T,V,A*qe(u),x)}function L(k,T,V="MÁY  "+rt(9+t%8)){w("#14232c",0,0,z,38),w(T,0,37,z,2),o(T,[[13,19],[24,8],[35,19],[24,30]]),o(Ne,[[20,19],[24,15],[28,19],[24,23]]),s(Q,k,46,26,18,381),s(T,V,622,25,15,186,"right")}function N(k,T,V,A,u,x,R){c(k,2.3,82,I=>[T+I*A,V+u*(1-qe(R*(.75+.13*ee(15*I+x)+.1*he(33*I+x)+.11*ee(57*I+2*x))))])}function H(k,T){const V=Ae(131+8*he(k*.71)+5*ee(k*1.76));if(T){L("BẾN ĐUA    /    VÒNG 03",te,"TÂN PHÚ TRUNG"),s(te,"01",24,125,70),s(Q,"LỤC BÌNH",120,98,28,180,"left",y),s(pe,"CỰ LY   1.8 km",122,127,16);for(let x=0;x<4;x++){const R=180+x*41;s(pe,rt(x+2),24,R,20),s(Q,["HỒNG","MÈO MƯA","QUÂN","BẮC"][x],73,R,19),s(te,"+"+(1.2+x*2.8+.28*ee(k+x)).toFixed(2),243,R,18),w("#29515a",22,R+9,268,1)}const u=x=>[463+106*ee(Te*x)+26*ee(3*Te*x+.31),173+93*he(Te*x)+31*ee(Te*2*x)];c("#274358",18,86,u),c(Ie,2,86,u);for(let x=4;x>=0;x--)f(x?ye:te,...u((k*.043-x*.048)%1),x?5:9);s(te,V+"  km/h",465,328,25,190,"center");return}l("#2a175a","#ff9165",0,174),f("#ffe384",345,131,86);for(let u=0;u<13;u++)w("#f05d68",254,76+u*8,184,1+u*.22);for(let u=0;u<49;u++){const x=12+ft(ee(u*1.57+.2)*ee(u*23))*117*Math.min(1,ft(u-25)/17);w("#271333",u*13,174-x,14,x),w("#784894",u*13,177-x,2,x);for(let R=0;R<x/9-1;R++)w(R%4?te:ye,4+13*u,172-x+R*9,4,2)}l("#8f3363","#180f3e",173,179);for(let u=-12;u<=12;u++)o("#e68eff68",[[320+u*9,174],[320+u*78,350]],1);for(let u=0;u<13;u++){const x=(u+k*4)%13/13;w("#f5749d",0,174+176*x*x,640,1+x);for(const R of[-1,1])w(Ie,320+R*(21+290*x*x),172+176*x*x,3+8*x,1+4*x)}const A=315+107*ee(k*.68);for(let u of[-1,1])o("#71eff4aa",[[A+22*u,271],[A+77*u,350],[A+159*u,350]]),o(Ne,[[A,208],[A+53*u,277],[A+43*u,302],[A,309]]),o(ye,[[A,218],[A+48*u,275],[A+26*u,279]]),w(te,A+(u<0?-42:18),284,24,7);s(Q,"BẾN ĐUA",18,41,28,206,"left",y),s(Q,"01 / 05",621,41,24,185,"right"),s(Q,V+" km/h",618,328,24,195,"right")}function q(k,T){if(T){L("CORTEX    /    VOICE",J,"NHÀ    •    H-3"),p(20,64,600,181);for(let V=0;V<130;V++){const A=V/130,x=5+(.12+.48*ee(10*A)**2+.37*he(A*21)**2)*(18+59*ft(ee(V*73.34+k*3)));w(A<k*.15%1?J:"#428285",22+4.57*V,151-x,2.91,x*2)}w(te,22+594*(k*.15%1),55,2,196),s(Q,"“Mẹ ơi, con đây.”",22,302,34,422,"left",y),s(te,"00:0"+Ae(k%6.667),614,302,21,113,"right")}else{L("HẺM   /   CORTEX     •   mai.h3",Ie);const V=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],A=Ae(k*11)%106;w("#122630",0,39,56,284),V.forEach((u,x)=>{const R=76+30*x;s("#567179",rt(x+1),14,R,16),s([pe,Ie,ye,te,J,ye,pe,Q][x],x===7?u.slice(0,A):u,77,R,19,483)}),w(J,77+Math.min(A,V[7].length)*11.5,268,9,19),w("#18506a",0,319,640,31),s(Q,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function D(k,T){const V=[ye,te,J,Ie,"#aa99ff","#f789ac"];L("TẦNG SỐ    /    "+(T?"MIX":"TRACKS"),ye,"128 BPM    •    4/4");for(let A=0;A<(T?12:6);A++){const u=V[A%6],x=k*128/60,R=.5+.5*he((x+A*.23)*Te/(1+A%4));if(T){const I=23+A*50;for(let K=0;K<19;K++)w(K<R*9+6?K>12?ye:u:"#183742",I,231-K*9,36,6);f("#224757",I+17,271,18),o(Q,[[I+17,271],[I+17+14*ee(A),271-14*he(A)]],3),s(u,rt(A+1),I+17,321,18,34,"center")}else{const I=65+A*43;w("#162737",13,I,613,39),w(u,13,I,5,39),s(u,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][A],29,I+25,15);for(let K=0;K<16;K++){const oe=108+32*K,ie=(K+2*A)%(A<3?4:3)===0||A>3&&K%7===1;if(w(ie?u:"#2b3e54",oe,I+4,29,30),ie)for(let de=0;de<8;de++){const xe=1+11*ft(ee(de*34+A));w("#132133a0",oe+de*3+3,I+19-xe,2,xe*2)}}w(Q,108+32*(x%16),I-2,3,43)}}}function F(k,T,V){if(T){L("MẠNG XÓM    /    HẺM 12",te,"4   ONLINE");const R=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[I,[K,oe]]of R.entries()){const ie=I%2?215:23,de=57+I*60,xe=I%2?te:J;w(I%2?"#3d3232":"#14393a",ie,de,405,52),f(xe,ie+24,de+26,13),s(xe,K,ie+48,de+33,15),s(Q,oe,ie+102,de+32,19,283,"left",y)}s(pe,"TÂN",24,332);for(let I=0;I<3;I++)f(J,91+I*15,326-3*ee(k*4-I),4);return}const A=V>.5;l(A?"#231853":"#226db2",A?"#ee8587":"#ffe7a3",0,197),f(A?"#ffeeca":"#ffdc69",451,94,42),A&&f("#493065",435,85,36);for(let R=0;R<3;R++){const I=Ae((R*257+k*(6+R))%831)-167,K=64+R*28;w("#ffe1c6ae",I,K,151,12),w("#ffe1c6ae",I+26,K-12,79,12)}for(let R=0;R<3;R++)for(let I=0;I<80;I++){const K=129+24*R+8*Ae(3*ee(I*.15+R)+he(I*.71));w(["#616594","#325678","#123d4e"][R],I*8,K,8,205-K)}l("#427f90","#0c263d",192,158);for(let R=0;R<79;R++)w(R%4?"#71c4b6":"#f9b57d",Ae((R*393+k*9)%640),197+R*43%151,7+R%27,3);const u=208+Ae(53*ee(.35*k)),x=229+Ae(3*ee(2*k));for(const R of[-1,1])for(let I=0;I<3;I++)w("#50262f",u+R*(72-I*7)-(R<0?0:72),x+I*6,73-I*7,6);w("#be5132",u-13,x-34,24,34),w("#ee9361",u-7,x-47,16,14),o("#ffdf95",[[u-25,x-44],[u,x-67],[u+26,x-44]]),o(Ne,[[u+6,x-16],[u+93,x-84],[u+126,x-79]],4),o(Q,[[u+126,x-79],[u+141,x+16]],1),f(ye,u+141,x+16,5),s(Q,"BẾN VẮNG",22,36,23),s(Q,"03   /   12",614,36,18,170,"right")}function U(k,T,V,A){if(T){L("TẢI GPU    /    RACK 02",Ie,"TÂN PHÚ TRUNG"),s(Q,"GPU",23,77,18);for(let u=0;u<8;u++){const x=107+u*29,R=qe(V*(1+.037*ee(k+u)));s(J,rt(u+1),23,x,17),M(u<6?J:te,63,x-13,162,R,13),s(Q,Math.round(100*R)+"%",288,x,17,56,"right")}p(329,73,281,182),N(Ie,329,72,281,180,k,A),N(te,329,72,281,180,k+2,V*.73),s(Q,Math.round(V*100)+"%",333,307,41),s(Ie,"LOAD",606,303,22,115,"right")}else{L("MẠNG XÓM   /   MESH",J,"H-3   ↔   CÁT LÁI");for(let R=-9;R<33;R++)o("#142c35",[[0,64+R*26],[640,R*26-240]],5),o("#1c3339",[[R*32,39],[193+R*32,350]],3);const u=R=>[R*640,192+83*ee(R*6.1+1)+21*he(R*9)];c("#357499",49,61,u),c("#18516d",46,61,u);const x=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];o(Ne,x,10),o(J,x,4);for(let R=0;R<6;R++){const I=x[R],K=x[R+1],oe=(k*.65+R*.27)%1;f(Q,I[0]+(K[0]-I[0])*oe,I[1]+(K[1]-I[1])*oe,4)}for(const[R,[I,K]]of x.entries())f(Ne,I,K,13),f(R%2?te:J,I,K,7),s(Q,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][R],I,K-20,16,90,"center");w(Ne,22,299,234,37),s(J,"7 NODES   •   MESH",33,325,17)}}function _(k,T,V){if(L("XƯỞNG MỞ    /    "+(T?"JOBS":"CAD   293"),te),T)for(const[A,u]of _t.entries()){const x=qe(V[u]),R=83+A*54;s(pe,rt(A+1),20,R,18),s(Q,ba[A],69,R,19,174),M(x===1?J:te,246,R-12,240,x,13),s(x?J:pe,x?Math.round(x*100)+"%":"WAIT",609,R,18,101,"right")}else{p(8,41,640,320);for(let A=0;A<13;A++){const u=226-A*7,x=k*.32+A*.028;c(A===12?Q:A%4?"#367784":Ie,1.8,88,(R,I)=>{const K=I%8<4?122:148;return[281+he(x+Te*R)*K,u+ee(x+Te*R)*K*.51]}),n(A===12?Q:te,281,u-17,51,27,0,Te)}s(te,"ROTOR",479,103,27),s(pe,"11 FINS",482,135,17),s(Q,"Ø 458",482,167,19),o(te,[[399,146],[430,182],[476,182]],2),s(pe,"ISO    /    Z+",24,328,16)}}function Y(k,T){if(L("TUTOR    /    "+(T?"PHẢN HỒI":"HÌNH HỌC"),T?J:te),T){const V=[[106,138],[316,138],[525,138]];o(pe,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let A=0;A<3;A++){const u=(k*.18+A/3)%1,x=106+Math.min(419,Math.max(0,Math.min(u*1088,1088-u*1088-125))),R=138+Math.min(125,Math.max(0,Math.min(u*1088-419,1088-u*1088)));f(te,x,R,7)}for(const[A,[u,x]]of V.entries())f(Ne,u,x,58),f(J,u,x,55,3),s(Q,["SENSE","COMPARE","ACT"][A],u,x+7,18,94,"center");s(J,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{l("#502c58","#c86254",39,312),f("#ffb467",336,188,120);const V=156+ee(2*k)*42;o("#d6765d",[[282,197],[405,V-23],[343,225]]),o("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),o("#733859",[[246,179],[303,146],[365,226]]),o("#fff1c1",[[243,191],[248,103],[299,187]]),o("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),o(Q,[[301,221],[516,V-41],[419,V+57],[359,246]]),o("#eeb591",[[299,223],[518,V-42],[359,245]]),s(Q,"HẠC GIẤY",20,319,23),s(Q,"08 / 12",618,319,19,180,"right")}}function C(k,T){L("QUỸ ĐẠO   /   "+(T?"TRACKING":"FLIGHT"),ye);for(let u=0;u<82;u++)w(u%3?pe:Q,u*31.71%640,42+(u*227+k*(8+u%18))%309,2,2);const V=314+177*he(k*.7),A=194+90*ee(k*.7);for(let u=0;u<4;u++)n(u===2?J:"#27576a",314,194,89+44*u,44+23*u,0,Te);f("#4676ae",314,194,50),f("#192548",333,199,41),f(te,314+133*he(k),194+67*ee(k),12),T?(o(J,[[0,A],[640,A]],1),o(J,[[V,39],[V,350]],1),f(Q,V,A,14,2),s(J,"X  "+Ae(V),22,304,18),s(J,"Y  "+Ae(A),22,328,18)):(e.save(),e.translate(V,A),e.rotate(Math.atan2(90*he(.7*k),-177*ee(.7*k))),o(ye,[[-12,-5],[-44,0],[-12,6]]),o(Q,[[-23,-17],[28,0],[-23,17],[-10,0]]),f(Ne,3,0,5),e.restore(),s(Q,"01",20,79,25),M(ye,65,63,116,.72+.12*ee(k),16))}function j(k,T,V){l("#174346","#111525",0,E),e.save(),e.translate(376,189),e.rotate(-.41),e.scale(1,.79);for(let u=0;u<24;u++){const x=k*.071+u*.123,R=45+u*8;n(u%4?"#598987":"#dd985e",0,0,R,R,x,x+4.54),f(u%6?J:te,R*he(x),R*ee(x),u%3?1:3)}e.restore(),L("HẺM / OS    4.7.1",J,V?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03");const A=["Dispatch","Power","Mesh","Cortex","Files"];for(let u=0;u<5;u++){const x=74+u*56;w("#0c1e28",21,x-18,36,31),u?u===4?o(te,[[27,x-10],[35,x-10],[38,x-7],[51,x-7],[51,x+6],[27,x+6]]):f(u===1?te:J,39,x-2,9,2):o(J,[[30,x-10],[38,x-4],[30,x+3]],2),s(Q,A[u],39,x+27,12,74,"center")}if(w("#07151bf2",99,77,352,214),w("#284048",99,77,352,31),w(te,99,77,4,31),s(Q,V?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),s(pe,"×",431,100,18),s(Q,V?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",y),V){s(J,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let u=0;u<72;u++){const x=3+27*ft(ee(u*43.7)*ee(u*.18));w(u<72*(k%7)/7?te:J,124+4*u,232-x,2.2,2*x)}}else s(J,"H-3    •    08 GPU",121,189,18),M(te,122,216,252,T,18),s(Q,Math.round(100*T)+"%",422,233,17,44,"right"),s(pe,"CÀ PHÊ NET    /    MÁY 03",122,267,14);w(Ne,0,330,640,34),s(pe,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),s(J,"GPU   "+Math.round(100*T)+"%",621,352,15,179,"right")}function O(k,T){L("TÂN PHÚ TRUNG",J,"H-3"),s(Q,"LOOP  01",320,119,41,580,"center");for(let V=0;V<2;V++){const A=166+V*309,u=V?ye:J,x=26+(V?11:3)*T+.32*ee(k*.51+V)*T;f("#253844",A,312,116,20),n(u,A,312,116,116,Ct*.75,Ct*(.75+x/50*1.5));for(let R=0;R<31;R++){const I=Ct*(.75+R*.05);o(pe,[[A+94*he(I),312+94*ee(I)],[A+101*he(I),312+101*ee(I)]],2)}s(Q,x.toFixed(1)+"°",A,328,46,186,"center"),s(u,V?"RETURN":"FLOW",A,493,30,240,"center")}M(J,47,558,546,T,20),s(Q,T>.01?"COOLANT   •   "+Math.round(100*T)+"%":"STANDBY",320,642,33,565,"center")}const h=b<0?null:Yo(a);function B(k,T){if(e.drawImage(h,0,0),!T)return;const V=b%2?"#ffc044":"#85f1cd";w("#112627",20,209,345,129);for(let x=0;x<10;x++)M(V,31+x*30,231,23,T*10-x,40);s("#ffeac1",T===1?"DONE":Math.floor(T*100)+"%",30,328,31);const A=278-131*T,u=492+58*he(k*1.9);w(V,390,A,208,2),f(V,u,A,6),f(V,u,A,13,2)}const P=[H,q,D,F,U,_,Y,C];function g(k=0,T={}){var A;const V=qe(T.rack??T.supply??1);if(b>=0){B(k,qe((A=T.fab)==null?void 0:A[_t[b]]));return}if(w(Ne,0,0,z,E),r){p(0,0,z,E);const u=T.net,x=a.endsWith("meter"),R=x?u==null?void 0:u.fiber:u==null?void 0:u.ready;if(L(x?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",R?J:te,x?"TÂN   /   03":"VỆ TINH"),x){const I=(u==null?void 0:u.repair)||0;c(te,4,80,K=>[38+K*554,105+K*48+6*ee(K*40+k)+(K>.48&&I<2?100:0)]),s(Q,["LOS","BREAK  84m","TEST","LINK  OK"][I],32,310,54,572)}else{for(let I=0;I<4;I++)n(pe,164,194,36+I*29,36+I*29,0,Te);o(pe,[[39,194],[289,194]],2),o(pe,[[164,69],[164,319]],2);for(let I=0;I<7;I++)f(I?Ie:J,40+(((u==null?void 0:u.pass)||0)*250+I*38)%250,100+(I*66+79)%183,I?5:11);s(te,"MÂY  "+((u==null?void 0:u.number)||317),326,113,36),s(Q,(u==null?void 0:u.path)||"Satellite",326,180,43),s(J,(u==null?void 0:u.status)||"TRACKING",326,226,22,289),s(pe,"AUTO  /  HẺM 12",326,298,24)}return}if(d?j(k,V,T.home):m?O(k,V):t%8===5?_(k,t>=8,T.fab||{}):t%8===3?F(k,t>=8,qe(T.night)):P[t%8](k,t>=8,V,qe(T.supply??V)),T.net&&(v||d)){const u=T.net;w(Ne,z-227,E-31,227,31),s(u.ready?J:ye,u.path.toUpperCase()+(u.ready?"   "+u.delay+" ms":"   LAN"),z-14,E-9,17,203,"right")}}return g(),{canvas:i,update:g}}const Zt=new be,Kn=a=>a===2?1:a===1?2:4;function xa(a,v){if(a.width<=v)return a;const r=document.createElement("canvas");r.width=v,r.height=Math.max(1,Math.round(v*a.height/a.width));const d=r.getContext("2d");return d.imageSmoothingQuality="high",d.drawImage(a,0,0,r.width,r.height),a.width=a.height=0,r}function ya(a,v){const r=new Map;let d,m,b,t=0;function i(s){var f,o;s.pending=null,s.tex&&(s.tex.dispose(),s.photo?(o=(f=s.tex.image).close)==null||o.call(f):s.tex.image.width=s.tex.image.height=0,t-=s.bytes,s.tex=s.model=null,s.slot.value=null)}function e(s,f,o,c=!1){s.tex=new Dn(f),s.tex.anisotropy=4,s.width=o,s.slot.value=s.tex,s.photo=c,s.bytes=f.width*f.height*4,t+=s.bytes,s.updated=-1/0}async function z(s){if(typeof createImageBitmap=="function"){const o=await fetch(s);if(!o.ok)throw Error("Unavailable print");return createImageBitmap(await o.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const f=new Image;return f.decoding="async",f.src=s,await f.decode(),f}function E(s,f){var c;if(((c=s.pending)==null?void 0:c.width)>=f)return;const o={width:f};s.pending=o,z(va(s.name,f)).then(n=>{var l;if(s.pending!==o){(l=n.close)==null||l.call(n);return}i(s),e(s,n,f,!0)}).catch(()=>{s.pending===o&&(s.pending=null,s.fallback=!0)})}function S(s,f,o){const c=f+(f==="club-screenOS"&&o?"@home":"");r.has(c)||r.set(c,{name:f,home:o,slot:{value:null},last:-1});const n=r.get(c),l=!v.capture&&typeof Image<"u"&&Image.prototype.decode&&ha.has(f);s.material.uniforms.print=n.slot;const p=s.geometry.parameters.width,M=new be(0,0,1).applyQuaternion(s.quaternion);s.onBeforeRender=(L,N,H)=>{var Y;if(Zt.subVectors(H.position,s.position),Zt.dot(M)<0)return;const q=Math.max(.1,Zt.length()),D=p*L.domElement.height*H.projectionMatrix.elements[5]/(2*q),F=v.capture?1/0:l?D>736?2048:D>330?768:D>156?384:192:D>290?2048:D>125?768:D>50?384:192,U=n;U.last=m;const _=U.tex&&!U.model&&F>U.width&&D>U.width*.6;if(l&&!U.fallback){(!U.tex||_)&&E(U,F);return}if(_&&i(U),!U.tex){U.model=f.startsWith("nine-")?na(f):wa(f);const C=((Y=U.model)==null?void 0:Y.canvas)??xa(a(f),F);e(U,C,F)}U.model&&(U.updated===-1/0||d<U.updated||q<14&&d-U.updated>(q<4?.083:.204))&&(U.updated=d,U.model.update(d,{...b,home:o})!==!1&&(U.tex.needsUpdate=!0))}}function y(s,f,o){m=s,d=f,b=o}function w(s=!1){if(s){for(const n of r.values())i(n);return}const f=[14,32,60][v.tier]*1048576;if(t<=f)return;const o=m-Kn(v.tier),c=[...r.values()].filter(n=>n.tex&&n.last<=o).sort((n,l)=>n.last-l.last);for(const n of c)if(i(n),t<=f)break}return{bind:S,begin:y,trim:w}}function ka(a,v,r,d){const m=new Ke;m.name="Street rain and bathroom plumbing",a.add(m);function b(S,y){const w=[];for(let o=0;o<S;o++){let c,n,l=d();if(y){let p=d()*6.2832,M=Math.sqrt(d())*.119;c=M*Math.cos(p),n=M*Math.sin(p)}else o%3===0?(c=3+d()*27,n=-24.07-d()*16):(c=15.45+d()*3.52,n=-14.89+d()*29.73);w.push(c,l,n,c,l,n)}const s=new vt;s.setAttribute("position",new Vt(w,3));const f=new No(s,r(v,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",`uniform float time,rain,shower,shed,night,supply;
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
   }`,{depthTest:!0,transparent:!0,blending:Qt}));return f.frustumCulled=!1,f.renderOrder=3,m.add(f),f}const t=b(7100,!1),i=b(1220,!0),e=new vt,z=[];for(let S=0;S<72;S++)z.push(d(),d(),d());e.setAttribute("position",new Vt(z,3));const E=new Hn(e,r(v,"in float alpha;out vec4 col;void main(){vec2 p=gl_PointCoord-.5;col=vec4(1.,.84,.69,alpha*(1.-smoothstep(.0,.25,dot(p,p))));}",`uniform float time;out float alpha;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   vec3 pos=vec3(15.736,1.12,5.604)+vec3(.145*cos(a)*position.x+h*h*.153,h*.735,.14*sin(a)*position.x+.047*sin(time*2.+a+h*3.2));
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.028*(1.-h)*smoothstep(0.,.14,h);
  }`,{depthTest:!0,transparent:!0,blending:Qt}));return E.frustumCulled=!1,E.renderOrder=3,m.add(E),{group:m,update(){t.visible=v.rain.value>.002,i.visible=v.shower.value>.01}}}const Ma={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1]};function za(a,v){const r=[],d=[];let m=0,b=0,t=0;const{w:i,h:e,finish:z,kind:E}=a,S=i/2,y=E==="roller",w=E==="frosted",s=E==="panel",f=E==="bamboo",o=a.axis==="x"?-Math.PI/2:0;function c(U,_,Y,C,j){U.translate(Y,C,j).rotateY(o).translate(a.x,a.y,a.z);const O=.92+.13*(.5+.5*Math.sin(1.82*m));r.push({g:U,o:{},mat:Ma[_],gain:O}),m+=U.attributes.position.count}function n(U,_,Y,C,j,O,h,B=0){const P=new Qe(j,O,h);B&&P.rotateX(B),c(P,U,_,Y,C)}function l(U,_,Y,C,j,O,h="n",B=8){const P=new Ue(j,j,O,B);h==="n"&&P.rotateX(Math.PI/2),h==="u"&&P.rotateZ(Math.PI/2),c(P,U,_,Y,C)}function p(U){t=U,b=m}function M(){d.push({leaf:t,first:3*b,last:3*m})}n(y?"dark":"metal",0,e-.036,0,i+.065,.078,y?.198:.118);for(const U of[-1,1]){const _=U*(S+.008);n("dark",_,e*.5,0,.031,e,.081),n(w?"silver":f?"wood":z,_,e*.5,0,.023,e,.097),n("dark",0,e-.08,U*.037,i,.015,.022),y&&n("metal",_,e-.126,0,.062,.21,.163)}if(y){p(0);const U=Math.ceil((e-.101)/.097),_=(e-.101)/U;for(let Y=0;Y<U;Y++){const C=.095+_*(Y+.5);n(Y===4||Y===5?"cream":Y===6?"rust":z,0,C,0,i-.018,_+.001,.034,.082),n(Y%9===7?"rust":"metal",0,C-_*.406,0,i-.025,.014,.052);for(const O of[-1,1])if(Y%4===1&&l("dark",O*(S-.043),C,0,.008,.048,"n",6),Y>U-6&&Y<U-2)for(let h=1;h<14;h++)n("dark",O*S*(h-.083)/14,C,0,S/18,.021,.041)}n("metal",0,.071,0,i-.012,.087,.084),n("rubber",0,.019,0,i-.022,.031,.042),l("brass",0,.073,0,.034,.108,"n",12);for(const Y of[-1,1]){for(const C of[-.36,.36]){for(const j of[-1,1])l("rust",C+.09*j,.079,.059*Y,.013,.048);l("silver",C,.079,.083*Y,.014,.202,"u")}n("rubber",0,.073,Y*.055,.022,.004,.007)}M()}else for(const U of f?[1]:[-1,1]){p(U);const _=f?i-.019:S-.013,Y=f?0:U*(S*.5+.002),C=w?U*.038:0,j=w?"silver":f?"wood":E==="gate"?"dark":z;if(E==="gate"){for(let h=1;h<=13;h++){const B=Y+_*(h/14-.5);n(h%4?"metal":"rust",B,e*.5,0,.024,e-.131,.025),n("ochre",B,e-.237,0,.032,.163,.036)}for(const h of[.22,.9,1.12,e-.33])n(z,Y,h,0,_,.06,.051);n("metal",Y,1,0,_,.165,.029);for(let h=0;h<10;h++)n(h%2?"dark":"ochre",Y+_*((h+.5)/10-.5),1,0,_*.097,.154,.036)}else if(w){n("frosted",Y,e*.5,C,_-.05,e-.099,.017);for(let h=1;h<=12;h++)n("frosted",Y+_*(h/13-.5),e*.5,C,.009,e-.103,.024);for(let h=0;h<3;h++)n("cream",Y,1.31+.043*h,C,_-.028,.018,.027)}else if(f){n("wood",Y,e/2,0,_-.022,e-.045,.019);const h=_/19;for(let B=0;B<19;B++){const P=Y+h*(B-9);n("wood",P,.567,0,h-.003,1.03,.031),n("wood",P,1.681,0,.023,e-1.18,.034),B%2===1&&n("mint",P,1.54,0,.032,.195,.037)}for(const B of[.157,.902,1.094,1.492,1.586,2.08])n("wood",Y,B,0,_,.047,.044);for(let B=0;B<15;B++)n("wood",Y,1.198+B*.069,0,_-.045,.046,.03,.397)}else{n(s?"wood":z,Y,e/2,0,_-.025,e-.056,.039);for(const h of[-1,1]){const B=h*.026,P=s?"wood":"metal";n(z,Y,.588,B,_-.106,.914,.021),n(z,Y,(e+1.059)/2,B,_-.106,e-1.25,.02);for(const g of[.135,1.041,e-.112])n(P,Y,g,h*.038,_-.069,.032,.018);s||n("cream",Y,1.197,h*.038,_-.056,.067,.012),n("dark",Y,e-.526,h*.04,_*.71,.548,.014);for(let g=0;g<8;g++)n(g===6&&!s?"rust":z,Y,e-.743+g*.064,h*.056,_*.697,.045,.021,.423*h);for(let g=0;g<3;g++)n("metal",Y+(g-1)*_*.24,.616,h*.036,.015,.707,.013);for(const g of[-1,1])for(const k of[.18,.993,e-.155])l("brass",Y+g*(_*.5-.091),k,h*.038,.008,.011,"n",6)}}for(const h of[-1,1])n(j,Y+h*(_/2-.021),e/2,C,.042,e-.025,w?.03:.075),n(j,Y,h<0?.061:e-.049,C,_,.076,w?.036:.076);const O=f?S-.106:w?Y-_*.5+.061:U*.092;if(!w||U===-1)for(const h of[-1,1]){const B=w?"silver":"brass";n("dark",O,1.036,C+h*.04,.059,.372,.016);for(const P of[.9,1.175])l(B,O,P,C+h*.065,.016,.052);l(B,O,1.037,C+h*.091,.015,.318,"v",10),w||l("brass",O,.805,h*.044,.022,.019,"n",12)}M()}const[[,L]]=$e({parts:r}),N=L.attributes.position,H=N.array.slice();N.setUsage(Re),L.boundingSphere=new ln(new be(a.x,a.y+e/2,a.z),Math.hypot(i*(f?1.53:1.04),e*.55));const q=new we(L,v);q.name="Door • "+a.name;let D=-1;function F(U){if(U===D)return!1;D=U;const _=y?1:a.axis==="x"?2:0;for(const{leaf:Y,first:C,last:j}of d){const O=_o(a,Y,U);for(let h=C+_;h<j;h+=3)N.array[h]=y?Math.min(H[h]+O,a.y+e-.024):H[h]+O}return N.clearUpdateRanges(),N.addUpdateRange(d[0].first,N.array.length-d[0].first),N.needsUpdate=!0,U===0||U===1}return F(1),{mesh:q,move:F}}function Pa(a,v){const r=Xo.map(m=>za(m,v)),d=new Ke;d.name="Shutters and gates";for(const{mesh:m}of r)d.add(m);return a.add(d),function(b){var i;let t=!1;for(let e=0;e<r.length;e++)r[e].move(((i=b==null?void 0:b.list[e])==null?void 0:i.f)??1)&&(t=!0);return t}}function ja(a,v){const r=new Gn().copy(new ht(.315,.315));let d=[];for(let t of[-1,1])for(let i=0;i<5;i++)d.push(21.43+i*1.11,2.524,-10+t*2.693);r.setAttribute("centre",new ct(new Float32Array(d),3)),r.instanceCount=10;const m=new we(r,new We({uniforms:v,side:mt,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
 void main(){float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);float blade=smoothstep(-.025,.015,sin(7.*(a+.74*r-rotor*(1.+.017*sin(delay))+delay)));
 float screen=step(.89,cos(31.*r))+step(.995,cos(a*6.));vec3 x=mix(vec3(.008),vec3(.05,.11,.13)*(1.+.6*cos(a-1.)),blade);
 if(r<.23||r>.935||screen>.3)x=vec3(.044,.053,.056)*(1.+.8*cos(a));
 if(r>.88&&r<.925)x=vec3(.018,1.6,2.3)*supply;gl_FragColor=vec4(x,1.);}`}));m.frustumCulled=!1,a.add(m);const b=new fn(new Ue(.092,.092,2.39,20),new We({uniforms:v,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let t=0;t<2;t++)b.setMatrixAt(t,new Ce().makeTranslation(26.84,1.705,-10+(t?-.677:.677)));a.add(b)}const Sa={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function Ta(a,v){const r=[],d=[],m=Math.PI;let b=0;function t(p,M){M.translate(Cn,0,0),r.push({g:M,o:{},mat:Sa[p],gain:.932+.061*Math.cos(b)}),b+=M.attributes.position.count}function i(p,M,L,N,H,q,D,F=0,U=0,_=0){const Y=new Qe(H,q,D);(F||U||_)&&Y.applyMatrix4(new Ce().makeRotationFromEuler(new un(F,U,_))),t(p,Y.translate(M,L,N))}function e(p,M,L,N,H=7){const q=new be(...L).sub(new be(...M)),D=new Ue(N,N,q.length(),H);D.applyQuaternion(new sn().setFromUnitVectors(new be(0,1,0),q.normalize())),t(p,D.translate(...M.map((F,U)=>(F+L[U])*.5)))}function z(p,M,L,N,H,q,D=!1){const F=new Rt(H,q,4,16);D&&F.rotateY(m/2),t(p,F.translate(M,L,N))}i("black",0,1.043,0,2.042,.276,8.379),i("blue",0,1.189,0,2.264,.143,8.611),i("cream",0,1.255,0,2.299,.053,8.61),i("black",0,.712,0,1.652,.592,2.419),i("oxblood",0,2.172,-1.597,1.686,1.831,5.105),i("cream",0,2.056,-1.615,1.714,.202,5.115),i("metal",0,3.106,-1.611,1.771,.109,5.236),i("black",0,3.181,-.311,.55,.116,.511),e("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),e("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const p of[-3.282,-1.956]){e("black",[0,3.132,p],[0,3.199,p],.571,16);for(let M=-6;M<=6;M++)i("metal",M*.079,3.205,p,.029,.042,2*Math.sqrt(.296-(M*.079)**2))}i("red",0,2.421,2.143,2.107,2.309,2.361),i("metal",0,3.604,2.166,2.236,.116,2.688),i("cream",0,2.05,2.141,2.144,.217,2.395),i("red",0,1.854,3.735,2.005,1.151,.923),i("cream",0,2.384,3.756,2.026,.093,.936),i("red",0,3.629,3.401,2.281,.061,.404,-.116),i("black",0,2.995,3.355,1.914,.881,.08);for(const p of[-1,1]){i("glass",p*.473,2.997,3.401,.864,.789,.025),i("black",p*1.075,2.994,2.437,.067,.908,1.363),i("glass",p*1.118,2.995,2.437,.033,.804,1.261),i("silver",p*1.136,2.987,2.477,.026,.828,.047),i("metal",p*1.084,2.417,1.384,.094,1.989,.638),i("blue",p*1.147,2.418,1.384,.037,1.947,.574),i("glass",p*1.172,2.965,1.384,.023,.819,.453),e("silver",[p*1.178,2.163,1.538],[p*1.178,2.163,1.296],.019),e("black",[p*.799,2.574,3.432],[p*.32,3.124,3.432],.016),e("metal",[p*.194,2.971,3.434],[p*.548,3.349,3.434],.017),e("cream",[p*.805,3.636,2.69],[p*.805,3.712,2.69],.061),e("brass",[p*.805,3.736,2.526],[p*.805,3.736,2.996],.052),e("black",[p*.805,3.736,2.996],[p*.805,3.736,3.081],.093),i("cream",p*.471,1.859,4.209,1.043,.172,.029,0,0,p*.376),i("cream",1.013*p,2.045,3.755,.035,.212,.913);const M=.692*p;e("black",[M,2.146,4.18],[M,2.146,4.288],.138,12),z("silver",M,2.146,4.296,.132,.021),e("lamp",[M,2.146,4.284],[M,2.146,4.303],.113,12),e("black",[M,1.658,4.212],[M,1.658,4.271],.068,10),e("marker",[M,1.658,4.261],[M,1.658,4.274],.049,10),e("marker",[M,2.774,-4.219],[M,2.774,-4.134],.084,10);for(let N=0;N<5;N++){const H=.457-N*.998;i("metal",p*.864,2.588,H,.046,.764,.904),i("black",p*.897,2.588,H,.022,.671,.824),i("red",p*.866,1.632,H,.056,.537,.906);for(let q=0;q<7;q++)i(q===1?"rust":"blue",p*.921,2.319+.091*q,H,.064,.035,.785,0,0,.28*p);i("silver",p*.899,1.823,H,.023,.031,.21)}for(let N=0;N<7;N++){const H=.823-.802*N;e("metal",[1.095*p,1.263,H],[1.095*p,2.105,H],.019),e("rust",[1.095*p,1.27,H],[1.095*p,1.407,H],.047)}e("yellow",[p*1.095,2.105,-4.067],[p*1.095,2.105,.839],.026);for(let N=0;N<4;N++)i("silver",p*1.134,.518+N*.201,1.396,.127,.047,.534);e("yellow",[p*1.185,1.154,1.829],[p*1.185,2.396,1.829],.022),e("rust",[p*.89,.671,-1.051],[p*.89,.671,1.05],.155,10),i("red",0,.856,p*4.206,2.164,.589,.174),i("black",0,.529,p*4.259,1.917,.182,.099),i("black",0,.785,p*4.484,.324,.35,.453),i("rust",0,.782,p*4.669,.42,.29,.129);for(let N=-4;N<=4;N++)i(N%2?"yellow":"black",N*.226,.661,p*4.311,.222,.19,.037,0,0,-.482);for(const N of[-1,1])e("black",[N*.698,.965,p*4.27],[N*.698,.965,p*4.511],.088),e("metal",[N*.698,.965,p*4.506],[N*.698,.965,p*4.57],.15,10),e("rubber",[N*.392,.939,p*4.26],[N*.346,.536,p*4.497],.027),e("brass",[N*.346,.526,p*4.497],[N*.386,.484,p*4.468],.038);const L=p*2.537;i("metal",0,.8,L,1.673,.248,2.286);for(const N of[-1,1]){i("metal",N*.94,.621,L,.145,.232,1.751);for(let H=0;H<4;H++)i("rust",N*.951,.711+H*.063,L,.174,.037,.726-H*.097);i("metal",N*.929,.848,L,.212,.097,.434)}}i("black",0,2.108,4.242,.778,.323,.061);for(const p of[-1,1]){const M=p*.139;for(const L of[1.99,2.225])i("cream",M,L,4.282,.18,.033,.026);i("cream",M+.085,2.107,4.283,.032,.238,.024),p<0?i("cream",M-.085,2.107,4.283,.032,.238,.024):i("cream",M,2.107,4.283,.181,.028,.022)}const E=.397,S=.219+E;for(const p of[-3.319,-1.755,1.755,3.319]){const M=b*3;e("black",[-.718,S,p],[.718,S,p],.087,8);for(const L of[-1,1]){e("black",[.465*L,S,p],[.654*L,S,p],E,16),z("silver",L*.604,S,p,.368,.032,!0),e("rust",[.652*L,S,p],[.745*L,S,p],.148,9);for(let N=0;N<8;N++){const H=N*m/4;e("metal",[L*.691,S+.134*Math.sin(H),p+.134*Math.cos(H)],[L*.691,S+.344*Math.sin(H),p+.344*Math.cos(H)],.033,5)}i("yellow",.716*L,S+.276,p,.022,.094,.062)}d.push({first:M,last:b*3,z:p})}const[[,y]]=$e({parts:r}),w=y.attributes.position,s=y.attributes.normal,f=w.array.slice(),o=s.array.slice();w.setUsage(Re),s.setUsage(Re),y.boundingSphere=new ln(new be(Cn,1.92,0),5.38);const c=new we(y,v);c.name="Hẻm Tàu • 03",a.add(c);let n=NaN;function l(p,M){const{z:L}=aa(p);if(n===L)return;const N=(L+33.81)/E,H=Math.cos(N),q=Math.sin(N);for(let D=2;D<d[0].first;D+=3)w.array[D]=f[D]+L;for(const D of d)for(let F=D.first+1;F<D.last;F+=3){const U=f[F]-S,_=f[F+1]-D.z;w.array[F]=S+H*U-q*_,w.array[F+1]=L+D.z+H*_+q*U,s.array[F]=H*o[F]-q*o[F+1],s.array[F+1]=H*o[F+1]+q*o[F]}s.clearUpdateRanges(),s.addUpdateRange(d[0].first,s.array.length-d[0].first),w.needsUpdate=s.needsUpdate=!0,y.boundingSphere.center.z=L,n=L}return l(0),l}const Na={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},pt=.646,en=.636,Ze=(...a)=>new be(...a),Fe=(a,v,r)=>{const d=Math.min(1,Math.max(0,(r-a)/(v-a)));return d*d*(3-2*d)};function Aa(){const a=[],v=[];let r=0;function d(S,y,w,s,f){S.translate(w,s,f),a.push({g:S,mat:Na[y],gain:1,o:{}}),r+=S.attributes.position.count*3}function m(S,y,w,s,f,o,c){d(new Qe(f,o,c),S,y,w,s)}function b(S,y,w,s,f,o,c=!1,n=12){const l=new Ue(f,f,o,n);c&&l.rotateZ(Math.PI/2),d(l,S,y,w,s)}function t(S){const y=r,w=new Ce;return S(),v.push({start:y,end:r,m:w}),w}const i=oa.map((S,y)=>{const w=y%2?"orange":"yellow",s=t(()=>{b("iron",0,-.098,0,.179,.188),m(w,0,-.013,0,.284,.184,.213),b("wire",0,0,0,.14,.324,!0,18);for(const l of[-1,1])b("silver",l*.162,0,0,.103,.038,!0)}),f=[pt,en].map((l,p)=>t(()=>{m(w,0,l/2,0,.144,l,.118),m("iron",0,l*.518,-.067,.099,l*.639,.022),b("wire",-.084,l*.516,.017,.018,l*.839,!1,7),b("silver",.094,l*.509,0,.022,l*.712,!1,7),b("brass",.094,l*.647,0,.028,l*.215);for(const M of[.135,l-.139])m("wire",0,M,0,.218,.03,.129);b("iron",0,l,0,p?.099:.128,.206,!0,16);for(const M of[-1,1])b(w,M*.113,l,0,p?.073:.109,.033,!0),b("silver",M*.133,l,0,.049,.021,!0),b("wire",M*.149,l,0,.022,.013,!0,6)})),o=t(()=>{b("iron",0,-.088,0,.076,.114),b("silver",0,-.143,0,.069,.066),m("wire",0,-.183,0,.234,.064,.143),m("led",0,-.182,.073,.057,.014,.006),m("led",0,-.182,-.073,.057,.014,.006)}),c=[-1,1].map(l=>t(()=>{m("silver",0,-.238,0,.026,.105,.059),m("brass",-l*.01,-.28,0,.02,.023,.059)})),n=t(()=>{m("wire",0,0,0,.138,.025,.133),m("silver",0,.014,0,.103,.006,.092);for(const l of[-1,1])m("brass",0,0,l*.066,.104,.012,.007)});return{cell:S,base:s,links:f,wrist:o,fingers:c,die:n}}),e=[-1,1].map(S=>t(()=>{m("face",0,1.2,0,.104,2.388,.937);for(const y of[-1,1]){m("enamel",y*.052,.626,0,.028,.952,.81),m("wire",y*.052,1.794,0,.031,.744,.805);for(let w=0;w<8;w++)m("iron",y*.075,1.51+w*.082,0,.032,.047,.769);m("chalk",y*.057,1.27,0,.024,.089,.942),m("wire",y*.081,1.269,0,.027,.021,.941);for(let w=0;w<8;w++)m(w%2?"yellow":"wire",y*.057,.12,(w-3.5)*.111,.03,.087,.111);m("brass",y*.087,.911,-S*.337,.038,.332,.039),m("hot",y*.058,2.229,-S*.301,.015,.018,.236)}m("wire",0,1.2,-S*.472,.114,2.395,.022)})),z=t(()=>{for(let S=0;S<5;S++){const y=S*.127;m(S===0?"led":"silver",.532*Math.cos(y),.532*Math.sin(y),0,.034,.048,.049)}}),[[,E]]=$e({parts:a});return E.boundingSphere=new ln(Ze(38.16,1.43,29.15),9.87),{g:E,bones:v,arms:i,door:e,halo:z}}function Ia(a,v){const{base:r,links:d,wrist:m,fingers:b,die:t,cell:[i,e,z]}=a,E=Fe(.035,.081,v)-Fe(.532,.58,v),S=Fe(.143,.449,v)-Fe(.641,.951,v),y=Fe(.082,.207,v)-Fe(.385,.509,v)+Fe(.582,.708,v)-Fe(.891,1,v),w=Ze(i,1.495,e-.417*z),s=Ze(i+1.028*(S-.5),1.419+.316*y,e+.295*z),f=s.clone().sub(w),o=f.length();f.divideScalar(o);const c=Ze(f.z,0,-f.x).normalize(),n=Ze().crossVectors(f,c),l=(pt*pt-en*en+o*o)/(2*o),p=w.clone().addScaledVector(f,l).addScaledVector(n,Math.sqrt(Math.max(0,pt*pt-l*l)));function M(N,H,q){const D=Ze().subVectors(q,H).normalize();N.makeBasis(c,D,Ze().crossVectors(c,D)).setPosition(H)}r.makeRotationY(Math.atan2(f.x,f.z)).setPosition(w),M(d[0],w,p),M(d[1],p,s),m.makeTranslation(s.x,s.y,s.z);for(let N=0;N<2;N++)b[N].makeTranslation(s.x+(N*2-1)*(.116-.027*E),s.y,s.z);const L=v>.065&&v<.551;t.makeTranslation(L?s.x:i-.514,L?s.y-.297:1.12,s.z)}function Ua(a,v){const{g:r,bones:d,arms:m,door:b,halo:t}=Aa(),i=new we(r,v);i.name="Assembly • two-link arms, transfer halo and secure sliding gate",a.add(i);const{position:e,normal:z}=r.attributes;e.setUsage(Re),z.setUsage(Re);const E=e.array,S=z.array,y=E.slice(),w=S.slice();let s=null,f=0,o=0,c=0,n=!0;function l(p,M={}){var F;const L=s===null?0:Math.min(.12,Math.max(0,p-s));s=p;const N=M.authorized?1:0,H=c;c+=Math.max(-L*1.73,Math.min(L*1.73,N-c));const q=Math.min(1,Math.max(0,M.supply??1));o+=L*q*(M.chips?.364:.214),f+=L*q*(M.upload?3.3:.415);const D=(F=M.body)==null?void 0:F.p;if(!(!n&&D&&(D.x<21||D.z<10||D.z>46))&&!(!n&&!q&&c===H)){n=!1;for(let U=0;U<m.length;U++)Ia(m[U],(o+U*.284)%1);for(let U=0;U<2;U++)b[U].makeTranslation(45.6,0,29+(U*2-1)*(.475+Fe(0,1,c)*.979));t.makeRotationZ(f).setPosition(40.593,1.5,32.592);for(const{start:U,end:_,m:Y}of d){const C=Y.elements;for(let j=U;j<_;j+=3){const O=y[j],h=y[j+1],B=y[j+2],P=w[j],g=w[j+1],k=w[j+2];for(let T=0;T<3;T++)E[j+T]=O*C[T]+h*C[T+4]+B*C[T+8]+C[T+12],S[j+T]=P*C[T]+g*C[T+4]+k*C[T+8]}}e.needsUpdate=z.needsUpdate=!0}}return l(0),l}function Ca(a,v,r){const d=[],m=[];function b(y,w,s,f){d.push(...w,...s,...f),m.push(y,y,y)}function t(y,w,s,f){const o=f.map(([n,l])=>[w-s/2,l,n]),c=f.map(([n,l])=>[w+s/2,l,n]);for(let n=0;n<o.length;n++){const l=(n+1)%o.length;b(y,o[n],c[n],c[l]),b(y,o[n],c[l],o[l]),n>0&&l>0&&(b(y,o[0],o[n],o[l]),b(y,c[0],c[l],c[n]))}}for(const y of[-.59,.59])t(0,0,.119,[[y-.225,.13],[y,0],[y+.225,.13],[y+.225,.39],[y,.52],[y-.225,.39]]);t(1,0,.342,[[-.315,.225],[.115,.225],[.746,.54],[.746,.71],[.024,.73]]),t(1,0,.246,[[-.662,.24],[-.326,.37],[-.406,1.022],[-.612,1.022]]),t(2,0,.377,[[-.045,.725],[.237,.714],[.108,1.304],[-.15,1.304]]);for(const y of[-1,1])t(0,y*.173,.102,[[-.153,.259],[.155,.717],[-.236,.573]]),t(2,y*.181,.106,[[-.468,1.007],[-.116,1.03],[-.067,1.306]]);t(3,0,.238,[[-.165,1.304],[.081,1.304],[.115,1.48],[.04,1.603],[-.12,1.603],[-.195,1.49]]),t(4,0,.495,[[.477,.707],[.883,.707],[.883,1.182],[.477,1.182]]);function i(y,w,s,f,o,c){const n=[-f/2,s-o/2,w],l=[f/2,s-o/2,w],p=[f/2,s+o/2,w],M=[-f/2,s+o/2,w];b(y,n,l,p),b(y,p,M,n),b(y,n,M,[-f/2,s,w-c*.106]),b(y,p,l,[f/2,s,w-c*.106])}i(5,-.634,.946,.262,.118,-1),i(6,.765,.613,.252,.098,1);const e=new vt;e.setAttribute("position",new Vt(d,3)),e.setAttribute("piece",new qn(m,1)),e.computeVertexNormals();const z=y=>new ct(new Float32Array(r*y),y).setUsage(Re);e.setAttribute("trim",z(2));const E=new We({glslVersion:cn,side:mt,uniforms:v,vertexShader:`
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
   void main(){color=vec4(lit,1.);}`}),S=new fn(e,E,r);return S.name="Skyway · distant",S.count=0,S.frustumCulled=!1,S.instanceColor=z(3),S.instanceMatrix.setUsage(Re),a.add(S),S}function Ra(a){if(a.userData.monitor)return!1;const{x:v,y:r,z:d}=a.position;return r>=8?!0:!(a.matrixWorld.elements[9]>(r<3.2?0:.08)||d>-15&&d<15&&(v>-8&&v<14.1||v>20.1&&v<28.1||v>32&&v<42)||d>15&&d<23&&v>14&&v<20.1&&(r<3.2||d>17)||d>24&&v>28||d>23&&v>-8&&v<13.15&&(d<29||d>39))}function La(){const a=$o(An[0],An[0]).traffic,v=Math.ceil(In),r=In/v;for(const d of[-1,1]){const m=new Float32Array(v+1);for(let b=0;b<v;b++)m[b+1]=m[b]+r/Math.min(d>0?7.38:7.71,Qo((b+.5)*r,d));for(const b of a)if(b.dir===d){const t=Math.floor(b.s/r);b.clock=m,b.phase=m[t]+(m[t+1]-m[t])*(b.s/r-t)}}return d=>{for(const m of a){const b=m.clock,t=b[v],i=((m.phase+d*m.dir)%t+t)%t;let e=0,z=v;for(;z-e>1;){const E=e+z>>1;b[E]<=i?e=E:z=E}m.speed=r/(b[z]-b[e]),m.s=r*e+(i-b[e])*m.speed}return a}}function Va(a,v,r,d){const m={},b={},t={},i=new un(0,0,0,"YXZ"),e=new Ce;let z,E;return(S,y,w,s)=>{if(z&&(z.visible=!1,z.count=0),!w||!s||!Ra(w))return;const f=(S==null?void 0:S.traffic)??(E??(E=La()))(y);for(const o of f){if(o.visible)continue;const{s:c,dir:n,style:l,speed:p}=o,M=.078*Math.sin(l*13.18)+.032*Math.sin(c*.32);if(Yt(c,n*(Zo+M),n,m),!Ko(s,m.x,m.y+.82,m.z,null))continue;Yt(c+n*.59,0,n,b),Yt(c-n*.59,0,n,t);const L=Math.asin((b.y-t.y)/1.18),N=b.yaw-t.yaw,H=Math.atan2(Math.sin(N),Math.cos(N))/1.18,q=Math.atan(p*p*H/9.81);e.makeRotationFromEuler(i.set(L,m.yaw,q)).setPosition(m.x,m.y,m.z),z??(z=Ca(a,v,r.length));const D=z.count++;z.setMatrixAt(D,e),z.setColorAt(D,r[l]);const F=o.kind==="delivery"?2:o.kind==="scooter"?1:0;z.geometry.attributes.trim.setXY(D,F*3+l%3,d(o,y))}z!=null&&z.count&&(z.visible=!0,z.instanceMatrix.needsUpdate=z.instanceColor.needsUpdate=z.geometry.attributes.trim.needsUpdate=!0)}}const Me=Math.PI,it=(...a)=>new be(...a);function Ea(a,v){const r=new We({glslVersion:v.glslVersion,uniforms:v.uniforms,side:v.side,fragmentShader:v.fragmentShader});r.vertexShader=v.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const d=[];function m(C,j){d.push({g:j,mat:dt[C],o:{},gain:1})}function b(C){const j=new we($e({parts:d})[0][1],r);return C.add(j),d.length=0,j}const t=(C,j,O,h,B,P,g,k=0)=>m(C,new Qe(B,P,g).rotateX(k).translate(j,O,h)),i=(C,j,O,h,B,P,g,k=0)=>m(C,new st(1,18,10).scale(B,P,g).rotateX(k).translate(j,O,h));function e(C,j,O,h,B=10){const P=it(...O).sub(it(...j)),g=it(...j).lerp(it(...O),.5);m(C,new Ue(h,h,P.length(),B).applyQuaternion(new sn().setFromUnitVectors(it(0,1,0),P.normalize())).translate(...g.toArray()))}function z(C,j,O,h,B,P,g=Me*2){m(C,new Rt(B,P,9,36,g).rotateY(Me/2).translate(j,O,h))}const E=new we(new ht(1.02,2.16).rotateX(-Me/2),new We({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function S(C){const j=new Ke,O=new Ke,h=new Ke;j.name=C,O.name="frame",h.name="steer",a.add(j),j.add(O),O.add(h),h.position.z=-.59;const B=E.clone();return B.position.y=.012,j.add(B),{root:j,frame:O,steer:h}}function y(C,j){const O=b(C.frame),h=O.clone();C.steer.add(h),O.position.set(0,j,.59),h.position.set(0,j,0),O.name="back",h.name="front",C.back=O,C.front=h}function w(C){const j=C?"paint":"red",O=C?"led":"brass",h=S(Un[C][2]),{frame:B,steer:P}=h;z("rubber",0,0,0,.206,.054),z("metal",0,0,0,.154,.013);for(let g=0;g<36;g++){const k=g*Me/18,T=Math.sin(k),V=Math.cos(k);t("black",0,V*.258,T*.258,.063,.006,.014,k),g%3===0&&e(C?"black":"metal",[0,0,0],[0,V*.154,T*.154],C?.012:.006,6)}e("ash",[-.032,0,0],[.032,0,0],.087,18),e("brass",[-.072,0,0],[.072,0,0],.034);for(const g of[-1,1])z(O,g*.034,0,0,.155,.004);y(h,.26);for(const g of[-1,1])e("black",[g*.075,.27,0],[g*.075,.69,.104],.029),e("metal",[g*.075,.29,0],[g*.075,.425,.034],.031),e("black",[g*.075,.57,.07],[g*.075,.998,.142],.023),e("metal",[0,1,.142],[g*.32,1.01,.166],.017),e("rubber",[g*.202,1.01,.166],[g*.33,1.01,.166],.026),e("metal",[g*.193,1.03,.154],[g*.292,1.18,.074],.008),i("black",g*.29,1.18,.06,.073,.047,.026),i("metal",g*.29,1.18,.074,.064,.039,.017),i("mustard",g*.125,.92,.06,.034,.026,.055);z(j,0,.26,0,.298,.062,Me*.924),i(j,0,.69,.122,.172,.304,.081,.23),i("black",0,.981,.089,.145,.114,.112),i(C?"led":"bulb",0,.986,.007,.101,C?.036:.077,.05),t("metal",0,1.038,.17,.152,.071,.07,-.49),t("led",0,1.052,.199,.128,.042,.007,-.49);for(let g=0;g<6;g++)t("black",-.049+g*.019,1.052,.204,.008,.019,.005,-.49);b(P),t("black",0,.238,-.058,.394,.089,.653),t(j,0,.326,-.36,.28,.109,.31,.61),i(j,0,.509,.318,.227,.21,.478,-.074),i("black",0,.68,.295,.212,.091,.422,-.063),i("rubber",0,.703,.297,.199,.082,.411,-.064),i("alarm",0,.59,.751,.135,.046,.034),t("ivory",0,.449,.813,.162,.103,.015,-.24);for(let g=0;g<7;g++)t("black",-.066+.022*g,.448,.823,.012,.04,.008,-.24);for(const g of[-1,1]){e("metal",[g*.084,.26,.59],[g*.084,.32,.032],.032),e("metal",[g*.12,.26,.59],[g*.12,.627,.46],.021),e("rebar",[g*.18,.702,.584],[g*.18,.817,.856],.016);for(let k=0;k<8;k++)z("metal",g*.121,.338+k*.022,.57-k*.008,.026,.005),t("black",g*.213,.464,.209+k*.027,.009,.055,.013,-.4);e(O,[g*.219,.551,.115],[g*.219,.566,.451],.008),t("rubber",g*.192,.275,-.11,.088,.018,.267)}for(let g=0;g<5;g++)e("metal",[-.18,.759+g*.014,.76+g*.024],[.18,.759+g*.014,.76+g*.024],.009);if(C){t("midnight",0,.407,.043,.36,.24,.21);for(let g=0;g<4;g++)t("led",0,.421+g*.024,-.066,.096,.011,.007)}else{e("metal",[.148,.211,.185],[.148,.343,.807],.065,16),e("black",[.148,.343,.807],[.148,.352,.845],.044);for(let g=0;g<6;g++)t("metal",0,.317+.023*g,.06,.306,.013,.191)}return b(B),h}function s(){const C=S("Skyway · Xe đạp điện"),{frame:j,steer:O}=C;z("rubber",0,0,0,.294,.033),z("metal",0,0,0,.263,.012),e("midnight",[-.048,0,0],[.048,0,0],.074,20),e("metal",[-.079,0,0],[.079,0,0],.018);for(const P of[-1,1]){z("cream",P*.029,0,0,.28,.003),z("brass",P*.046,0,0,.064,.005);for(let g=0;g<12;g++){const k=(g*2+(P+1)/2)*Me/12,T=k+(g%2?-.44:.44);e("metal",[P*.033,.067*Math.cos(T),.067*Math.sin(T)],[0,.26*Math.cos(k),.26*Math.sin(k)],.0022,4)}t("mustard",0,P*.218,0,.014,.023,.068)}y(C,.327);for(const P of[-1,1]){e("mustard",[P*.064,.327,0],[P*.054,.71,.055],.017),e("metal",[P*.054,.71,.055],[0,.755,.074],.016),e("black",[0,.795,.078],[P*.099,.778,.002],.009,6),e("metal",[0,.985,.119],[P*.218,1.023,.166],.014),e("rubber",[P*.206,1.023,.166],[P*.334,1.023,.166],.021),e("brass",[P*.33,1.023,.166],[P*.338,1.023,.166],.022),e("metal",[P*.186,1.023,.159],[P*.278,1.008,.111],.006);const g=new an([[P*.195,1.018,.147],[P*.12,.972,.042],[P*.071,.823,.064],[P*.063,.454,.026]].map(k=>it(...k)));m("rubber",new rn(g,9,.004,4)),e("rebar",[P*.064,.327,0],[P*.086,.741,-.122],.007,6);for(const k of[-.245,.002])e("black",[P*.151,.742,k],[P*.151,.95,k],.007,6)}e("black",[0,.713,.055],[0,.986,.119],.022),z("paint",0,.327,0,.344,.013,Me),t("paint",0,.74,-.121,.313,.022,.257);for(const P of[.78,.83,.88,.945])for(const g of[-1,1])t("metal",g*.151,P,-.121,.008,.008,.25),t(P===.945?"mustard":"metal",0,P,-.121+g*.124,.31,.009,.009);for(let P=-3;P<=3;P++){t("metal",P*.04,.843,-.245,.004,.205,.004);for(const g of[-1,1])t("metal",g*.151,.843,-.121+.031*P,.004,.205,.004)}e("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),e("led",[0,.765,-.265],[0,.765,-.271],.038,16),t("black",0,1.015,.111,.118,.074,.033,-.64),t("glass",0,1.026,.125,.108,.065,.005,-.64);for(let P=0;P<5;P++)t(P===4?"ash":"led",P*.019-.038,1.028,.128,.013,.03,.004,-.64);b(O),z("paint",0,.327,.59,.344,.013,Me);for(const P of[-1,1]){e("midnight",[P*.064,.327,.59],[P*.051,.306,0],.016),e("paint",[P*.065,.327,.59],[P*.035,.713,.126],.013),e("metal",[P*.026,.669,.101],[P*.086,.704,.328],.009),e("metal",[P*.065,.327,.59],[P*.086,.704,.76],.008),e("metal",[P*.086,.704,.76],[P*.086,.704,.311],.009),e("black",[P*.047,.702,.751],[P*.047,.67,.809],.009,6),t("navy",P*.132,.561,.62,.122,.262,.311,-.112),t("mustard",P*.132,.657,.61,.131,.085,.318,-.112),e("rubber",[P*.133,.686,.44],[P*.133,.686,.78],.027),e("mustard",[P*.133,.686,.774],[P*.133,.686,.784],.019),t("midnight",P*.132,.46,.624,.126,.05,.314,-.112),t("ivory",P*.132,.491,.786,.09,.024,.006,-.112);for(const g of[.515,.694])t("black",P*.2,.62,g,.012,.155,.024,-.112),t("brass",P*.207,.572,g+.005,.006,.03,.032)}for(let P=0;P<6;P++)t("metal",0,.702,.324+P*.088,.19,.012,.022);t("black",0,.67,.808,.177,.052,.034),t("alarm",0,.671,.828,.132,.027,.008),e("metal",[0,.306,0],[0,.863,.151],.02),e("paint",[0,.306,0],[0,.724,.113],.032),e("mustard",[0,.69,.104],[0,.731,.115],.034),i("black",0,.849,.158,.083,.032,.1),i("rubber",0,.873,.186,.091,.025,.099),i("rubber",0,.875,.074,.045,.022,.102,-.054),e("paint",[0,.306,0],[0,.728,-.52],.048,12),e("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),e("paint",[0,.697,-.533],[0,.869,-.494],.037),e("cream",[0,.743,-.523],[0,.785,-.513],.038),e("midnight",[0,.485,.051],[0,.821,-.505],.019),t("black",0,.559,-.224,.121,.087,.378,.682),t("navy",0,.573,-.213,.124,.069,.326,.682);for(const P of[-1,1]){t("metal",P*.063,.641,-.289,.008,.053,.022,.682);for(let g=0;g<4;g++)t("led",P*.064,.52+g*.012,-.15-g*.015,.005,.015,.009,.682)}z("black",.081,.327,.59,.043,.008);for(const P of[-1,1])e("rubber",[.081,.306+P*.097,0],[.081,.327+P*.043,.59],.005,6);b(j),z("black",.081,0,0,.097,.009);for(let P=0;P<5;P++){const g=P*Me*.4;e("metal",[.081,0,0],[.081,.097*Math.cos(g),.097*Math.sin(g)],.009,6)}e("metal",[-.117,0,0],[.117,0,0],.027);for(const P of[-1,1])e("black",[P*.102,0,0],[P*.102,P*.167,0],.012),e("metal",[P*.102,P*.167,0],[P*.148,P*.167,0],.009);C.crank=b(j),C.crank.name="crank",C.crank.position.y=.306,t("rubber",0,0,0,.092,.024,.074),t("mustard",0,0,.038,.062,.012,.004);const h=b(C.crank),B=h.clone();return h.position.set(.148,.167,0),B.position.set(-.148,-.167,0),C.crank.add(B),C.pedals=[B,h],C}function f(C){const j=C.root.clone();j.name="Skyway · Xe máy điện",a.add(j);const O=j.getObjectByName("frame");t("midnight",0,.863,.701,.371,.159,.264),t("mustard",0,.944,.701,.382,.036,.275),t("rubber",0,.921,.702,.38,.012,.273),t("metal",0,.905,.845,.061,.047,.009),t("alarm",0,.828,.835,.254,.018,.005);for(const h of[-1,1]){t("cream",h*.191,.864,.701,.008,.027,.216),i("mustard",h*.2,.504,.328,.031,.096,.232,-.06);for(const B of[.267,.313])t("ivory",h*.231,.509,B,.004,.092,.022,.54);t("led",h*.231,.473,.41,.006,.013,.122)}return b(O),{root:j,frame:O,steer:j.getObjectByName("steer"),back:j.getObjectByName("back"),front:j.getObjectByName("front")}}function o(){t("black",0,-.091,0,1.17,.154,2.14),t("metal",0,-.012,0,1.2,.024,2.164);for(const j of[-1,1]){t("mustard",j*.554,-.041,0,.084,.09,2.18),t("mustard",0,-.041,j*1.052,1.024,.09,.076),t("rubber",j*.332,.002,0,.279,.004,1.968),t("black",j*.114,.002,0,.017,.004,1.955),t("metal",j*.489,-.121,0,.145,.133,2.032);for(const O of[-.82,0,.82])t("ember",j*.557,.006,O,.03,.005,.251),t("ember",j*.5975,-.046,O,.005,.021,.254);for(let O=-5;O<=5;O++)t("ash",j*.332,.005,O*.183,.235,.003,.021);for(const O of[-.929,.929])e("brass",[j*.558,.003,O],[j*.558,.008,O],.018,6)}const C=b(a);return C.name="Skyway · lift",C}function c(C,j){const{root:O,frame:h,steer:B,back:P,front:g,crank:k,pedals:T}=C;O.visible=!0,O.position.set(j.x,j.y,j.z),O.rotation.set(j.grade||0,j.yaw,0,"YXZ"),h.rotation.z=j.lean,B.rotation.y=j.bar,P.rotation.x=g.rotation.x=j.spin,k&&(k.rotation.x=j.crank,T[0].rotation.x=T[1].rotation.x=-j.crank)}const n=Un.map((C,j)=>w(j));function l(C,j){function O(g,k,T=!1){const V=d.length;k();for(let A=V;A<d.length;A++)d[A].o.joint=4+g+(T?3:0)}function h(g){t("metal",0,.823,.655,g,.042,.36);for(const k of[-1,1])e("metal",[k*.133,.67,.68],[k*.175,.821,.763],.014,4)}function B(g,k,T,V,A,u,x,R=0){m(g,(j?new st(1,7,4):new Uo(1,0)).scale(A,u,x).rotateZ(R).translate(k,T,V))}function P(g,k){if(t(g,0,k,.654,.516,.172,.342),t(g,0,k+.087,.654,.542,.026,.365),!!j){t("midnight",0,k+.008,.828,.471,.083,.007);for(let T=-4;T<=4;T++)t(g,.053*T,k+.008,.833,.022,.094,.007);for(const T of[-1,1])t("black",T*.259,k+.019,.654,.005,.045,.117)}}C==="motorbike"?(O(0,()=>{h(.521),e("tarp",[-.292,.938,.634],[.292,.938,.634],.105,j?10:6);for(const g of[-1,1])t("navy",g*.225,.644,.575,.149,.333,.359,-.067),t("mustard",g*.225,.739,.571,.165,.127,.362,-.067),t("chalk",g*.225,.595,.763,.109,.023,.008,-.067),e("black",[g*.162,.938,.634],[g*.19,.938,.634],.11,j?10:6),j&&(e("midnight",[g*.292,.938,.634],[g*.297,.938,.634],.065,8),t("rubber",g*.176,.876,.746,.026,.143,.012),t("brass",g*.176,.873,.755,.035,.028,.01),t("black",g*.225,.725,.761,.03,.167,.015,-.067),t("metal",g*.225,.699,.77,.041,.034,.01))}),O(1,()=>{h(.484),t("cardboard",0,.96,.653,.504,.231,.367),t("cardboard",.014,1.16,.644,.413,.168,.344),t("cream",0,.962,.839,.069,.222,.005),t("cream",.014,1.158,.819,.061,.16,.005),t("cream",.014,1.246,.644,.061,.005,.342);for(const g of[-1,1])if(e("red",[g*.211,.815,.846],[g*.143,1.248,.821],.01,4),t("red",g*.143,1.248,.644,.018,.012,.358),j){e("red",[g*.211,.815,.459],[g*.143,1.248,.465],.01,4),t("ivory",g*.253,.964,.632,.006,.089,.148);for(const k of[-1,1])t("black",g*.258,.965+k*.017,.624,.004,.012,.109)}})):C==="scooter"?(O(0,()=>{h(.534),P("red",.93);for(const g of[-1,1])t("linen",g*.187,.935,.842,.018,.238,.012),B("plant",g*.114,1.089,.659,.145,.124,.165),B("leaves",g*.226,1.114,.661,.084,.186,.062,-g*.67);for(let g=0;g<(j?9:5);g++){const k=g*2.4,T=Math.cos(k)*(.09+.117*(g%2)),V=.643+Math.sin(k)*.129,A=1.214+.051*Math.sin(k*.6)-.053*(g%2);B(g%3?"yellow":"orange",T,A,V,.083,.074,.084),j&&e("green",[.83*T,1.032,V],[T,A,V],.009,4)}}),O(1,()=>{t("black",0,.641,-.692,.343,.015,.258),B("fabric",0,.749,-.705,.172,.128,.125),B("leaves",-.096,.841,-.728,.085,.126,.061,.35),B("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const g of[-1,1])e("metal",[g*.079,.598,-.528],[g*.146,.643,-.744],.009,4),t("brass",g*.169,.714,-.811,.01,.156,.011),t("brass",g*.169,.79,-.688,.01,.012,.259);if(t("brass",0,.79,-.814,.341,.016,.012),j){for(let g=-3;g<=3;g++)t("metal",g*.044,.714,-.811,.005,.152,.006);for(const g of[.684,.738])t("metal",0,g,-.814,.342,.007,.006)}},!0)):(O(0,()=>{h(.549);for(const g of[-1,1]){const k=g*.132;if(e("tarp",[k,.844,.668],[k,1.144,.668],.127,j?10:6),B("tarp",k,1.142,.668,.131,.097,.131),e("tarp",[k,1.211,.668],[k,1.27,.668],.046,6),e("ivory",[k,1.264,.668],[k,1.294,.668],.052,6),j){for(const T of[.875,1.086])e("bluePaint",[k,T,.668],[k,T+.018,.668],.131,10);t("black",g*.266,.988,.664,.013,.044,.238),t("metal",g*.265,.906,.775,.018,.191,.016)}}t("black",0,.988,.793,.54,.044,.017),t("cream",0,.99,.806,.123,.062,.01)}),O(1,()=>{h(.542),P("green",.93),P("green",1.116),t("tarp",0,1.232,.655,.548,.061,.369);for(const g of[-1,1])t("mustard",g*.156,1.04,.847,.019,.454,.012),t("mustard",g*.156,1.269,.654,.019,.011,.393),j&&t("metal",g*.156,1.113,.856,.033,.042,.011)}),O(2,()=>{h(.43),t("paint",0,.994,.694,.457,.309,.352),t("black",0,1.144,.694,.464,.018,.364),t("chalk",0,1.162,.694,.469,.024,.366),t("chalk",0,1.038,.874,.452,.051,.009);for(const g of[-1,1])t("chalk",.23*g,1.038,.694,.009,.051,.356),p(.164*g,.927,.874,.074,.043,.011),j&&(t("black",.147*g,.996,.881,.019,.311,.008),t("metal",.147*g,1.078,.887,.04,.042,.009),t("rubber",.147*g,1.176,.694,.019,.009,.37))}))}function p(...C){t("alarm",...C),d[d.length-1].o.stop=!0}function M(C,j){var Je;const O=C==="motorbike",h=j?10:6,B=(W,se,ke,Be,Xe,le,Pe,Le=0)=>m(W,new st(1,h,j?6:4).scale(Xe,le,Pe).rotateX(Le).translate(se,ke,Be)),P=(W,se,ke,Be,Xe,le=Me*2)=>m(W,new Rt(Be,Xe,j?6:4,j?20:12,le).rotateY(Me/2).translate(0,se,ke)),g=W=>{if(P("rubber",.26,W,.206,.054),j){P("metal",.26,W,.15,.013),t("mustard",0,.378,W,.027,.036,.023);for(let se=0;se<6;se++){const ke=se*Me/3;e("metal",[0,.26,W],[0,.26+.15*Math.cos(ke),W+.15*Math.sin(ke)],.012,4)}}e("black",[-.06,.26,W],[.06,.26,W],j?.085:.161,h),j&&e("brass",[-.086,.26,W],[.086,.26,W],.03,8)};g(.59);const k=d.length;g(-.59);const T=d.length;P("paint",.26,-.59,.298,O?.021:.046,Me);for(const W of[-1,1])e(O?"brass":"metal",[W*.079,.26,-.59],[W*.065,.94,-.45],.024,6),e("rubber",[0,.991,-.448],[W*.33,1.01,-.424],.022,6),j&&(e("metal",[W*.079,.26,-.59],[W*.074,.448,-.55],.03,6),e("metal",[W*.19,1.013,-.434],[W*.297,1.163,-.52],.008,4),B("black",W*.297,1.163,-.523,.066,.045,.021),B("metal",W*.297,1.163,-.509,.059,.036,.012),e("black",[W*.069,.921,-.485],[W*.154,.919,-.53],.013,4),B("ember",W*.155,.919,-.54,.029,.024,.036));if(O)e("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),e("midnight",[0,.94,-.425],[0,.94,-.612],.116,h),e("metal",[0,.94,-.611],[0,.94,-.641],.119,j?16:10),e("bulb",[0,.94,-.642],[0,.94,-.65],.093,j?16:10),j&&t("black",0,.94,-.651,.19,.01,.005);else if(B("paint",0,.684,-.472,.173,.312,.089,.243),B("paint",0,.956,-.517,.177,.104,.11),t("black",0,.944,-.602,.275,.095,.065),t("led",0,.95,-.638,.237,.048,.014),j){t("metal",0,.948,-.651,.024,.066,.014);for(const W of[-1,1])t("chalk",W*.066,.697,-.556,.028,.196,.012,.24)}const V=d.length;B("rubber",0,.706,.311,.188,.079,.414,-.071),t("black",0,.633,.588,.319,.094,.29),t("alarm",0,.616,.748,.178,.046,.051),p(0,.658,.739,.287,.019,.026);for(const W of[-1,1])e("metal",[W*.084,.26,.59],[W*.078,.326,.006],.032,6),e("black",[W*.092,.26,.59],[W*.118,.624,.408],.024,6),j&&(e("metal",[W*.094,.29,.575],[W*.109,.513,.463],.032,6),t("rubber",W*.198,.261,-.085,.095,.03,.137),B("ember",W*.144,.601,.719,.027,.022,.036));if(O){B("paint",0,.684,-.197,.162,.139,.266,-.211),B("paint",0,.554,.264,.154,.134,.291,-.092),t("black",0,.431,-.066,.22,.224,.27),e("metal",[.13,.211,.171],[.13,.383,.801],.065,h);for(const W of[-1,1])e("black",[W*.073,.315,-.196],[W*.063,.798,-.444],.023,6),e("black",[W*.117,.292,-.162],[W*.141,.651,.331],.021,6),j&&(e("metal",[W*.107,.358,-.117],[W*.197,.26,-.085],.016,5),e("chalk",[W*.152,.711,-.289],[W*.162,.693,-.191],.012,5),e("chalk",[W*.162,.693,-.191],[W*.14,.672,-.064],.012,5),e("metal",[W*.149,.677,.45],[W*.14,.788,.687],.011,5));if(j){e("metal",[0,.799,-.227],[0,.835,-.227],.041,10),e("black",[.13,.375,.779],[.13,.39,.817],.043,10),e("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),e("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let W=0;W<5;W++)t("metal",0,.384+.027*W,-.086,.272,.011,.249)}}else if(t("black",0,.238,-.058,.394,.083,.65),t("paint",0,.365,-.309,.265,.137,.345,.91),B("paint",0,.487,.278,.224,.207,.471,-.109),t("midnight",0,.41,.06,.339,.238,.202),j)for(const W of[-1,1]){e("chalk",[W*.218,.521,.19],[W*.225,.509,.313],.012,5);for(let se=0;se<4;se++)t("black",W*.22,.465,.263+se*.026,.009,.049,.009,-.47)}if(j){t("black",0,.552,.693,.111,.109,.031,-.21),t("ivory",0,.512,.721,.149,.096,.021,-.21);for(let W=-2;W<=2;W++)t("black",.023*W,.512,.731,.012,.039,.008,-.21)}l(C,j);let A=0,u=0;for(const{g:W}of d)A+=W.attributes.position.count,u+=((Je=W.index)==null?void 0:Je.count)??W.attributes.position.count;const x=new vt,R=new Uint16Array(u),I=new Ao(A*3,3),K=new Pn(A*4,4,!0),oe=new qn(A*4,4),ie=new Pn(A*4,4),de=new $t,xe=W=>Math.round(Math.sqrt(W)*255);let Ye=0,ge=0;for(let W=0;W<d.length;W++){const{mat:se,g:ke,o:Be}=d[W],Xe=se===dt.paint?-2:se===dt.chalk?-3:-1,le=Be.joint??(W<k?1:W<T?2:W<V?3:0),{position:Pe,normal:Le}=ke.attributes;de.set("#"+se[1]);const et=xe(de.r),Et=xe(de.g),Ot=xe(de.b),Ft=Math.round((se[2]||0)*100),bt=Be.stop?6:se[3]||0;for(let fe=0;fe<Pe.count;fe++){const je=Ye+fe;I.setXYZ(je,Pe.getX(fe),Pe.getY(fe),Pe.getZ(fe)),K.setXYZ(je,Le.getX(fe),Le.getY(fe),Le.getZ(fe)),oe.setXYZW(je,et,Et,Ot,se[0]),ie.setXYZW(je,Xe,le,Ft,bt)}if(ke.index)for(const fe of ke.index.array)R[ge++]=Ye+fe;else for(let fe=0;fe<Pe.count;fe++)R[ge++]=Ye+fe;Ye+=Pe.count}return x.setAttribute("position",I),x.setAttribute("normal",K),x.setAttribute("tint",oe),x.setAttribute("params",ie),x.setIndex(new Io(R,1)),d.length=0,x}const L=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5"].map(C=>new $t("#"+C)),N=new WeakMap;function H(C,j){let O=N.get(C);O||(O={time:j,speed:C.speed,until:-1},N.set(C,O));const h=j-O.time;return h<0||h>.25?O.until=-1:h>0&&O.speed-C.speed>1.1*h&&(O.until=j+.21),O.time=j,O.speed=C.speed,C.speed<.16?1:Math.max(0,Math.min(1,(O.until-j)/.09))}function q(){const j=[Object.create(null),Object.create(null)],O=[],h=new We({glslVersion:v.glslVersion,uniforms:v.uniforms,side:v.side,vertexShader:`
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
    }`});function B(u,x,R){const I=new fn(x,R,32);return I.name=u,I.count=0,I.visible=!1,I.instanceMatrix.setUsage(Re),I.frustumCulled=!1,a.add(I),I}const P=E.material.clone();P.vertexShader=P.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const g=B("Skyway · contacts",E.geometry,P);function k(u,x){const R=j[+x];if(R[u.kind])return R[u.kind];const I=u.kind+(x?".near":".far"),K=B("Skyway · "+I,M(u.kind,x),h),oe=ie=>new ct(new Float32Array(ie*32),ie).setUsage(Re);return K.geometry.setAttribute("drive",oe(4)),K.geometry.setAttribute("payload",new ct(new Uint8Array(32),1).setUsage(Re)),K.instanceColor=oe(3),O.push(K),R[u.kind]=K,K}const T=new Ce,V=new un(0,0,0,"YXZ");function A(u){u.visible=u.count>0,u.visible&&(u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0,u.geometry.attributes.drive.needsUpdate=!0,u.geometry.attributes.payload.needsUpdate=!0))}return u=>{var R;const x=((R=v.uniforms.time)==null?void 0:R.value)??0;g.count=0;for(const I of O)I.count=0;if(u){for(const I of u.traffic)if(I.visible){const K=(u.x-I.x)**2+(u.y-I.y)**2+(u.z-I.z)**2,oe=k(I,K<169),ie=oe.count++;T.makeRotationFromEuler(V.set(I.grade,I.yaw,I.lean)).setPosition(I.x,I.y,I.z),oe.setMatrixAt(ie,T),oe.setColorAt(ie,L[I.style]),oe.geometry.attributes.drive.setXYZW(ie,Math.cos(I.spin),Math.sin(I.spin),Math.sin(I.bar),H(I,x)),oe.geometry.attributes.payload.setX(ie,I.style%3),T.makeRotationFromEuler(V.set(I.grade,I.yaw,0)).setPosition(I.x,I.y+.012,I.z),g.setMatrixAt(g.count++,T)}}A(g);for(const I of O)A(I)}}let D,F,U,_;const Y=Va(a,v.uniforms,L,H);return(C,j=0,O,h)=>{var g,k;const B=(g=C==null?void 0:C.bike)!=null&&g.sky?C.bike:null,P=(k=C==null?void 0:C.fleet)==null?void 0:k.bikes;if(P)for(let T=0;T<n.length;T++)P[T]===B?n[T].root.visible=!1:c(n[T],P[T]);D&&(D.root.visible=!1),F&&(F.root.visible=!1),U&&(U.visible=!1),B!=null&&B.traffic?(_??(_=q()))(B):_==null||_(null),Y(B,j,O,h),B&&(c(B.pedal?D??(D=s()):F??(F=f(n[1])),B),B.lift&&(U??(U=o()),U.visible=!0,U.position.set(B.x,B.y,B.z),U.rotation.set(B.grade||0,B.yaw,0,"YXZ")))}}function Oa(a,v){const r=[];function d(m,b,t,i,e,z=!1){const E=[],S=new be(m,b,t);function y(l,p="17242a",M=.36,L=0){l.rotateY(i),l.translate(m,b,t),E.push({g:l,mat:[L?10:M>.4?11:12,p,M,L],gain:1,o:{}})}const w=(l,p,M,L,N,H,q,D,F)=>y(new Qe(l,p,M).translate(L,N,H),q,D,F),s=z?.26:.3;e===4&&w(.17,1.02,.16,0,-.51,0,"657974",.71),w(s,.033,.19,0,.018,0),w(s-.025,.006,.17,0,.037,0,"95a8a6",.8),w(s*.63,.006,.002,0,.018,.096,"80fff9",0,3);for(let l=0;l<6;l++)w(.009,.008,.01,-s*.4+l*.022,.042,.07,l%2?"25222a":"d47b3a");const f=ra(e),o=e===0?.154:e===5?.255:e===1?.19:.118;w(.025,o,.024,0,o/2,-.052,"b38957",.75),w(.085,.025,.085,0,o,-.026);for(const l of f.children){const p=l.geometry,M=l.material;M.name==="steel"&&p.attributes.position.count>27e3||(e===0&&p.rotateX(.5),e===5&&p.rotateZ(Math.PI),p.translate(0,o,0),y(p,M.color.getHexString(),M.metalness,M.emissiveIntensity>1?2:0),M.dispose())}if(z){const l=[[0,.051,.014],[-.1,.042,.114],[-.08,.018,.159],[.1,.018,.185],[.21,.016,.134],[.19,.06,.048],[.11,.116,.006]];y(new rn(new an(l.map(p=>new be(...p))),31,.006,7),"eb7731")}const[[,c]]=$e({parts:E}),n=new we(c,v);n.name="Display "+e,a.add(n),r.push([n,S])}return d(24.365,.775,6.47,.28,0,!0),d(26.981,1.287,21.144,-Math.PI/2,5),d(26.971,1.287,22.74,-Math.PI/2,1),d(41.305,1.023,30.942,Math.PI,4),d(24.887,1.105,41.075,Math.PI,3),m=>{for(const[b,t]of r)b.visible=t.distanceToSquared(m)<83}}const Vn=`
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
`;function $n(a){return a.minFilter=a.magFilter=pn,a.generateMipmaps=!1,a.needsUpdate=!0,{value:a}}const Fa="./",Ba="?b=134fa267e88a";async function gt(a,v="auto"){const r=await fetch(Fa+a+Ba,{priority:v});if(!r.ok)throw Error(a+" HTTP "+r.status);return r}function dn(a){if(a.version!==1||!Number.isInteger(a.size)||a.size<1||a.grid.length!==3||!a.grid.every(v=>Number.isInteger(v)&&v>0)||!(a.step>0))throw Error("Wrong GI format")}async function tn(a){const v=await(await gt(a+"bake.json")).json();dn(v);const[r,d,m]=await Promise.all(["lit","shed","sh"].map(async b=>new Uint8Array(await(await gt(a+b+".bin")).arrayBuffer())));return{meta:v,lit:r,off:d,volume:m}}async function Ga(a,v){if(!globalThis.DecompressionStream)return tn(a);try{const d=(await gt("fast/"+v+".pack")).body.pipeThrough(new DecompressionStream("gzip")),m=new Uint8Array(await new Response(d).arrayBuffer()),b=m.indexOf(10);if(b<1||b>4096)throw Error("Missing bake header");const t=JSON.parse(new TextDecoder().decode(m.subarray(0,b)));dn(t);const i=b+1,e=t.size*t.size*4;if(m.length!==i+e*2+t.grid.reduce((z,E)=>z*E,24))throw Error("Invalid bake length");return{meta:t,lit:m.subarray(i,i+e),off:m.subarray(i+e,i+e*2),volume:m.subarray(i+e*2)}}catch(r){return console.warn("Retrying from original lightmaps.",r.message),tn(a)}}function Qn(a,v){const[r,d,m]=a.grid;if(v.length!==r*d*m*24)throw Error("Wrong probe count");const b=r*d*4,t=new Uint8Array(b),i=new Uint8Array(m*6),e=z=>z%6*m+Math.floor(z/6);for(let z=0;z<i.length;z++){if(i[z]||e(z)===z)continue;t.set(v.subarray(z*b,(z+1)*b));let E=z;for(;;){const S=e(E);if(i[E]=1,S===z)break;v.copyWithin(E*b,S*b,(S+1)*b),E=S}v.set(t,E*b)}return $n(new Co(v,r,d*6,m))}function Da({meta:a,lit:v,off:r,volume:d}){const{size:m}=a;if(v.length!==m*m*4||r.length!==v.length)throw Error("Wrong lightmap size");const b=t=>$n(new Wn(t,m,m,Ro,Yn));return{fcLightmapLit:b(v),fcLightmapShed:b(r),fcProbeVolume:Qn(a,d),fcProbeOrigin:{value:new be(...a.origin)},fcProbeSize:{value:new be(...a.grid)},fcProbeStep:{value:a.step}}}function Ha(){let v=(d=>d.replace(/fc[A-Z]\w*/g,m=>"d"+m).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(Vn)+Vn.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const r={};for(const d of["","d"])for(const m of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])r[d+"fc"+m]={value:null};return{glsl:v,uniforms:r}}async function Jn(a=!1,v=()=>{}){const r=await Promise.all(["day","night"].map(async(b,t)=>{const i=t?"gi/night/":"gi/",e=await(a?tn(i):Ga(i,b)),z=Da(e);return v(b),{path:i,meta:e.meta,uniforms:z}})),d={...r[0].uniforms,...Object.fromEntries(Object.entries(r[1].uniforms).map(([b,t])=>["d"+b,t]))};async function m(b){const t=r[b],i=t.meta;if(a||i.step<=.625)return;const e=await(await gt(t.path+"bake.json","low")).json();if(dn(e),e.step>=i.step||e.origin.join()!==i.origin.join()||e.grid.some((y,w)=>(y-1)*e.step!==(i.grid[w]-1)*i.step))return;const z=await(await gt(t.path+"sh.bin","low")).arrayBuffer(),E=Qn(e,new Uint8Array(z));return{prefix:b?"d":"",t:E.value,meta:e}}return{uniforms:d,meta:r[0].meta,refine:m}}function nn(a,v,r){const d=new Lo(a,v,v,r);return d.wrapS=d.wrapT=Vo,d.magFilter=pn,d.minFilter=Xn,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,{value:d}}function qa(a,v,r,d,m,b,t,i){const e=d-1,z=d*4,E=m*d/(510*b);let S=t*z;for(let y=t;y<i;y++){const w=y*z,s=(y-1&e)*z,f=(y+1&e)*z;for(let o=0;o<d;o++){const c=o*4+1,n=w+c,l=a[n];v[S++]=2*a[n-1]-l,v[S++]=2*a[n+1]-l,v[S++]=l;const p=(a[w+(o-1&e)*4+1]-a[w+(o+1&e)*4+1])*E,M=(a[s+c]-a[f+c])*E,L=127.5/Math.sqrt(1+p*p+M*M);r[S]=128+p*L,v[S++]=Math.trunc(128+M*L)}}}async function eo(a){if(typeof createImageBitmap!="function")return a;const v=await fetch(a);if(!v.ok)throw Error("Unable to load "+a);return v.blob()}async function to(a){if(typeof a!="string")return createImageBitmap(a);const v=new Image;return v.src=a,await v.decode(),v}function no(a){a.close?a.close():a.removeAttribute("src")}async function on(a=()=>{}){const v=document.createElement("canvas");try{const m=["alb","nrm","arh"],b=await Promise.all(m.map(z=>eo("./fast/"+z+".webp"))),t=new Uint8Array(13*512*512*4),i=new Uint8Array(t.length);v.width=v.height=512;const e=v.getContext("2d",{willReadFrequently:!0});for(const[z,E]of m.entries()){const S=await to(b[z]);try{if(S.width!==2048||S.height!==2048)throw Error("Material sheet size");for(let y=0;y<13;y++){e.drawImage(S,y%4*512,(y>>2)*512,512,512,0,0,512,512);const w=e.getImageData(0,0,512,512).data,s=y*512*512*4;if(z===1)for(let f=0;f<w.length;f+=4)t[s+f+3]=w[f],i[s+f+3]=w[f+1];else Wa(z===0?t:i,w,s)}}finally{no(S)}a(E)}return{albedo:nn(t,512,13),packedMap:nn(i,512,13)}}catch(r){console.warn("Retrying with separate materials.",r.message);const d=await mn(512);for(const m of["alb","nrm","arh"])a(m);return d}finally{v.width=v.height=0}}function Wa(a,v,r){for(let d=0;d<v.length;d+=4)a[r+d]=v[d],a[r+d+1]=v[d+1],a[r+d+2]=v[d+2]}const En=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);async function mn(a,v,r){const d=await(await fetch("./textures/sets.json")).json(),m=!!(v&&(r!=null&&r.copyTextureToTexture)),b=document.createElement("canvas");b.width=b.height=a;const t=b.getContext("2d",{willReadFrequently:!0});async function i(f){const o=await to(await eo(f));try{if(a===2048&&(o.width!==a||o.height!==a))throw Error("Invalid Ultra resolution: "+f);return t.drawImage(o,0,0,a,a),t.getImageData(0,0,a,a).data}finally{no(o)}}const e=m?new Wn(null,a,a):null,z=new be,E=d.length,S=a*a*4,y=()=>nn(m?null:new Uint8Array(S*E),a,E),w={packedMap:y(),albedo:y()};async function s(f,o,c){if(!m){f.image.data.set(o,c*S);return}await v(),e.image.data=En(o),f.generateMipmaps=c===E-1,r.copyTextureToTexture(e,f,null,z.set(0,0,c)),e.image.data=null}try{if(m)for(const{value:c}of Object.values(w))c.source.dataReady=!1,await v(c);const f=a===2048,o=f?new Uint8ClampedArray(S):null;for(const[c,[n,,,l,p]]of d.entries()){const M=(f?"./hi/":"./textures/")+n+"-",L=f?["alb","relief"]:["alb","arh","nrm"],N=await Promise.allSettled(L.map(F=>i(M+F+".webp"))),H=N.find(F=>F.status==="rejected");if(H)throw H.reason;const q=En(N[0].value),D=N[1].value;if(f){let F=performance.now();for(let U=0;U<a;U+=128)qa(D,o,q,a,l,p,U,U+128),m&&performance.now()-F>5&&(await v(),F=performance.now())}else{const F=N[2].value;for(let U=0;U<S;U+=4)q[U+3]=F[U],D[U+3]=F[U+1]}await s(w.packedMap.value,f?o:D,c),await s(w.albedo.value,q,c)}if(v&&!m)for(const{value:c}of Object.values(w))await v(c);return w}catch(f){for(const{value:o}of Object.values(w))o.dispose();throw f}finally{e&&(e.image.data=null,e.dispose()),b.width=b.height=0}}const Kt=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
`,Ya=`in vec2 vUv;out vec4 color;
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
`,Xa=`in vec2 vUv;out vec4 color;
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
`,Z=a=>({value:a}),Oe=(...a)=>new be(...a),ut=(a=1,v=1,r=!1,d=!1)=>new Jt(a,v,{depthBuffer:r,depthTexture:r?new _n(a,v,Zn):null,type:Bo,generateMipmaps:d,minFilter:d?Xn:pn}),_a="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",ze=(a,v,r=_a,d={})=>new We({glslVersion:cn,vertexShader:r,fragmentShader:v,uniforms:a,depthWrite:!1,depthTest:!1,...d});function Za(a,v){return Promise.all([Jn(a.capture,v),a.capture?mn([512,1024,2048][a.tier]):on(v)]).catch(r=>({error:r}))}async function sr(a,v,r,d=Za(r),m=()=>{},b=async()=>{}){const t=new Ho({canvas:a,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!t.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const i=new jn(64,1,.039,155),e=new St,z=new St,E=new Sn(-1,1,1,-1,0,1),S=new Sn(-22.7,22.7,17.025,-17.025,.1,83),y={format:Fo,type:Oo};function w(){if(r.capture)return!1;const G=t.getContext(),X=new Jt(4,4,{...y,depthBuffer:!1});try{return t.setRenderTarget(X),G.checkFramebufferStatus(G.FRAMEBUFFER)===G.FRAMEBUFFER_COMPLETE}finally{t.setRenderTarget(null),X.dispose()}}const s=w();function f(G,X){const $=ut(1,1,G,X);return s&&Object.assign($.texture,y),$}const o=f(!0,!1),c=f(!0,!0),n=new Jt(1,1,{format:Eo,type:Yn,depthTexture:new _n(1,1,Zn)}),l=ut(),p=f(!1,!0),M=ut(64,64,!1,!0);let L=ut(),N=ut(),H=new Ce,q=!0,D=0,F=!0;const U=Ha(),_={albedo:Z(null),packedMap:Z(null)};let Y=Oe(...Po).normalize(),C=new Ce,j=new Ce,O=new Ce;const h={roadLight:Z(null),feed:Z(new Ut(1,1)),cupSwing:Z(0),...U.uniforms,..._,rain:Z(0),shower:Z(0),rotor:Z(0),night:Z(0),supply:Z(1),time:Z(0),shed:Z(0),heat:Z(0),wet:Z(.78),flicker:Z(1),quality:Z(r.tier),lamp:Z(0),fog:Z(1),eye:Z(i.position),front:Z(Oe()),sun:Z(Y),sunlight:Z(Oe(10.6,7.27,4.02)),shadow:Z(n.depthTexture),lightMatrix:Z(C),lampBounds:Z(null),practical:Z([]),power:Z([]),lights:Z(0),splash:Z(0),mirror:Z(null),reflectOn:Z(0),reflectedView:Z(O),clipInv:Z(j),size:Z(new Ut),zBuffer:Z(o.depthTexture),src:Z(o.texture),vol:Z(l.texture),meter:Z(null),bloom:Z(p.texture),ev:Z(0),previous:Z(H),t:Z(0),speed:Z(0),shutterMix:Z(0),focus:Z(6),edge:Z(1),roll:Z(0),hdr:Z(0),flare:Z(0),sunUV:Z(new Ut)},B=Kt+`
`+U.glsl+`
`,P=ze(h,B+On+Bn,Fn,{depthWrite:!0,depthTest:!0,side:mt}),g=ze(h,`#define SHARD
`+B+On+Bn,Fn,{transparent:!0,side:mt,depthTest:!0,forceSinglePass:!0}),k=new we(new st(128,32,16),ze(h,`in vec3 ray;uniform float night;uniform vec3 sun,sunlight;out vec4 color;void main(){
 vec3 v=normalize(ray);float c=dot(v,sun);float horizon=exp(-6.*abs(v.y));
 vec3 sky=mix(vec3(.57,1.12,1.93),vec3(3.95,3.03,2.17),horizon);
 // Same source extinction as the surfaces, haze and flare.
 vec3 disk=sunlight*(.15/(1.014-c)+63.*smoothstep(.999982,.999992,c))/10.6;
 color=vec4(mix(sky,vec3(.013,.022,.062)*(1.+horizon),night)+disk,1.);}`,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:Go,depthTest:!0}));k.renderOrder=4,e.add(k);let T=194;const V=()=>(T=Math.imul(1664525,T)+1013904223>>>0)/4294967296,A=new vt,u=[];for(let G=0;G<5900;G++)u.push(V()*21-7.8,V()*8,V()*29-14.5);A.setAttribute("position",new Vt(u,3));const x=new Hn(A,ze(h,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",Kt.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:Qt}));e.add(x);const R=ze({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:mt,colorWrite:!1}),I=ze(h,B+Ya),K=new we(new ht(2,2),I);K.frustumCulled=!1,z.add(K);function oe(G,X){K.material=G,t.setRenderTarget(X),t.render(z,E)}const ie=ze({src:h.src},`in vec2 vUv; uniform sampler2D src;out vec4 outC;
 void main(){vec3 x=min(texture(src,vUv).rgb,vec3(8.));outC=vec4(max(x-.825,0.),1.);}`),de=ze({src:h.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),xe=ze({avg:Z(M.texture),old:Z(null),dt:Z(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),Ye=ze(h,Kt+Xa),ge=new jn,Je=new Tn(Oe(0,1,0),-.009),W=h.size.value,se=new St;for(const G of[P,g,I,ie,de,xe,R])se.add(new we(K.geometry,G));const ke=new St;ke.add(new we(K.geometry,Ye)),t.setRenderTarget(o);const Be=t.compileAsync(se,E);t.setRenderTarget(null);const Xe=t.compileAsync(ke,E),le=typeof v=="function"?await v():v,Pe=fa(le.events);h.roadLight.value=Pe.data;const Le=pa(e,h,le.events),et=ma(le);h.practical.value=et.positions,h.power.value=et.power,h.lampBounds.value=et.bounds,h.lights.value=le.lights.length;const Et=Pa(e,P),Ot=Ta(e,P),Ft=Ua(e,P);function bt(G){for(const X of[G.index,...Object.values(G.attributes)])X.onUpload(function(){this.array=null})}function fe(G){var X;return!r.capture&&((X=G==null?void 0:G.image)!=null&&X.data)&&(G.onUpdate=$=>{$.image.data=null}),G}const je=[];for(let[G,X]of le.draws??$e(le)){le.draws&&bt(X);let $=new we(X,G==="glass"?g:P);$.name=G,$.frustumCulled=!!le.draws,$.renderOrder=G==="glass"?2:G==="out"?1:0,e.add($),je.push($)}le.parts.length=0,m("mesh"),await b();const Bt=ka(e,h,ze,V);let Se,Ge=null;const Gt=new Ke;async function oo(G){let X=performance.now();Ge=new Ke,e.add(Ge),Ge.add(Gt),Se=ya(G,r);for(let[$,ne,re,ae,ce=0,me=0,Pt=0]of le.labels){performance.now()-X>25&&(await b(),X=performance.now());const jt=ze({...h,luminous:Z(/^(skyway-|nine-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test($)?2.2:0),print:Z(null)},B+`uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;out vec4 c;
   void main(){
    vec4 p=texture(print,tc); if(p.a<.025)discard;
    vec3 N=normalize(wn);vec3 l=probeGI(wp,N,shed)+.3183*sunlight*sunVisibility(wp,N)*max(0.,dot(N,sun));
    float beam=smoothstep(.824,.989,dot(front,normalize(wp-eye)));l+=lamp*beam*vec3(10.,11.,12.)/(.28+dot(wp-eye,wp-eye));
    l+=vec3(.16,.156,.141)/(1.+.23*distance(wp,eye));
    c=vec4(pow(p.rgb,vec3(2.2))*(l+luminous*feeder(wp)*(1.-.32*shed)),p.a);
   }`,"out vec3 wp,wn;out vec2 tc;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let He=new we(new ht(re,ae),jt);He.position.set(...ne),He.rotation.set(Pt,ce,me),He.renderOrder=1,(ne[1]+ae*.5<7?Gt:Ge).add(He),Se.bind(He,$,ne[1]>3.2)}m("print"),await hn()}let ao;function hn(){return ao??(ao=ro())}async function ro(){const G=await d;if(d=null,G.error)throw G.error;const[X,$]=G;vn(X,$),await zo,m("gpu"),await b()}function vn(G,X){for(const[$,ne]of Object.entries({...G.uniforms,...X}))h[$].value=fe(ne.value);U.refine=G.refine,U.meta=G.meta}let De=0,tt=r.capture?r.tier:0,wt=!1,xt=0,nt=!1;const Dt=new Set;function io(G){if(r.capture||!U.refine||Dt.has(G))return;Dt.add(G);const X=Ee;U.refine(G).then($=>{if(!$||X!==Ee)return;const{prefix:ne,t:re,meta:ae}=$,ce=h[ne+"fcProbeVolume"];ce.value.dispose(),ce.value=fe(re),h[ne+"fcProbeSize"].value.set(...ae.grid),h[ne+"fcProbeStep"].value=ae.step}).catch($=>{console.warn("Using compact lighting.",$.message)})}function so(){r.capture||!r.body||(r.tier&&io(r.night>=.5?1:0),tt!==r.tier&&!nt&&Ht(r.tier).catch(G=>{G.name!=="AbortError"&&(console.warn("Keeping current materials.",G.message),r.tier=tt,ot())}))}async function Ht(G,X=!1){const $=++De;nt=!0;try{await co(G,$,Ee,X)}finally{$===De&&(nt=!1)}}async function co(G,X,$,ne){if(at)throw Error("Restoring graphics");if(G===tt){!ne&&r.tier!==G&&(r.tier=G,ot());return}const re=()=>{if($!==Ee||X!==De)throw new DOMException("Detail selection changed","AbortError")},ae=async me=>{re(),me&&t.initTexture(fe(me)),await b(),re()},ce=G===0?await on():await mn([512,1024,2048][G],ae,t);if($!==Ee||X!==De){Object.values(ce).forEach(me=>me.value.dispose());return}for(const me of Object.keys(ce))h[me].value.dispose(),h[me].value=fe(ce[me].value);tt=G,!ne&&r.tier!==G&&(r.tier=G,ot())}const gn=da(),lo=ta();let yt=1,kt=!1;function ot(G=!1){G!==!0&&(gn.reset(),yt=1);const X=Math.max(1,a.clientWidth),$=Math.max(1,a.clientHeight),[ne,re]=Jo(X,$,devicePixelRatio,r.tier,yt,r.capture,r.adaptive);W.set(ne,re),i.aspect=X/$,i.fov=Do.radToDeg(2*Math.atan(1.196/Math.max(1.12,i.aspect))),i.updateProjectionMatrix(),(a.width!==ne||a.height!==re)&&t.setSize(ne,re,!1),o.setSize(ne,re);const ae=[.33,.485,.705][r.tier],ce=r.capture?ae:[.32,.43,.54][r.tier];c.setSize(Math.ceil(ne*ae),Math.ceil(re*ae)),l.setSize(Math.ceil(ne*ce),Math.ceil(re*ce)),p.setSize(Math.ceil(ne/3),Math.ceil(re/3));const me=r.capture?4096:[2048,3072,4096][r.tier];n.setSize(me,me*.75),G?h.reflectOn.value=0:(F=!0,q=!0)}const fo=Oa(e,P);ja(e,h);const bn=ia(e,h,B,!!le.draws&&!r.capture),Mt=e.getObjectByName("Shift workers"),uo=Ea(Mt,P),po=la(Mt,P);function mo(){Mt.visible=Bt.group.visible=!1;const G=kt?Oe(-45,6,36):Oe(7,4,0);S.position.copy(G).addScaledVector(Y,40),S.lookAt(G),S.updateMatrixWorld(),C.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),Le.visible=x.visible=k.visible=!1,Ge&&(Ge.visible=!1),e.overrideMaterial=R,je.forEach(X=>X.visible=X.name!=="glass"),t.setRenderTarget(n),t.render(e,S),e.overrideMaterial=null,je.forEach(X=>X.visible=!0),Le.visible=x.visible=k.visible=!0,Ge&&(Ge.visible=!0),F=!1,Bt.group.visible=!0}const zt=new Nn,ho=new Nn,vo=new Ce,go=Oe();function wn(G,X){var ne,re;const $=X?ho.setFromProjectionMatrix(O):zt;Le.visible=!X&&G.position.y>5.5,Gt.visible=G.position.y<15||h.front.value.y<-.54||!((re=(ne=r.body)==null?void 0:ne.bike)!=null&&re.sky);for(const ae of je){const ce=ae.geometry.boundingBox;ae.visible=!(X&&(ae.name==="glass"||ae.name==="detail"))&&!(ae.name==="detail"&&ce&&G.position.y>16&&ce.max.y<5)&&(!le.draws||!ce||(ce.max.x>-30||G.position.x<-17||ce.min.z<26||G.position.y>7)&&$.intersectsBox(ce))}}const qt=Oe(),bo=Oe(),wo=new Tn,Ve=new Lt,xn=new Lt;function xo(){ge.copy(i),ge.position.y=-2*Je.constant-i.position.y,i.getWorldDirection(qt),qt.y*=-1,ge.up.set(0,1,0).applyQuaternion(i.quaternion),ge.up.y*=-1,ge.lookAt(bo.copy(ge.position).add(qt)),ge.updateMatrixWorld();const G=wo.copy(Je).applyMatrix4(ge.matrixWorldInverse);Ve.set(G.normal.x,G.normal.y,G.normal.z,G.constant);const X=ge.projectionMatrix.elements;xn.set((Math.sign(Ve.x)+X[8])/X[0],(Math.sign(Ve.y)+X[9])/X[5],-1,(1+X[10])/X[14]),Ve.multiplyScalar(2/Ve.dot(xn)),X[2]=Ve.x,X[6]=Ve.y,X[10]=Ve.z+1,X[14]=Ve.w,O.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),h.mirror.value=null,h.reflectOn.value=0,x.visible=!1,wn(ge,!0),t.setRenderTarget(c),t.render(e,ge),x.visible=!0,h.mirror.value=c.texture,h.reflectOn.value=1}let Ee=0,at=!1;le.draws&&(a.addEventListener("webglcontextlost",G=>{G.preventDefault(),Ee++,at=!0,De++,nt=!1,clearTimeout(xt)}),a.addEventListener("webglcontextrestored",async()=>{const G=Ee;try{const[X,$,ne]=await Promise.all([jo(b,203909,!0),Jn(!1),on()]);if(G!==Ee)return;X.draws.forEach(([,re],ae)=>{bt(re),je[ae].geometry=re}),bn.restore(),le.draws=X.draws,vn($,ne),tt=De=0,Dt.clear(),q=F=!0,at=!1}catch(X){if(G!==Ee)return;console.error("Graphics recovery failed",X);const $=document.getElementById("fail");$&&($.hidden=!1,$.textContent="Graphics unavailable. Reload to reconnect.")}}));function yo(){if(!at){wt=!0,De++,nt=!1,clearTimeout(xt),tt>0&&(xt=setTimeout(()=>{wt&&!at&&Ht(0,!0).catch(G=>{G.name!=="AbortError"&&console.warn("Could not park materials.",G.message)})},3e3)),h.mirror.value=null,h.reflectOn.value=0,Se==null||Se.trim(!0);for(const G of[o,c,n,l,p,M,L,N])G.dispose();q=F=!0}}function ko(G,X,$){var Wt,yn,kn,Mn,zn;if(at)return;wt&&(wt=!1,clearTimeout(xt),De++,nt=!1),D>=3&&so();const ne=gn.step(r.pacingDt??X,!r.capture&&!!r.adaptive);ne!==yt&&(yt=ne,ot(!0));const re=i.position.x<(kt?-22:-24)&&i.position.z>23;re!==kt&&(kt=re,F=!0);const ae=h.feed.value,ce=q?1:1-Math.exp(-X*9);ae.x+=((((Wt=$.served)==null?void 0:Wt.B)===!1?.035:1)-ae.x)*ce,ae.y+=((((yn=$.served)==null?void 0:yn.C)===!1?.025:1)-ae.y)*ce,et.update(i.position,$,X,q),Pe.update((kn=r.body)==null?void 0:kn.bike),fo(i.position),i.updateMatrixWorld(),i.getWorldDirection(h.front.value),j.multiplyMatrices(i.matrixWorld,i.projectionMatrixInverse),q&&H.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),h.night.value=r.night??0,h.supply.value=r.supply??1,Se==null||Se.begin(D,G,{state:$,copies:r.copies,licensed:r.licensed,posted:r.posted,cargo:r.cargo,lease:r.lease,exportMW:r.exportMW,arrayMW:r.arrayMW,punk:r.punk,net:r.net,rack:h.supply.value,night:h.night.value,fab:r.fab||{},supply:h.supply.value}),h.rain.value=r.rain||0,h.shower.value=+!!r.shower,Bt.update(),h.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-h.night.value)*(1-.83*(r.cloud||0))),h.rotor.value=lo.step(h.supply.value,X),h.shutterMix.value=q?0:ea(X),h.time.value=h.t.value=G,h.heat.value=Math.max(0,($.temp-90)/60),h.shed.value+=((r.dark??$.dark)-h.shed.value)*(q?1:1-Math.exp(-X*2.4)),h.flicker.value=.981+.017*Math.sin(47*G)-.25*Math.pow(.5+.5*Math.sin(16.32*G),23)*h.shed.value,h.lamp.value=r.lamp&&!i.userData.monitor?1:0,h.wet.value=Math.min(1,r.wet*(1-.985*(r.summer||0))+h.rain.value),h.ev.value=r.ev+(i.userData.monitorEV||0)+.17*(r.summer||0),h.fog.value=r.fog+.71*h.rain.value,h.quality.value=r.tier,h.speed.value=r.motion??.5,h.focus.value=r.focus||6,h.edge.value=r.lens?1:0,h.splash.value=Math.max(0,1-Math.abs(G%23-8)*.5);const me=r.sunset||0;Math.abs(Y.y-(.41-me*.115)/Math.hypot(.84,.41-me*.115,.32))>.0018&&(Y.set(-.84,.41-me*.115,-.32).normalize(),F=!0),Ot(G),Ft(G,r),Et((Mn=r.body)==null?void 0:Mn.doors)&&(F=!0),F&&mo(),Mt.visible=!0,zt.setFromProjectionMatrix(vo.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),uo(r.body,G,i,zt.planes);const Pt=r.reflect&&h.wet.value>.015&&i.position.y>=0&&i.position.y<5.6&&!(i.position.z>15&&i.position.y>3.2),jt=Pt&&(q||!h.reflectOn.value||D%Kn(r.tier)===0);bn(r.body??null,!!r.third||!!i.userData.monitor,G,h.night.value,r.capture?null:zt.planes,jt?-Je.constant:null),po((zn=r.body)==null?void 0:zn.daily);const He=go.copy(i.position).addScaledVector(Y,50).project(i);h.sunUV.value.set(.5+.5*He.x,.5+.5*He.y),h.flare.value=i.position.x<7.8&&h.front.value.dot(Y)>.48?.087*h.sunlight.value.x/10.6:0,!r.reflect&&h.mirror.value&&(h.mirror.value=null,h.reflectOn.value=0,c.dispose()),jt?xo():Pt||(h.reflectOn.value=0),wn(i,!1),t.setRenderTarget(o),t.render(e,i),oe(I,l),oe(ie,p),oe(de,M),xe.uniforms.old.value=L.texture,xe.uniforms.dt.value=q?12:X,oe(xe,N),h.meter.value=N.texture,[N,L]=[L,N],oe(Ye,null),Se==null||Se.trim(),H.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),q=!1,D++}ot(),t.setRenderTarget(o);const Mo=t.compileAsync(e,i);t.setRenderTarget(null);const zo=Promise.all([Mo,Be,Xe]);return r.capture&&await hn(),await b(),{cam:i,renderer:t,render:ko,resize:ot,quality:Ht,park:yo,get gi(){return U.meta},addDecals:oo,uniforms:h,resetMeter(){q=!0},triangles:je.reduce((G,X)=>G+X.geometry.index.count/3,0)}}export{sr as engine,Za as preload};
