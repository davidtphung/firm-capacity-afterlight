import{W as co}from"./webgl-67Pz5xaN.js";import{a as ut,c7 as vn,bC as We,c8 as dt,ak as Re,bO as hn,an as ue,c9 as gn,S as lo,V as se,ca as qe,al as Tt,cb as Nt,cc as wn,bs as jt,cd as fo,ce as Le,cf as Ot,cg as Qe,av as pt,D as lt,ch as bn,M as Ne,bE as xn,ci as yn,cj as At,C as uo,ck as kn,cl as Mn,cm as It,b_ as po,cn as zn,i as mo,U as Pn,a3 as Vt,bw as vo,a1 as ho,L as Sn,P as nn,co as it,bJ as on,b as Ut,n as Tn,aE as go,m as Nn,g as kt,af as an,F as rn,ax as wo,aD as bo,H as xo,B as yo,c6 as ko}from"./geometry-Bde5XuY7.js";import{l as Mo,c as zo,f as Po,p as So,t as To,g as sn,v as No,s as jo,r as Ao}from"./index-ByrrBnqh.js";import{batches as Ee,recipes as Mt,SUN as Io,generateStaged as Uo}from"./build-BqcfxoKq.js";import{t as Co,c as Ro}from"./club-lB7MNbYE.js";import{r as cn,a as Lo}from"./rail-COzuhD88.js";import{equipment as Eo}from"./wearables-CW1-DDJI.js";import{h as Oo}from"./humans-BdfMxKyi.js";import"./reserve-BRk2aRtJ.js";import"./BufferGeometryUtils-By6RYcqf.js";import"./library-DLFehVTk.js";function Vo(n){const m=n.filter(e=>e[0]==="skyLamp").map(([,e,A,F,R])=>new ut(e,A,F,R)),a=Array.from({length:10},()=>new ut),h=new Float32Array(a.length),{sin:k,cos:T}=Math;function t(e,A,F,R,j,g,i){if(i>=h[A-1])return;let s=A-1;for(;s>e&&i<h[s-1];)a[s].copy(a[s-1]),h[s]=h[s-1],s--;h[s]=i,a[s].set(F,R,j,g)}function o(e){if(!(e!=null&&e.sky)||e.y<10){if(a[0].w!==0)for(const j of a)j.set(0,0,0,0);return}h.fill(1/0);const A=-k(e.yaw),F=-T(e.yaw);for(const j of m){const g=j.x-e.x-4*A,i=j.z-e.z-4*F;t(0,4,j.x,j.y,j.z,j.w,g*g+i*i)}const R=e.pedal?.86:.59;a[4].set(e.x+A*R,e.y+(e.pedal?.765:.986),e.z+F*R,10+e.yaw+e.bar),h[4]=0;for(const j of e.traffic){if(!j.visible)continue;const g=j.x-e.x,i=j.z-e.z,s=g*A+i*F;if(s<-6)continue;const u=j.yaw+j.bar;t(5,10,j.x-.645*k(u),j.y+.94,j.z-.645*T(u),(j.electric?10:-10)+u,g*g+i*i+Math.max(0,-s)*16)}for(let j=0;j<a.length;j++)h[j]===1/0&&a[j].set(0,0,0,0)}return{data:a,update:o}}function Bo(){if(typeof document>"u")return null;const n=document.createElement("canvas");n.width=512,n.height=1536;const m=n.getContext("2d"),a=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[k,T]of a.entries())m.save(),m.translate(0,k*128),m.fillStyle=["#320f10","#042025","#041824","#211010"][k%4],m.fillRect(0,0,512,128),m.strokeStyle=m.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][k%4],m.lineWidth=4,m.strokeRect(5,6,502,116),m.font="800 76px Arial",m.textAlign="center",m.fillText(T,256,92,458),m.restore();const h=new gn(n);return h.anisotropy=4,h.colorSpace=lo,h}function Fo(n,m,a){const h=[],k=[];let T=47178;const t=()=>(T=Math.imul(T,1664525)+1013904223>>>0)/4294967296,o=(s,u,U,d,w,p,z,L=t())=>{h.push(s,u,U,L),k.push(d,w,p,z)};function e(s,u,U,d,w){const p=t();o(s,u+.17,U,d+.14,.34,w+.14,1,p),o(s+d*.24,u+.94,U-.48,d*.31,1.56,w*.44,1,p);for(let z=0;z<2;z++)o(s-d*.28,u+.83,U+.59-z*1.42,1.06,1.21,1.07,2),o(s-d*.28,u+1.45,U+.59-z*1.42,1.12,.087,1.13,1,p);if(p>.31){const z=s+d*.3,L=U-.8,N=2+4.3*p;o(z,u+N*.5+1.68,L,.089,N,.089,1),o(z+.06,u+N+1.42,L,1.53,.132,.11,1),o(z,u+N+1.75,L,.149,.21,.151,3,p)}p>.45&&(o(s,u+.668,U+w*.46,d*.76,.83,.39,4,p),o(s,u+.668,U-w*.46,d*.79,.83,.39,4,p))}function A(s,u,U,d){e(s,u,U,6.85,6.34);const w=d>=40,p=w?s>0?-1:1:U>0?-1:1,z=w?3.43:3.165,L=t();function N(P,f,y,b,V,l,M=1,D=L){const X=(z+y)*p;w?o(s+X,f,U-P*p,l,V,b,M,D):o(s+P*p,f,U+X,b,V,l,M,D)}o(s,u*.5,U,6.91,u,6.38,6,L);for(const P of[-1,1])N(2.98*P,u*.5,.32,.14,u,.15,2),N(3.04*P,u*.5,.18,.29,u,.34);const G=Math.min(7,Math.floor((u-.45)/2.781));for(let P=0;P<G;P++){const f=u-.91-P*2.781,y=t();if(N(0,f,.24,5.99,1.64,.22,7,y),N(0,f+.86,.39,6.1,.137,.82,1),y>.33){N(0,f-.57,.86,5.96,.116,.67,1),N(0,f-.13,1.14,5.91,.82,.035,8,y),N(0,f+.294,1.14,5.91,.057,.066);for(let b=-1;b<=1;b++)N(2.91*b,f-.13,1.14,.059,.87,.062);y>.61&&N(1.67,f-.18,1.18,1.25,.74,.08,4)}y<.48&&N(y<.25?1.67:-1.86,f+.23,.62,1.07,.61,.534,9,y),y>.69&&P>0&&N(-.94,f+.73,.75,3.59,.25,1.29,10,y)}if(d%4===1||d%7===2){const P=u<=24||L>.61,f=P?u+1.32:u-3.72,y=P?.3:1.43;for(const b of[-2.13,2.13])N(b,f-.35,y,.115,2.46,.17,1);N(0,f,y+.18,5.62,1.405,.24,11,((d*5+3)%12+.5)/12)}}let F=0;for(const[s,u,U,d]of a)s==="rimRoof"&&A(u,U,d,F++);function R(s,u,U,d,w,p=!1){const z=t(),L=w>39;if(o(s,w*.5-3,u,U,w+6,d,0,z),L||p){if(o(s+U*.37,w*.51,u,U*.35,w*1.05,d*.49,1,z),o(s,w+1.8,u,U*.86,3.96,d*.81,0,z),o(s,w+3.9,u,U*.9,.23,d*.84,z>.52?5:1,z),z>.46)for(const N of[-1,1])o(s+N*U*.415,w*.51,u-d*.505,.34,w*1.021,.39,1,z),o(s+N*U*.44,w*.51,u+d*.505,.39,w*1.021,.39,1,z);if(p){for(let N=0;N<3;N++){const G=.68-N*.16;o(s,w+7+N*5.99,u,U*G,6,d*G,0,z),o(s,w+10+N*5.99,u,U*G+.24,.25,d*G+.24,5,z)}o(s,w+27,u,.32,10,.32,1,z),o(s,w+32.3,u,.37,.46,.37,3,z)}else e(s,w+4,u,U*.78,d*.74)}else e(s,w,u,U,d)}for(let s=-10;s<=12;s++)for(let u=-10;u<=10;u++){const U=10.65*s+1.6*(t()-.5),d=10.65*u+1.7*(t()-.5);if(U>-81&&U<89&&d>-59&&d<60)continue;const w=Math.max(Math.abs(U-6)*.77,Math.abs(d)),p=w>79,z=p&&(s===2&&u===8||s===-10&&u===1||s===-1&&u===-9||s===9&&u===-8);if(!z&&p&&t()<.49)continue;const L=z?65:Math.floor((p?13:4)+(p?10:11)*t()**1.5)*2.81;R(U,d,6.2+3.7*t(),6.7+3.3*t(),L,z)}const j=new vn().copy(new We);j.setAttribute("block",new dt(new Float32Array(h),4)),j.setAttribute("span",new dt(new Float32Array(k),4)),j.instanceCount=h.length/4;const g=new Re({glslVersion:hn,uniforms:{...m,roofPrint:{value:Bo()}},vertexShader:`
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
   }`}),i=new ue(j,g);return i.name="Saigon · Distant wards",i.frustumCulled=!1,i.renderOrder=2,n.add(i),i}const ln=[1,.86,.73];function Go(){let n=0,m=0,a=0,h=0,k=0,T=.6,t=9,o=0;function e(A){m=a=h=k=0,T=A}return{reset(){n=0,t=9,o=0,e(.6)},step(A,F){return F?(!(A>0)||A>.12||(o=Math.max(0,o-A),T>0?T-=A:(m+=A,k++,a+=A>.024,h+=A<.019,m>=1.15&&k>=18&&(a>k*.08&&a>=3&&n<2?(o>0&&(t=Math.min(36,t*1.5)),n++,o=0,e(1.35)):n&&h>k*.97&&m>=t?(n--,o=5,e(2)):(h<=k*.97||!n)&&e(0)))),ln[n]):(this.reset(),1)}}}const st=96,_e=4,ct=Math.sqrt(54)+.001;function Do({lights:n,events:m}){if(n.length>st)throw Error("Practical light budget exceeded");const a=new Float32Array(4*st),h=new Float32Array(3*st),k=new Float32Array(4*st/_e),T=n.slice(),t=Uint8Array.from(n,(d,w)=>w),o=new Uint8Array(n.length);function e(d,w,p=0,z=1){a[4*d]=w[0],a[4*d+1]=w[1],a[4*d+2]=w[2],a[4*d+3]=w[6],h[3*d]=(w[3]+p*.86)*z,h[3*d+1]=w[4]*(1-p*.89)*z,h[3*d+2]=w[5]*(1-p*.98)*z}function A(d,w){let p=1/0,z=-1/0,L=1/0,N=-1/0;for(let f=d;f<w;f++){const[y,,b]=T[t[f]];p=Math.min(y,p),z=Math.max(y,z),L=Math.min(b,L),N=Math.max(b,N)}if(w-d<=_e){const f=d/_e*4;k[f]=p-ct,k[f+1]=L-ct,k[f+2]=z+ct,k[f+3]=N+ct;for(let y=d;y<w;y++){const b=t[y];o[b]=y,e(y,T[b])}return}const G=z-p>N-L?0:2;t.subarray(d,w).sort((f,y)=>T[f][G]-T[y][G]||f-y);const P=d+_e*Math.ceil((w-d)/(2*_e));A(d,P),A(P,w)}const F=m.filter(d=>d[0]==="courtLight").map(d=>d.slice(1)),R=m.filter(d=>d[0]==="careLight").map(d=>d.slice(1)),j=n.map((d,w)=>d[0]>30?w:-1).filter(d=>d>=0),g=j.slice(F.length).sort((d,w)=>n[w][0]-n[d][0]);if(j.length<F.length+R.length)throw Error("Missing replacement light slots");let i=1,s=!1,u=!1;A(0,n.length);function U({x:d,z:w},p,z,L){const N=d<1&&w>19,G=Math.max(0,Math.min(1,(24-d)/5,(d+2)/6,(w+14)/6,(20-w)/6)),P=G>0;(N!==s||P!==u)&&(s=N,u=P,F.forEach((f,y)=>{T[j[y]]=N?f:n[j[y]]}),R.forEach((f,y)=>{T[g[y]]=P?f:n[g[y]]}),A(0,n.length)),i+=((p.voice===!1?0:1)-i)*(L?1:1-Math.exp(-z*9)),P&&R.forEach((f,y)=>e(o[g[y]],f,y===1?1-i:0,G))}return{positions:a,power:h,bounds:k,update:U}}const Ho=new Set(["mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),qo=(n,m)=>"./prints/"+n+"-"+m+".webp";function Wo(n){const m=document.createElement("canvas");m.width=640,m.height=252;const a=m.getContext("2d");let h;function k(T,{state:t}={}){var u;const o=n.startsWith("run-copper"),e=n==="run-spur"||n==="run-back",A=t!=null&&t.relays?Mo(t):"house",F=n.slice(-1),R=e||(o?(u=t==null?void 0:t.relays)==null?void 0:u.has(F):!!A),j=e?"NHÀ TRỰC":o?"H-3   /   "+F:"H-3   ·   "+zo[A].toUpperCase(),g=e?"BANK  1    /    CONTROL":o?R?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":t!=null&&t.answered?"MẸ NGHE RỒI":R?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(h===j+g)return!1;h=j+g;const i=R?"#72ffe5":"#ff965b";a.fillStyle="#071c21",a.fillRect(0,0,640,252),a.lineWidth=6,a.strokeStyle=i,a.strokeRect(10,10,620,232);function s(U,d,w,p,z,L){a.fillStyle=z,a.font="bold "+w+"px Arial",a.textAlign="center",a.fillText(p,U,d,L)}return e&&s(100,167,122,n==="run-back"?"→":"←",i,136),s(e?390:320,125,e?83:76,j,"#f5f4d9",e?432:562),s(e?390:320,201,44,g,i,e?425:558),!0}return k(),{canvas:m,update:k}}const{sin:$,cos:ie,PI:ft,abs:Ye,floor:xe}=Math,we=ft*2,Ie=n=>Math.min(1,Math.max(0,Number.isFinite(n)?n:0)),De=n=>String(xe(n)).padStart(2,"0"),be="#08151c",Q="#8af4cf",Me="#65caff",fe="#fa537d",J="#ffc266",Y="#f3ebd6",oe="#87abb1",zt=["laser","mill","print","repair","matter"],_o=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function Yo(n){if(/^run-(spur|back|voice|copper[ABC])$/.test(n))return Wo(n);const m=/^run-([0-9]|1[0-5])$/.exec(n),a=n.startsWith("link-neon-m"),h=n==="club-screenOS",k=n==="club-screenFlow",T=n.startsWith("fab-")?zt.indexOf(n.slice(4)):-1;if(!a&&!m&&!h&&!k&&T<0)return null;const t=m?Number(m[1]):-1,o=document.createElement("canvas"),e=o.getContext("2d",{alpha:!1}),A=640,F=T>=0?400:k?698:h?364:350;o.width=h?960:A,o.height=h?546:F,e.scale(o.width/A,o.height/F);const R="ui-monospace,Menlo,Consolas,monospace",j="Arial, sans-serif",g=(r,C,I,S,c)=>{e.fillStyle=r,e.fillRect(C,I,S,c)};function i(r,C,I,S,c=15,v=640,E="left",B=R){e.font="bold "+c+"px "+B,e.fillStyle=r,e.textAlign=E,e.fillText(C,I,S,v)}function s(r,C,I,S,c=0){e.beginPath(),e.arc(C,I,S,0,we),c?(e.strokeStyle=r,e.lineWidth=c,e.stroke()):(e.fillStyle=r,e.fill())}function u(r,C,I=0){e.beginPath();for(const[S,c]of C)e.lineTo(S,c);I?(e.lineWidth=I,e.strokeStyle=r,e.stroke()):(e.fillStyle=r,e.fill())}const U=(r,C,I,S)=>u(r,Array.from({length:I+1},(c,v)=>S(v/I,v)),C),d=(r,C,I,S,c,v,E)=>U(r,2,48,B=>[C+S*ie(v+(E-v)*B),I+c*$(v+(E-v)*B)]);function w(r,C,I,S){const c=e.createLinearGradient(0,I,0,I+S);c.addColorStop(0,r),c.addColorStop(1,C),g(c,0,I,A,S)}function p(r,C,I,S,c=23){for(let v=0;v<I;v+=c)g("#d1ffff19",r+v,C,1,S);for(let v=0;v<S;v+=c)g("#d1ffff19",r,C+v,I,1)}function z(r,C,I,S,c,v=7){g("#97b9cc36",C,I,S,v),g(r,C,I,S*Ie(c),v)}function L(r,C,I="MÁY  "+De(9+t%8)){g("#14232c",0,0,A,38),g(C,0,37,A,2),u(C,[[13,19],[24,8],[35,19],[24,30]]),u(be,[[20,19],[24,15],[28,19],[24,23]]),i(Y,r,46,26,18,381),i(C,I,622,25,15,186,"right")}function N(r,C,I,S,c,v,E){U(r,2.3,82,B=>[C+B*S,I+c*(1-Ie(E*(.75+.13*$(15*B+v)+.1*ie(33*B+v)+.11*$(57*B+2*v))))])}function G(r,C){const I=xe(131+8*ie(r*.71)+5*$(r*1.76));if(C){L("BẾN ĐUA    /    VÒNG 03",J,"TÂN PHÚ TRUNG"),i(J,"01",24,125,70),i(Y,"LỤC BÌNH",120,98,28,180,"left",j),i(oe,"CỰ LY   1.8 km",122,127,16);for(let v=0;v<4;v++){const E=180+v*41;i(oe,De(v+2),24,E,20),i(Y,["HỒNG","MÈO MƯA","QUÂN","BẮC"][v],73,E,19),i(J,"+"+(1.2+v*2.8+.28*$(r+v)).toFixed(2),243,E,18),g("#29515a",22,E+9,268,1)}const c=v=>[463+106*$(we*v)+26*$(3*we*v+.31),173+93*ie(we*v)+31*$(we*2*v)];U("#274358",18,86,c),U(Me,2,86,c);for(let v=4;v>=0;v--)s(v?fe:J,...c((r*.043-v*.048)%1),v?5:9);i(J,I+"  km/h",465,328,25,190,"center");return}w("#2a175a","#ff9165",0,174),s("#ffe384",345,131,86);for(let c=0;c<13;c++)g("#f05d68",254,76+c*8,184,1+c*.22);for(let c=0;c<49;c++){const v=12+Ye($(c*1.57+.2)*$(c*23))*117*Math.min(1,Ye(c-25)/17);g("#271333",c*13,174-v,14,v),g("#784894",c*13,177-v,2,v);for(let E=0;E<v/9-1;E++)g(E%4?J:fe,4+13*c,172-v+E*9,4,2)}w("#8f3363","#180f3e",173,179);for(let c=-12;c<=12;c++)u("#e68eff68",[[320+c*9,174],[320+c*78,350]],1);for(let c=0;c<13;c++){const v=(c+r*4)%13/13;g("#f5749d",0,174+176*v*v,640,1+v);for(const E of[-1,1])g(Me,320+E*(21+290*v*v),172+176*v*v,3+8*v,1+4*v)}const S=315+107*$(r*.68);for(let c of[-1,1])u("#71eff4aa",[[S+22*c,271],[S+77*c,350],[S+159*c,350]]),u(be,[[S,208],[S+53*c,277],[S+43*c,302],[S,309]]),u(fe,[[S,218],[S+48*c,275],[S+26*c,279]]),g(J,S+(c<0?-42:18),284,24,7);i(Y,"BẾN ĐUA",18,41,28,206,"left",j),i(Y,"01 / 05",621,41,24,185,"right"),i(Y,I+" km/h",618,328,24,195,"right")}function P(r,C){if(C){L("CORTEX    /    VOICE",Q,"NHÀ    •    H-3"),p(20,64,600,181);for(let I=0;I<130;I++){const S=I/130,v=5+(.12+.48*$(10*S)**2+.37*ie(S*21)**2)*(18+59*Ye($(I*73.34+r*3)));g(S<r*.15%1?Q:"#428285",22+4.57*I,151-v,2.91,v*2)}g(J,22+594*(r*.15%1),55,2,196),i(Y,"“Mẹ ơi, con đây.”",22,302,34,422,"left",j),i(J,"00:0"+xe(r%6.667),614,302,21,113,"right")}else{L("HẺM   /   CORTEX     •   mai.h3",Me);const I=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],S=xe(r*11)%106;g("#122630",0,39,56,284),I.forEach((c,v)=>{const E=76+30*v;i("#567179",De(v+1),14,E,16),i([oe,Me,fe,J,Q,fe,oe,Y][v],v===7?c.slice(0,S):c,77,E,19,483)}),g(Q,77+Math.min(S,I[7].length)*11.5,268,9,19),g("#18506a",0,319,640,31),i(Y,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function f(r,C){const I=[fe,J,Q,Me,"#aa99ff","#f789ac"];L("TẦNG SỐ    /    "+(C?"MIX":"TRACKS"),fe,"128 BPM    •    4/4");for(let S=0;S<(C?12:6);S++){const c=I[S%6],v=r*128/60,E=.5+.5*ie((v+S*.23)*we/(1+S%4));if(C){const B=23+S*50;for(let K=0;K<19;K++)g(K<E*9+6?K>12?fe:c:"#183742",B,231-K*9,36,6);s("#224757",B+17,271,18),u(Y,[[B+17,271],[B+17+14*$(S),271-14*ie(S)]],3),i(c,De(S+1),B+17,321,18,34,"center")}else{const B=65+S*43;g("#162737",13,B,613,39),g(c,13,B,5,39),i(c,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][S],29,B+25,15);for(let K=0;K<16;K++){const de=108+32*K,ye=(K+2*S)%(S<3?4:3)===0||S>3&&K%7===1;if(g(ye?c:"#2b3e54",de,B+4,29,30),ye)for(let ve=0;ve<8;ve++){const ke=1+11*Ye($(ve*34+S));g("#132133a0",de+ve*3+3,B+19-ke,2,ke*2)}}g(Y,108+32*(v%16),B-2,3,43)}}}function y(r,C,I){if(C){L("MẠNG XÓM    /    HẺM 12",J,"4   ONLINE");const E=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[B,[K,de]]of E.entries()){const ye=B%2?215:23,ve=57+B*60,ke=B%2?J:Q;g(B%2?"#3d3232":"#14393a",ye,ve,405,52),s(ke,ye+24,ve+26,13),i(ke,K,ye+48,ve+33,15),i(Y,de,ye+102,ve+32,19,283,"left",j)}i(oe,"TÂN",24,332);for(let B=0;B<3;B++)s(Q,91+B*15,326-3*$(r*4-B),4);return}const S=I>.5;w(S?"#231853":"#226db2",S?"#ee8587":"#ffe7a3",0,197),s(S?"#ffeeca":"#ffdc69",451,94,42),S&&s("#493065",435,85,36);for(let E=0;E<3;E++){const B=xe((E*257+r*(6+E))%831)-167,K=64+E*28;g("#ffe1c6ae",B,K,151,12),g("#ffe1c6ae",B+26,K-12,79,12)}for(let E=0;E<3;E++)for(let B=0;B<80;B++){const K=129+24*E+8*xe(3*$(B*.15+E)+ie(B*.71));g(["#616594","#325678","#123d4e"][E],B*8,K,8,205-K)}w("#427f90","#0c263d",192,158);for(let E=0;E<79;E++)g(E%4?"#71c4b6":"#f9b57d",xe((E*393+r*9)%640),197+E*43%151,7+E%27,3);const c=208+xe(53*$(.35*r)),v=229+xe(3*$(2*r));for(const E of[-1,1])for(let B=0;B<3;B++)g("#50262f",c+E*(72-B*7)-(E<0?0:72),v+B*6,73-B*7,6);g("#be5132",c-13,v-34,24,34),g("#ee9361",c-7,v-47,16,14),u("#ffdf95",[[c-25,v-44],[c,v-67],[c+26,v-44]]),u(be,[[c+6,v-16],[c+93,v-84],[c+126,v-79]],4),u(Y,[[c+126,v-79],[c+141,v+16]],1),s(fe,c+141,v+16,5),i(Y,"BẾN VẮNG",22,36,23),i(Y,"03   /   12",614,36,18,170,"right")}function b(r,C,I,S){if(C){L("TẢI GPU    /    RACK 02",Me,"TÂN PHÚ TRUNG"),i(Y,"GPU",23,77,18);for(let c=0;c<8;c++){const v=107+c*29,E=Ie(I*(1+.037*$(r+c)));i(Q,De(c+1),23,v,17),z(c<6?Q:J,63,v-13,162,E,13),i(Y,Math.round(100*E)+"%",288,v,17,56,"right")}p(329,73,281,182),N(Me,329,72,281,180,r,S),N(J,329,72,281,180,r+2,I*.73),i(Y,Math.round(I*100)+"%",333,307,41),i(Me,"LOAD",606,303,22,115,"right")}else{L("MẠNG XÓM   /   MESH",Q,"H-3   ↔   CÁT LÁI");for(let E=-9;E<33;E++)u("#142c35",[[0,64+E*26],[640,E*26-240]],5),u("#1c3339",[[E*32,39],[193+E*32,350]],3);const c=E=>[E*640,192+83*$(E*6.1+1)+21*ie(E*9)];U("#357499",49,61,c),U("#18516d",46,61,c);const v=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];u(be,v,10),u(Q,v,4);for(let E=0;E<6;E++){const B=v[E],K=v[E+1],de=(r*.65+E*.27)%1;s(Y,B[0]+(K[0]-B[0])*de,B[1]+(K[1]-B[1])*de,4)}for(const[E,[B,K]]of v.entries())s(be,B,K,13),s(E%2?J:Q,B,K,7),i(Y,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][E],B,K-20,16,90,"center");g(be,22,299,234,37),i(Q,"7 NODES   •   MESH",33,325,17)}}function V(r,C,I){if(L("XƯỞNG MỞ    /    "+(C?"JOBS":"CAD   293"),J),C)for(const[S,c]of zt.entries()){const v=Ie(I[c]),E=83+S*54;i(oe,De(S+1),20,E,18),i(Y,_o[S],69,E,19,174),z(v===1?Q:J,246,E-12,240,v,13),i(v?Q:oe,v?Math.round(v*100)+"%":"WAIT",609,E,18,101,"right")}else{p(8,41,640,320);for(let S=0;S<13;S++){const c=226-S*7,v=r*.32+S*.028;U(S===12?Y:S%4?"#367784":Me,1.8,88,(E,B)=>{const K=B%8<4?122:148;return[281+ie(v+we*E)*K,c+$(v+we*E)*K*.51]}),d(S===12?Y:J,281,c-17,51,27,0,we)}i(J,"ROTOR",479,103,27),i(oe,"11 FINS",482,135,17),i(Y,"Ø 458",482,167,19),u(J,[[399,146],[430,182],[476,182]],2),i(oe,"ISO    /    Z+",24,328,16)}}function l(r,C){if(L("TUTOR    /    "+(C?"PHẢN HỒI":"HÌNH HỌC"),C?Q:J),C){const I=[[106,138],[316,138],[525,138]];u(oe,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let S=0;S<3;S++){const c=(r*.18+S/3)%1,v=106+Math.min(419,Math.max(0,Math.min(c*1088,1088-c*1088-125))),E=138+Math.min(125,Math.max(0,Math.min(c*1088-419,1088-c*1088)));s(J,v,E,7)}for(const[S,[c,v]]of I.entries())s(be,c,v,58),s(Q,c,v,55,3),i(Y,["SENSE","COMPARE","ACT"][S],c,v+7,18,94,"center");i(Q,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{w("#502c58","#c86254",39,312),s("#ffb467",336,188,120);const I=156+$(2*r)*42;u("#d6765d",[[282,197],[405,I-23],[343,225]]),u("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),u("#733859",[[246,179],[303,146],[365,226]]),u("#fff1c1",[[243,191],[248,103],[299,187]]),u("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),u(Y,[[301,221],[516,I-41],[419,I+57],[359,246]]),u("#eeb591",[[299,223],[518,I-42],[359,245]]),i(Y,"HẠC GIẤY",20,319,23),i(Y,"08 / 12",618,319,19,180,"right")}}function M(r,C){L("QUỸ ĐẠO   /   "+(C?"TRACKING":"FLIGHT"),fe);for(let c=0;c<82;c++)g(c%3?oe:Y,c*31.71%640,42+(c*227+r*(8+c%18))%309,2,2);const I=314+177*ie(r*.7),S=194+90*$(r*.7);for(let c=0;c<4;c++)d(c===2?Q:"#27576a",314,194,89+44*c,44+23*c,0,we);s("#4676ae",314,194,50),s("#192548",333,199,41),s(J,314+133*ie(r),194+67*$(r),12),C?(u(Q,[[0,S],[640,S]],1),u(Q,[[I,39],[I,350]],1),s(Y,I,S,14,2),i(Q,"X  "+xe(I),22,304,18),i(Q,"Y  "+xe(S),22,328,18)):(e.save(),e.translate(I,S),e.rotate(Math.atan2(90*ie(.7*r),-177*$(.7*r))),u(fe,[[-12,-5],[-44,0],[-12,6]]),u(Y,[[-23,-17],[28,0],[-23,17],[-10,0]]),s(be,3,0,5),e.restore(),i(Y,"01",20,79,25),z(fe,65,63,116,.72+.12*$(r),16))}function D(r,C,I){w("#174346","#111525",0,F),e.save(),e.translate(376,189),e.rotate(-.41),e.scale(1,.79);for(let c=0;c<24;c++){const v=r*.071+c*.123,E=45+c*8;d(c%4?"#598987":"#dd985e",0,0,E,E,v,v+4.54),s(c%6?Q:J,E*ie(v),E*$(v),c%3?1:3)}e.restore(),L("HẺM / OS    4.7.1",Q,I?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03");const S=["Dispatch","Power","Mesh","Cortex","Files"];for(let c=0;c<5;c++){const v=74+c*56;g("#0c1e28",21,v-18,36,31),c?c===4?u(J,[[27,v-10],[35,v-10],[38,v-7],[51,v-7],[51,v+6],[27,v+6]]):s(c===1?J:Q,39,v-2,9,2):u(Q,[[30,v-10],[38,v-4],[30,v+3]],2),i(Y,S[c],39,v+27,12,74,"center")}if(g("#07151bf2",99,77,352,214),g("#284048",99,77,352,31),g(J,99,77,4,31),i(Y,I?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),i(oe,"×",431,100,18),i(Y,I?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",j),I){i(Q,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let c=0;c<72;c++){const v=3+27*Ye($(c*43.7)*$(c*.18));g(c<72*(r%7)/7?J:Q,124+4*c,232-v,2.2,2*v)}}else i(Q,"H-3    •    08 GPU",121,189,18),z(J,122,216,252,C,18),i(Y,Math.round(100*C)+"%",422,233,17,44,"right"),i(oe,"CÀ PHÊ NET    /    MÁY 03",122,267,14);g(be,0,330,640,34),i(oe,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),i(Q,"GPU   "+Math.round(100*C)+"%",621,352,15,179,"right")}function X(r,C){L("TÂN PHÚ TRUNG",Q,"H-3"),i(Y,"LOOP  01",320,119,41,580,"center");for(let I=0;I<2;I++){const S=166+I*309,c=I?fe:Q,v=26+(I?11:3)*C+.32*$(r*.51+I)*C;s("#253844",S,312,116,20),d(c,S,312,116,116,ft*.75,ft*(.75+v/50*1.5));for(let E=0;E<31;E++){const B=ft*(.75+E*.05);u(oe,[[S+94*ie(B),312+94*$(B)],[S+101*ie(B),312+101*$(B)]],2)}i(Y,v.toFixed(1)+"°",S,328,46,186,"center"),i(c,I?"RETURN":"FLOW",S,493,30,240,"center")}z(Q,47,558,546,C,20),i(Y,C>.01?"COOLANT   •   "+Math.round(100*C)+"%":"STANDBY",320,642,33,565,"center")}const x=T<0?null:Po(n);function Z(r,C){if(e.drawImage(x,0,0),!C)return;const I=T%2?"#ffc044":"#85f1cd";g("#112627",20,209,345,129);for(let v=0;v<10;v++)z(I,31+v*30,231,23,C*10-v,40);i("#ffeac1",C===1?"DONE":Math.floor(C*100)+"%",30,328,31);const S=278-131*C,c=492+58*ie(r*1.9);g(I,390,S,208,2),s(I,c,S,6),s(I,c,S,13,2)}const ee=[G,P,f,y,b,V,l,M];function W(r=0,C={}){var S;const I=Ie(C.rack??C.supply??1);if(T>=0){Z(r,Ie((S=C.fab)==null?void 0:S[zt[T]]));return}if(g(be,0,0,A,F),a){p(0,0,A,F);const c=C.net,v=n.endsWith("meter"),E=v?c==null?void 0:c.fiber:c==null?void 0:c.ready;if(L(v?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",E?Q:J,v?"TÂN   /   03":"VỆ TINH"),v){const B=(c==null?void 0:c.repair)||0;U(J,4,80,K=>[38+K*554,105+K*48+6*$(K*40+r)+(K>.48&&B<2?100:0)]),i(Y,["LOS","BREAK  84m","TEST","LINK  OK"][B],32,310,54,572)}else{for(let B=0;B<4;B++)d(oe,164,194,36+B*29,36+B*29,0,we);u(oe,[[39,194],[289,194]],2),u(oe,[[164,69],[164,319]],2);for(let B=0;B<7;B++)s(B?Me:Q,40+(((c==null?void 0:c.pass)||0)*250+B*38)%250,100+(B*66+79)%183,B?5:11);i(J,"MÂY  "+((c==null?void 0:c.number)||317),326,113,36),i(Y,(c==null?void 0:c.path)||"Satellite",326,180,43),i(Q,(c==null?void 0:c.status)||"TRACKING",326,226,22,289),i(oe,"AUTO  /  HẺM 12",326,298,24)}return}if(h?D(r,I,C.home):k?X(r,I):t%8===5?V(r,t>=8,C.fab||{}):t%8===3?y(r,t>=8,Ie(C.night)):ee[t%8](r,t>=8,I,Ie(C.supply??I)),C.net&&(m||h)){const c=C.net;g(be,A-227,F-31,227,31),i(c.ready?Q:fe,c.path.toUpperCase()+(c.ready?"   "+c.delay+" ms":"   LAN"),A-14,F-9,17,203,"right")}}return W(),{canvas:o,update:W}}const Pt=new se,jn=n=>n===2?1:n===1?2:4;function Xo(n,m){if(n.width<=m)return n;const a=document.createElement("canvas");a.width=m,a.height=Math.max(1,Math.round(m*n.height/n.width));const h=a.getContext("2d");return h.imageSmoothingQuality="high",h.drawImage(n,0,0,a.width,a.height),n.width=n.height=0,a}function Ko(n,m){const a=new Map;let h,k,T,t=0;function o(i){var s,u;i.pending=null,i.tex&&(i.tex.dispose(),i.photo?(u=(s=i.tex.image).close)==null||u.call(s):i.tex.image.width=i.tex.image.height=0,t-=i.bytes,i.tex=i.model=null,i.slot.value=null)}function e(i,s,u,U=!1){i.tex=new gn(s),i.tex.anisotropy=4,i.width=u,i.slot.value=i.tex,i.photo=U,i.bytes=s.width*s.height*4,t+=i.bytes,i.updated=-1/0}async function A(i){if(typeof createImageBitmap=="function"){const u=await fetch(i);if(!u.ok)throw Error("Unavailable print");return createImageBitmap(await u.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const s=new Image;return s.decoding="async",s.src=i,await s.decode(),s}function F(i,s){var U;if(((U=i.pending)==null?void 0:U.width)>=s)return;const u={width:s};i.pending=u,A(qo(i.name,s)).then(d=>{var w;if(i.pending!==u){(w=d.close)==null||w.call(d);return}o(i),e(i,d,s,!0)}).catch(()=>{i.pending===u&&(i.pending=null,i.fallback=!0)})}function R(i,s,u){const U=s+(s==="club-screenOS"&&u?"@home":"");a.has(U)||a.set(U,{name:s,home:u,slot:{value:null},last:-1});const d=a.get(U),w=!m.capture&&typeof Image<"u"&&Image.prototype.decode&&Ho.has(s);i.material.uniforms.print=d.slot;const p=i.geometry.parameters.width,z=new se(0,0,1).applyQuaternion(i.quaternion);i.onBeforeRender=(L,N,G)=>{var l;if(Pt.subVectors(G.position,i.position),Pt.dot(z)<0)return;const P=Math.max(.1,Pt.length()),f=p*L.domElement.height*G.projectionMatrix.elements[5]/(2*P),y=m.capture?1/0:w?f>736?2048:f>330?768:f>156?384:192:f>290?2048:f>125?768:f>50?384:192,b=d;b.last=k;const V=b.tex&&!b.model&&y>b.width&&f>b.width*.6;if(w&&!b.fallback){(!b.tex||V)&&F(b,y);return}if(V&&o(b),!b.tex){b.model=s.startsWith("nine-")?Co(s):Yo(s);const M=((l=b.model)==null?void 0:l.canvas)??Xo(n(s),y);e(b,M,y)}b.model&&(b.updated===-1/0||h<b.updated||P<14&&h-b.updated>(P<4?.083:.204))&&(b.updated=h,b.model.update(h,{...T,home:u})!==!1&&(b.tex.needsUpdate=!0))}}function j(i,s,u){k=i,h=s,T=u}function g(i=!1){if(i){for(const d of a.values())o(d);return}const s=[14,32,60][m.tier]*1048576;if(t<=s)return;const u=k-jn(m.tier),U=[...a.values()].filter(d=>d.tex&&d.last<=u).sort((d,w)=>d.last-w.last);for(const d of U)if(o(d),t<=s)break}return{bind:R,begin:j,trim:g}}function Zo(n,m,a,h){const k=new qe;k.name="Street rain and bathroom plumbing",n.add(k);function T(R,j){const g=[];for(let u=0;u<R;u++){let U,d,w=h();if(j){let p=h()*6.2832,z=Math.sqrt(h())*.119;U=z*Math.cos(p),d=z*Math.sin(p)}else u%3===0?(U=3+h()*27,d=-24.07-h()*16):(U=15.45+h()*3.52,d=-14.89+h()*29.73);g.push(U,w,d,U,w,d)}const i=new Tt;i.setAttribute("position",new Nt(g,3));const s=new fo(i,a(m,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",`uniform float time,rain,shower,shed,night,supply;
   uniform vec4 lampBounds[24];uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
   out float strength;out vec3 glint;
   void main(){
    float tip=float(gl_VertexID%2);float seed=fract(43.329*position.x+15.274*position.z);
    vec3 p;glint=vec3(.61,.8,1.);
    ${j?`// Downward nozzle velocity, ballistic flight to the shower floor.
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
   }`,{depthTest:!0,transparent:!0,blending:jt}));return s.frustumCulled=!1,s.renderOrder=3,k.add(s),s}const t=T(7100,!1),o=T(1220,!0),e=new Tt,A=[];for(let R=0;R<72;R++)A.push(h(),h(),h());e.setAttribute("position",new Nt(A,3));const F=new wn(e,a(m,"in float alpha;out vec4 col;void main(){vec2 p=gl_PointCoord-.5;col=vec4(1.,.84,.69,alpha*(1.-smoothstep(.0,.25,dot(p,p))));}",`uniform float time;out float alpha;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   vec3 pos=vec3(15.736,1.12,5.604)+vec3(.145*cos(a)*position.x+h*h*.153,h*.735,.14*sin(a)*position.x+.047*sin(time*2.+a+h*3.2));
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.028*(1.-h)*smoothstep(0.,.14,h);
  }`,{depthTest:!0,transparent:!0,blending:jt}));return F.frustumCulled=!1,F.renderOrder=3,k.add(F),{group:k,update(){t.visible=m.rain.value>.002,o.visible=m.shower.value>.01}}}const Qo={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1]};function $o(n,m){const a=[],h=[];let k=0,T=0,t=0;const{w:o,h:e,finish:A,kind:F}=n,R=o/2,j=F==="roller",g=F==="frosted",i=F==="panel",s=F==="bamboo",u=n.axis==="x"?-Math.PI/2:0;function U(b,V,l,M,D){b.translate(l,M,D).rotateY(u).translate(n.x,n.y,n.z);const X=.92+.13*(.5+.5*Math.sin(1.82*k));a.push({g:b,o:{},mat:Qo[V],gain:X}),k+=b.attributes.position.count}function d(b,V,l,M,D,X,x,Z=0){const ee=new We(D,X,x);Z&&ee.rotateX(Z),U(ee,b,V,l,M)}function w(b,V,l,M,D,X,x="n",Z=8){const ee=new Qe(D,D,X,Z);x==="n"&&ee.rotateX(Math.PI/2),x==="u"&&ee.rotateZ(Math.PI/2),U(ee,b,V,l,M)}function p(b){t=b,T=k}function z(){h.push({leaf:t,first:3*T,last:3*k})}d(j?"dark":"metal",0,e-.036,0,o+.065,.078,j?.198:.118);for(const b of[-1,1]){const V=b*(R+.008);d("dark",V,e*.5,0,.031,e,.081),d(g?"silver":s?"wood":A,V,e*.5,0,.023,e,.097),d("dark",0,e-.08,b*.037,o,.015,.022),j&&d("metal",V,e-.126,0,.062,.21,.163)}if(j){p(0);const b=Math.ceil((e-.101)/.097),V=(e-.101)/b;for(let l=0;l<b;l++){const M=.095+V*(l+.5);d(l===4||l===5?"cream":l===6?"rust":A,0,M,0,o-.018,V+.001,.034,.082),d(l%9===7?"rust":"metal",0,M-V*.406,0,o-.025,.014,.052);for(const X of[-1,1])if(l%4===1&&w("dark",X*(R-.043),M,0,.008,.048,"n",6),l>b-6&&l<b-2)for(let x=1;x<14;x++)d("dark",X*R*(x-.083)/14,M,0,R/18,.021,.041)}d("metal",0,.071,0,o-.012,.087,.084),d("rubber",0,.019,0,o-.022,.031,.042),w("brass",0,.073,0,.034,.108,"n",12);for(const l of[-1,1]){for(const M of[-.36,.36]){for(const D of[-1,1])w("rust",M+.09*D,.079,.059*l,.013,.048);w("silver",M,.079,.083*l,.014,.202,"u")}d("rubber",0,.073,l*.055,.022,.004,.007)}z()}else for(const b of s?[1]:[-1,1]){p(b);const V=s?o-.019:R-.013,l=s?0:b*(R*.5+.002),M=g?b*.038:0,D=g?"silver":s?"wood":F==="gate"?"dark":A;if(F==="gate"){for(let x=1;x<=13;x++){const Z=l+V*(x/14-.5);d(x%4?"metal":"rust",Z,e*.5,0,.024,e-.131,.025),d("ochre",Z,e-.237,0,.032,.163,.036)}for(const x of[.22,.9,1.12,e-.33])d(A,l,x,0,V,.06,.051);d("metal",l,1,0,V,.165,.029);for(let x=0;x<10;x++)d(x%2?"dark":"ochre",l+V*((x+.5)/10-.5),1,0,V*.097,.154,.036)}else if(g){d("frosted",l,e*.5,M,V-.05,e-.099,.017);for(let x=1;x<=12;x++)d("frosted",l+V*(x/13-.5),e*.5,M,.009,e-.103,.024);for(let x=0;x<3;x++)d("cream",l,1.31+.043*x,M,V-.028,.018,.027)}else if(s){d("wood",l,e/2,0,V-.022,e-.045,.019);const x=V/19;for(let Z=0;Z<19;Z++){const ee=l+x*(Z-9);d("wood",ee,.567,0,x-.003,1.03,.031),d("wood",ee,1.681,0,.023,e-1.18,.034),Z%2===1&&d("mint",ee,1.54,0,.032,.195,.037)}for(const Z of[.157,.902,1.094,1.492,1.586,2.08])d("wood",l,Z,0,V,.047,.044);for(let Z=0;Z<15;Z++)d("wood",l,1.198+Z*.069,0,V-.045,.046,.03,.397)}else{d(i?"wood":A,l,e/2,0,V-.025,e-.056,.039);for(const x of[-1,1]){const Z=x*.026,ee=i?"wood":"metal";d(A,l,.588,Z,V-.106,.914,.021),d(A,l,(e+1.059)/2,Z,V-.106,e-1.25,.02);for(const W of[.135,1.041,e-.112])d(ee,l,W,x*.038,V-.069,.032,.018);i||d("cream",l,1.197,x*.038,V-.056,.067,.012),d("dark",l,e-.526,x*.04,V*.71,.548,.014);for(let W=0;W<8;W++)d(W===6&&!i?"rust":A,l,e-.743+W*.064,x*.056,V*.697,.045,.021,.423*x);for(let W=0;W<3;W++)d("metal",l+(W-1)*V*.24,.616,x*.036,.015,.707,.013);for(const W of[-1,1])for(const r of[.18,.993,e-.155])w("brass",l+W*(V*.5-.091),r,x*.038,.008,.011,"n",6)}}for(const x of[-1,1])d(D,l+x*(V/2-.021),e/2,M,.042,e-.025,g?.03:.075),d(D,l,x<0?.061:e-.049,M,V,.076,g?.036:.076);const X=s?R-.106:g?l-V*.5+.061:b*.092;if(!g||b===-1)for(const x of[-1,1]){const Z=g?"silver":"brass";d("dark",X,1.036,M+x*.04,.059,.372,.016);for(const ee of[.9,1.175])w(Z,X,ee,M+x*.065,.016,.052);w(Z,X,1.037,M+x*.091,.015,.318,"v",10),g||w("brass",X,.805,x*.044,.022,.019,"n",12)}z()}const[[,L]]=Ee({parts:a}),N=L.attributes.position,G=N.array.slice();N.setUsage(Le),L.boundingSphere=new Ot(new se(n.x,n.y+e/2,n.z),Math.hypot(o*(s?1.53:1.04),e*.55));const P=new ue(L,m);P.name="Door • "+n.name;let f=-1;function y(b){if(b===f)return!1;f=b;const V=j?1:n.axis==="x"?2:0;for(const{leaf:l,first:M,last:D}of h){const X=To(n,l,b);for(let x=M+V;x<D;x+=3)N.array[x]=j?Math.min(G[x]+X,n.y+e-.024):G[x]+X}return N.clearUpdateRanges(),N.addUpdateRange(h[0].first,N.array.length-h[0].first),N.needsUpdate=!0,b===0||b===1}return y(1),{mesh:P,move:y}}function Jo(n,m){const a=So.map(k=>$o(k,m)),h=new qe;h.name="Shutters and gates";for(const{mesh:k}of a)h.add(k);return n.add(h),function(T){var o;let t=!1;for(let e=0;e<a.length;e++)a[e].move(((o=T==null?void 0:T.list[e])==null?void 0:o.f)??1)&&(t=!0);return t}}function ea(n,m){const a=new vn().copy(new pt(.315,.315));let h=[];for(let t of[-1,1])for(let o=0;o<5;o++)h.push(21.43+o*1.11,2.524,-10+t*2.693);a.setAttribute("centre",new dt(new Float32Array(h),3)),a.instanceCount=10;const k=new ue(a,new Re({uniforms:m,side:lt,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
 void main(){float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);float blade=smoothstep(-.025,.015,sin(7.*(a+.74*r-rotor*(1.+.017*sin(delay))+delay)));
 float screen=step(.89,cos(31.*r))+step(.995,cos(a*6.));vec3 x=mix(vec3(.008),vec3(.05,.11,.13)*(1.+.6*cos(a-1.)),blade);
 if(r<.23||r>.935||screen>.3)x=vec3(.044,.053,.056)*(1.+.8*cos(a));
 if(r>.88&&r<.925)x=vec3(.018,1.6,2.3)*supply;gl_FragColor=vec4(x,1.);}`}));k.frustumCulled=!1,n.add(k);const T=new bn(new Qe(.092,.092,2.39,20),new Re({uniforms:m,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let t=0;t<2;t++)T.setMatrixAt(t,new Ne().makeTranslation(26.84,1.705,-10+(t?-.677:.677)));n.add(T)}const ta={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function na(n,m){const a=[],h=[],k=Math.PI;let T=0;function t(p,z){z.translate(cn,0,0),a.push({g:z,o:{},mat:ta[p],gain:.932+.061*Math.cos(T)}),T+=z.attributes.position.count}function o(p,z,L,N,G,P,f,y=0,b=0,V=0){const l=new We(G,P,f);(y||b||V)&&l.applyMatrix4(new Ne().makeRotationFromEuler(new xn(y,b,V))),t(p,l.translate(z,L,N))}function e(p,z,L,N,G=7){const P=new se(...L).sub(new se(...z)),f=new Qe(N,N,P.length(),G);f.applyQuaternion(new yn().setFromUnitVectors(new se(0,1,0),P.normalize())),t(p,f.translate(...z.map((y,b)=>(y+L[b])*.5)))}function A(p,z,L,N,G,P,f=!1){const y=new At(G,P,4,16);f&&y.rotateY(k/2),t(p,y.translate(z,L,N))}o("black",0,1.043,0,2.042,.276,8.379),o("blue",0,1.189,0,2.264,.143,8.611),o("cream",0,1.255,0,2.299,.053,8.61),o("black",0,.712,0,1.652,.592,2.419),o("oxblood",0,2.172,-1.597,1.686,1.831,5.105),o("cream",0,2.056,-1.615,1.714,.202,5.115),o("metal",0,3.106,-1.611,1.771,.109,5.236),o("black",0,3.181,-.311,.55,.116,.511),e("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),e("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const p of[-3.282,-1.956]){e("black",[0,3.132,p],[0,3.199,p],.571,16);for(let z=-6;z<=6;z++)o("metal",z*.079,3.205,p,.029,.042,2*Math.sqrt(.296-(z*.079)**2))}o("red",0,2.421,2.143,2.107,2.309,2.361),o("metal",0,3.604,2.166,2.236,.116,2.688),o("cream",0,2.05,2.141,2.144,.217,2.395),o("red",0,1.854,3.735,2.005,1.151,.923),o("cream",0,2.384,3.756,2.026,.093,.936),o("red",0,3.629,3.401,2.281,.061,.404,-.116),o("black",0,2.995,3.355,1.914,.881,.08);for(const p of[-1,1]){o("glass",p*.473,2.997,3.401,.864,.789,.025),o("black",p*1.075,2.994,2.437,.067,.908,1.363),o("glass",p*1.118,2.995,2.437,.033,.804,1.261),o("silver",p*1.136,2.987,2.477,.026,.828,.047),o("metal",p*1.084,2.417,1.384,.094,1.989,.638),o("blue",p*1.147,2.418,1.384,.037,1.947,.574),o("glass",p*1.172,2.965,1.384,.023,.819,.453),e("silver",[p*1.178,2.163,1.538],[p*1.178,2.163,1.296],.019),e("black",[p*.799,2.574,3.432],[p*.32,3.124,3.432],.016),e("metal",[p*.194,2.971,3.434],[p*.548,3.349,3.434],.017),e("cream",[p*.805,3.636,2.69],[p*.805,3.712,2.69],.061),e("brass",[p*.805,3.736,2.526],[p*.805,3.736,2.996],.052),e("black",[p*.805,3.736,2.996],[p*.805,3.736,3.081],.093),o("cream",p*.471,1.859,4.209,1.043,.172,.029,0,0,p*.376),o("cream",1.013*p,2.045,3.755,.035,.212,.913);const z=.692*p;e("black",[z,2.146,4.18],[z,2.146,4.288],.138,12),A("silver",z,2.146,4.296,.132,.021),e("lamp",[z,2.146,4.284],[z,2.146,4.303],.113,12),e("black",[z,1.658,4.212],[z,1.658,4.271],.068,10),e("marker",[z,1.658,4.261],[z,1.658,4.274],.049,10),e("marker",[z,2.774,-4.219],[z,2.774,-4.134],.084,10);for(let N=0;N<5;N++){const G=.457-N*.998;o("metal",p*.864,2.588,G,.046,.764,.904),o("black",p*.897,2.588,G,.022,.671,.824),o("red",p*.866,1.632,G,.056,.537,.906);for(let P=0;P<7;P++)o(P===1?"rust":"blue",p*.921,2.319+.091*P,G,.064,.035,.785,0,0,.28*p);o("silver",p*.899,1.823,G,.023,.031,.21)}for(let N=0;N<7;N++){const G=.823-.802*N;e("metal",[1.095*p,1.263,G],[1.095*p,2.105,G],.019),e("rust",[1.095*p,1.27,G],[1.095*p,1.407,G],.047)}e("yellow",[p*1.095,2.105,-4.067],[p*1.095,2.105,.839],.026);for(let N=0;N<4;N++)o("silver",p*1.134,.518+N*.201,1.396,.127,.047,.534);e("yellow",[p*1.185,1.154,1.829],[p*1.185,2.396,1.829],.022),e("rust",[p*.89,.671,-1.051],[p*.89,.671,1.05],.155,10),o("red",0,.856,p*4.206,2.164,.589,.174),o("black",0,.529,p*4.259,1.917,.182,.099),o("black",0,.785,p*4.484,.324,.35,.453),o("rust",0,.782,p*4.669,.42,.29,.129);for(let N=-4;N<=4;N++)o(N%2?"yellow":"black",N*.226,.661,p*4.311,.222,.19,.037,0,0,-.482);for(const N of[-1,1])e("black",[N*.698,.965,p*4.27],[N*.698,.965,p*4.511],.088),e("metal",[N*.698,.965,p*4.506],[N*.698,.965,p*4.57],.15,10),e("rubber",[N*.392,.939,p*4.26],[N*.346,.536,p*4.497],.027),e("brass",[N*.346,.526,p*4.497],[N*.386,.484,p*4.468],.038);const L=p*2.537;o("metal",0,.8,L,1.673,.248,2.286);for(const N of[-1,1]){o("metal",N*.94,.621,L,.145,.232,1.751);for(let G=0;G<4;G++)o("rust",N*.951,.711+G*.063,L,.174,.037,.726-G*.097);o("metal",N*.929,.848,L,.212,.097,.434)}}o("black",0,2.108,4.242,.778,.323,.061);for(const p of[-1,1]){const z=p*.139;for(const L of[1.99,2.225])o("cream",z,L,4.282,.18,.033,.026);o("cream",z+.085,2.107,4.283,.032,.238,.024),p<0?o("cream",z-.085,2.107,4.283,.032,.238,.024):o("cream",z,2.107,4.283,.181,.028,.022)}const F=.397,R=.219+F;for(const p of[-3.319,-1.755,1.755,3.319]){const z=T*3;e("black",[-.718,R,p],[.718,R,p],.087,8);for(const L of[-1,1]){e("black",[.465*L,R,p],[.654*L,R,p],F,16),A("silver",L*.604,R,p,.368,.032,!0),e("rust",[.652*L,R,p],[.745*L,R,p],.148,9);for(let N=0;N<8;N++){const G=N*k/4;e("metal",[L*.691,R+.134*Math.sin(G),p+.134*Math.cos(G)],[L*.691,R+.344*Math.sin(G),p+.344*Math.cos(G)],.033,5)}o("yellow",.716*L,R+.276,p,.022,.094,.062)}h.push({first:z,last:T*3,z:p})}const[[,j]]=Ee({parts:a}),g=j.attributes.position,i=j.attributes.normal,s=g.array.slice(),u=i.array.slice();g.setUsage(Le),i.setUsage(Le),j.boundingSphere=new Ot(new se(cn,1.92,0),5.38);const U=new ue(j,m);U.name="Hẻm Tàu • 03",n.add(U);let d=NaN;function w(p,z){const{z:L}=Lo(p);if(d===L)return;const N=(L+33.81)/F,G=Math.cos(N),P=Math.sin(N);for(let f=2;f<h[0].first;f+=3)g.array[f]=s[f]+L;for(const f of h)for(let y=f.first+1;y<f.last;y+=3){const b=s[y]-R,V=s[y+1]-f.z;g.array[y]=R+G*b-P*V,g.array[y+1]=L+f.z+G*V+P*b,i.array[y]=G*u[y]-P*u[y+1],i.array[y+1]=G*u[y+1]+P*u[y]}i.clearUpdateRanges(),i.addUpdateRange(h[0].first,i.array.length-h[0].first),g.needsUpdate=i.needsUpdate=!0,j.boundingSphere.center.z=L,d=L}return w(0),w}const oa={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},Ke=.646,Ct=.636,Ce=(...n)=>new se(...n),Te=(n,m,a)=>{const h=Math.min(1,Math.max(0,(a-n)/(m-n)));return h*h*(3-2*h)};function aa(){const n=[],m=[];let a=0;function h(R,j,g,i,s){R.translate(g,i,s),n.push({g:R,mat:oa[j],gain:1,o:{}}),a+=R.attributes.position.count*3}function k(R,j,g,i,s,u,U){h(new We(s,u,U),R,j,g,i)}function T(R,j,g,i,s,u,U=!1,d=12){const w=new Qe(s,s,u,d);U&&w.rotateZ(Math.PI/2),h(w,R,j,g,i)}function t(R){const j=a,g=new Ne;return R(),m.push({start:j,end:a,m:g}),g}const o=Ro.map((R,j)=>{const g=j%2?"orange":"yellow",i=t(()=>{T("iron",0,-.098,0,.179,.188),k(g,0,-.013,0,.284,.184,.213),T("wire",0,0,0,.14,.324,!0,18);for(const w of[-1,1])T("silver",w*.162,0,0,.103,.038,!0)}),s=[Ke,Ct].map((w,p)=>t(()=>{k(g,0,w/2,0,.144,w,.118),k("iron",0,w*.518,-.067,.099,w*.639,.022),T("wire",-.084,w*.516,.017,.018,w*.839,!1,7),T("silver",.094,w*.509,0,.022,w*.712,!1,7),T("brass",.094,w*.647,0,.028,w*.215);for(const z of[.135,w-.139])k("wire",0,z,0,.218,.03,.129);T("iron",0,w,0,p?.099:.128,.206,!0,16);for(const z of[-1,1])T(g,z*.113,w,0,p?.073:.109,.033,!0),T("silver",z*.133,w,0,.049,.021,!0),T("wire",z*.149,w,0,.022,.013,!0,6)})),u=t(()=>{T("iron",0,-.088,0,.076,.114),T("silver",0,-.143,0,.069,.066),k("wire",0,-.183,0,.234,.064,.143),k("led",0,-.182,.073,.057,.014,.006),k("led",0,-.182,-.073,.057,.014,.006)}),U=[-1,1].map(w=>t(()=>{k("silver",0,-.238,0,.026,.105,.059),k("brass",-w*.01,-.28,0,.02,.023,.059)})),d=t(()=>{k("wire",0,0,0,.138,.025,.133),k("silver",0,.014,0,.103,.006,.092);for(const w of[-1,1])k("brass",0,0,w*.066,.104,.012,.007)});return{cell:R,base:i,links:s,wrist:u,fingers:U,die:d}}),e=[-1,1].map(R=>t(()=>{k("face",0,1.2,0,.104,2.388,.937);for(const j of[-1,1]){k("enamel",j*.052,.626,0,.028,.952,.81),k("wire",j*.052,1.794,0,.031,.744,.805);for(let g=0;g<8;g++)k("iron",j*.075,1.51+g*.082,0,.032,.047,.769);k("chalk",j*.057,1.27,0,.024,.089,.942),k("wire",j*.081,1.269,0,.027,.021,.941);for(let g=0;g<8;g++)k(g%2?"yellow":"wire",j*.057,.12,(g-3.5)*.111,.03,.087,.111);k("brass",j*.087,.911,-R*.337,.038,.332,.039),k("hot",j*.058,2.229,-R*.301,.015,.018,.236)}k("wire",0,1.2,-R*.472,.114,2.395,.022)})),A=t(()=>{for(let R=0;R<5;R++){const j=R*.127;k(R===0?"led":"silver",.532*Math.cos(j),.532*Math.sin(j),0,.034,.048,.049)}}),[[,F]]=Ee({parts:n});return F.boundingSphere=new Ot(Ce(38.16,1.43,29.15),9.87),{g:F,bones:m,arms:o,door:e,halo:A}}function ra(n,m){const{base:a,links:h,wrist:k,fingers:T,die:t,cell:[o,e,A]}=n,F=Te(.035,.081,m)-Te(.532,.58,m),R=Te(.143,.449,m)-Te(.641,.951,m),j=Te(.082,.207,m)-Te(.385,.509,m)+Te(.582,.708,m)-Te(.891,1,m),g=Ce(o,1.495,e-.417*A),i=Ce(o+1.028*(R-.5),1.419+.316*j,e+.295*A),s=i.clone().sub(g),u=s.length();s.divideScalar(u);const U=Ce(s.z,0,-s.x).normalize(),d=Ce().crossVectors(s,U),w=(Ke*Ke-Ct*Ct+u*u)/(2*u),p=g.clone().addScaledVector(s,w).addScaledVector(d,Math.sqrt(Math.max(0,Ke*Ke-w*w)));function z(N,G,P){const f=Ce().subVectors(P,G).normalize();N.makeBasis(U,f,Ce().crossVectors(U,f)).setPosition(G)}a.makeRotationY(Math.atan2(s.x,s.z)).setPosition(g),z(h[0],g,p),z(h[1],p,i),k.makeTranslation(i.x,i.y,i.z);for(let N=0;N<2;N++)T[N].makeTranslation(i.x+(N*2-1)*(.116-.027*F),i.y,i.z);const L=m>.065&&m<.551;t.makeTranslation(L?i.x:o-.514,L?i.y-.297:1.12,i.z)}function ia(n,m){const{g:a,bones:h,arms:k,door:T,halo:t}=aa(),o=new ue(a,m);o.name="Assembly • two-link arms, transfer halo and secure sliding gate",n.add(o);const{position:e,normal:A}=a.attributes;e.setUsage(Le),A.setUsage(Le);const F=e.array,R=A.array,j=F.slice(),g=R.slice();let i=null,s=0,u=0,U=0,d=!0;function w(p,z={}){var y;const L=i===null?0:Math.min(.12,Math.max(0,p-i));i=p;const N=z.authorized?1:0,G=U;U+=Math.max(-L*1.73,Math.min(L*1.73,N-U));const P=Math.min(1,Math.max(0,z.supply??1));u+=L*P*(z.chips?.364:.214),s+=L*P*(z.upload?3.3:.415);const f=(y=z.body)==null?void 0:y.p;if(!(!d&&f&&(f.x<21||f.z<10||f.z>46))&&!(!d&&!P&&U===G)){d=!1;for(let b=0;b<k.length;b++)ra(k[b],(u+b*.284)%1);for(let b=0;b<2;b++)T[b].makeTranslation(45.6,0,29+(b*2-1)*(.475+Te(0,1,U)*.979));t.makeRotationZ(s).setPosition(40.593,1.5,32.592);for(const{start:b,end:V,m:l}of h){const M=l.elements;for(let D=b;D<V;D+=3){const X=j[D],x=j[D+1],Z=j[D+2],ee=g[D],W=g[D+1],r=g[D+2];for(let C=0;C<3;C++)F[D+C]=X*M[C]+x*M[C+4]+Z*M[C+8]+M[C+12],R[D+C]=ee*M[C]+W*M[C+4]+r*M[C+8]}}e.needsUpdate=A.needsUpdate=!0}}return w(0),w}const me=Math.PI,He=(...n)=>new se(...n);function sa(n,m){const a=new Re({glslVersion:m.glslVersion,uniforms:m.uniforms,side:m.side,fragmentShader:m.fragmentShader});a.vertexShader=m.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const h=[];function k(P,f){h.push({g:f,mat:Mt[P],o:{},gain:1})}function T(P){const f=new ue(Ee({parts:h})[0][1],a);return P.add(f),h.length=0,f}const t=(P,f,y,b,V,l,M,D=0)=>k(P,new We(V,l,M).rotateX(D).translate(f,y,b)),o=(P,f,y,b,V,l,M,D=0)=>k(P,new It(1,18,10).scale(V,l,M).rotateX(D).translate(f,y,b));function e(P,f,y,b,V=10){const l=He(...y).sub(He(...f)),M=He(...f).lerp(He(...y),.5);k(P,new Qe(b,b,l.length(),V).applyQuaternion(new yn().setFromUnitVectors(He(0,1,0),l.normalize())).translate(...M.toArray()))}function A(P,f,y,b,V,l,M=me*2){k(P,new At(V,l,9,36,M).rotateY(me/2).translate(f,y,b))}const F=new ue(new pt(1.02,2.16).rotateX(-me/2),new Re({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function R(P){const f=new qe,y=new qe,b=new qe;f.name=P,y.name="frame",b.name="steer",n.add(f),f.add(y),y.add(b),b.position.z=-.59;const V=F.clone();return V.position.y=.012,f.add(V),{root:f,frame:y,steer:b}}function j(P,f){const y=T(P.frame),b=y.clone();P.steer.add(b),y.position.set(0,f,.59),b.position.set(0,f,0),y.name="back",b.name="front",P.back=y,P.front=b}function g(P){const f=P?"paint":"red",y=P?"led":"brass",b=R(sn[P][2]),{frame:V,steer:l}=b;A("rubber",0,0,0,.206,.054),A("metal",0,0,0,.154,.013);for(let M=0;M<36;M++){const D=M*me/18,X=Math.sin(D),x=Math.cos(D);t("black",0,x*.258,X*.258,.063,.006,.014,D),M%3===0&&e(P?"black":"metal",[0,0,0],[0,x*.154,X*.154],P?.012:.006,6)}e("ash",[-.032,0,0],[.032,0,0],.087,18),e("brass",[-.072,0,0],[.072,0,0],.034);for(const M of[-1,1])A(y,M*.034,0,0,.155,.004);j(b,.26);for(const M of[-1,1])e("black",[M*.075,.27,0],[M*.075,.69,.104],.029),e("metal",[M*.075,.29,0],[M*.075,.425,.034],.031),e("black",[M*.075,.57,.07],[M*.075,.998,.142],.023),e("metal",[0,1,.142],[M*.32,1.01,.166],.017),e("rubber",[M*.202,1.01,.166],[M*.33,1.01,.166],.026),e("metal",[M*.193,1.03,.154],[M*.292,1.18,.074],.008),o("black",M*.29,1.18,.06,.073,.047,.026),o("metal",M*.29,1.18,.074,.064,.039,.017),o("mustard",M*.125,.92,.06,.034,.026,.055);A(f,0,.26,0,.298,.062,me*.924),o(f,0,.69,.122,.172,.304,.081,.23),o("black",0,.981,.089,.145,.114,.112),o(P?"led":"bulb",0,.986,.007,.101,P?.036:.077,.05),t("metal",0,1.038,.17,.152,.071,.07,-.49),t("led",0,1.052,.199,.128,.042,.007,-.49);for(let M=0;M<6;M++)t("black",-.049+M*.019,1.052,.204,.008,.019,.005,-.49);T(l),t("black",0,.238,-.058,.394,.089,.653),t(f,0,.326,-.36,.28,.109,.31,.61),o(f,0,.509,.318,.227,.21,.478,-.074),o("black",0,.68,.295,.212,.091,.422,-.063),o("rubber",0,.703,.297,.199,.082,.411,-.064),o("alarm",0,.59,.751,.135,.046,.034),t("ivory",0,.449,.813,.162,.103,.015,-.24);for(let M=0;M<7;M++)t("black",-.066+.022*M,.448,.823,.012,.04,.008,-.24);for(const M of[-1,1]){e("metal",[M*.084,.26,.59],[M*.084,.32,.032],.032),e("metal",[M*.12,.26,.59],[M*.12,.627,.46],.021),e("rebar",[M*.18,.702,.584],[M*.18,.817,.856],.016);for(let D=0;D<8;D++)A("metal",M*.121,.338+D*.022,.57-D*.008,.026,.005),t("black",M*.213,.464,.209+D*.027,.009,.055,.013,-.4);e(y,[M*.219,.551,.115],[M*.219,.566,.451],.008),t("rubber",M*.192,.275,-.11,.088,.018,.267)}for(let M=0;M<5;M++)e("metal",[-.18,.759+M*.014,.76+M*.024],[.18,.759+M*.014,.76+M*.024],.009);if(P){t("midnight",0,.407,.043,.36,.24,.21);for(let M=0;M<4;M++)t("led",0,.421+M*.024,-.066,.096,.011,.007)}else{e("metal",[.148,.211,.185],[.148,.343,.807],.065,16),e("black",[.148,.343,.807],[.148,.352,.845],.044);for(let M=0;M<6;M++)t("metal",0,.317+.023*M,.06,.306,.013,.191)}return T(V),b}function i(){const P=R("Skyway · Xe đạp điện"),{frame:f,steer:y}=P;A("rubber",0,0,0,.294,.033),A("metal",0,0,0,.263,.012),e("midnight",[-.048,0,0],[.048,0,0],.074,20),e("metal",[-.079,0,0],[.079,0,0],.018);for(const l of[-1,1]){A("cream",l*.029,0,0,.28,.003),A("brass",l*.046,0,0,.064,.005);for(let M=0;M<12;M++){const D=(M*2+(l+1)/2)*me/12,X=D+(M%2?-.44:.44);e("metal",[l*.033,.067*Math.cos(X),.067*Math.sin(X)],[0,.26*Math.cos(D),.26*Math.sin(D)],.0022,4)}t("mustard",0,l*.218,0,.014,.023,.068)}j(P,.327);for(const l of[-1,1]){e("mustard",[l*.064,.327,0],[l*.054,.71,.055],.017),e("metal",[l*.054,.71,.055],[0,.755,.074],.016),e("black",[0,.795,.078],[l*.099,.778,.002],.009,6),e("metal",[0,.985,.119],[l*.218,1.023,.166],.014),e("rubber",[l*.206,1.023,.166],[l*.334,1.023,.166],.021),e("brass",[l*.33,1.023,.166],[l*.338,1.023,.166],.022),e("metal",[l*.186,1.023,.159],[l*.278,1.008,.111],.006);const M=new kn([[l*.195,1.018,.147],[l*.12,.972,.042],[l*.071,.823,.064],[l*.063,.454,.026]].map(D=>He(...D)));k("rubber",new Mn(M,9,.004,4)),e("rebar",[l*.064,.327,0],[l*.086,.741,-.122],.007,6);for(const D of[-.245,.002])e("black",[l*.151,.742,D],[l*.151,.95,D],.007,6)}e("black",[0,.713,.055],[0,.986,.119],.022),A("paint",0,.327,0,.344,.013,me),t("paint",0,.74,-.121,.313,.022,.257);for(const l of[.78,.83,.88,.945])for(const M of[-1,1])t("metal",M*.151,l,-.121,.008,.008,.25),t(l===.945?"mustard":"metal",0,l,-.121+M*.124,.31,.009,.009);for(let l=-3;l<=3;l++){t("metal",l*.04,.843,-.245,.004,.205,.004);for(const M of[-1,1])t("metal",M*.151,.843,-.121+.031*l,.004,.205,.004)}e("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),e("led",[0,.765,-.265],[0,.765,-.271],.038,16),t("black",0,1.015,.111,.118,.074,.033,-.64),t("glass",0,1.026,.125,.108,.065,.005,-.64);for(let l=0;l<5;l++)t(l===4?"ash":"led",l*.019-.038,1.028,.128,.013,.03,.004,-.64);T(y),A("paint",0,.327,.59,.344,.013,me);for(const l of[-1,1]){e("midnight",[l*.064,.327,.59],[l*.051,.306,0],.016),e("paint",[l*.065,.327,.59],[l*.035,.713,.126],.013),e("metal",[l*.026,.669,.101],[l*.086,.704,.328],.009),e("metal",[l*.065,.327,.59],[l*.086,.704,.76],.008),e("metal",[l*.086,.704,.76],[l*.086,.704,.311],.009),e("black",[l*.047,.702,.751],[l*.047,.67,.809],.009,6),t("navy",l*.132,.561,.62,.122,.262,.311,-.112),t("mustard",l*.132,.657,.61,.131,.085,.318,-.112),e("rubber",[l*.133,.686,.44],[l*.133,.686,.78],.027),e("mustard",[l*.133,.686,.774],[l*.133,.686,.784],.019),t("midnight",l*.132,.46,.624,.126,.05,.314,-.112),t("ivory",l*.132,.491,.786,.09,.024,.006,-.112);for(const M of[.515,.694])t("black",l*.2,.62,M,.012,.155,.024,-.112),t("brass",l*.207,.572,M+.005,.006,.03,.032)}for(let l=0;l<6;l++)t("metal",0,.702,.324+l*.088,.19,.012,.022);t("black",0,.67,.808,.177,.052,.034),t("alarm",0,.671,.828,.132,.027,.008),e("metal",[0,.306,0],[0,.863,.151],.02),e("paint",[0,.306,0],[0,.724,.113],.032),e("mustard",[0,.69,.104],[0,.731,.115],.034),o("black",0,.849,.158,.083,.032,.1),o("rubber",0,.873,.186,.091,.025,.099),o("rubber",0,.875,.074,.045,.022,.102,-.054),e("paint",[0,.306,0],[0,.728,-.52],.048,12),e("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),e("paint",[0,.697,-.533],[0,.869,-.494],.037),e("cream",[0,.743,-.523],[0,.785,-.513],.038),e("midnight",[0,.485,.051],[0,.821,-.505],.019),t("black",0,.559,-.224,.121,.087,.378,.682),t("navy",0,.573,-.213,.124,.069,.326,.682);for(const l of[-1,1]){t("metal",l*.063,.641,-.289,.008,.053,.022,.682);for(let M=0;M<4;M++)t("led",l*.064,.52+M*.012,-.15-M*.015,.005,.015,.009,.682)}A("black",.081,.327,.59,.043,.008);for(const l of[-1,1])e("rubber",[.081,.306+l*.097,0],[.081,.327+l*.043,.59],.005,6);T(f),A("black",.081,0,0,.097,.009);for(let l=0;l<5;l++){const M=l*me*.4;e("metal",[.081,0,0],[.081,.097*Math.cos(M),.097*Math.sin(M)],.009,6)}e("metal",[-.117,0,0],[.117,0,0],.027);for(const l of[-1,1])e("black",[l*.102,0,0],[l*.102,l*.167,0],.012),e("metal",[l*.102,l*.167,0],[l*.148,l*.167,0],.009);P.crank=T(f),P.crank.name="crank",P.crank.position.y=.306,t("rubber",0,0,0,.092,.024,.074),t("mustard",0,0,.038,.062,.012,.004);const b=T(P.crank),V=b.clone();return b.position.set(.148,.167,0),V.position.set(-.148,-.167,0),P.crank.add(V),P.pedals=[V,b],P}function s(P){const f=P.root.clone();f.name="Skyway · Xe máy điện",n.add(f);const y=f.getObjectByName("frame");t("midnight",0,.863,.701,.371,.159,.264),t("mustard",0,.944,.701,.382,.036,.275),t("rubber",0,.921,.702,.38,.012,.273),t("metal",0,.905,.845,.061,.047,.009),t("alarm",0,.828,.835,.254,.018,.005);for(const b of[-1,1]){t("cream",b*.191,.864,.701,.008,.027,.216),o("mustard",b*.2,.504,.328,.031,.096,.232,-.06);for(const V of[.267,.313])t("ivory",b*.231,.509,V,.004,.092,.022,.54);t("led",b*.231,.473,.41,.006,.013,.122)}return T(y),{root:f,frame:y,steer:f.getObjectByName("steer"),back:f.getObjectByName("back"),front:f.getObjectByName("front")}}function u(){t("black",0,-.091,0,1.17,.154,2.14),t("metal",0,-.012,0,1.2,.024,2.164);for(const f of[-1,1]){t("mustard",f*.554,-.041,0,.084,.09,2.18),t("mustard",0,-.041,f*1.052,1.024,.09,.076),t("rubber",f*.332,.002,0,.279,.004,1.968),t("black",f*.114,.002,0,.017,.004,1.955),t("metal",f*.489,-.121,0,.145,.133,2.032);for(const y of[-.82,0,.82])t("ember",f*.557,.006,y,.03,.005,.251),t("ember",f*.5975,-.046,y,.005,.021,.254);for(let y=-5;y<=5;y++)t("ash",f*.332,.005,y*.183,.235,.003,.021);for(const y of[-.929,.929])e("brass",[f*.558,.003,y],[f*.558,.008,y],.018,6)}const P=T(n);return P.name="Skyway · lift",P}function U(P,f){const{root:y,frame:b,steer:V,back:l,front:M,crank:D,pedals:X}=P;y.visible=!0,y.position.set(f.x,f.y,f.z),y.rotation.set(f.grade||0,f.yaw,0,"YXZ"),b.rotation.z=f.lean,V.rotation.y=f.bar,l.rotation.x=M.rotation.x=f.spin,D&&(D.rotation.x=f.crank,X[0].rotation.x=X[1].rotation.x=-f.crank)}const d=sn.map((P,f)=>g(f));function w(P,f){const y=P==="motorbike",b=P==="delivery",V=f?10:6,l=(r,C,I,S,c,v,E,B=0)=>k(r,new It(1,V,f?6:4).scale(c,v,E).rotateX(B).translate(C,I,S)),M=(r,C,I,S,c,v=me*2)=>k(r,new At(S,c,f?6:4,f?20:12,v).rotateY(me/2).translate(0,C,I)),D=r=>{if(M("rubber",.26,r,.206,.054),f){M("metal",.26,r,.15,.013);for(let C=0;C<6;C++){const I=C*me/3;e("metal",[0,.26,r],[0,.26+.15*Math.cos(I),r+.15*Math.sin(I)],.012,4)}}e("black",[-.06,.26,r],[.06,.26,r],f?.085:.161,V),f&&e("brass",[-.086,.26,r],[.086,.26,r],.03,8)};D(.59);const X=h.length;D(-.59);const x=h.length;M("paint",.26,-.59,.298,y?.021:.046,me);for(const r of[-1,1])e(y?"brass":"metal",[r*.079,.26,-.59],[r*.065,.94,-.45],.024,6),e("rubber",[0,.991,-.448],[r*.33,1.01,-.424],.022,6),f&&(e("metal",[r*.079,.26,-.59],[r*.074,.448,-.55],.03,6),e("metal",[r*.19,1.013,-.434],[r*.297,1.163,-.52],.008,4),l("black",r*.297,1.163,-.523,.066,.045,.021),l("metal",r*.297,1.163,-.509,.059,.036,.012),e("black",[r*.069,.921,-.485],[r*.154,.919,-.53],.013,4),l("ember",r*.155,.919,-.54,.029,.024,.036));if(y)e("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),e("midnight",[0,.94,-.425],[0,.94,-.612],.116,V),e("metal",[0,.94,-.611],[0,.94,-.641],.119,f?16:10),e("bulb",[0,.94,-.642],[0,.94,-.65],.093,f?16:10),f&&t("black",0,.94,-.651,.19,.01,.005);else if(l("paint",0,.684,-.472,.173,.312,.089,.243),l("paint",0,.956,-.517,.177,.104,.11),t("black",0,.944,-.602,.275,.095,.065),t("led",0,.95,-.638,.237,.048,.014),f){t("metal",0,.948,-.651,.024,.066,.014);for(const r of[-1,1])t("chalk",r*.066,.697,-.556,.028,.196,.012,.24)}const Z=h.length;l("rubber",0,.706,.311,.188,.079,.414,-.071),t("black",0,.633,.588,.319,.094,.29),t("alarm",0,.62,.748,.206,.052,.051);for(const r of[-1,1])e("metal",[r*.084,.26,.59],[r*.078,.326,.006],.032,6),e("black",[r*.092,.26,.59],[r*.118,.624,.408],.024,6),f&&(e("metal",[r*.094,.29,.575],[r*.109,.513,.463],.032,6),t("rubber",r*.198,.261,-.085,.095,.03,.137),l("ember",r*.144,.601,.719,.027,.022,.036));if(y){l("paint",0,.684,-.197,.162,.139,.266,-.211),l("paint",0,.554,.264,.154,.134,.291,-.092),t("black",0,.431,-.066,.22,.224,.27),e("metal",[.13,.211,.171],[.13,.383,.801],.065,V);for(const r of[-1,1])e("black",[r*.073,.315,-.196],[r*.063,.798,-.444],.023,6),e("black",[r*.117,.292,-.162],[r*.141,.651,.331],.021,6),f&&(e("metal",[r*.107,.358,-.117],[r*.197,.26,-.085],.016,5),e("chalk",[r*.152,.711,-.289],[r*.162,.693,-.191],.012,5),e("chalk",[r*.162,.693,-.191],[r*.14,.672,-.064],.012,5),e("metal",[r*.149,.677,.45],[r*.14,.788,.687],.011,5));if(f){e("metal",[0,.799,-.227],[0,.835,-.227],.041,10),e("black",[.13,.375,.779],[.13,.39,.817],.043,10),e("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),e("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let r=0;r<5;r++)t("metal",0,.384+.027*r,-.086,.272,.011,.249)}}else if(t("black",0,.238,-.058,.394,.083,.65),t("paint",0,.365,-.309,.265,.137,.345,.91),l("paint",0,.487,.278,.224,.207,.471,-.109),t("midnight",0,.41,.06,.339,.238,.202),f)for(const r of[-1,1]){e("chalk",[r*.218,.521,.19],[r*.225,.509,.313],.012,5);for(let C=0;C<4;C++)t("black",r*.22,.465,.263+C*.026,.009,.049,.009,-.47)}if(f){t("black",0,.552,.693,.111,.109,.031,-.21),t("ivory",0,.512,.721,.149,.096,.021,-.21);for(let r=-2;r<=2;r++)t("black",.023*r,.512,.731,.012,.039,.008,-.21)}if(b){t("metal",0,.823,.694,.43,.042,.341),t("paint",0,.994,.694,.457,.309,.352),t("black",0,1.144,.694,.464,.018,.364),t("chalk",0,1.162,.694,.469,.024,.366),t("chalk",0,1.038,.874,.452,.051,.009);for(const r of[-1,1])e("metal",[r*.135,.661,.674],[r*.17,.81,.77],.014,5),t("chalk",.23*r,1.038,.694,.009,.051,.356),t("alarm",.164*r,.927,.874,.074,.043,.011),f&&(t("black",.147*r,.996,.881,.019,.311,.008),t("metal",.147*r,1.078,.887,.04,.042,.009),t("rubber",.147*r,1.176,.694,.019,.009,.37))}const ee=Ee({parts:h})[0][1],W=ee.attributes.params;for(let r=0,C=0;r<h.length;r++){const{mat:I,g:S}=h[r],c=I===Mt.paint?-2:I===Mt.chalk?-3:-1,v=r<X?1:r<x?2:r<Z?3:0;for(let E=0;E<S.attributes.position.count;E++)W.setXY(C++,c,v)}return h.length=0,ee}function p(){const f=[Object.create(null),Object.create(null)],y=[],b=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5"].map(W=>new uo("#"+W)),V=new Re({glslVersion:m.glslVersion,uniforms:m.uniforms,side:m.side,vertexShader:`
    in vec4 tint,params,drive;
    out vec4 pigments,props;
    out vec3 wp,wn;
    void main(){
     vec3 p=position,n=normal;
     float joint=params.y;
     if(joint==1.||joint==2.){
      mat2 spin=mat2(drive.x,drive.y,-drive.y,drive.x);
      vec2 centre=vec2(.26,joint==1. ? .59 : -.59);
      p.yz=centre+spin*(p.yz-centre);n.yz=spin*n.yz;
     }
     if(joint>=2.){
      float s=drive.z,c=sqrt(max(0.,1.-s*s));
      mat2 bar=mat2(c,-s,s,c);
      vec2 pivot=vec2(0.,-.59);
      p.xz=pivot+bar*(p.xz-pivot);n.xz=bar*n.xz;
     }
     mat4 world=modelMatrix*instanceMatrix;
     wp=(world*vec4(p,1.)).xyz;wn=mat3(world)*n;
     pigments=tint;
     if(params.x< -2.5){
      float bright=dot(instanceColor,vec3(.22,.69,.09));
      pigments.rgb=bright>.47?vec3(.019,.042,.051):vec3(.98,.83,.57);
     }else if(params.x< -1.5)pigments.rgb=instanceColor;
     if(params.w==4.)pigments.rgb*=1.+drive.w*2.;
     props=vec4(-1.,-1.,params.zw);
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,fragmentShader:`#define main bodySurface
    ${m.fragmentShader}
    #undef main
    void main(){
     if(props.w<.5){bodySurface();return;}
     float facing=max(0.,dot(normalize(wn),normalize(cameraPosition-wp)));
     float intensity=props.w<2.5?3.+9.*facing*facing:props.w==4.?3.6:2.4;
     color=vec4(pigments.rgb*intensity,1.);
    }`});function l(W,r,C){const I=new bn(r,C,32);return I.name=W,I.count=0,I.visible=!1,I.instanceMatrix.setUsage(Le),I.frustumCulled=!1,n.add(I),I}const M=F.material.clone();M.vertexShader=M.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const D=l("Skyway · contacts",F.geometry,M);function X(W,r){const C=f[+r];if(C[W.kind])return C[W.kind];const I=W.kind+(r?".near":".far"),S=l("Skyway · "+I,w(W.kind,r),V),c=v=>new dt(new Float32Array(v*32),v).setUsage(Le);return S.geometry.setAttribute("drive",c(4)),S.instanceColor=c(3),y.push(S),C[W.kind]=S,S}const x=new Ne,Z=new xn(0,0,0,"YXZ");function ee(W){W.visible=W.count>0,W.visible&&(W.instanceMatrix.needsUpdate=!0,W.instanceColor&&(W.instanceColor.needsUpdate=!0,W.geometry.attributes.drive.needsUpdate=!0))}return W=>{D.count=0;for(const r of y)r.count=0;if(W){for(const r of W.traffic)if(r.visible){const C=(W.x-r.x)**2+(W.y-r.y)**2+(W.z-r.z)**2,I=X(r,C<169),S=I.count++;x.makeRotationFromEuler(Z.set(r.grade,r.yaw,r.lean)).setPosition(r.x,r.y,r.z),I.setMatrixAt(S,x),I.setColorAt(S,b[r.style]),I.geometry.attributes.drive.setXYZW(S,Math.cos(r.spin),Math.sin(r.spin),Math.sin(r.bar),Math.max(0,1-r.speed/3)),x.makeRotationFromEuler(Z.set(r.grade,r.yaw,0)).setPosition(r.x,r.y+.012,r.z),D.setMatrixAt(D.count++,x)}}ee(D);for(const r of y)ee(r)}}let z,L,N,G;return P=>{var b,V;const f=(b=P==null?void 0:P.bike)!=null&&b.sky?P.bike:null,y=(V=P==null?void 0:P.fleet)==null?void 0:V.bikes;if(y)for(let l=0;l<d.length;l++)y[l]===f?d[l].root.visible=!1:U(d[l],y[l]);z&&(z.root.visible=!1),L&&(L.root.visible=!1),N&&(N.visible=!1),f!=null&&f.traffic?(G??(G=p()))(f):G==null||G(null),f&&(U(f.pedal?z??(z=i()):L??(L=s(d[1])),f),f.lift&&(N??(N=u()),N.visible=!0,N.position.set(f.x,f.y,f.z),N.rotation.set(f.grade||0,f.yaw,0,"YXZ")))}}function ca(n,m){const a=[];function h(k,T,t,o,e,A=!1){const F=[],R=new se(k,T,t);function j(w,p="17242a",z=.36,L=0){w.rotateY(o),w.translate(k,T,t),F.push({g:w,mat:[L?10:z>.4?11:12,p,z,L],gain:1,o:{}})}const g=(w,p,z,L,N,G,P,f,y)=>j(new We(w,p,z).translate(L,N,G),P,f,y),i=A?.26:.3;e===4&&g(.17,1.02,.16,0,-.51,0,"657974",.71),g(i,.033,.19,0,.018,0),g(i-.025,.006,.17,0,.037,0,"95a8a6",.8),g(i*.63,.006,.002,0,.018,.096,"80fff9",0,3);for(let w=0;w<6;w++)g(.009,.008,.01,-i*.4+w*.022,.042,.07,w%2?"25222a":"d47b3a");const s=Eo(e),u=e===0?.154:e===5?.255:e===1?.19:.118;g(.025,u,.024,0,u/2,-.052,"b38957",.75),g(.085,.025,.085,0,u,-.026);for(const w of s.children){const p=w.geometry,z=w.material;z.name==="steel"&&p.attributes.position.count>27e3||(e===0&&p.rotateX(.5),e===5&&p.rotateZ(Math.PI),p.translate(0,u,0),j(p,z.color.getHexString(),z.metalness,z.emissiveIntensity>1?2:0),z.dispose())}if(A){const w=[[0,.051,.014],[-.1,.042,.114],[-.08,.018,.159],[.1,.018,.185],[.21,.016,.134],[.19,.06,.048],[.11,.116,.006]];j(new Mn(new kn(w.map(p=>new se(...p))),31,.006,7),"eb7731")}const[[,U]]=Ee({parts:F}),d=new ue(U,m);d.name="Display "+e,n.add(d),a.push([d,R])}return h(24.365,.775,6.47,.28,0,!0),h(26.981,1.287,21.144,-Math.PI/2,5),h(26.971,1.287,22.74,-Math.PI/2,1),h(41.305,1.023,30.942,Math.PI,4),h(24.887,1.105,41.075,Math.PI,3),k=>{for(const[T,t]of a)T.visible=t.distanceToSquared(k)<83}}const fn=`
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
`;function An(n){return n.minFilter=n.magFilter=Vt,n.generateMipmaps=!1,n.needsUpdate=!0,{value:n}}const la="./";async function Ze(n,m="auto"){const a=await fetch(la+n,{priority:m});if(!a.ok)throw Error(n+" HTTP "+a.status);return a}function Bt(n){if(n.version!==1||!Number.isInteger(n.size)||n.size<1||n.grid.length!==3||!n.grid.every(m=>Number.isInteger(m)&&m>0)||!(n.step>0))throw Error("Wrong GI format")}async function Rt(n){const m=await(await Ze(n+"bake.json")).json();Bt(m);const[a,h,k]=await Promise.all(["lit","shed","sh"].map(async T=>new Uint8Array(await(await Ze(n+T+".bin")).arrayBuffer())));return{meta:m,lit:a,off:h,volume:k}}async function fa(n,m){if(!globalThis.DecompressionStream)return Rt(n);try{const h=(await Ze("fast/"+m+".pack")).body.pipeThrough(new DecompressionStream("gzip")),k=new Uint8Array(await new Response(h).arrayBuffer()),T=k.indexOf(10);if(T<1||T>4096)throw Error("Missing bake header");const t=JSON.parse(new TextDecoder().decode(k.subarray(0,T)));Bt(t);const o=T+1,e=t.size*t.size*4;if(k.length!==o+e*2+t.grid.reduce((A,F)=>A*F,24))throw Error("Invalid bake length");return{meta:t,lit:k.subarray(o,o+e),off:k.subarray(o+e,o+e*2),volume:k.subarray(o+e*2)}}catch(a){return console.warn("Retrying from original lightmaps.",a.message),Rt(n)}}function In(n,m){const[a,h,k]=n.grid;if(m.length!==a*h*k*24)throw Error("Wrong probe count");const T=a*h*4,t=new Uint8Array(T),o=new Uint8Array(k*6),e=A=>A%6*k+Math.floor(A/6);for(let A=0;A<o.length;A++){if(o[A]||e(A)===A)continue;t.set(m.subarray(A*T,(A+1)*T));let F=A;for(;;){const R=e(F);if(o[F]=1,R===A)break;m.copyWithin(F*T,R*T,(R+1)*T),F=R}m.set(t,F*T)}return An(new po(m,a,h*6,k))}function ua({meta:n,lit:m,off:a,volume:h}){const{size:k}=n;if(m.length!==k*k*4||a.length!==m.length)throw Error("Wrong lightmap size");const T=t=>An(new zn(t,k,k,mo,Pn));return{fcLightmapLit:T(m),fcLightmapShed:T(a),fcProbeVolume:In(n,h),fcProbeOrigin:{value:new se(...n.origin)},fcProbeSize:{value:new se(...n.grid)},fcProbeStep:{value:n.step}}}function da(){let m=(h=>h.replace(/fc[A-Z]\w*/g,k=>"d"+k).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(fn)+fn.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const a={};for(const h of["","d"])for(const k of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])a[h+"fc"+k]={value:null};return{glsl:m,uniforms:a}}async function Un(n=!1,m=()=>{}){const a=await Promise.all(["day","night"].map(async(T,t)=>{const o=t?"gi/night/":"gi/",e=await(n?Rt(o):fa(o,T)),A=ua(e);return m(T),{path:o,meta:e.meta,uniforms:A}})),h={...a[0].uniforms,...Object.fromEntries(Object.entries(a[1].uniforms).map(([T,t])=>["d"+T,t]))};async function k(T){const t=a[T],o=t.meta;if(n||o.step<=.625)return;const e=await(await Ze(t.path+"bake.json","low")).json();if(Bt(e),e.step>=o.step||e.origin.join()!==o.origin.join()||e.grid.some((j,g)=>(j-1)*e.step!==(o.grid[g]-1)*o.step))return;const A=await(await Ze(t.path+"sh.bin","low")).arrayBuffer(),F=In(e,new Uint8Array(A));return{prefix:T?"d":"",t:F.value,meta:e}}return{uniforms:h,meta:a[0].meta,refine:k}}function Lt(n,m,a){const h=new vo(n,m,m,a);return h.wrapS=h.wrapT=ho,h.magFilter=Vt,h.minFilter=Sn,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,{value:h}}function pa(n,m,a,h,k,T,t,o){const e=h-1,A=h*4,F=k*h/(510*T);let R=t*A;for(let j=t;j<o;j++){const g=j*A,i=(j-1&e)*A,s=(j+1&e)*A;for(let u=0;u<h;u++){const U=u*4+1,d=g+U,w=n[d];m[R++]=2*n[d-1]-w,m[R++]=2*n[d+1]-w,m[R++]=w;const p=(n[g+(u-1&e)*4+1]-n[g+(u+1&e)*4+1])*F,z=(n[i+U]-n[s+U])*F,L=127.5/Math.sqrt(1+p*p+z*z);a[R]=128+p*L,m[R++]=Math.trunc(128+z*L)}}}async function Cn(n){if(typeof createImageBitmap!="function")return n;const m=await fetch(n);if(!m.ok)throw Error("Unable to load "+n);return m.blob()}async function Rn(n){if(typeof n!="string")return createImageBitmap(n);const m=new Image;return m.src=n,await m.decode(),m}function Ln(n){n.close?n.close():n.removeAttribute("src")}async function Et(n=()=>{}){const m=document.createElement("canvas");try{const k=["alb","nrm","arh"],T=await Promise.all(k.map(A=>Cn("./fast/"+A+".webp"))),t=new Uint8Array(13*512*512*4),o=new Uint8Array(t.length);m.width=m.height=512;const e=m.getContext("2d",{willReadFrequently:!0});for(const[A,F]of k.entries()){const R=await Rn(T[A]);try{if(R.width!==2048||R.height!==2048)throw Error("Material sheet size");for(let j=0;j<13;j++){e.drawImage(R,j%4*512,(j>>2)*512,512,512,0,0,512,512);const g=e.getImageData(0,0,512,512).data,i=j*512*512*4;if(A===1)for(let s=0;s<g.length;s+=4)t[i+s+3]=g[s],o[i+s+3]=g[s+1];else ma(A===0?t:o,g,i)}}finally{Ln(R)}n(F)}return{albedo:Lt(t,512,13),packedMap:Lt(o,512,13)}}catch(a){console.warn("Retrying with separate materials.",a.message);const h=await Ft(512);for(const k of["alb","nrm","arh"])n(k);return h}finally{m.width=m.height=0}}function ma(n,m,a){for(let h=0;h<m.length;h+=4)n[a+h]=m[h],n[a+h+1]=m[h+1],n[a+h+2]=m[h+2]}const un=n=>new Uint8Array(n.buffer,n.byteOffset,n.byteLength);async function Ft(n,m,a){const h=await(await fetch("./textures/sets.json")).json(),k=!!(m&&(a!=null&&a.copyTextureToTexture)),T=document.createElement("canvas");T.width=T.height=n;const t=T.getContext("2d",{willReadFrequently:!0});async function o(s){const u=await Rn(await Cn(s));try{if(n===2048&&(u.width!==n||u.height!==n))throw Error("Invalid Ultra resolution: "+s);return t.drawImage(u,0,0,n,n),t.getImageData(0,0,n,n).data}finally{Ln(u)}}const e=k?new zn(null,n,n):null,A=new se,F=h.length,R=n*n*4,j=()=>Lt(k?null:new Uint8Array(R*F),n,F),g={packedMap:j(),albedo:j()};async function i(s,u,U){if(!k){s.image.data.set(u,U*R);return}await m(),e.image.data=un(u),s.generateMipmaps=U===F-1,a.copyTextureToTexture(e,s,null,A.set(0,0,U)),e.image.data=null}try{if(k)for(const{value:U}of Object.values(g))U.source.dataReady=!1,await m(U);const s=n===2048,u=s?new Uint8ClampedArray(R):null;for(const[U,[d,,,w,p]]of h.entries()){const z=(s?"./hi/":"./textures/")+d+"-",L=s?["alb","relief"]:["alb","arh","nrm"],N=await Promise.allSettled(L.map(y=>o(z+y+".webp"))),G=N.find(y=>y.status==="rejected");if(G)throw G.reason;const P=un(N[0].value),f=N[1].value;if(s){let y=performance.now();for(let b=0;b<n;b+=128)pa(f,u,P,n,w,p,b,b+128),k&&performance.now()-y>5&&(await m(),y=performance.now())}else{const y=N[2].value;for(let b=0;b<R;b+=4)P[b+3]=y[b],f[b+3]=y[b+1]}await i(g.packedMap.value,s?u:f,U),await i(g.albedo.value,P,U)}if(m&&!k)for(const{value:U}of Object.values(g))await m(U);return g}catch(s){for(const{value:u}of Object.values(g))u.dispose();throw s}finally{e&&(e.image.data=null,e.dispose()),T.width=T.height=0}}const St=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
  power=source.w<0.?vec3(4.5,16.,19.):vec3(52.,29.,12.);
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
`,dn=`const float INV_PI=.318309886;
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
`,pn=`in vec4 tint,params;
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
`,mn=`in vec4 pigments,props; in vec3 wp,wn;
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
`,va=`in vec2 vUv;out vec4 color;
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
`,ha=`in vec2 vUv;out vec4 color;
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
`,q=n=>({value:n}),Se=(...n)=>new se(...n),Xe=(n=1,m=1,a=!1,h=!1)=>new Ut(n,m,{depthBuffer:a,depthTexture:a?new Tn(n,m,Nn):null,type:xo,generateMipmaps:h,minFilter:h?Sn:Vt}),ga="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",he=(n,m,a=ga,h={})=>new Re({glslVersion:hn,vertexShader:a,fragmentShader:m,uniforms:n,depthWrite:!1,depthTest:!1,...h});function wa(n,m){return Promise.all([Un(n.capture,m),n.capture?Ft([512,1024,2048][n.tier]):Et(m)]).catch(a=>({error:a}))}async function Aa(n,m,a,h=wa(a),k=()=>{},T=async()=>{}){const t=new co({canvas:n,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!t.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const o=new nn(64,1,.039,155),e=new it,A=new it,F=new on(-1,1,1,-1,0,1),R=new on(-22.7,22.7,17.025,-17.025,.1,83),j={format:bo,type:wo};function g(){if(a.capture)return!1;const O=t.getContext(),H=new Ut(4,4,{...j,depthBuffer:!1});try{return t.setRenderTarget(H),O.checkFramebufferStatus(O.FRAMEBUFFER)===O.FRAMEBUFFER_COMPLETE}finally{t.setRenderTarget(null),H.dispose()}}const i=g();function s(O,H){const _=Xe(1,1,O,H);return i&&Object.assign(_.texture,j),_}const u=s(!0,!1),U=s(!0,!0),d=new Ut(1,1,{format:go,type:Pn,depthTexture:new Tn(1,1,Nn)}),w=Xe(),p=s(!1,!0),z=Xe(64,64,!1,!0);let L=Xe(),N=Xe(),G=new Ne,P=!0,f=0,y=!0;const b=da(),V={albedo:q(null),packedMap:q(null)};let l=Se(...Io).normalize(),M=new Ne,D=new Ne,X=new Ne;const x={roadLight:q(null),feed:q(new kt(1,1)),cupSwing:q(0),...b.uniforms,...V,rain:q(0),shower:q(0),rotor:q(0),night:q(0),supply:q(1),time:q(0),shed:q(0),heat:q(0),wet:q(.78),flicker:q(1),quality:q(a.tier),lamp:q(0),fog:q(1),eye:q(o.position),front:q(Se()),sun:q(l),sunlight:q(Se(10.6,7.27,4.02)),shadow:q(d.depthTexture),lightMatrix:q(M),lampBounds:q(null),practical:q([]),power:q([]),lights:q(0),splash:q(0),mirror:q(null),reflectOn:q(0),reflectedView:q(X),clipInv:q(D),size:q(new kt),zBuffer:q(u.depthTexture),src:q(u.texture),vol:q(w.texture),meter:q(null),bloom:q(p.texture),ev:q(0),previous:q(G),t:q(0),speed:q(0),shutterMix:q(0),focus:q(6),edge:q(1),roll:q(0),hdr:q(0),flare:q(0),sunUV:q(new kt)},Z=St+`
`+b.glsl+`
`,ee=he(x,Z+dn+mn,pn,{depthWrite:!0,depthTest:!0,side:lt}),W=he(x,`#define SHARD
`+Z+dn+mn,pn,{transparent:!0,side:lt,depthTest:!0,forceSinglePass:!0}),r=new ue(new It(128,32,16),he(x,`in vec3 ray;uniform float night;uniform vec3 sun,sunlight;out vec4 color;void main(){
 vec3 v=normalize(ray);float c=dot(v,sun);float horizon=exp(-6.*abs(v.y));
 vec3 sky=mix(vec3(.57,1.12,1.93),vec3(3.95,3.03,2.17),horizon);
 // Same source extinction as the surfaces, haze and flare.
 vec3 disk=sunlight*(.15/(1.014-c)+63.*smoothstep(.999982,.999992,c))/10.6;
 color=vec4(mix(sky,vec3(.013,.022,.062)*(1.+horizon),night)+disk,1.);}`,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:yo,depthTest:!0}));r.renderOrder=4,e.add(r);let C=194;const I=()=>(C=Math.imul(1664525,C)+1013904223>>>0)/4294967296,S=new Tt,c=[];for(let O=0;O<5900;O++)c.push(I()*21-7.8,I()*8,I()*29-14.5);S.setAttribute("position",new Nt(c,3));const v=new wn(S,he(x,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",St.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:jt}));e.add(v);const E=he({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:lt,colorWrite:!1}),B=he(x,Z+va),K=new ue(new pt(2,2),B);K.frustumCulled=!1,A.add(K);function de(O,H){K.material=O,t.setRenderTarget(H),t.render(A,F)}const ye=he({src:x.src},`in vec2 vUv; uniform sampler2D src;out vec4 outC;
 void main(){vec3 x=min(texture(src,vUv).rgb,vec3(8.));outC=vec4(max(x-.825,0.),1.);}`),ve=he({src:x.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),ke=he({avg:q(z.texture),old:q(null),dt:q(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),Gt=he(x,St+ha),pe=new nn,mt=new an(Se(0,1,0),-.009),En=x.size.value,Dt=new it;for(const O of[ee,W,B,ye,ve,ke,E])Dt.add(new ue(K.geometry,O));const Ht=new it;Ht.add(new ue(K.geometry,Gt)),t.setRenderTarget(u);const On=t.compileAsync(Dt,F);t.setRenderTarget(null);const Vn=t.compileAsync(Ht,F),ce=typeof m=="function"?await m():m,qt=Vo(ce.events);x.roadLight.value=qt.data;const vt=Fo(e,x,ce.events),$e=Do(ce);x.practical.value=$e.positions,x.power.value=$e.power,x.lampBounds.value=$e.bounds,x.lights.value=ce.lights.length;const Bn=Jo(e,ee),Fn=na(e,ee),Gn=ia(e,ee);function Wt(O){for(const H of[O.index,...Object.values(O.attributes)])H.onUpload(function(){this.array=null})}function Je(O){var H;return!a.capture&&((H=O==null?void 0:O.image)!=null&&H.data)&&(O.onUpdate=_=>{_.image.data=null}),O}const Oe=[];for(let[O,H]of ce.draws??Ee(ce)){ce.draws&&Wt(H);let _=new ue(H,O==="glass"?W:ee);_.name=O,_.frustumCulled=!!ce.draws,_.renderOrder=O==="glass"?2:O==="out"?1:0,e.add(_),Oe.push(_)}ce.parts.length=0,k("mesh"),await T();const ht=Zo(e,x,he,I);let ge,Ue=null;async function Dn(O){let H=performance.now();Ue=new qe,e.add(Ue),ge=Ko(O,a);for(let[_,te,ne,ae,le=0,re=0,at=0]of ce.labels){performance.now()-H>25&&(await T(),H=performance.now());const rt=he({...x,luminous:q(/^(skyway-|nine-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(_)?2.2:0),print:q(null)},Z+`uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;out vec4 c;
   void main(){
    vec4 p=texture(print,tc); if(p.a<.025)discard;
    vec3 N=normalize(wn);vec3 l=probeGI(wp,N,shed)+.3183*sunlight*sunVisibility(wp,N)*max(0.,dot(N,sun));
    float beam=smoothstep(.824,.989,dot(front,normalize(wp-eye)));l+=lamp*beam*vec3(10.,11.,12.)/(.28+dot(wp-eye,wp-eye));
    l+=vec3(.16,.156,.141)/(1.+.23*distance(wp,eye));
    c=vec4(pow(p.rgb,vec3(2.2))*(l+luminous*feeder(wp)*(1.-.32*shed)),p.a);
   }`,"out vec3 wp,wn;out vec2 tc;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let Ae=new ue(new pt(ne,ae),rt);Ae.position.set(...te),Ae.rotation.set(at,le,re),Ae.renderOrder=1,Ue.add(Ae),ge.bind(Ae,_,te[1]>3.2)}k("print"),await _t()}let Hn;function _t(){return Hn??(Hn=qn())}async function qn(){const O=await h;if(h=null,O.error)throw O.error;const[H,_]=O;Yt(H,_),await so,k("gpu"),await T()}function Yt(O,H){for(const[_,te]of Object.entries({...O.uniforms,...H}))x[_].value=Je(te.value);b.refine=O.refine,b.meta=O.meta}let je=0,Ve=a.capture?a.tier:0,et=!1,tt=0,Be=!1;const gt=new Set;function Wn(O){if(a.capture||!b.refine||gt.has(O))return;gt.add(O);const H=Pe;b.refine(O).then(_=>{if(!_||H!==Pe)return;const{prefix:te,t:ne,meta:ae}=_,le=x[te+"fcProbeVolume"];le.value.dispose(),le.value=Je(ne),x[te+"fcProbeSize"].value.set(...ae.grid),x[te+"fcProbeStep"].value=ae.step}).catch(_=>{console.warn("Using compact lighting.",_.message)})}function _n(){a.capture||!a.body||(a.tier&&Wn(a.night>=.5?1:0),Ve!==a.tier&&!Be&&wt(a.tier).catch(O=>{O.name!=="AbortError"&&(console.warn("Keeping current materials.",O.message),a.tier=Ve,Fe())}))}async function wt(O,H=!1){const _=++je;Be=!0;try{await Yn(O,_,Pe,H)}finally{_===je&&(Be=!1)}}async function Yn(O,H,_,te){if(Ge)throw Error("Restoring graphics");if(O===Ve){!te&&a.tier!==O&&(a.tier=O,Fe());return}const ne=()=>{if(_!==Pe||H!==je)throw new DOMException("Detail selection changed","AbortError")},ae=async re=>{ne(),re&&t.initTexture(Je(re)),await T(),ne()},le=O===0?await Et():await Ft([512,1024,2048][O],ae,t);if(_!==Pe||H!==je){Object.values(le).forEach(re=>re.value.dispose());return}for(const re of Object.keys(le))x[re].value.dispose(),x[re].value=Je(le[re].value);Ve=O,!te&&a.tier!==O&&(a.tier=O,Fe())}const Xt=Go(),Xn=Ao();let nt=1,ot=!1;function Fe(O=!1){O!==!0&&(Xt.reset(),nt=1);const H=Math.max(1,n.clientWidth),_=Math.max(1,n.clientHeight),[te,ne]=No(H,_,devicePixelRatio,a.tier,nt,a.capture,a.adaptive);En.set(te,ne),o.aspect=H/_,o.fov=ko.radToDeg(2*Math.atan(1.196/Math.max(1.12,o.aspect))),o.updateProjectionMatrix(),(n.width!==te||n.height!==ne)&&t.setSize(te,ne,!1),u.setSize(te,ne);const ae=[.33,.485,.705][a.tier],le=a.capture?ae:[.32,.43,.54][a.tier];U.setSize(Math.ceil(te*ae),Math.ceil(ne*ae)),w.setSize(Math.ceil(te*le),Math.ceil(ne*le)),p.setSize(Math.ceil(te/3),Math.ceil(ne/3));const re=a.capture?4096:[2048,3072,4096][a.tier];d.setSize(re,re*.75),O?x.reflectOn.value=0:(y=!0,P=!0)}const Kn=ca(e,ee);ea(e,x);const Kt=Oo(e,x,Z,!!ce.draws&&!a.capture),bt=e.getObjectByName("Shift workers"),Zn=sa(bt,ee);function Qn(){bt.visible=ht.group.visible=!1;const O=ot?Se(-45,6,36):Se(7,4,0);R.position.copy(O).addScaledVector(l,40),R.lookAt(O),R.updateMatrixWorld(),M.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),vt.visible=v.visible=r.visible=!1,Ue&&(Ue.visible=!1),e.overrideMaterial=E,Oe.forEach(H=>H.visible=H.name!=="glass"),t.setRenderTarget(d),t.render(e,R),e.overrideMaterial=null,Oe.forEach(H=>H.visible=!0),vt.visible=v.visible=r.visible=!0,Ue&&(Ue.visible=!0),y=!1,ht.group.visible=!0}const xt=new rn,$n=new rn,Jn=new Ne,eo=Se();function Zt(O,H){const _=H?$n.setFromProjectionMatrix(X):xt;vt.visible=!H&&O.position.y>5.5;for(const te of Oe){const ne=te.geometry.boundingBox;te.visible=!(H&&(te.name==="glass"||te.name==="detail"))&&!(te.name==="detail"&&ne&&O.position.y>16&&ne.max.y<5)&&(!ce.draws||!ne||(ne.max.x>-30||O.position.x<-17||ne.min.z<26||O.position.y>7)&&_.intersectsBox(ne))}}const yt=Se(),to=Se(),no=new an,ze=new ut,Qt=new ut;function oo(){pe.copy(o),pe.position.y=-2*mt.constant-o.position.y,o.getWorldDirection(yt),yt.y*=-1,pe.up.set(0,1,0).applyQuaternion(o.quaternion),pe.up.y*=-1,pe.lookAt(to.copy(pe.position).add(yt)),pe.updateMatrixWorld();const O=no.copy(mt).applyMatrix4(pe.matrixWorldInverse);ze.set(O.normal.x,O.normal.y,O.normal.z,O.constant);const H=pe.projectionMatrix.elements;Qt.set((Math.sign(ze.x)+H[8])/H[0],(Math.sign(ze.y)+H[9])/H[5],-1,(1+H[10])/H[14]),ze.multiplyScalar(2/ze.dot(Qt)),H[2]=ze.x,H[6]=ze.y,H[10]=ze.z+1,H[14]=ze.w,X.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),x.mirror.value=null,x.reflectOn.value=0,v.visible=!1,Zt(pe,!0),t.setRenderTarget(U),t.render(e,pe),v.visible=!0,x.mirror.value=U.texture,x.reflectOn.value=1}let Pe=0,Ge=!1;ce.draws&&(n.addEventListener("webglcontextlost",O=>{O.preventDefault(),Pe++,Ge=!0,je++,Be=!1,clearTimeout(tt)}),n.addEventListener("webglcontextrestored",async()=>{const O=Pe;try{const[H,_,te]=await Promise.all([Uo(T,203909,!0),Un(!1),Et()]);if(O!==Pe)return;H.draws.forEach(([,ne],ae)=>{Wt(ne),Oe[ae].geometry=ne}),Kt.restore(),ce.draws=H.draws,Yt(_,te),Ve=je=0,gt.clear(),P=y=!0,Ge=!1}catch(H){if(O!==Pe)return;console.error("Graphics recovery failed",H);const _=document.getElementById("fail");_&&(_.hidden=!1,_.textContent="Graphics unavailable. Reload to reconnect.")}}));function ao(){if(!Ge){et=!0,je++,Be=!1,clearTimeout(tt),Ve>0&&(tt=setTimeout(()=>{et&&!Ge&&wt(0,!0).catch(O=>{O.name!=="AbortError"&&console.warn("Could not park materials.",O.message)})},3e3)),x.mirror.value=null,x.reflectOn.value=0,ge==null||ge.trim(!0);for(const O of[u,U,d,w,p,z,L,N])O.dispose();P=y=!0}}function ro(O,H,_){var $t,Jt,en,tn;if(Ge)return;et&&(et=!1,clearTimeout(tt),je++,Be=!1),f>=3&&_n();const te=Xt.step(a.pacingDt??H,!a.capture&&!!a.adaptive);te!==nt&&(nt=te,Fe(!0));const ne=o.position.x<(ot?-22:-24)&&o.position.z>23;ne!==ot&&(ot=ne,y=!0);const ae=x.feed.value,le=P?1:1-Math.exp(-H*9);ae.x+=(((($t=_.served)==null?void 0:$t.B)===!1?.035:1)-ae.x)*le,ae.y+=((((Jt=_.served)==null?void 0:Jt.C)===!1?.025:1)-ae.y)*le,$e.update(o.position,_,H,P),qt.update((en=a.body)==null?void 0:en.bike),Kn(o.position),o.updateMatrixWorld(),o.getWorldDirection(x.front.value),D.multiplyMatrices(o.matrixWorld,o.projectionMatrixInverse),P&&G.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),x.night.value=a.night??0,x.supply.value=a.supply??1,ge==null||ge.begin(f,O,{state:_,copies:a.copies,licensed:a.licensed,posted:a.posted,cargo:a.cargo,lease:a.lease,exportMW:a.exportMW,arrayMW:a.arrayMW,punk:a.punk,net:a.net,rack:x.supply.value,night:x.night.value,fab:a.fab||{},supply:x.supply.value}),x.rain.value=a.rain||0,x.shower.value=+!!a.shower,ht.update(),x.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-x.night.value)*(1-.83*(a.cloud||0))),x.rotor.value=Xn.step(x.supply.value,H),x.shutterMix.value=P?0:jo(H),x.time.value=x.t.value=O,x.heat.value=Math.max(0,(_.temp-90)/60),x.shed.value+=((a.dark??_.dark)-x.shed.value)*(P?1:1-Math.exp(-H*2.4)),x.flicker.value=.981+.017*Math.sin(47*O)-.25*Math.pow(.5+.5*Math.sin(16.32*O),23)*x.shed.value,x.lamp.value=a.lamp&&!o.userData.monitor?1:0,x.wet.value=Math.min(1,a.wet*(1-.985*(a.summer||0))+x.rain.value),x.ev.value=a.ev+(o.userData.monitorEV||0)+.17*(a.summer||0),x.fog.value=a.fog+.71*x.rain.value,x.quality.value=a.tier,x.speed.value=a.motion??.5,x.focus.value=a.focus||6,x.edge.value=a.lens?1:0,x.splash.value=Math.max(0,1-Math.abs(O%23-8)*.5);const re=a.sunset||0;Math.abs(l.y-(.41-re*.115)/Math.hypot(.84,.41-re*.115,.32))>.0018&&(l.set(-.84,.41-re*.115,-.32).normalize(),y=!0),Fn(O),Gn(O,a),Bn((tn=a.body)==null?void 0:tn.doors)&&(y=!0),y&&Qn(),bt.visible=!0,Zn(a.body),xt.setFromProjectionMatrix(Jn.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));const at=a.reflect&&x.wet.value>.015&&o.position.y>=0&&o.position.y<5.6&&!(o.position.z>15&&o.position.y>3.2),rt=at&&(P||!x.reflectOn.value||f%jn(a.tier)===0);Kt(a.body??null,!!a.third||!!o.userData.monitor,O,x.night.value,a.capture?null:xt.planes,rt?-mt.constant:null);const Ae=eo.copy(o.position).addScaledVector(l,50).project(o);x.sunUV.value.set(.5+.5*Ae.x,.5+.5*Ae.y),x.flare.value=o.position.x<7.8&&x.front.value.dot(l)>.48?.087*x.sunlight.value.x/10.6:0,!a.reflect&&x.mirror.value&&(x.mirror.value=null,x.reflectOn.value=0,U.dispose()),rt?oo():at||(x.reflectOn.value=0),Zt(o,!1),t.setRenderTarget(u),t.render(e,o),de(B,w),de(ye,p),de(ve,z),ke.uniforms.old.value=L.texture,ke.uniforms.dt.value=P?12:H,de(ke,N),x.meter.value=N.texture,[N,L]=[L,N],de(Gt,null),ge==null||ge.trim(),G.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),P=!1,f++}Fe(),t.setRenderTarget(u);const io=t.compileAsync(e,o);t.setRenderTarget(null);const so=Promise.all([io,On,Vn]);return a.capture&&await _t(),await T(),{cam:o,renderer:t,render:ro,resize:Fe,quality:wt,park:ao,get gi(){return b.meta},addDecals:Dn,uniforms:x,resetMeter(){P=!0},triangles:Oe.reduce((O,H)=>O+H.geometry.index.count/3,0)}}export{Aa as engine,wa as preload};
