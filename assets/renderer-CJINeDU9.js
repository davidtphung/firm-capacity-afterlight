import{W as ho}from"./webgl-BrpqNluR.js";import{a as Pt,c7 as Nn,bC as nt,c8 as tt,ak as De,bO as Qt,an as we,c9 as In,S as go,V as he,ca as _e,al as lt,cb as St,cc as Un,bs as Wt,cd as bo,ce as Ie,cf as $t,cg as ut,av as jt,D as ct,ch as Jt,M as Ne,bE as en,ci as Cn,cj as qt,ck as Rn,C as mn,cl as Ln,cm as Vn,cn as Mt,co as wo,cp as vn,am as xo,cq as yo,b_ as ko,cr as En,i as Mo,U as On,a3 as tn,bw as zo,a1 as Po,L as Bn,P as hn,cs as xt,bJ as gn,b as _t,n as Fn,aE as So,m as Gn,g as Ot,af as bn,F as wn,ax as jo,aD as To,H as Ao,B as No,c6 as Io}from"./geometry-C95D_4gQ.js";import{l as Uo,c as Co,f as Ro,p as Lo,t as Vo,a as Bt,b as Eo,d as Oo,e as Bo,s as xn,g as Fo,h as yn,i as kn,v as Go,j as Do,r as Ho}from"./index-B4UCWO-V.js";import{batches as ot,recipes as Ft,SUN as Wo,generateStaged as qo}from"./build-DI719Mjg.js";import{t as _o,c as Yo}from"./club-BcAz8V1a.js";import{r as Mn,a as Xo}from"./rail-COzuhD88.js";import{equipment as Zo}from"./wearables-DY2LDRyx.js";import{h as Ko}from"./humans-DxRTmf0F.js";import"./reserve-BVbSiL5L.js";import"./BufferGeometryUtils-B1Hq5wX3.js";import"./library-DCmCuqvv.js";function Qo(n){const p=n.filter(e=>e[0]==="skyLamp").map(([,e,k,D,I])=>new Pt(e,k,D,I)),o=Array.from({length:10},()=>new Pt),d=new Float32Array(o.length),{sin:v,cos:w}=Math;function t(e,k,D,I,y,b,r){if(r>=d[k-1])return;let s=k-1;for(;s>e&&r<d[s-1];)o[s].copy(o[s-1]),d[s]=d[s-1],s--;d[s]=r,o[s].set(D,I,y,b)}function a(e){if(!(e!=null&&e.sky)||e.y<10){if(o[0].w!==0)for(const y of o)y.set(0,0,0,0);return}d.fill(1/0);const k=-v(e.yaw),D=-w(e.yaw);for(const y of p){const b=y.x-e.x-4*k,r=y.z-e.z-4*D;t(0,4,y.x,y.y,y.z,y.w,b*b+r*r)}const I=e.pedal?.86:.59;o[4].set(e.x+k*I,e.y+(e.pedal?.765:.986),e.z+D*I,10+e.yaw+e.bar),d[4]=0;for(const y of e.traffic){if(!y.visible)continue;const b=y.x-e.x,r=y.z-e.z,s=b*k+r*D;if(s<-6)continue;const f=y.yaw+y.bar;t(5,10,y.x-.645*v(f),y.y+.94,y.z-.645*w(f),(y.electric?10:-10)+f,b*b+r*r+Math.max(0,-s)*16)}for(let y=0;y<o.length;y++)d[y]===1/0&&o[y].set(0,0,0,0)}return{data:o,update:a}}function $o(){if(typeof document>"u")return null;const n=document.createElement("canvas");n.width=512,n.height=1536;const p=n.getContext("2d"),o=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[v,w]of o.entries())p.save(),p.translate(0,v*128),p.fillStyle=["#320f10","#042025","#041824","#211010"][v%4],p.fillRect(0,0,512,128),p.strokeStyle=p.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][v%4],p.lineWidth=4,p.strokeRect(5,6,502,116),p.font="800 76px Arial",p.textAlign="center",p.fillText(w,256,92,458),p.restore();const d=new In(n);return d.anisotropy=4,d.colorSpace=go,d}function Jo(n,p,o){const d=[],v=[];let w=47178;const t=()=>(w=Math.imul(w,1664525)+1013904223>>>0)/4294967296,a=(s,f,j,c,h,m,P,V=t())=>{d.push(s,f,j,V),v.push(c,h,m,P)};function e(s,f,j,c,h){const m=t();a(s,f+.17,j,c+.14,.34,h+.14,1,m),a(s+c*.24,f+.94,j-.48,c*.31,1.56,h*.44,1,m);for(let P=0;P<2;P++)a(s-c*.28,f+.83,j+.59-P*1.42,1.06,1.21,1.07,2),a(s-c*.28,f+1.45,j+.59-P*1.42,1.12,.087,1.13,1,m);if(m>.31){const P=s+c*.3,V=j-.8,N=2+4.3*m;a(P,f+N*.5+1.68,V,.089,N,.089,1),a(P+.06,f+N+1.42,V,1.53,.132,.11,1),a(P,f+N+1.75,V,.149,.21,.151,3,m)}m>.45&&(a(s,f+.668,j+h*.46,c*.76,.83,.39,4,m),a(s,f+.668,j-h*.46,c*.79,.83,.39,4,m))}function k(s,f,j,c){e(s,f,j,6.85,6.34);const h=c>=40,m=h?s>0?-1:1:j>0?-1:1,P=h?3.43:3.165,V=t();function N(W,G,O,U,X,_,C=1,z=V){const E=(P+O)*m;h?a(s+E,G,j-W*m,_,X,U,C,z):a(s+W*m,G,j+E,U,X,_,C,z)}a(s,f*.5,j,6.91,f,6.38,6,V);for(const W of[-1,1])N(2.98*W,f*.5,.32,.14,f,.15,2),N(3.04*W,f*.5,.18,.29,f,.34);const q=Math.min(7,Math.floor((f-.45)/2.781));for(let W=0;W<q;W++){const G=f-.91-W*2.781,O=t();if(N(0,G,.24,5.99,1.64,.22,7,O),N(0,G+.86,.39,6.1,.137,.82,1),O>.33){N(0,G-.57,.86,5.96,.116,.67,1),N(0,G-.13,1.14,5.91,.82,.035,8,O),N(0,G+.294,1.14,5.91,.057,.066);for(let U=-1;U<=1;U++)N(2.91*U,G-.13,1.14,.059,.87,.062);O>.61&&N(1.67,G-.18,1.18,1.25,.74,.08,4)}O<.48&&N(O<.25?1.67:-1.86,G+.23,.62,1.07,.61,.534,9,O),O>.69&&W>0&&N(-.94,G+.73,.75,3.59,.25,1.29,10,O)}if(c%4===1||c%7===2){const W=f<=24||V>.61,G=W?f+1.32:f-3.72,O=W?.3:1.43;for(const U of[-2.13,2.13])N(U,G-.35,O,.115,2.46,.17,1);N(0,G,O+.18,5.62,1.405,.24,11,((c*5+3)%12+.5)/12)}}let D=0;for(const[s,f,j,c]of o)s==="rimRoof"&&k(f,j,c,D++);function I(s,f,j,c,h,m=!1){const P=t(),V=h>39;if(a(s,h*.5-3,f,j,h+6,c,0,P),V||m){if(a(s+j*.37,h*.51,f,j*.35,h*1.05,c*.49,1,P),a(s,h+1.8,f,j*.86,3.96,c*.81,0,P),a(s,h+3.9,f,j*.9,.23,c*.84,P>.52?5:1,P),P>.46)for(const N of[-1,1])a(s+N*j*.415,h*.51,f-c*.505,.34,h*1.021,.39,1,P),a(s+N*j*.44,h*.51,f+c*.505,.39,h*1.021,.39,1,P);if(m){for(let N=0;N<3;N++){const q=.68-N*.16;a(s,h+7+N*5.99,f,j*q,6,c*q,0,P),a(s,h+10+N*5.99,f,j*q+.24,.25,c*q+.24,5,P)}a(s,h+27,f,.32,10,.32,1,P),a(s,h+32.3,f,.37,.46,.37,3,P)}else e(s,h+4,f,j*.78,c*.74)}else e(s,h,f,j,c)}for(let s=-10;s<=12;s++)for(let f=-10;f<=10;f++){const j=10.65*s+1.6*(t()-.5),c=10.65*f+1.7*(t()-.5);if(j>-81&&j<89&&c>-59&&c<60)continue;const h=Math.max(Math.abs(j-6)*.77,Math.abs(c)),m=h>79,P=m&&(s===2&&f===8||s===-10&&f===1||s===-1&&f===-9||s===9&&f===-8);if(!P&&m&&t()<.49)continue;const V=P?65:Math.floor((m?13:4)+(m?10:11)*t()**1.5)*2.81;I(j,c,6.2+3.7*t(),6.7+3.3*t(),V,P)}const y=new Nn().copy(new nt);y.setAttribute("block",new tt(new Float32Array(d),4)),y.setAttribute("span",new tt(new Float32Array(v),4)),y.instanceCount=d.length/4;const b=new De({glslVersion:Qt,uniforms:{...p,roofPrint:{value:$o()}},vertexShader:`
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
   }`}),r=new we(y,b);return r.name="Saigon · Distant wards",r.frustumCulled=!1,r.renderOrder=2,n.add(r),r}const zn=[1,.86,.73];function ea(){let n=0,p=0,o=0,d=0,v=0,w=.6,t=9,a=0;function e(k){p=o=d=v=0,w=k}return{reset(){n=0,t=9,a=0,e(.6)},step(k,D){return D?(!(k>0)||k>.12||(a=Math.max(0,a-k),w>0?w-=k:(p+=k,v++,o+=k>.024,d+=k<.019,p>=1.15&&v>=18&&(o>v*.08&&o>=3&&n<2?(a>0&&(t=Math.min(36,t*1.5)),n++,a=0,e(1.35)):n&&d>v*.97&&p>=t?(n--,a=5,e(2)):(d<=v*.97||!n)&&e(0)))),zn[n]):(this.reset(),1)}}}const yt=96,at=4,kt=Math.sqrt(54)+.001;function ta({lights:n,events:p}){if(n.length>yt)throw Error("Practical light budget exceeded");const o=new Float32Array(4*yt),d=new Float32Array(3*yt),v=new Float32Array(4*yt/at),w=n.slice(),t=Uint8Array.from(n,(c,h)=>h),a=new Uint8Array(n.length);function e(c,h,m=0,P=1){o[4*c]=h[0],o[4*c+1]=h[1],o[4*c+2]=h[2],o[4*c+3]=h[6],d[3*c]=(h[3]+m*.86)*P,d[3*c+1]=h[4]*(1-m*.89)*P,d[3*c+2]=h[5]*(1-m*.98)*P}function k(c,h){let m=1/0,P=-1/0,V=1/0,N=-1/0;for(let G=c;G<h;G++){const[O,,U]=w[t[G]];m=Math.min(O,m),P=Math.max(O,P),V=Math.min(U,V),N=Math.max(U,N)}if(h-c<=at){const G=c/at*4;v[G]=m-kt,v[G+1]=V-kt,v[G+2]=P+kt,v[G+3]=N+kt;for(let O=c;O<h;O++){const U=t[O];a[U]=O,e(O,w[U])}return}const q=P-m>N-V?0:2;t.subarray(c,h).sort((G,O)=>w[G][q]-w[O][q]||G-O);const W=c+at*Math.ceil((h-c)/(2*at));k(c,W),k(W,h)}const D=p.filter(c=>c[0]==="courtLight").map(c=>c.slice(1)),I=p.filter(c=>c[0]==="careLight").map(c=>c.slice(1)),y=n.map((c,h)=>c[0]>30?h:-1).filter(c=>c>=0),b=y.slice(D.length).sort((c,h)=>n[h][0]-n[c][0]);if(y.length<D.length+I.length)throw Error("Missing replacement light slots");let r=1,s=!1,f=!1;k(0,n.length);function j({x:c,z:h},m,P,V){const N=c<1&&h>19,q=Math.max(0,Math.min(1,(24-c)/5,(c+2)/6,(h+14)/6,(20-h)/6)),W=q>0;(N!==s||W!==f)&&(s=N,f=W,D.forEach((G,O)=>{w[y[O]]=N?G:n[y[O]]}),I.forEach((G,O)=>{w[b[O]]=W?G:n[b[O]]}),k(0,n.length)),r+=((m.voice===!1?0:1)-r)*(V?1:1-Math.exp(-P*9)),W&&I.forEach((G,O)=>e(a[b[O]],G,O===1?1-r:0,q))}return{positions:o,power:d,bounds:v,update:j}}const na=new Set(["mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),oa=(n,p)=>"./prints/"+n+"-"+p+".webp";function aa(n){const p=document.createElement("canvas");p.width=640,p.height=252;const o=p.getContext("2d");let d;function v(w,{state:t}={}){var f;const a=n.startsWith("run-copper"),e=n==="run-spur"||n==="run-back",k=t!=null&&t.relays?Uo(t):"house",D=n.slice(-1),I=e||(a?(f=t==null?void 0:t.relays)==null?void 0:f.has(D):!!k),y=e?"NHÀ TRỰC":a?"H-3   /   "+D:"H-3   ·   "+Co[k].toUpperCase(),b=e?"BANK  1    /    CONTROL":a?I?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":t!=null&&t.answered?"MẸ NGHE RỒI":I?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(d===y+b)return!1;d=y+b;const r=I?"#72ffe5":"#ff965b";o.fillStyle="#071c21",o.fillRect(0,0,640,252),o.lineWidth=6,o.strokeStyle=r,o.strokeRect(10,10,620,232);function s(j,c,h,m,P,V){o.fillStyle=P,o.font="bold "+h+"px Arial",o.textAlign="center",o.fillText(m,j,c,V)}return e&&s(100,167,122,n==="run-back"?"→":"←",r,136),s(e?390:320,125,e?83:76,y,"#f5f4d9",e?432:562),s(e?390:320,201,44,b,r,e?425:558),!0}return v(),{canvas:p,update:v}}const{sin:ee,cos:me,PI:zt,abs:rt,floor:Te}=Math,Se=zt*2,Ge=n=>Math.min(1,Math.max(0,Number.isFinite(n)?n:0)),Je=n=>String(Te(n)).padStart(2,"0"),je="#08151c",J="#8af4cf",Ae="#65caff",be="#fa537d",te="#ffc266",$="#f3ebd6",ue="#87abb1",Gt=["laser","mill","print","repair","matter"],ra=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function ia(n){if(/^run-(spur|back|voice|copper[ABC])$/.test(n))return aa(n);const p=/^run-([0-9]|1[0-5])$/.exec(n),o=n.startsWith("link-neon-m"),d=n==="club-screenOS",v=n==="club-screenFlow",w=n.startsWith("fab-")?Gt.indexOf(n.slice(4)):-1;if(!o&&!p&&!d&&!v&&w<0)return null;const t=p?Number(p[1]):-1,a=document.createElement("canvas"),e=a.getContext("2d",{alpha:!1}),k=640,D=w>=0?400:v?698:d?364:350;a.width=d?960:k,a.height=d?546:D,e.scale(a.width/k,a.height/D);const I="ui-monospace,Menlo,Consolas,monospace",y="Arial, sans-serif",b=(x,S,L,T,i)=>{e.fillStyle=x,e.fillRect(S,L,T,i)};function r(x,S,L,T,i=15,g=640,R="left",A=I){e.font="bold "+i+"px "+A,e.fillStyle=x,e.textAlign=R,e.fillText(S,L,T,g)}function s(x,S,L,T,i=0){e.beginPath(),e.arc(S,L,T,0,Se),i?(e.strokeStyle=x,e.lineWidth=i,e.stroke()):(e.fillStyle=x,e.fill())}function f(x,S,L=0){e.beginPath();for(const[T,i]of S)e.lineTo(T,i);L?(e.lineWidth=L,e.strokeStyle=x,e.stroke()):(e.fillStyle=x,e.fill())}const j=(x,S,L,T)=>f(x,Array.from({length:L+1},(i,g)=>T(g/L,g)),S),c=(x,S,L,T,i,g,R)=>j(x,2,48,A=>[S+T*me(g+(R-g)*A),L+i*ee(g+(R-g)*A)]);function h(x,S,L,T){const i=e.createLinearGradient(0,L,0,L+T);i.addColorStop(0,x),i.addColorStop(1,S),b(i,0,L,k,T)}function m(x,S,L,T,i=23){for(let g=0;g<L;g+=i)b("#d1ffff19",x+g,S,1,T);for(let g=0;g<T;g+=i)b("#d1ffff19",x,S+g,L,1)}function P(x,S,L,T,i,g=7){b("#97b9cc36",S,L,T,g),b(x,S,L,T*Ge(i),g)}function V(x,S,L="MÁY  "+Je(9+t%8)){b("#14232c",0,0,k,38),b(S,0,37,k,2),f(S,[[13,19],[24,8],[35,19],[24,30]]),f(je,[[20,19],[24,15],[28,19],[24,23]]),r($,x,46,26,18,381),r(S,L,622,25,15,186,"right")}function N(x,S,L,T,i,g,R){j(x,2.3,82,A=>[S+A*T,L+i*(1-Ge(R*(.75+.13*ee(15*A+g)+.1*me(33*A+g)+.11*ee(57*A+2*g))))])}function q(x,S){const L=Te(131+8*me(x*.71)+5*ee(x*1.76));if(S){V("BẾN ĐUA    /    VÒNG 03",te,"TÂN PHÚ TRUNG"),r(te,"01",24,125,70),r($,"LỤC BÌNH",120,98,28,180,"left",y),r(ue,"CỰ LY   1.8 km",122,127,16);for(let g=0;g<4;g++){const R=180+g*41;r(ue,Je(g+2),24,R,20),r($,["HỒNG","MÈO MƯA","QUÂN","BẮC"][g],73,R,19),r(te,"+"+(1.2+g*2.8+.28*ee(x+g)).toFixed(2),243,R,18),b("#29515a",22,R+9,268,1)}const i=g=>[463+106*ee(Se*g)+26*ee(3*Se*g+.31),173+93*me(Se*g)+31*ee(Se*2*g)];j("#274358",18,86,i),j(Ae,2,86,i);for(let g=4;g>=0;g--)s(g?be:te,...i((x*.043-g*.048)%1),g?5:9);r(te,L+"  km/h",465,328,25,190,"center");return}h("#2a175a","#ff9165",0,174),s("#ffe384",345,131,86);for(let i=0;i<13;i++)b("#f05d68",254,76+i*8,184,1+i*.22);for(let i=0;i<49;i++){const g=12+rt(ee(i*1.57+.2)*ee(i*23))*117*Math.min(1,rt(i-25)/17);b("#271333",i*13,174-g,14,g),b("#784894",i*13,177-g,2,g);for(let R=0;R<g/9-1;R++)b(R%4?te:be,4+13*i,172-g+R*9,4,2)}h("#8f3363","#180f3e",173,179);for(let i=-12;i<=12;i++)f("#e68eff68",[[320+i*9,174],[320+i*78,350]],1);for(let i=0;i<13;i++){const g=(i+x*4)%13/13;b("#f5749d",0,174+176*g*g,640,1+g);for(const R of[-1,1])b(Ae,320+R*(21+290*g*g),172+176*g*g,3+8*g,1+4*g)}const T=315+107*ee(x*.68);for(let i of[-1,1])f("#71eff4aa",[[T+22*i,271],[T+77*i,350],[T+159*i,350]]),f(je,[[T,208],[T+53*i,277],[T+43*i,302],[T,309]]),f(be,[[T,218],[T+48*i,275],[T+26*i,279]]),b(te,T+(i<0?-42:18),284,24,7);r($,"BẾN ĐUA",18,41,28,206,"left",y),r($,"01 / 05",621,41,24,185,"right"),r($,L+" km/h",618,328,24,195,"right")}function W(x,S){if(S){V("CORTEX    /    VOICE",J,"NHÀ    •    H-3"),m(20,64,600,181);for(let L=0;L<130;L++){const T=L/130,g=5+(.12+.48*ee(10*T)**2+.37*me(T*21)**2)*(18+59*rt(ee(L*73.34+x*3)));b(T<x*.15%1?J:"#428285",22+4.57*L,151-g,2.91,g*2)}b(te,22+594*(x*.15%1),55,2,196),r($,"“Mẹ ơi, con đây.”",22,302,34,422,"left",y),r(te,"00:0"+Te(x%6.667),614,302,21,113,"right")}else{V("HẺM   /   CORTEX     •   mai.h3",Ae);const L=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],T=Te(x*11)%106;b("#122630",0,39,56,284),L.forEach((i,g)=>{const R=76+30*g;r("#567179",Je(g+1),14,R,16),r([ue,Ae,be,te,J,be,ue,$][g],g===7?i.slice(0,T):i,77,R,19,483)}),b(J,77+Math.min(T,L[7].length)*11.5,268,9,19),b("#18506a",0,319,640,31),r($,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function G(x,S){const L=[be,te,J,Ae,"#aa99ff","#f789ac"];V("TẦNG SỐ    /    "+(S?"MIX":"TRACKS"),be,"128 BPM    •    4/4");for(let T=0;T<(S?12:6);T++){const i=L[T%6],g=x*128/60,R=.5+.5*me((g+T*.23)*Se/(1+T%4));if(S){const A=23+T*50;for(let K=0;K<19;K++)b(K<R*9+6?K>12?be:i:"#183742",A,231-K*9,36,6);s("#224757",A+17,271,18),f($,[[A+17,271],[A+17+14*ee(T),271-14*me(T)]],3),r(i,Je(T+1),A+17,321,18,34,"center")}else{const A=65+T*43;b("#162737",13,A,613,39),b(i,13,A,5,39),r(i,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][T],29,A+25,15);for(let K=0;K<16;K++){const oe=108+32*K,ie=(K+2*T)%(T<3?4:3)===0||T>3&&K%7===1;if(b(ie?i:"#2b3e54",oe,A+4,29,30),ie)for(let pe=0;pe<8;pe++){const ge=1+11*rt(ee(pe*34+T));b("#132133a0",oe+pe*3+3,A+19-ge,2,ge*2)}}b($,108+32*(g%16),A-2,3,43)}}}function O(x,S,L){if(S){V("MẠNG XÓM    /    HẺM 12",te,"4   ONLINE");const R=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[A,[K,oe]]of R.entries()){const ie=A%2?215:23,pe=57+A*60,ge=A%2?te:J;b(A%2?"#3d3232":"#14393a",ie,pe,405,52),s(ge,ie+24,pe+26,13),r(ge,K,ie+48,pe+33,15),r($,oe,ie+102,pe+32,19,283,"left",y)}r(ue,"TÂN",24,332);for(let A=0;A<3;A++)s(J,91+A*15,326-3*ee(x*4-A),4);return}const T=L>.5;h(T?"#231853":"#226db2",T?"#ee8587":"#ffe7a3",0,197),s(T?"#ffeeca":"#ffdc69",451,94,42),T&&s("#493065",435,85,36);for(let R=0;R<3;R++){const A=Te((R*257+x*(6+R))%831)-167,K=64+R*28;b("#ffe1c6ae",A,K,151,12),b("#ffe1c6ae",A+26,K-12,79,12)}for(let R=0;R<3;R++)for(let A=0;A<80;A++){const K=129+24*R+8*Te(3*ee(A*.15+R)+me(A*.71));b(["#616594","#325678","#123d4e"][R],A*8,K,8,205-K)}h("#427f90","#0c263d",192,158);for(let R=0;R<79;R++)b(R%4?"#71c4b6":"#f9b57d",Te((R*393+x*9)%640),197+R*43%151,7+R%27,3);const i=208+Te(53*ee(.35*x)),g=229+Te(3*ee(2*x));for(const R of[-1,1])for(let A=0;A<3;A++)b("#50262f",i+R*(72-A*7)-(R<0?0:72),g+A*6,73-A*7,6);b("#be5132",i-13,g-34,24,34),b("#ee9361",i-7,g-47,16,14),f("#ffdf95",[[i-25,g-44],[i,g-67],[i+26,g-44]]),f(je,[[i+6,g-16],[i+93,g-84],[i+126,g-79]],4),f($,[[i+126,g-79],[i+141,g+16]],1),s(be,i+141,g+16,5),r($,"BẾN VẮNG",22,36,23),r($,"03   /   12",614,36,18,170,"right")}function U(x,S,L,T){if(S){V("TẢI GPU    /    RACK 02",Ae,"TÂN PHÚ TRUNG"),r($,"GPU",23,77,18);for(let i=0;i<8;i++){const g=107+i*29,R=Ge(L*(1+.037*ee(x+i)));r(J,Je(i+1),23,g,17),P(i<6?J:te,63,g-13,162,R,13),r($,Math.round(100*R)+"%",288,g,17,56,"right")}m(329,73,281,182),N(Ae,329,72,281,180,x,T),N(te,329,72,281,180,x+2,L*.73),r($,Math.round(L*100)+"%",333,307,41),r(Ae,"LOAD",606,303,22,115,"right")}else{V("MẠNG XÓM   /   MESH",J,"H-3   ↔   CÁT LÁI");for(let R=-9;R<33;R++)f("#142c35",[[0,64+R*26],[640,R*26-240]],5),f("#1c3339",[[R*32,39],[193+R*32,350]],3);const i=R=>[R*640,192+83*ee(R*6.1+1)+21*me(R*9)];j("#357499",49,61,i),j("#18516d",46,61,i);const g=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];f(je,g,10),f(J,g,4);for(let R=0;R<6;R++){const A=g[R],K=g[R+1],oe=(x*.65+R*.27)%1;s($,A[0]+(K[0]-A[0])*oe,A[1]+(K[1]-A[1])*oe,4)}for(const[R,[A,K]]of g.entries())s(je,A,K,13),s(R%2?te:J,A,K,7),r($,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][R],A,K-20,16,90,"center");b(je,22,299,234,37),r(J,"7 NODES   •   MESH",33,325,17)}}function X(x,S,L){if(V("XƯỞNG MỞ    /    "+(S?"JOBS":"CAD   293"),te),S)for(const[T,i]of Gt.entries()){const g=Ge(L[i]),R=83+T*54;r(ue,Je(T+1),20,R,18),r($,ra[T],69,R,19,174),P(g===1?J:te,246,R-12,240,g,13),r(g?J:ue,g?Math.round(g*100)+"%":"WAIT",609,R,18,101,"right")}else{m(8,41,640,320);for(let T=0;T<13;T++){const i=226-T*7,g=x*.32+T*.028;j(T===12?$:T%4?"#367784":Ae,1.8,88,(R,A)=>{const K=A%8<4?122:148;return[281+me(g+Se*R)*K,i+ee(g+Se*R)*K*.51]}),c(T===12?$:te,281,i-17,51,27,0,Se)}r(te,"ROTOR",479,103,27),r(ue,"11 FINS",482,135,17),r($,"Ø 458",482,167,19),f(te,[[399,146],[430,182],[476,182]],2),r(ue,"ISO    /    Z+",24,328,16)}}function _(x,S){if(V("TUTOR    /    "+(S?"PHẢN HỒI":"HÌNH HỌC"),S?J:te),S){const L=[[106,138],[316,138],[525,138]];f(ue,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let T=0;T<3;T++){const i=(x*.18+T/3)%1,g=106+Math.min(419,Math.max(0,Math.min(i*1088,1088-i*1088-125))),R=138+Math.min(125,Math.max(0,Math.min(i*1088-419,1088-i*1088)));s(te,g,R,7)}for(const[T,[i,g]]of L.entries())s(je,i,g,58),s(J,i,g,55,3),r($,["SENSE","COMPARE","ACT"][T],i,g+7,18,94,"center");r(J,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{h("#502c58","#c86254",39,312),s("#ffb467",336,188,120);const L=156+ee(2*x)*42;f("#d6765d",[[282,197],[405,L-23],[343,225]]),f("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),f("#733859",[[246,179],[303,146],[365,226]]),f("#fff1c1",[[243,191],[248,103],[299,187]]),f("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),f($,[[301,221],[516,L-41],[419,L+57],[359,246]]),f("#eeb591",[[299,223],[518,L-42],[359,245]]),r($,"HẠC GIẤY",20,319,23),r($,"08 / 12",618,319,19,180,"right")}}function C(x,S){V("QUỸ ĐẠO   /   "+(S?"TRACKING":"FLIGHT"),be);for(let i=0;i<82;i++)b(i%3?ue:$,i*31.71%640,42+(i*227+x*(8+i%18))%309,2,2);const L=314+177*me(x*.7),T=194+90*ee(x*.7);for(let i=0;i<4;i++)c(i===2?J:"#27576a",314,194,89+44*i,44+23*i,0,Se);s("#4676ae",314,194,50),s("#192548",333,199,41),s(te,314+133*me(x),194+67*ee(x),12),S?(f(J,[[0,T],[640,T]],1),f(J,[[L,39],[L,350]],1),s($,L,T,14,2),r(J,"X  "+Te(L),22,304,18),r(J,"Y  "+Te(T),22,328,18)):(e.save(),e.translate(L,T),e.rotate(Math.atan2(90*me(.7*x),-177*ee(.7*x))),f(be,[[-12,-5],[-44,0],[-12,6]]),f($,[[-23,-17],[28,0],[-23,17],[-10,0]]),s(je,3,0,5),e.restore(),r($,"01",20,79,25),P(be,65,63,116,.72+.12*ee(x),16))}function z(x,S,L){h("#174346","#111525",0,D),e.save(),e.translate(376,189),e.rotate(-.41),e.scale(1,.79);for(let i=0;i<24;i++){const g=x*.071+i*.123,R=45+i*8;c(i%4?"#598987":"#dd985e",0,0,R,R,g,g+4.54),s(i%6?J:te,R*me(g),R*ee(g),i%3?1:3)}e.restore(),V("HẺM / OS    4.7.1",J,L?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03");const T=["Dispatch","Power","Mesh","Cortex","Files"];for(let i=0;i<5;i++){const g=74+i*56;b("#0c1e28",21,g-18,36,31),i?i===4?f(te,[[27,g-10],[35,g-10],[38,g-7],[51,g-7],[51,g+6],[27,g+6]]):s(i===1?te:J,39,g-2,9,2):f(J,[[30,g-10],[38,g-4],[30,g+3]],2),r($,T[i],39,g+27,12,74,"center")}if(b("#07151bf2",99,77,352,214),b("#284048",99,77,352,31),b(te,99,77,4,31),r($,L?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),r(ue,"×",431,100,18),r($,L?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",y),L){r(J,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let i=0;i<72;i++){const g=3+27*rt(ee(i*43.7)*ee(i*.18));b(i<72*(x%7)/7?te:J,124+4*i,232-g,2.2,2*g)}}else r(J,"H-3    •    08 GPU",121,189,18),P(te,122,216,252,S,18),r($,Math.round(100*S)+"%",422,233,17,44,"right"),r(ue,"CÀ PHÊ NET    /    MÁY 03",122,267,14);b(je,0,330,640,34),r(ue,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),r(J,"GPU   "+Math.round(100*S)+"%",621,352,15,179,"right")}function E(x,S){V("TÂN PHÚ TRUNG",J,"H-3"),r($,"LOOP  01",320,119,41,580,"center");for(let L=0;L<2;L++){const T=166+L*309,i=L?be:J,g=26+(L?11:3)*S+.32*ee(x*.51+L)*S;s("#253844",T,312,116,20),c(i,T,312,116,116,zt*.75,zt*(.75+g/50*1.5));for(let R=0;R<31;R++){const A=zt*(.75+R*.05);f(ue,[[T+94*me(A),312+94*ee(A)],[T+101*me(A),312+101*ee(A)]],2)}r($,g.toFixed(1)+"°",T,328,46,186,"center"),r(i,L?"RETURN":"FLOW",T,493,30,240,"center")}P(J,47,558,546,S,20),r($,S>.01?"COOLANT   •   "+Math.round(100*S)+"%":"STANDBY",320,642,33,565,"center")}const l=w<0?null:Ro(n);function B(x,S){if(e.drawImage(l,0,0),!S)return;const L=w%2?"#ffc044":"#85f1cd";b("#112627",20,209,345,129);for(let g=0;g<10;g++)P(L,31+g*30,231,23,S*10-g,40);r("#ffeac1",S===1?"DONE":Math.floor(S*100)+"%",30,328,31);const T=278-131*S,i=492+58*me(x*1.9);b(L,390,T,208,2),s(L,i,T,6),s(L,i,T,13,2)}const M=[q,W,G,O,U,X,_,C];function u(x=0,S={}){var T;const L=Ge(S.rack??S.supply??1);if(w>=0){B(x,Ge((T=S.fab)==null?void 0:T[Gt[w]]));return}if(b(je,0,0,k,D),o){m(0,0,k,D);const i=S.net,g=n.endsWith("meter"),R=g?i==null?void 0:i.fiber:i==null?void 0:i.ready;if(V(g?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",R?J:te,g?"TÂN   /   03":"VỆ TINH"),g){const A=(i==null?void 0:i.repair)||0;j(te,4,80,K=>[38+K*554,105+K*48+6*ee(K*40+x)+(K>.48&&A<2?100:0)]),r($,["LOS","BREAK  84m","TEST","LINK  OK"][A],32,310,54,572)}else{for(let A=0;A<4;A++)c(ue,164,194,36+A*29,36+A*29,0,Se);f(ue,[[39,194],[289,194]],2),f(ue,[[164,69],[164,319]],2);for(let A=0;A<7;A++)s(A?Ae:J,40+(((i==null?void 0:i.pass)||0)*250+A*38)%250,100+(A*66+79)%183,A?5:11);r(te,"MÂY  "+((i==null?void 0:i.number)||317),326,113,36),r($,(i==null?void 0:i.path)||"Satellite",326,180,43),r(J,(i==null?void 0:i.status)||"TRACKING",326,226,22,289),r(ue,"AUTO  /  HẺM 12",326,298,24)}return}if(d?z(x,L,S.home):v?E(x,L):t%8===5?X(x,t>=8,S.fab||{}):t%8===3?O(x,t>=8,Ge(S.night)):M[t%8](x,t>=8,L,Ge(S.supply??L)),S.net&&(p||d)){const i=S.net;b(je,k-227,D-31,227,31),r(i.ready?J:be,i.path.toUpperCase()+(i.ready?"   "+i.delay+" ms":"   LAN"),k-14,D-9,17,203,"right")}}return u(),{canvas:a,update:u}}const Dt=new he,Dn=n=>n===2?1:n===1?2:4;function sa(n,p){if(n.width<=p)return n;const o=document.createElement("canvas");o.width=p,o.height=Math.max(1,Math.round(p*n.height/n.width));const d=o.getContext("2d");return d.imageSmoothingQuality="high",d.drawImage(n,0,0,o.width,o.height),n.width=n.height=0,o}function ca(n,p){const o=new Map;let d,v,w,t=0;function a(r){var s,f;r.pending=null,r.tex&&(r.tex.dispose(),r.photo?(f=(s=r.tex.image).close)==null||f.call(s):r.tex.image.width=r.tex.image.height=0,t-=r.bytes,r.tex=r.model=null,r.slot.value=null)}function e(r,s,f,j=!1){r.tex=new In(s),r.tex.anisotropy=4,r.width=f,r.slot.value=r.tex,r.photo=j,r.bytes=s.width*s.height*4,t+=r.bytes,r.updated=-1/0}async function k(r){if(typeof createImageBitmap=="function"){const f=await fetch(r);if(!f.ok)throw Error("Unavailable print");return createImageBitmap(await f.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const s=new Image;return s.decoding="async",s.src=r,await s.decode(),s}function D(r,s){var j;if(((j=r.pending)==null?void 0:j.width)>=s)return;const f={width:s};r.pending=f,k(oa(r.name,s)).then(c=>{var h;if(r.pending!==f){(h=c.close)==null||h.call(c);return}a(r),e(r,c,s,!0)}).catch(()=>{r.pending===f&&(r.pending=null,r.fallback=!0)})}function I(r,s,f){const j=s+(s==="club-screenOS"&&f?"@home":"");o.has(j)||o.set(j,{name:s,home:f,slot:{value:null},last:-1});const c=o.get(j),h=!p.capture&&typeof Image<"u"&&Image.prototype.decode&&na.has(s);r.material.uniforms.print=c.slot;const m=r.geometry.parameters.width,P=new he(0,0,1).applyQuaternion(r.quaternion);r.onBeforeRender=(V,N,q)=>{var _;if(Dt.subVectors(q.position,r.position),Dt.dot(P)<0)return;const W=Math.max(.1,Dt.length()),G=m*V.domElement.height*q.projectionMatrix.elements[5]/(2*W),O=p.capture?1/0:h?G>736?2048:G>330?768:G>156?384:192:G>290?2048:G>125?768:G>50?384:192,U=c;U.last=v;const X=U.tex&&!U.model&&O>U.width&&G>U.width*.6;if(h&&!U.fallback){(!U.tex||X)&&D(U,O);return}if(X&&a(U),!U.tex){U.model=s.startsWith("nine-")?_o(s):ia(s);const C=((_=U.model)==null?void 0:_.canvas)??sa(n(s),O);e(U,C,O)}U.model&&(U.updated===-1/0||d<U.updated||W<14&&d-U.updated>(W<4?.083:.204))&&(U.updated=d,U.model.update(d,{...w,home:f})!==!1&&(U.tex.needsUpdate=!0))}}function y(r,s,f){v=r,d=s,w=f}function b(r=!1){if(r){for(const c of o.values())a(c);return}const s=[14,32,60][p.tier]*1048576;if(t<=s)return;const f=v-Dn(p.tier),j=[...o.values()].filter(c=>c.tex&&c.last<=f).sort((c,h)=>c.last-h.last);for(const c of j)if(a(c),t<=s)break}return{bind:I,begin:y,trim:b}}function la(n,p,o,d){const v=new _e;v.name="Street rain and bathroom plumbing",n.add(v);function w(I,y){const b=[];for(let f=0;f<I;f++){let j,c,h=d();if(y){let m=d()*6.2832,P=Math.sqrt(d())*.119;j=P*Math.cos(m),c=P*Math.sin(m)}else f%3===0?(j=3+d()*27,c=-24.07-d()*16):(j=15.45+d()*3.52,c=-14.89+d()*29.73);b.push(j,h,c,j,h,c)}const r=new lt;r.setAttribute("position",new St(b,3));const s=new bo(r,o(p,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",`uniform float time,rain,shower,shed,night,supply;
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
   }`,{depthTest:!0,transparent:!0,blending:Wt}));return s.frustumCulled=!1,s.renderOrder=3,v.add(s),s}const t=w(7100,!1),a=w(1220,!0),e=new lt,k=[];for(let I=0;I<72;I++)k.push(d(),d(),d());e.setAttribute("position",new St(k,3));const D=new Un(e,o(p,"in float alpha;out vec4 col;void main(){vec2 p=gl_PointCoord-.5;col=vec4(1.,.84,.69,alpha*(1.-smoothstep(.0,.25,dot(p,p))));}",`uniform float time;out float alpha;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   vec3 pos=vec3(15.736,1.12,5.604)+vec3(.145*cos(a)*position.x+h*h*.153,h*.735,.14*sin(a)*position.x+.047*sin(time*2.+a+h*3.2));
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.028*(1.-h)*smoothstep(0.,.14,h);
  }`,{depthTest:!0,transparent:!0,blending:Wt}));return D.frustumCulled=!1,D.renderOrder=3,v.add(D),{group:v,update(){t.visible=p.rain.value>.002,a.visible=p.shower.value>.01}}}const fa={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1]};function ua(n,p){const o=[],d=[];let v=0,w=0,t=0;const{w:a,h:e,finish:k,kind:D}=n,I=a/2,y=D==="roller",b=D==="frosted",r=D==="panel",s=D==="bamboo",f=n.axis==="x"?-Math.PI/2:0;function j(U,X,_,C,z){U.translate(_,C,z).rotateY(f).translate(n.x,n.y,n.z);const E=.92+.13*(.5+.5*Math.sin(1.82*v));o.push({g:U,o:{},mat:fa[X],gain:E}),v+=U.attributes.position.count}function c(U,X,_,C,z,E,l,B=0){const M=new nt(z,E,l);B&&M.rotateX(B),j(M,U,X,_,C)}function h(U,X,_,C,z,E,l="n",B=8){const M=new ut(z,z,E,B);l==="n"&&M.rotateX(Math.PI/2),l==="u"&&M.rotateZ(Math.PI/2),j(M,U,X,_,C)}function m(U){t=U,w=v}function P(){d.push({leaf:t,first:3*w,last:3*v})}c(y?"dark":"metal",0,e-.036,0,a+.065,.078,y?.198:.118);for(const U of[-1,1]){const X=U*(I+.008);c("dark",X,e*.5,0,.031,e,.081),c(b?"silver":s?"wood":k,X,e*.5,0,.023,e,.097),c("dark",0,e-.08,U*.037,a,.015,.022),y&&c("metal",X,e-.126,0,.062,.21,.163)}if(y){m(0);const U=Math.ceil((e-.101)/.097),X=(e-.101)/U;for(let _=0;_<U;_++){const C=.095+X*(_+.5);c(_===4||_===5?"cream":_===6?"rust":k,0,C,0,a-.018,X+.001,.034,.082),c(_%9===7?"rust":"metal",0,C-X*.406,0,a-.025,.014,.052);for(const E of[-1,1])if(_%4===1&&h("dark",E*(I-.043),C,0,.008,.048,"n",6),_>U-6&&_<U-2)for(let l=1;l<14;l++)c("dark",E*I*(l-.083)/14,C,0,I/18,.021,.041)}c("metal",0,.071,0,a-.012,.087,.084),c("rubber",0,.019,0,a-.022,.031,.042),h("brass",0,.073,0,.034,.108,"n",12);for(const _ of[-1,1]){for(const C of[-.36,.36]){for(const z of[-1,1])h("rust",C+.09*z,.079,.059*_,.013,.048);h("silver",C,.079,.083*_,.014,.202,"u")}c("rubber",0,.073,_*.055,.022,.004,.007)}P()}else for(const U of s?[1]:[-1,1]){m(U);const X=s?a-.019:I-.013,_=s?0:U*(I*.5+.002),C=b?U*.038:0,z=b?"silver":s?"wood":D==="gate"?"dark":k;if(D==="gate"){for(let l=1;l<=13;l++){const B=_+X*(l/14-.5);c(l%4?"metal":"rust",B,e*.5,0,.024,e-.131,.025),c("ochre",B,e-.237,0,.032,.163,.036)}for(const l of[.22,.9,1.12,e-.33])c(k,_,l,0,X,.06,.051);c("metal",_,1,0,X,.165,.029);for(let l=0;l<10;l++)c(l%2?"dark":"ochre",_+X*((l+.5)/10-.5),1,0,X*.097,.154,.036)}else if(b){c("frosted",_,e*.5,C,X-.05,e-.099,.017);for(let l=1;l<=12;l++)c("frosted",_+X*(l/13-.5),e*.5,C,.009,e-.103,.024);for(let l=0;l<3;l++)c("cream",_,1.31+.043*l,C,X-.028,.018,.027)}else if(s){c("wood",_,e/2,0,X-.022,e-.045,.019);const l=X/19;for(let B=0;B<19;B++){const M=_+l*(B-9);c("wood",M,.567,0,l-.003,1.03,.031),c("wood",M,1.681,0,.023,e-1.18,.034),B%2===1&&c("mint",M,1.54,0,.032,.195,.037)}for(const B of[.157,.902,1.094,1.492,1.586,2.08])c("wood",_,B,0,X,.047,.044);for(let B=0;B<15;B++)c("wood",_,1.198+B*.069,0,X-.045,.046,.03,.397)}else{c(r?"wood":k,_,e/2,0,X-.025,e-.056,.039);for(const l of[-1,1]){const B=l*.026,M=r?"wood":"metal";c(k,_,.588,B,X-.106,.914,.021),c(k,_,(e+1.059)/2,B,X-.106,e-1.25,.02);for(const u of[.135,1.041,e-.112])c(M,_,u,l*.038,X-.069,.032,.018);r||c("cream",_,1.197,l*.038,X-.056,.067,.012),c("dark",_,e-.526,l*.04,X*.71,.548,.014);for(let u=0;u<8;u++)c(u===6&&!r?"rust":k,_,e-.743+u*.064,l*.056,X*.697,.045,.021,.423*l);for(let u=0;u<3;u++)c("metal",_+(u-1)*X*.24,.616,l*.036,.015,.707,.013);for(const u of[-1,1])for(const x of[.18,.993,e-.155])h("brass",_+u*(X*.5-.091),x,l*.038,.008,.011,"n",6)}}for(const l of[-1,1])c(z,_+l*(X/2-.021),e/2,C,.042,e-.025,b?.03:.075),c(z,_,l<0?.061:e-.049,C,X,.076,b?.036:.076);const E=s?I-.106:b?_-X*.5+.061:U*.092;if(!b||U===-1)for(const l of[-1,1]){const B=b?"silver":"brass";c("dark",E,1.036,C+l*.04,.059,.372,.016);for(const M of[.9,1.175])h(B,E,M,C+l*.065,.016,.052);h(B,E,1.037,C+l*.091,.015,.318,"v",10),b||h("brass",E,.805,l*.044,.022,.019,"n",12)}P()}const[[,V]]=ot({parts:o}),N=V.attributes.position,q=N.array.slice();N.setUsage(Ie),V.boundingSphere=new $t(new he(n.x,n.y+e/2,n.z),Math.hypot(a*(s?1.53:1.04),e*.55));const W=new we(V,p);W.name="Door • "+n.name;let G=-1;function O(U){if(U===G)return!1;G=U;const X=y?1:n.axis==="x"?2:0;for(const{leaf:_,first:C,last:z}of d){const E=Vo(n,_,U);for(let l=C+X;l<z;l+=3)N.array[l]=y?Math.min(q[l]+E,n.y+e-.024):q[l]+E}return N.clearUpdateRanges(),N.addUpdateRange(d[0].first,N.array.length-d[0].first),N.needsUpdate=!0,U===0||U===1}return O(1),{mesh:W,move:O}}function pa(n,p){const o=Lo.map(v=>ua(v,p)),d=new _e;d.name="Shutters and gates";for(const{mesh:v}of o)d.add(v);return n.add(d),function(w){var a;let t=!1;for(let e=0;e<o.length;e++)o[e].move(((a=w==null?void 0:w.list[e])==null?void 0:a.f)??1)&&(t=!0);return t}}function da(n,p){const o=new Nn().copy(new jt(.315,.315));let d=[];for(let t of[-1,1])for(let a=0;a<5;a++)d.push(21.43+a*1.11,2.524,-10+t*2.693);o.setAttribute("centre",new tt(new Float32Array(d),3)),o.instanceCount=10;const v=new we(o,new De({uniforms:p,side:ct,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
 void main(){float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);float blade=smoothstep(-.025,.015,sin(7.*(a+.74*r-rotor*(1.+.017*sin(delay))+delay)));
 float screen=step(.89,cos(31.*r))+step(.995,cos(a*6.));vec3 x=mix(vec3(.008),vec3(.05,.11,.13)*(1.+.6*cos(a-1.)),blade);
 if(r<.23||r>.935||screen>.3)x=vec3(.044,.053,.056)*(1.+.8*cos(a));
 if(r>.88&&r<.925)x=vec3(.018,1.6,2.3)*supply;gl_FragColor=vec4(x,1.);}`}));v.frustumCulled=!1,n.add(v);const w=new Jt(new ut(.092,.092,2.39,20),new De({uniforms:p,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let t=0;t<2;t++)w.setMatrixAt(t,new Ne().makeTranslation(26.84,1.705,-10+(t?-.677:.677)));n.add(w)}const ma={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function va(n,p){const o=[],d=[],v=Math.PI;let w=0;function t(m,P){P.translate(Mn,0,0),o.push({g:P,o:{},mat:ma[m],gain:.932+.061*Math.cos(w)}),w+=P.attributes.position.count}function a(m,P,V,N,q,W,G,O=0,U=0,X=0){const _=new nt(q,W,G);(O||U||X)&&_.applyMatrix4(new Ne().makeRotationFromEuler(new en(O,U,X))),t(m,_.translate(P,V,N))}function e(m,P,V,N,q=7){const W=new he(...V).sub(new he(...P)),G=new ut(N,N,W.length(),q);G.applyQuaternion(new Cn().setFromUnitVectors(new he(0,1,0),W.normalize())),t(m,G.translate(...P.map((O,U)=>(O+V[U])*.5)))}function k(m,P,V,N,q,W,G=!1){const O=new qt(q,W,4,16);G&&O.rotateY(v/2),t(m,O.translate(P,V,N))}a("black",0,1.043,0,2.042,.276,8.379),a("blue",0,1.189,0,2.264,.143,8.611),a("cream",0,1.255,0,2.299,.053,8.61),a("black",0,.712,0,1.652,.592,2.419),a("oxblood",0,2.172,-1.597,1.686,1.831,5.105),a("cream",0,2.056,-1.615,1.714,.202,5.115),a("metal",0,3.106,-1.611,1.771,.109,5.236),a("black",0,3.181,-.311,.55,.116,.511),e("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),e("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const m of[-3.282,-1.956]){e("black",[0,3.132,m],[0,3.199,m],.571,16);for(let P=-6;P<=6;P++)a("metal",P*.079,3.205,m,.029,.042,2*Math.sqrt(.296-(P*.079)**2))}a("red",0,2.421,2.143,2.107,2.309,2.361),a("metal",0,3.604,2.166,2.236,.116,2.688),a("cream",0,2.05,2.141,2.144,.217,2.395),a("red",0,1.854,3.735,2.005,1.151,.923),a("cream",0,2.384,3.756,2.026,.093,.936),a("red",0,3.629,3.401,2.281,.061,.404,-.116),a("black",0,2.995,3.355,1.914,.881,.08);for(const m of[-1,1]){a("glass",m*.473,2.997,3.401,.864,.789,.025),a("black",m*1.075,2.994,2.437,.067,.908,1.363),a("glass",m*1.118,2.995,2.437,.033,.804,1.261),a("silver",m*1.136,2.987,2.477,.026,.828,.047),a("metal",m*1.084,2.417,1.384,.094,1.989,.638),a("blue",m*1.147,2.418,1.384,.037,1.947,.574),a("glass",m*1.172,2.965,1.384,.023,.819,.453),e("silver",[m*1.178,2.163,1.538],[m*1.178,2.163,1.296],.019),e("black",[m*.799,2.574,3.432],[m*.32,3.124,3.432],.016),e("metal",[m*.194,2.971,3.434],[m*.548,3.349,3.434],.017),e("cream",[m*.805,3.636,2.69],[m*.805,3.712,2.69],.061),e("brass",[m*.805,3.736,2.526],[m*.805,3.736,2.996],.052),e("black",[m*.805,3.736,2.996],[m*.805,3.736,3.081],.093),a("cream",m*.471,1.859,4.209,1.043,.172,.029,0,0,m*.376),a("cream",1.013*m,2.045,3.755,.035,.212,.913);const P=.692*m;e("black",[P,2.146,4.18],[P,2.146,4.288],.138,12),k("silver",P,2.146,4.296,.132,.021),e("lamp",[P,2.146,4.284],[P,2.146,4.303],.113,12),e("black",[P,1.658,4.212],[P,1.658,4.271],.068,10),e("marker",[P,1.658,4.261],[P,1.658,4.274],.049,10),e("marker",[P,2.774,-4.219],[P,2.774,-4.134],.084,10);for(let N=0;N<5;N++){const q=.457-N*.998;a("metal",m*.864,2.588,q,.046,.764,.904),a("black",m*.897,2.588,q,.022,.671,.824),a("red",m*.866,1.632,q,.056,.537,.906);for(let W=0;W<7;W++)a(W===1?"rust":"blue",m*.921,2.319+.091*W,q,.064,.035,.785,0,0,.28*m);a("silver",m*.899,1.823,q,.023,.031,.21)}for(let N=0;N<7;N++){const q=.823-.802*N;e("metal",[1.095*m,1.263,q],[1.095*m,2.105,q],.019),e("rust",[1.095*m,1.27,q],[1.095*m,1.407,q],.047)}e("yellow",[m*1.095,2.105,-4.067],[m*1.095,2.105,.839],.026);for(let N=0;N<4;N++)a("silver",m*1.134,.518+N*.201,1.396,.127,.047,.534);e("yellow",[m*1.185,1.154,1.829],[m*1.185,2.396,1.829],.022),e("rust",[m*.89,.671,-1.051],[m*.89,.671,1.05],.155,10),a("red",0,.856,m*4.206,2.164,.589,.174),a("black",0,.529,m*4.259,1.917,.182,.099),a("black",0,.785,m*4.484,.324,.35,.453),a("rust",0,.782,m*4.669,.42,.29,.129);for(let N=-4;N<=4;N++)a(N%2?"yellow":"black",N*.226,.661,m*4.311,.222,.19,.037,0,0,-.482);for(const N of[-1,1])e("black",[N*.698,.965,m*4.27],[N*.698,.965,m*4.511],.088),e("metal",[N*.698,.965,m*4.506],[N*.698,.965,m*4.57],.15,10),e("rubber",[N*.392,.939,m*4.26],[N*.346,.536,m*4.497],.027),e("brass",[N*.346,.526,m*4.497],[N*.386,.484,m*4.468],.038);const V=m*2.537;a("metal",0,.8,V,1.673,.248,2.286);for(const N of[-1,1]){a("metal",N*.94,.621,V,.145,.232,1.751);for(let q=0;q<4;q++)a("rust",N*.951,.711+q*.063,V,.174,.037,.726-q*.097);a("metal",N*.929,.848,V,.212,.097,.434)}}a("black",0,2.108,4.242,.778,.323,.061);for(const m of[-1,1]){const P=m*.139;for(const V of[1.99,2.225])a("cream",P,V,4.282,.18,.033,.026);a("cream",P+.085,2.107,4.283,.032,.238,.024),m<0?a("cream",P-.085,2.107,4.283,.032,.238,.024):a("cream",P,2.107,4.283,.181,.028,.022)}const D=.397,I=.219+D;for(const m of[-3.319,-1.755,1.755,3.319]){const P=w*3;e("black",[-.718,I,m],[.718,I,m],.087,8);for(const V of[-1,1]){e("black",[.465*V,I,m],[.654*V,I,m],D,16),k("silver",V*.604,I,m,.368,.032,!0),e("rust",[.652*V,I,m],[.745*V,I,m],.148,9);for(let N=0;N<8;N++){const q=N*v/4;e("metal",[V*.691,I+.134*Math.sin(q),m+.134*Math.cos(q)],[V*.691,I+.344*Math.sin(q),m+.344*Math.cos(q)],.033,5)}a("yellow",.716*V,I+.276,m,.022,.094,.062)}d.push({first:P,last:w*3,z:m})}const[[,y]]=ot({parts:o}),b=y.attributes.position,r=y.attributes.normal,s=b.array.slice(),f=r.array.slice();b.setUsage(Ie),r.setUsage(Ie),y.boundingSphere=new $t(new he(Mn,1.92,0),5.38);const j=new we(y,p);j.name="Hẻm Tàu • 03",n.add(j);let c=NaN;function h(m,P){const{z:V}=Xo(m);if(c===V)return;const N=(V+33.81)/D,q=Math.cos(N),W=Math.sin(N);for(let G=2;G<d[0].first;G+=3)b.array[G]=s[G]+V;for(const G of d)for(let O=G.first+1;O<G.last;O+=3){const U=s[O]-I,X=s[O+1]-G.z;b.array[O]=I+q*U-W*X,b.array[O+1]=V+G.z+q*X+W*U,r.array[O]=q*f[O]-W*f[O+1],r.array[O+1]=q*f[O+1]+W*f[O]}r.clearUpdateRanges(),r.addUpdateRange(d[0].first,r.array.length-d[0].first),b.needsUpdate=r.needsUpdate=!0,y.boundingSphere.center.z=V,c=V}return h(0),h}const ha={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},st=.646,Yt=.636,qe=(...n)=>new he(...n),Ve=(n,p,o)=>{const d=Math.min(1,Math.max(0,(o-n)/(p-n)));return d*d*(3-2*d)};function ga(){const n=[],p=[];let o=0;function d(I,y,b,r,s){I.translate(b,r,s),n.push({g:I,mat:ha[y],gain:1,o:{}}),o+=I.attributes.position.count*3}function v(I,y,b,r,s,f,j){d(new nt(s,f,j),I,y,b,r)}function w(I,y,b,r,s,f,j=!1,c=12){const h=new ut(s,s,f,c);j&&h.rotateZ(Math.PI/2),d(h,I,y,b,r)}function t(I){const y=o,b=new Ne;return I(),p.push({start:y,end:o,m:b}),b}const a=Yo.map((I,y)=>{const b=y%2?"orange":"yellow",r=t(()=>{w("iron",0,-.098,0,.179,.188),v(b,0,-.013,0,.284,.184,.213),w("wire",0,0,0,.14,.324,!0,18);for(const h of[-1,1])w("silver",h*.162,0,0,.103,.038,!0)}),s=[st,Yt].map((h,m)=>t(()=>{v(b,0,h/2,0,.144,h,.118),v("iron",0,h*.518,-.067,.099,h*.639,.022),w("wire",-.084,h*.516,.017,.018,h*.839,!1,7),w("silver",.094,h*.509,0,.022,h*.712,!1,7),w("brass",.094,h*.647,0,.028,h*.215);for(const P of[.135,h-.139])v("wire",0,P,0,.218,.03,.129);w("iron",0,h,0,m?.099:.128,.206,!0,16);for(const P of[-1,1])w(b,P*.113,h,0,m?.073:.109,.033,!0),w("silver",P*.133,h,0,.049,.021,!0),w("wire",P*.149,h,0,.022,.013,!0,6)})),f=t(()=>{w("iron",0,-.088,0,.076,.114),w("silver",0,-.143,0,.069,.066),v("wire",0,-.183,0,.234,.064,.143),v("led",0,-.182,.073,.057,.014,.006),v("led",0,-.182,-.073,.057,.014,.006)}),j=[-1,1].map(h=>t(()=>{v("silver",0,-.238,0,.026,.105,.059),v("brass",-h*.01,-.28,0,.02,.023,.059)})),c=t(()=>{v("wire",0,0,0,.138,.025,.133),v("silver",0,.014,0,.103,.006,.092);for(const h of[-1,1])v("brass",0,0,h*.066,.104,.012,.007)});return{cell:I,base:r,links:s,wrist:f,fingers:j,die:c}}),e=[-1,1].map(I=>t(()=>{v("face",0,1.2,0,.104,2.388,.937);for(const y of[-1,1]){v("enamel",y*.052,.626,0,.028,.952,.81),v("wire",y*.052,1.794,0,.031,.744,.805);for(let b=0;b<8;b++)v("iron",y*.075,1.51+b*.082,0,.032,.047,.769);v("chalk",y*.057,1.27,0,.024,.089,.942),v("wire",y*.081,1.269,0,.027,.021,.941);for(let b=0;b<8;b++)v(b%2?"yellow":"wire",y*.057,.12,(b-3.5)*.111,.03,.087,.111);v("brass",y*.087,.911,-I*.337,.038,.332,.039),v("hot",y*.058,2.229,-I*.301,.015,.018,.236)}v("wire",0,1.2,-I*.472,.114,2.395,.022)})),k=t(()=>{for(let I=0;I<5;I++){const y=I*.127;v(I===0?"led":"silver",.532*Math.cos(y),.532*Math.sin(y),0,.034,.048,.049)}}),[[,D]]=ot({parts:n});return D.boundingSphere=new $t(qe(38.16,1.43,29.15),9.87),{g:D,bones:p,arms:a,door:e,halo:k}}function ba(n,p){const{base:o,links:d,wrist:v,fingers:w,die:t,cell:[a,e,k]}=n,D=Ve(.035,.081,p)-Ve(.532,.58,p),I=Ve(.143,.449,p)-Ve(.641,.951,p),y=Ve(.082,.207,p)-Ve(.385,.509,p)+Ve(.582,.708,p)-Ve(.891,1,p),b=qe(a,1.495,e-.417*k),r=qe(a+1.028*(I-.5),1.419+.316*y,e+.295*k),s=r.clone().sub(b),f=s.length();s.divideScalar(f);const j=qe(s.z,0,-s.x).normalize(),c=qe().crossVectors(s,j),h=(st*st-Yt*Yt+f*f)/(2*f),m=b.clone().addScaledVector(s,h).addScaledVector(c,Math.sqrt(Math.max(0,st*st-h*h)));function P(N,q,W){const G=qe().subVectors(W,q).normalize();N.makeBasis(j,G,qe().crossVectors(j,G)).setPosition(q)}o.makeRotationY(Math.atan2(s.x,s.z)).setPosition(b),P(d[0],b,m),P(d[1],m,r),v.makeTranslation(r.x,r.y,r.z);for(let N=0;N<2;N++)w[N].makeTranslation(r.x+(N*2-1)*(.116-.027*D),r.y,r.z);const V=p>.065&&p<.551;t.makeTranslation(V?r.x:a-.514,V?r.y-.297:1.12,r.z)}function wa(n,p){const{g:o,bones:d,arms:v,door:w,halo:t}=ga(),a=new we(o,p);a.name="Assembly • two-link arms, transfer halo and secure sliding gate",n.add(a);const{position:e,normal:k}=o.attributes;e.setUsage(Ie),k.setUsage(Ie);const D=e.array,I=k.array,y=D.slice(),b=I.slice();let r=null,s=0,f=0,j=0,c=!0;function h(m,P={}){var O;const V=r===null?0:Math.min(.12,Math.max(0,m-r));r=m;const N=P.authorized?1:0,q=j;j+=Math.max(-V*1.73,Math.min(V*1.73,N-j));const W=Math.min(1,Math.max(0,P.supply??1));f+=V*W*(P.chips?.364:.214),s+=V*W*(P.upload?3.3:.415);const G=(O=P.body)==null?void 0:O.p;if(!(!c&&G&&(G.x<21||G.z<10||G.z>46))&&!(!c&&!W&&j===q)){c=!1;for(let U=0;U<v.length;U++)ba(v[U],(f+U*.284)%1);for(let U=0;U<2;U++)w[U].makeTranslation(45.6,0,29+(U*2-1)*(.475+Ve(0,1,j)*.979));t.makeRotationZ(s).setPosition(40.593,1.5,32.592);for(const{start:U,end:X,m:_}of d){const C=_.elements;for(let z=U;z<X;z+=3){const E=y[z],l=y[z+1],B=y[z+2],M=b[z],u=b[z+1],x=b[z+2];for(let S=0;S<3;S++)D[z+S]=E*C[S]+l*C[S+4]+B*C[S+8]+C[S+12],I[z+S]=M*C[S]+u*C[S+4]+x*C[S+8]}}e.needsUpdate=k.needsUpdate=!0}}return h(0),h}function xa(n,p,o){const d=[],v=[];function w(y,b,r,s){d.push(...b,...r,...s),v.push(y,y,y)}function t(y,b,r,s){const f=s.map(([c,h])=>[b-r/2,h,c]),j=s.map(([c,h])=>[b+r/2,h,c]);for(let c=0;c<f.length;c++){const h=(c+1)%f.length;w(y,f[c],j[c],j[h]),w(y,f[c],j[h],f[h]),c>0&&h>0&&(w(y,f[0],f[c],f[h]),w(y,j[0],j[h],j[c]))}}for(const y of[-.59,.59])t(0,0,.119,[[y-.225,.13],[y,0],[y+.225,.13],[y+.225,.39],[y,.52],[y-.225,.39]]);t(1,0,.342,[[-.315,.225],[.115,.225],[.746,.54],[.746,.71],[.024,.73]]),t(1,0,.246,[[-.662,.24],[-.326,.37],[-.406,1.022],[-.612,1.022]]),t(2,0,.377,[[-.045,.725],[.237,.714],[.108,1.304],[-.15,1.304]]);for(const y of[-1,1])t(0,y*.173,.102,[[-.153,.259],[.155,.717],[-.236,.573]]),t(2,y*.181,.106,[[-.468,1.007],[-.116,1.03],[-.067,1.306]]);t(3,0,.238,[[-.165,1.304],[.081,1.304],[.115,1.48],[.04,1.603],[-.12,1.603],[-.195,1.49]]),t(4,0,.495,[[.477,.707],[.883,.707],[.883,1.182],[.477,1.182]]);function a(y,b,r,s,f,j){const c=[-s/2,r-f/2,b],h=[s/2,r-f/2,b],m=[s/2,r+f/2,b],P=[-s/2,r+f/2,b];w(y,c,h,m),w(y,m,P,c),w(y,c,P,[-s/2,r,b-j*.106]),w(y,m,h,[s/2,r,b-j*.106])}a(5,-.634,.946,.262,.118,-1),a(6,.765,.613,.252,.098,1);const e=new lt;e.setAttribute("position",new St(d,3)),e.setAttribute("piece",new Rn(v,1)),e.computeVertexNormals();const k=y=>new tt(new Float32Array(o*y),y).setUsage(Ie);e.setAttribute("trim",k(2));const D=new De({glslVersion:Qt,side:ct,uniforms:p,vertexShader:`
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
   void main(){color=vec4(lit,1.);}`}),I=new Jt(e,D,o);return I.name="Skyway · distant",I.count=0,I.frustumCulled=!1,I.instanceColor=k(3),I.instanceMatrix.setUsage(Ie),n.add(I),I}function ya(n){if(n.userData.monitor)return!1;const{x:p,y:o,z:d}=n.position;return o>=8?!0:!(n.matrixWorld.elements[9]>(o<3.2?0:.08)||d>-15&&d<15&&(p>-8&&p<14.1||p>20.1&&p<28.1||p>32&&p<42)||d>15&&d<23&&p>14&&p<20.1&&(o<3.2||d>17)||d>24&&p>28||d>23&&p>-8&&p<13.15&&(d<29||d>39))}function ka(){const n=Bo(xn[0],xn[0]).traffic,p=Math.ceil(yn),o=yn/p;for(const d of[-1,1]){const v=new Float32Array(p+1);for(let w=0;w<p;w++)v[w+1]=v[w]+o/Math.min(d>0?7.38:7.71,Fo((w+.5)*o,d));for(const w of n)if(w.dir===d){const t=Math.floor(w.s/o);w.clock=v,w.phase=v[t]+(v[t+1]-v[t])*(w.s/o-t)}}return d=>{for(const v of n){const w=v.clock,t=w[p],a=((v.phase+d*v.dir)%t+t)%t;let e=0,k=p;for(;k-e>1;){const D=e+k>>1;w[D]<=a?e=D:k=D}v.speed=o/(w[k]-w[e]),v.s=o*e+(a-w[e])*v.speed}return n}}function Ma(n,p,o,d){const v={},w={},t={},a=new en(0,0,0,"YXZ"),e=new Ne;let k,D;return(I,y,b,r)=>{if(k&&(k.visible=!1,k.count=0),!b||!r||!ya(b))return;const s=(I==null?void 0:I.traffic)??(D??(D=ka()))(y);for(const f of s){if(f.visible)continue;const{s:j,dir:c,style:h,speed:m}=f,P=.078*Math.sin(h*13.18)+.032*Math.sin(j*.32);if(Bt(j,c*(Eo+P),c,v),!Oo(r,v.x,v.y+.82,v.z,null))continue;Bt(j+c*.59,0,c,w),Bt(j-c*.59,0,c,t);const V=Math.asin((w.y-t.y)/1.18),N=w.yaw-t.yaw,q=Math.atan2(Math.sin(N),Math.cos(N))/1.18,W=Math.atan(m*m*q/9.81);e.makeRotationFromEuler(a.set(V,v.yaw,W)).setPosition(v.x,v.y,v.z),k??(k=xa(n,p,o.length));const G=k.count++;k.setMatrixAt(G,e),k.setColorAt(G,o[h]);const O=f.kind==="delivery"?2:f.kind==="scooter"?1:0;k.geometry.attributes.trim.setXY(G,O*3+h%3,d(f,y))}k!=null&&k.count&&(k.visible=!0,k.instanceMatrix.needsUpdate=k.instanceColor.needsUpdate=k.geometry.attributes.trim.needsUpdate=!0)}}const ye=Math.PI,et=(...n)=>new he(...n);function za(n,p){const o=new De({glslVersion:p.glslVersion,uniforms:p.uniforms,side:p.side,fragmentShader:p.fragmentShader});o.vertexShader=p.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const d=[];function v(C,z){d.push({g:z,mat:Ft[C],o:{},gain:1})}function w(C){const z=new we(ot({parts:d})[0][1],o);return C.add(z),d.length=0,z}const t=(C,z,E,l,B,M,u,x=0)=>v(C,new nt(B,M,u).rotateX(x).translate(z,E,l)),a=(C,z,E,l,B,M,u,x=0)=>v(C,new Mt(1,18,10).scale(B,M,u).rotateX(x).translate(z,E,l));function e(C,z,E,l,B=10){const M=et(...E).sub(et(...z)),u=et(...z).lerp(et(...E),.5);v(C,new ut(l,l,M.length(),B).applyQuaternion(new Cn().setFromUnitVectors(et(0,1,0),M.normalize())).translate(...u.toArray()))}function k(C,z,E,l,B,M,u=ye*2){v(C,new qt(B,M,9,36,u).rotateY(ye/2).translate(z,E,l))}const D=new we(new jt(1.02,2.16).rotateX(-ye/2),new De({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function I(C){const z=new _e,E=new _e,l=new _e;z.name=C,E.name="frame",l.name="steer",n.add(z),z.add(E),E.add(l),l.position.z=-.59;const B=D.clone();return B.position.y=.012,z.add(B),{root:z,frame:E,steer:l}}function y(C,z){const E=w(C.frame),l=E.clone();C.steer.add(l),E.position.set(0,z,.59),l.position.set(0,z,0),E.name="back",l.name="front",C.back=E,C.front=l}function b(C){const z=C?"paint":"red",E=C?"led":"brass",l=I(kn[C][2]),{frame:B,steer:M}=l;k("rubber",0,0,0,.206,.054),k("metal",0,0,0,.154,.013);for(let u=0;u<36;u++){const x=u*ye/18,S=Math.sin(x),L=Math.cos(x);t("black",0,L*.258,S*.258,.063,.006,.014,x),u%3===0&&e(C?"black":"metal",[0,0,0],[0,L*.154,S*.154],C?.012:.006,6)}e("ash",[-.032,0,0],[.032,0,0],.087,18),e("brass",[-.072,0,0],[.072,0,0],.034);for(const u of[-1,1])k(E,u*.034,0,0,.155,.004);y(l,.26);for(const u of[-1,1])e("black",[u*.075,.27,0],[u*.075,.69,.104],.029),e("metal",[u*.075,.29,0],[u*.075,.425,.034],.031),e("black",[u*.075,.57,.07],[u*.075,.998,.142],.023),e("metal",[0,1,.142],[u*.32,1.01,.166],.017),e("rubber",[u*.202,1.01,.166],[u*.33,1.01,.166],.026),e("metal",[u*.193,1.03,.154],[u*.292,1.18,.074],.008),a("black",u*.29,1.18,.06,.073,.047,.026),a("metal",u*.29,1.18,.074,.064,.039,.017),a("mustard",u*.125,.92,.06,.034,.026,.055);k(z,0,.26,0,.298,.062,ye*.924),a(z,0,.69,.122,.172,.304,.081,.23),a("black",0,.981,.089,.145,.114,.112),a(C?"led":"bulb",0,.986,.007,.101,C?.036:.077,.05),t("metal",0,1.038,.17,.152,.071,.07,-.49),t("led",0,1.052,.199,.128,.042,.007,-.49);for(let u=0;u<6;u++)t("black",-.049+u*.019,1.052,.204,.008,.019,.005,-.49);w(M),t("black",0,.238,-.058,.394,.089,.653),t(z,0,.326,-.36,.28,.109,.31,.61),a(z,0,.509,.318,.227,.21,.478,-.074),a("black",0,.68,.295,.212,.091,.422,-.063),a("rubber",0,.703,.297,.199,.082,.411,-.064),a("alarm",0,.59,.751,.135,.046,.034),t("ivory",0,.449,.813,.162,.103,.015,-.24);for(let u=0;u<7;u++)t("black",-.066+.022*u,.448,.823,.012,.04,.008,-.24);for(const u of[-1,1]){e("metal",[u*.084,.26,.59],[u*.084,.32,.032],.032),e("metal",[u*.12,.26,.59],[u*.12,.627,.46],.021),e("rebar",[u*.18,.702,.584],[u*.18,.817,.856],.016);for(let x=0;x<8;x++)k("metal",u*.121,.338+x*.022,.57-x*.008,.026,.005),t("black",u*.213,.464,.209+x*.027,.009,.055,.013,-.4);e(E,[u*.219,.551,.115],[u*.219,.566,.451],.008),t("rubber",u*.192,.275,-.11,.088,.018,.267)}for(let u=0;u<5;u++)e("metal",[-.18,.759+u*.014,.76+u*.024],[.18,.759+u*.014,.76+u*.024],.009);if(C){t("midnight",0,.407,.043,.36,.24,.21);for(let u=0;u<4;u++)t("led",0,.421+u*.024,-.066,.096,.011,.007)}else{e("metal",[.148,.211,.185],[.148,.343,.807],.065,16),e("black",[.148,.343,.807],[.148,.352,.845],.044);for(let u=0;u<6;u++)t("metal",0,.317+.023*u,.06,.306,.013,.191)}return w(B),l}function r(){const C=I("Skyway · Xe đạp điện"),{frame:z,steer:E}=C;k("rubber",0,0,0,.294,.033),k("metal",0,0,0,.263,.012),e("midnight",[-.048,0,0],[.048,0,0],.074,20),e("metal",[-.079,0,0],[.079,0,0],.018);for(const M of[-1,1]){k("cream",M*.029,0,0,.28,.003),k("brass",M*.046,0,0,.064,.005);for(let u=0;u<12;u++){const x=(u*2+(M+1)/2)*ye/12,S=x+(u%2?-.44:.44);e("metal",[M*.033,.067*Math.cos(S),.067*Math.sin(S)],[0,.26*Math.cos(x),.26*Math.sin(x)],.0022,4)}t("mustard",0,M*.218,0,.014,.023,.068)}y(C,.327);for(const M of[-1,1]){e("mustard",[M*.064,.327,0],[M*.054,.71,.055],.017),e("metal",[M*.054,.71,.055],[0,.755,.074],.016),e("black",[0,.795,.078],[M*.099,.778,.002],.009,6),e("metal",[0,.985,.119],[M*.218,1.023,.166],.014),e("rubber",[M*.206,1.023,.166],[M*.334,1.023,.166],.021),e("brass",[M*.33,1.023,.166],[M*.338,1.023,.166],.022),e("metal",[M*.186,1.023,.159],[M*.278,1.008,.111],.006);const u=new Ln([[M*.195,1.018,.147],[M*.12,.972,.042],[M*.071,.823,.064],[M*.063,.454,.026]].map(x=>et(...x)));v("rubber",new Vn(u,9,.004,4)),e("rebar",[M*.064,.327,0],[M*.086,.741,-.122],.007,6);for(const x of[-.245,.002])e("black",[M*.151,.742,x],[M*.151,.95,x],.007,6)}e("black",[0,.713,.055],[0,.986,.119],.022),k("paint",0,.327,0,.344,.013,ye),t("paint",0,.74,-.121,.313,.022,.257);for(const M of[.78,.83,.88,.945])for(const u of[-1,1])t("metal",u*.151,M,-.121,.008,.008,.25),t(M===.945?"mustard":"metal",0,M,-.121+u*.124,.31,.009,.009);for(let M=-3;M<=3;M++){t("metal",M*.04,.843,-.245,.004,.205,.004);for(const u of[-1,1])t("metal",u*.151,.843,-.121+.031*M,.004,.205,.004)}e("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),e("led",[0,.765,-.265],[0,.765,-.271],.038,16),t("black",0,1.015,.111,.118,.074,.033,-.64),t("glass",0,1.026,.125,.108,.065,.005,-.64);for(let M=0;M<5;M++)t(M===4?"ash":"led",M*.019-.038,1.028,.128,.013,.03,.004,-.64);w(E),k("paint",0,.327,.59,.344,.013,ye);for(const M of[-1,1]){e("midnight",[M*.064,.327,.59],[M*.051,.306,0],.016),e("paint",[M*.065,.327,.59],[M*.035,.713,.126],.013),e("metal",[M*.026,.669,.101],[M*.086,.704,.328],.009),e("metal",[M*.065,.327,.59],[M*.086,.704,.76],.008),e("metal",[M*.086,.704,.76],[M*.086,.704,.311],.009),e("black",[M*.047,.702,.751],[M*.047,.67,.809],.009,6),t("navy",M*.132,.561,.62,.122,.262,.311,-.112),t("mustard",M*.132,.657,.61,.131,.085,.318,-.112),e("rubber",[M*.133,.686,.44],[M*.133,.686,.78],.027),e("mustard",[M*.133,.686,.774],[M*.133,.686,.784],.019),t("midnight",M*.132,.46,.624,.126,.05,.314,-.112),t("ivory",M*.132,.491,.786,.09,.024,.006,-.112);for(const u of[.515,.694])t("black",M*.2,.62,u,.012,.155,.024,-.112),t("brass",M*.207,.572,u+.005,.006,.03,.032)}for(let M=0;M<6;M++)t("metal",0,.702,.324+M*.088,.19,.012,.022);t("black",0,.67,.808,.177,.052,.034),t("alarm",0,.671,.828,.132,.027,.008),e("metal",[0,.306,0],[0,.863,.151],.02),e("paint",[0,.306,0],[0,.724,.113],.032),e("mustard",[0,.69,.104],[0,.731,.115],.034),a("black",0,.849,.158,.083,.032,.1),a("rubber",0,.873,.186,.091,.025,.099),a("rubber",0,.875,.074,.045,.022,.102,-.054),e("paint",[0,.306,0],[0,.728,-.52],.048,12),e("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),e("paint",[0,.697,-.533],[0,.869,-.494],.037),e("cream",[0,.743,-.523],[0,.785,-.513],.038),e("midnight",[0,.485,.051],[0,.821,-.505],.019),t("black",0,.559,-.224,.121,.087,.378,.682),t("navy",0,.573,-.213,.124,.069,.326,.682);for(const M of[-1,1]){t("metal",M*.063,.641,-.289,.008,.053,.022,.682);for(let u=0;u<4;u++)t("led",M*.064,.52+u*.012,-.15-u*.015,.005,.015,.009,.682)}k("black",.081,.327,.59,.043,.008);for(const M of[-1,1])e("rubber",[.081,.306+M*.097,0],[.081,.327+M*.043,.59],.005,6);w(z),k("black",.081,0,0,.097,.009);for(let M=0;M<5;M++){const u=M*ye*.4;e("metal",[.081,0,0],[.081,.097*Math.cos(u),.097*Math.sin(u)],.009,6)}e("metal",[-.117,0,0],[.117,0,0],.027);for(const M of[-1,1])e("black",[M*.102,0,0],[M*.102,M*.167,0],.012),e("metal",[M*.102,M*.167,0],[M*.148,M*.167,0],.009);C.crank=w(z),C.crank.name="crank",C.crank.position.y=.306,t("rubber",0,0,0,.092,.024,.074),t("mustard",0,0,.038,.062,.012,.004);const l=w(C.crank),B=l.clone();return l.position.set(.148,.167,0),B.position.set(-.148,-.167,0),C.crank.add(B),C.pedals=[B,l],C}function s(C){const z=C.root.clone();z.name="Skyway · Xe máy điện",n.add(z);const E=z.getObjectByName("frame");t("midnight",0,.863,.701,.371,.159,.264),t("mustard",0,.944,.701,.382,.036,.275),t("rubber",0,.921,.702,.38,.012,.273),t("metal",0,.905,.845,.061,.047,.009),t("alarm",0,.828,.835,.254,.018,.005);for(const l of[-1,1]){t("cream",l*.191,.864,.701,.008,.027,.216),a("mustard",l*.2,.504,.328,.031,.096,.232,-.06);for(const B of[.267,.313])t("ivory",l*.231,.509,B,.004,.092,.022,.54);t("led",l*.231,.473,.41,.006,.013,.122)}return w(E),{root:z,frame:E,steer:z.getObjectByName("steer"),back:z.getObjectByName("back"),front:z.getObjectByName("front")}}function f(){t("black",0,-.091,0,1.17,.154,2.14),t("metal",0,-.012,0,1.2,.024,2.164);for(const z of[-1,1]){t("mustard",z*.554,-.041,0,.084,.09,2.18),t("mustard",0,-.041,z*1.052,1.024,.09,.076),t("rubber",z*.332,.002,0,.279,.004,1.968),t("black",z*.114,.002,0,.017,.004,1.955),t("metal",z*.489,-.121,0,.145,.133,2.032);for(const E of[-.82,0,.82])t("ember",z*.557,.006,E,.03,.005,.251),t("ember",z*.5975,-.046,E,.005,.021,.254);for(let E=-5;E<=5;E++)t("ash",z*.332,.005,E*.183,.235,.003,.021);for(const E of[-.929,.929])e("brass",[z*.558,.003,E],[z*.558,.008,E],.018,6)}const C=w(n);return C.name="Skyway · lift",C}function j(C,z){const{root:E,frame:l,steer:B,back:M,front:u,crank:x,pedals:S}=C;E.visible=!0,E.position.set(z.x,z.y,z.z),E.rotation.set(z.grade||0,z.yaw,0,"YXZ"),l.rotation.z=z.lean,B.rotation.y=z.bar,M.rotation.x=u.rotation.x=z.spin,x&&(x.rotation.x=z.crank,S[0].rotation.x=S[1].rotation.x=-z.crank)}const c=kn.map((C,z)=>b(z));function h(C,z){function E(u,x,S=!1){const L=d.length;x();for(let T=L;T<d.length;T++)d[T].o.joint=4+u+(S?3:0)}function l(u){t("metal",0,.823,.655,u,.042,.36);for(const x of[-1,1])e("metal",[x*.133,.67,.68],[x*.175,.821,.763],.014,4)}function B(u,x,S,L,T,i,g,R=0){v(u,(z?new Mt(1,7,4):new yo(1,0)).scale(T,i,g).rotateZ(R).translate(x,S,L))}function M(u,x){if(t(u,0,x,.654,.516,.172,.342),t(u,0,x+.087,.654,.542,.026,.365),!!z){t("midnight",0,x+.008,.828,.471,.083,.007);for(let S=-4;S<=4;S++)t(u,.053*S,x+.008,.833,.022,.094,.007);for(const S of[-1,1])t("black",S*.259,x+.019,.654,.005,.045,.117)}}C==="motorbike"?(E(0,()=>{l(.521),e("tarp",[-.292,.938,.634],[.292,.938,.634],.105,z?10:6);for(const u of[-1,1])t("navy",u*.225,.644,.575,.149,.333,.359,-.067),t("mustard",u*.225,.739,.571,.165,.127,.362,-.067),t("chalk",u*.225,.595,.763,.109,.023,.008,-.067),e("black",[u*.162,.938,.634],[u*.19,.938,.634],.11,z?10:6),z&&(e("midnight",[u*.292,.938,.634],[u*.297,.938,.634],.065,8),t("rubber",u*.176,.876,.746,.026,.143,.012),t("brass",u*.176,.873,.755,.035,.028,.01),t("black",u*.225,.725,.761,.03,.167,.015,-.067),t("metal",u*.225,.699,.77,.041,.034,.01))}),E(1,()=>{l(.484),t("cardboard",0,.96,.653,.504,.231,.367),t("cardboard",.014,1.16,.644,.413,.168,.344),t("cream",0,.962,.839,.069,.222,.005),t("cream",.014,1.158,.819,.061,.16,.005),t("cream",.014,1.246,.644,.061,.005,.342);for(const u of[-1,1])if(e("red",[u*.211,.815,.846],[u*.143,1.248,.821],.01,4),t("red",u*.143,1.248,.644,.018,.012,.358),z){e("red",[u*.211,.815,.459],[u*.143,1.248,.465],.01,4),t("ivory",u*.253,.964,.632,.006,.089,.148);for(const x of[-1,1])t("black",u*.258,.965+x*.017,.624,.004,.012,.109)}})):C==="scooter"?(E(0,()=>{l(.534),M("red",.93);for(const u of[-1,1])t("linen",u*.187,.935,.842,.018,.238,.012),B("plant",u*.114,1.089,.659,.145,.124,.165),B("leaves",u*.226,1.114,.661,.084,.186,.062,-u*.67);for(let u=0;u<(z?9:5);u++){const x=u*2.4,S=Math.cos(x)*(.09+.117*(u%2)),L=.643+Math.sin(x)*.129,T=1.214+.051*Math.sin(x*.6)-.053*(u%2);B(u%3?"yellow":"orange",S,T,L,.083,.074,.084),z&&e("green",[.83*S,1.032,L],[S,T,L],.009,4)}}),E(1,()=>{t("black",0,.641,-.692,.343,.015,.258),B("fabric",0,.749,-.705,.172,.128,.125),B("leaves",-.096,.841,-.728,.085,.126,.061,.35),B("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const u of[-1,1])e("metal",[u*.079,.598,-.528],[u*.146,.643,-.744],.009,4),t("brass",u*.169,.714,-.811,.01,.156,.011),t("brass",u*.169,.79,-.688,.01,.012,.259);if(t("brass",0,.79,-.814,.341,.016,.012),z){for(let u=-3;u<=3;u++)t("metal",u*.044,.714,-.811,.005,.152,.006);for(const u of[.684,.738])t("metal",0,u,-.814,.342,.007,.006)}},!0)):(E(0,()=>{l(.549);for(const u of[-1,1]){const x=u*.132;if(e("tarp",[x,.844,.668],[x,1.144,.668],.127,z?10:6),B("tarp",x,1.142,.668,.131,.097,.131),e("tarp",[x,1.211,.668],[x,1.27,.668],.046,6),e("ivory",[x,1.264,.668],[x,1.294,.668],.052,6),z){for(const S of[.875,1.086])e("bluePaint",[x,S,.668],[x,S+.018,.668],.131,10);t("black",u*.266,.988,.664,.013,.044,.238),t("metal",u*.265,.906,.775,.018,.191,.016)}}t("black",0,.988,.793,.54,.044,.017),t("cream",0,.99,.806,.123,.062,.01)}),E(1,()=>{l(.542),M("green",.93),M("green",1.116),t("tarp",0,1.232,.655,.548,.061,.369);for(const u of[-1,1])t("mustard",u*.156,1.04,.847,.019,.454,.012),t("mustard",u*.156,1.269,.654,.019,.011,.393),z&&t("metal",u*.156,1.113,.856,.033,.042,.011)}),E(2,()=>{l(.43),t("paint",0,.994,.694,.457,.309,.352),t("black",0,1.144,.694,.464,.018,.364),t("chalk",0,1.162,.694,.469,.024,.366),t("chalk",0,1.038,.874,.452,.051,.009);for(const u of[-1,1])t("chalk",.23*u,1.038,.694,.009,.051,.356),m(.164*u,.927,.874,.074,.043,.011),z&&(t("black",.147*u,.996,.881,.019,.311,.008),t("metal",.147*u,1.078,.887,.04,.042,.009),t("rubber",.147*u,1.176,.694,.019,.009,.37))}))}function m(...C){t("alarm",...C),d[d.length-1].o.stop=!0}function P(C,z){var Ye;const E=C==="motorbike",l=z?10:6,B=(H,se,xe,Ee,We,le,Me,Ue=0)=>v(H,new Mt(1,l,z?6:4).scale(We,le,Me).rotateX(Ue).translate(se,xe,Ee)),M=(H,se,xe,Ee,We,le=ye*2)=>v(H,new qt(Ee,We,z?6:4,z?20:12,le).rotateY(ye/2).translate(0,se,xe)),u=H=>{if(M("rubber",.26,H,.206,.054),z){M("metal",.26,H,.15,.013),t("mustard",0,.378,H,.027,.036,.023);for(let se=0;se<6;se++){const xe=se*ye/3;e("metal",[0,.26,H],[0,.26+.15*Math.cos(xe),H+.15*Math.sin(xe)],.012,4)}}e("black",[-.06,.26,H],[.06,.26,H],z?.085:.161,l),z&&e("brass",[-.086,.26,H],[.086,.26,H],.03,8)};u(.59);const x=d.length;u(-.59);const S=d.length;M("paint",.26,-.59,.298,E?.021:.046,ye);for(const H of[-1,1])e(E?"brass":"metal",[H*.079,.26,-.59],[H*.065,.94,-.45],.024,6),e("rubber",[0,.991,-.448],[H*.33,1.01,-.424],.022,6),z&&(e("metal",[H*.079,.26,-.59],[H*.074,.448,-.55],.03,6),e("metal",[H*.19,1.013,-.434],[H*.297,1.163,-.52],.008,4),B("black",H*.297,1.163,-.523,.066,.045,.021),B("metal",H*.297,1.163,-.509,.059,.036,.012),e("black",[H*.069,.921,-.485],[H*.154,.919,-.53],.013,4),B("ember",H*.155,.919,-.54,.029,.024,.036));if(E)e("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),e("midnight",[0,.94,-.425],[0,.94,-.612],.116,l),e("metal",[0,.94,-.611],[0,.94,-.641],.119,z?16:10),e("bulb",[0,.94,-.642],[0,.94,-.65],.093,z?16:10),z&&t("black",0,.94,-.651,.19,.01,.005);else if(B("paint",0,.684,-.472,.173,.312,.089,.243),B("paint",0,.956,-.517,.177,.104,.11),t("black",0,.944,-.602,.275,.095,.065),t("led",0,.95,-.638,.237,.048,.014),z){t("metal",0,.948,-.651,.024,.066,.014);for(const H of[-1,1])t("chalk",H*.066,.697,-.556,.028,.196,.012,.24)}const L=d.length;B("rubber",0,.706,.311,.188,.079,.414,-.071),t("black",0,.633,.588,.319,.094,.29),t("alarm",0,.616,.748,.178,.046,.051),m(0,.658,.739,.287,.019,.026);for(const H of[-1,1])e("metal",[H*.084,.26,.59],[H*.078,.326,.006],.032,6),e("black",[H*.092,.26,.59],[H*.118,.624,.408],.024,6),z&&(e("metal",[H*.094,.29,.575],[H*.109,.513,.463],.032,6),t("rubber",H*.198,.261,-.085,.095,.03,.137),B("ember",H*.144,.601,.719,.027,.022,.036));if(E){B("paint",0,.684,-.197,.162,.139,.266,-.211),B("paint",0,.554,.264,.154,.134,.291,-.092),t("black",0,.431,-.066,.22,.224,.27),e("metal",[.13,.211,.171],[.13,.383,.801],.065,l);for(const H of[-1,1])e("black",[H*.073,.315,-.196],[H*.063,.798,-.444],.023,6),e("black",[H*.117,.292,-.162],[H*.141,.651,.331],.021,6),z&&(e("metal",[H*.107,.358,-.117],[H*.197,.26,-.085],.016,5),e("chalk",[H*.152,.711,-.289],[H*.162,.693,-.191],.012,5),e("chalk",[H*.162,.693,-.191],[H*.14,.672,-.064],.012,5),e("metal",[H*.149,.677,.45],[H*.14,.788,.687],.011,5));if(z){e("metal",[0,.799,-.227],[0,.835,-.227],.041,10),e("black",[.13,.375,.779],[.13,.39,.817],.043,10),e("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),e("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let H=0;H<5;H++)t("metal",0,.384+.027*H,-.086,.272,.011,.249)}}else if(t("black",0,.238,-.058,.394,.083,.65),t("paint",0,.365,-.309,.265,.137,.345,.91),B("paint",0,.487,.278,.224,.207,.471,-.109),t("midnight",0,.41,.06,.339,.238,.202),z)for(const H of[-1,1]){e("chalk",[H*.218,.521,.19],[H*.225,.509,.313],.012,5);for(let se=0;se<4;se++)t("black",H*.22,.465,.263+se*.026,.009,.049,.009,-.47)}if(z){t("black",0,.552,.693,.111,.109,.031,-.21),t("ivory",0,.512,.721,.149,.096,.021,-.21);for(let H=-2;H<=2;H++)t("black",.023*H,.512,.731,.012,.039,.008,-.21)}h(C,z);let T=0,i=0;for(const{g:H}of d)T+=H.attributes.position.count,i+=((Ye=H.index)==null?void 0:Ye.count)??H.attributes.position.count;const g=new lt,R=new Uint16Array(i),A=new wo(T*3,3),K=new vn(T*4,4,!0),oe=new Rn(T*4,4),ie=new vn(T*4,4),pe=new mn,ge=H=>Math.round(Math.sqrt(H)*255);let He=0,ve=0;for(let H=0;H<d.length;H++){const{mat:se,g:xe,o:Ee}=d[H],We=se===Ft.paint?-2:se===Ft.chalk?-3:-1,le=Ee.joint??(H<x?1:H<S?2:H<L?3:0),{position:Me,normal:Ue}=xe.attributes;pe.set("#"+se[1]);const Xe=ge(pe.r),Tt=ge(pe.g),At=ge(pe.b),Nt=Math.round((se[2]||0)*100),pt=Ee.stop?6:se[3]||0;for(let fe=0;fe<Me.count;fe++){const ze=He+fe;A.setXYZ(ze,Me.getX(fe),Me.getY(fe),Me.getZ(fe)),K.setXYZ(ze,Ue.getX(fe),Ue.getY(fe),Ue.getZ(fe)),oe.setXYZW(ze,Xe,Tt,At,se[0]),ie.setXYZW(ze,We,le,Nt,pt)}if(xe.index)for(const fe of xe.index.array)R[ve++]=He+fe;else for(let fe=0;fe<Me.count;fe++)R[ve++]=He+fe;He+=Me.count}return g.setAttribute("position",A),g.setAttribute("normal",K),g.setAttribute("tint",oe),g.setAttribute("params",ie),g.setIndex(new xo(R,1)),d.length=0,g}const V=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5"].map(C=>new mn("#"+C)),N=new WeakMap;function q(C,z){let E=N.get(C);E||(E={time:z,speed:C.speed,until:-1},N.set(C,E));const l=z-E.time;return l<0||l>.25?E.until=-1:l>0&&E.speed-C.speed>1.1*l&&(E.until=z+.21),E.time=z,E.speed=C.speed,C.speed<.16?1:Math.max(0,Math.min(1,(E.until-z)/.09))}function W(){const z=[Object.create(null),Object.create(null)],E=[],l=new De({glslVersion:p.glslVersion,uniforms:p.uniforms,side:p.side,vertexShader:`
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
    ${p.fragmentShader}
    #undef main
    void main(){
     if(props.w<.5){bodySurface();return;}
     float facing=max(0.,dot(normalize(wn),normalize(cameraPosition-wp)));
     float intensity=props.w<2.5?3.+9.*facing*facing:props.w==4.?3.6:2.4;
     color=vec4(pigments.rgb*intensity,1.);
    }`});function B(i,g,R){const A=new Jt(g,R,32);return A.name=i,A.count=0,A.visible=!1,A.instanceMatrix.setUsage(Ie),A.frustumCulled=!1,n.add(A),A}const M=D.material.clone();M.vertexShader=M.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const u=B("Skyway · contacts",D.geometry,M);function x(i,g){const R=z[+g];if(R[i.kind])return R[i.kind];const A=i.kind+(g?".near":".far"),K=B("Skyway · "+A,P(i.kind,g),l),oe=ie=>new tt(new Float32Array(ie*32),ie).setUsage(Ie);return K.geometry.setAttribute("drive",oe(4)),K.geometry.setAttribute("payload",new tt(new Uint8Array(32),1).setUsage(Ie)),K.instanceColor=oe(3),E.push(K),R[i.kind]=K,K}const S=new Ne,L=new en(0,0,0,"YXZ");function T(i){i.visible=i.count>0,i.visible&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0,i.geometry.attributes.drive.needsUpdate=!0,i.geometry.attributes.payload.needsUpdate=!0))}return i=>{var R;const g=((R=p.uniforms.time)==null?void 0:R.value)??0;u.count=0;for(const A of E)A.count=0;if(i){for(const A of i.traffic)if(A.visible){const K=(i.x-A.x)**2+(i.y-A.y)**2+(i.z-A.z)**2,oe=x(A,K<169),ie=oe.count++;S.makeRotationFromEuler(L.set(A.grade,A.yaw,A.lean)).setPosition(A.x,A.y,A.z),oe.setMatrixAt(ie,S),oe.setColorAt(ie,V[A.style]),oe.geometry.attributes.drive.setXYZW(ie,Math.cos(A.spin),Math.sin(A.spin),Math.sin(A.bar),q(A,g)),oe.geometry.attributes.payload.setX(ie,A.style%3),S.makeRotationFromEuler(L.set(A.grade,A.yaw,0)).setPosition(A.x,A.y+.012,A.z),u.setMatrixAt(u.count++,S)}}T(u);for(const A of E)T(A)}}let G,O,U,X;const _=Ma(n,p.uniforms,V,q);return(C,z=0,E,l)=>{var u,x;const B=(u=C==null?void 0:C.bike)!=null&&u.sky?C.bike:null,M=(x=C==null?void 0:C.fleet)==null?void 0:x.bikes;if(M)for(let S=0;S<c.length;S++)M[S]===B?c[S].root.visible=!1:j(c[S],M[S]);G&&(G.root.visible=!1),O&&(O.root.visible=!1),U&&(U.visible=!1),B!=null&&B.traffic?(X??(X=W()))(B):X==null||X(null),_(B,z,E,l),B&&(j(B.pedal?G??(G=r()):O??(O=s(c[1])),B),B.lift&&(U??(U=f()),U.visible=!0,U.position.set(B.x,B.y,B.z),U.rotation.set(B.grade||0,B.yaw,0,"YXZ")))}}function Pa(n,p){const o=[];function d(v,w,t,a,e,k=!1){const D=[],I=new he(v,w,t);function y(h,m="17242a",P=.36,V=0){h.rotateY(a),h.translate(v,w,t),D.push({g:h,mat:[V?10:P>.4?11:12,m,P,V],gain:1,o:{}})}const b=(h,m,P,V,N,q,W,G,O)=>y(new nt(h,m,P).translate(V,N,q),W,G,O),r=k?.26:.3;e===4&&b(.17,1.02,.16,0,-.51,0,"657974",.71),b(r,.033,.19,0,.018,0),b(r-.025,.006,.17,0,.037,0,"95a8a6",.8),b(r*.63,.006,.002,0,.018,.096,"80fff9",0,3);for(let h=0;h<6;h++)b(.009,.008,.01,-r*.4+h*.022,.042,.07,h%2?"25222a":"d47b3a");const s=Zo(e),f=e===0?.154:e===5?.255:e===1?.19:.118;b(.025,f,.024,0,f/2,-.052,"b38957",.75),b(.085,.025,.085,0,f,-.026);for(const h of s.children){const m=h.geometry,P=h.material;P.name==="steel"&&m.attributes.position.count>27e3||(e===0&&m.rotateX(.5),e===5&&m.rotateZ(Math.PI),m.translate(0,f,0),y(m,P.color.getHexString(),P.metalness,P.emissiveIntensity>1?2:0),P.dispose())}if(k){const h=[[0,.051,.014],[-.1,.042,.114],[-.08,.018,.159],[.1,.018,.185],[.21,.016,.134],[.19,.06,.048],[.11,.116,.006]];y(new Vn(new Ln(h.map(m=>new he(...m))),31,.006,7),"eb7731")}const[[,j]]=ot({parts:D}),c=new we(j,p);c.name="Display "+e,n.add(c),o.push([c,I])}return d(24.365,.775,6.47,.28,0,!0),d(26.981,1.287,21.144,-Math.PI/2,5),d(26.971,1.287,22.74,-Math.PI/2,1),d(41.305,1.023,30.942,Math.PI,4),d(24.887,1.105,41.075,Math.PI,3),v=>{for(const[w,t]of o)w.visible=t.distanceToSquared(v)<83}}const Pn=`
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
`;function Hn(n){return n.minFilter=n.magFilter=tn,n.generateMipmaps=!1,n.needsUpdate=!0,{value:n}}const Sa="./";async function ft(n,p="auto"){const o=await fetch(Sa+n,{priority:p});if(!o.ok)throw Error(n+" HTTP "+o.status);return o}function nn(n){if(n.version!==1||!Number.isInteger(n.size)||n.size<1||n.grid.length!==3||!n.grid.every(p=>Number.isInteger(p)&&p>0)||!(n.step>0))throw Error("Wrong GI format")}async function Xt(n){const p=await(await ft(n+"bake.json")).json();nn(p);const[o,d,v]=await Promise.all(["lit","shed","sh"].map(async w=>new Uint8Array(await(await ft(n+w+".bin")).arrayBuffer())));return{meta:p,lit:o,off:d,volume:v}}async function ja(n,p){if(!globalThis.DecompressionStream)return Xt(n);try{const d=(await ft("fast/"+p+".pack")).body.pipeThrough(new DecompressionStream("gzip")),v=new Uint8Array(await new Response(d).arrayBuffer()),w=v.indexOf(10);if(w<1||w>4096)throw Error("Missing bake header");const t=JSON.parse(new TextDecoder().decode(v.subarray(0,w)));nn(t);const a=w+1,e=t.size*t.size*4;if(v.length!==a+e*2+t.grid.reduce((k,D)=>k*D,24))throw Error("Invalid bake length");return{meta:t,lit:v.subarray(a,a+e),off:v.subarray(a+e,a+e*2),volume:v.subarray(a+e*2)}}catch(o){return console.warn("Retrying from original lightmaps.",o.message),Xt(n)}}function Wn(n,p){const[o,d,v]=n.grid;if(p.length!==o*d*v*24)throw Error("Wrong probe count");const w=o*d*4,t=new Uint8Array(w),a=new Uint8Array(v*6),e=k=>k%6*v+Math.floor(k/6);for(let k=0;k<a.length;k++){if(a[k]||e(k)===k)continue;t.set(p.subarray(k*w,(k+1)*w));let D=k;for(;;){const I=e(D);if(a[D]=1,I===k)break;p.copyWithin(D*w,I*w,(I+1)*w),D=I}p.set(t,D*w)}return Hn(new ko(p,o,d*6,v))}function Ta({meta:n,lit:p,off:o,volume:d}){const{size:v}=n;if(p.length!==v*v*4||o.length!==p.length)throw Error("Wrong lightmap size");const w=t=>Hn(new En(t,v,v,Mo,On));return{fcLightmapLit:w(p),fcLightmapShed:w(o),fcProbeVolume:Wn(n,d),fcProbeOrigin:{value:new he(...n.origin)},fcProbeSize:{value:new he(...n.grid)},fcProbeStep:{value:n.step}}}function Aa(){let p=(d=>d.replace(/fc[A-Z]\w*/g,v=>"d"+v).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(Pn)+Pn.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const o={};for(const d of["","d"])for(const v of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])o[d+"fc"+v]={value:null};return{glsl:p,uniforms:o}}async function qn(n=!1,p=()=>{}){const o=await Promise.all(["day","night"].map(async(w,t)=>{const a=t?"gi/night/":"gi/",e=await(n?Xt(a):ja(a,w)),k=Ta(e);return p(w),{path:a,meta:e.meta,uniforms:k}})),d={...o[0].uniforms,...Object.fromEntries(Object.entries(o[1].uniforms).map(([w,t])=>["d"+w,t]))};async function v(w){const t=o[w],a=t.meta;if(n||a.step<=.625)return;const e=await(await ft(t.path+"bake.json","low")).json();if(nn(e),e.step>=a.step||e.origin.join()!==a.origin.join()||e.grid.some((y,b)=>(y-1)*e.step!==(a.grid[b]-1)*a.step))return;const k=await(await ft(t.path+"sh.bin","low")).arrayBuffer(),D=Wn(e,new Uint8Array(k));return{prefix:w?"d":"",t:D.value,meta:e}}return{uniforms:d,meta:o[0].meta,refine:v}}function Zt(n,p,o){const d=new zo(n,p,p,o);return d.wrapS=d.wrapT=Po,d.magFilter=tn,d.minFilter=Bn,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,{value:d}}function Na(n,p,o,d,v,w,t,a){const e=d-1,k=d*4,D=v*d/(510*w);let I=t*k;for(let y=t;y<a;y++){const b=y*k,r=(y-1&e)*k,s=(y+1&e)*k;for(let f=0;f<d;f++){const j=f*4+1,c=b+j,h=n[c];p[I++]=2*n[c-1]-h,p[I++]=2*n[c+1]-h,p[I++]=h;const m=(n[b+(f-1&e)*4+1]-n[b+(f+1&e)*4+1])*D,P=(n[r+j]-n[s+j])*D,V=127.5/Math.sqrt(1+m*m+P*P);o[I]=128+m*V,p[I++]=Math.trunc(128+P*V)}}}async function _n(n){if(typeof createImageBitmap!="function")return n;const p=await fetch(n);if(!p.ok)throw Error("Unable to load "+n);return p.blob()}async function Yn(n){if(typeof n!="string")return createImageBitmap(n);const p=new Image;return p.src=n,await p.decode(),p}function Xn(n){n.close?n.close():n.removeAttribute("src")}async function Kt(n=()=>{}){const p=document.createElement("canvas");try{const v=["alb","nrm","arh"],w=await Promise.all(v.map(k=>_n("./fast/"+k+".webp"))),t=new Uint8Array(13*512*512*4),a=new Uint8Array(t.length);p.width=p.height=512;const e=p.getContext("2d",{willReadFrequently:!0});for(const[k,D]of v.entries()){const I=await Yn(w[k]);try{if(I.width!==2048||I.height!==2048)throw Error("Material sheet size");for(let y=0;y<13;y++){e.drawImage(I,y%4*512,(y>>2)*512,512,512,0,0,512,512);const b=e.getImageData(0,0,512,512).data,r=y*512*512*4;if(k===1)for(let s=0;s<b.length;s+=4)t[r+s+3]=b[s],a[r+s+3]=b[s+1];else Ia(k===0?t:a,b,r)}}finally{Xn(I)}n(D)}return{albedo:Zt(t,512,13),packedMap:Zt(a,512,13)}}catch(o){console.warn("Retrying with separate materials.",o.message);const d=await on(512);for(const v of["alb","nrm","arh"])n(v);return d}finally{p.width=p.height=0}}function Ia(n,p,o){for(let d=0;d<p.length;d+=4)n[o+d]=p[d],n[o+d+1]=p[d+1],n[o+d+2]=p[d+2]}const Sn=n=>new Uint8Array(n.buffer,n.byteOffset,n.byteLength);async function on(n,p,o){const d=await(await fetch("./textures/sets.json")).json(),v=!!(p&&(o!=null&&o.copyTextureToTexture)),w=document.createElement("canvas");w.width=w.height=n;const t=w.getContext("2d",{willReadFrequently:!0});async function a(s){const f=await Yn(await _n(s));try{if(n===2048&&(f.width!==n||f.height!==n))throw Error("Invalid Ultra resolution: "+s);return t.drawImage(f,0,0,n,n),t.getImageData(0,0,n,n).data}finally{Xn(f)}}const e=v?new En(null,n,n):null,k=new he,D=d.length,I=n*n*4,y=()=>Zt(v?null:new Uint8Array(I*D),n,D),b={packedMap:y(),albedo:y()};async function r(s,f,j){if(!v){s.image.data.set(f,j*I);return}await p(),e.image.data=Sn(f),s.generateMipmaps=j===D-1,o.copyTextureToTexture(e,s,null,k.set(0,0,j)),e.image.data=null}try{if(v)for(const{value:j}of Object.values(b))j.source.dataReady=!1,await p(j);const s=n===2048,f=s?new Uint8ClampedArray(I):null;for(const[j,[c,,,h,m]]of d.entries()){const P=(s?"./hi/":"./textures/")+c+"-",V=s?["alb","relief"]:["alb","arh","nrm"],N=await Promise.allSettled(V.map(O=>a(P+O+".webp"))),q=N.find(O=>O.status==="rejected");if(q)throw q.reason;const W=Sn(N[0].value),G=N[1].value;if(s){let O=performance.now();for(let U=0;U<n;U+=128)Na(G,f,W,n,h,m,U,U+128),v&&performance.now()-O>5&&(await p(),O=performance.now())}else{const O=N[2].value;for(let U=0;U<I;U+=4)W[U+3]=O[U],G[U+3]=O[U+1]}await r(b.packedMap.value,s?f:G,j),await r(b.albedo.value,W,j)}if(p&&!v)for(const{value:j}of Object.values(b))await p(j);return b}catch(s){for(const{value:f}of Object.values(b))f.dispose();throw s}finally{e&&(e.image.data=null,e.dispose()),w.width=w.height=0}}const Ht=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
`,jn=`const float INV_PI=.318309886;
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
`,Tn=`in vec4 tint,params;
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
`,An=`in vec4 pigments,props; in vec3 wp,wn;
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
`,Ua=`in vec2 vUv;out vec4 color;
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
`,Ca=`in vec2 vUv;out vec4 color;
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
`,Z=n=>({value:n}),Le=(...n)=>new he(...n),it=(n=1,p=1,o=!1,d=!1)=>new _t(n,p,{depthBuffer:o,depthTexture:o?new Fn(n,p,Gn):null,type:Ao,generateMipmaps:d,minFilter:d?Bn:tn}),Ra="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",ke=(n,p,o=Ra,d={})=>new De({glslVersion:Qt,vertexShader:o,fragmentShader:p,uniforms:n,depthWrite:!1,depthTest:!1,...d});function La(n,p){return Promise.all([qn(n.capture,p),n.capture?on([512,1024,2048][n.tier]):Kt(p)]).catch(o=>({error:o}))}async function Ya(n,p,o,d=La(o),v=()=>{},w=async()=>{}){const t=new ho({canvas:n,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!t.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const a=new hn(64,1,.039,155),e=new xt,k=new xt,D=new gn(-1,1,1,-1,0,1),I=new gn(-22.7,22.7,17.025,-17.025,.1,83),y={format:To,type:jo};function b(){if(o.capture)return!1;const F=t.getContext(),Y=new _t(4,4,{...y,depthBuffer:!1});try{return t.setRenderTarget(Y),F.checkFramebufferStatus(F.FRAMEBUFFER)===F.FRAMEBUFFER_COMPLETE}finally{t.setRenderTarget(null),Y.dispose()}}const r=b();function s(F,Y){const Q=it(1,1,F,Y);return r&&Object.assign(Q.texture,y),Q}const f=s(!0,!1),j=s(!0,!0),c=new _t(1,1,{format:So,type:On,depthTexture:new Fn(1,1,Gn)}),h=it(),m=s(!1,!0),P=it(64,64,!1,!0);let V=it(),N=it(),q=new Ne,W=!0,G=0,O=!0;const U=Aa(),X={albedo:Z(null),packedMap:Z(null)};let _=Le(...Wo).normalize(),C=new Ne,z=new Ne,E=new Ne;const l={roadLight:Z(null),feed:Z(new Ot(1,1)),cupSwing:Z(0),...U.uniforms,...X,rain:Z(0),shower:Z(0),rotor:Z(0),night:Z(0),supply:Z(1),time:Z(0),shed:Z(0),heat:Z(0),wet:Z(.78),flicker:Z(1),quality:Z(o.tier),lamp:Z(0),fog:Z(1),eye:Z(a.position),front:Z(Le()),sun:Z(_),sunlight:Z(Le(10.6,7.27,4.02)),shadow:Z(c.depthTexture),lightMatrix:Z(C),lampBounds:Z(null),practical:Z([]),power:Z([]),lights:Z(0),splash:Z(0),mirror:Z(null),reflectOn:Z(0),reflectedView:Z(E),clipInv:Z(z),size:Z(new Ot),zBuffer:Z(f.depthTexture),src:Z(f.texture),vol:Z(h.texture),meter:Z(null),bloom:Z(m.texture),ev:Z(0),previous:Z(q),t:Z(0),speed:Z(0),shutterMix:Z(0),focus:Z(6),edge:Z(1),roll:Z(0),hdr:Z(0),flare:Z(0),sunUV:Z(new Ot)},B=Ht+`
`+U.glsl+`
`,M=ke(l,B+jn+An,Tn,{depthWrite:!0,depthTest:!0,side:ct}),u=ke(l,`#define SHARD
`+B+jn+An,Tn,{transparent:!0,side:ct,depthTest:!0,forceSinglePass:!0}),x=new we(new Mt(128,32,16),ke(l,`in vec3 ray;uniform float night;uniform vec3 sun,sunlight;out vec4 color;void main(){
 vec3 v=normalize(ray);float c=dot(v,sun);float horizon=exp(-6.*abs(v.y));
 vec3 sky=mix(vec3(.57,1.12,1.93),vec3(3.95,3.03,2.17),horizon);
 // Same source extinction as the surfaces, haze and flare.
 vec3 disk=sunlight*(.15/(1.014-c)+63.*smoothstep(.999982,.999992,c))/10.6;
 color=vec4(mix(sky,vec3(.013,.022,.062)*(1.+horizon),night)+disk,1.);}`,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:No,depthTest:!0}));x.renderOrder=4,e.add(x);let S=194;const L=()=>(S=Math.imul(1664525,S)+1013904223>>>0)/4294967296,T=new lt,i=[];for(let F=0;F<5900;F++)i.push(L()*21-7.8,L()*8,L()*29-14.5);T.setAttribute("position",new St(i,3));const g=new Un(T,ke(l,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",Ht.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:Wt}));e.add(g);const R=ke({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:ct,colorWrite:!1}),A=ke(l,B+Ua),K=new we(new jt(2,2),A);K.frustumCulled=!1,k.add(K);function oe(F,Y){K.material=F,t.setRenderTarget(Y),t.render(k,D)}const ie=ke({src:l.src},`in vec2 vUv; uniform sampler2D src;out vec4 outC;
 void main(){vec3 x=min(texture(src,vUv).rgb,vec3(8.));outC=vec4(max(x-.825,0.),1.);}`),pe=ke({src:l.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),ge=ke({avg:Z(P.texture),old:Z(null),dt:Z(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),He=ke(l,Ht+Ca),ve=new hn,Ye=new bn(Le(0,1,0),-.009),H=l.size.value,se=new xt;for(const F of[M,u,A,ie,pe,ge,R])se.add(new we(K.geometry,F));const xe=new xt;xe.add(new we(K.geometry,He)),t.setRenderTarget(f);const Ee=t.compileAsync(se,D);t.setRenderTarget(null);const We=t.compileAsync(xe,D),le=typeof p=="function"?await p():p,Me=Qo(le.events);l.roadLight.value=Me.data;const Ue=Jo(e,l,le.events),Xe=ta(le);l.practical.value=Xe.positions,l.power.value=Xe.power,l.lampBounds.value=Xe.bounds,l.lights.value=le.lights.length;const Tt=pa(e,M),At=va(e,M),Nt=wa(e,M);function pt(F){for(const Y of[F.index,...Object.values(F.attributes)])Y.onUpload(function(){this.array=null})}function fe(F){var Y;return!o.capture&&((Y=F==null?void 0:F.image)!=null&&Y.data)&&(F.onUpdate=Q=>{Q.image.data=null}),F}const ze=[];for(let[F,Y]of le.draws??ot(le)){le.draws&&pt(Y);let Q=new we(Y,F==="glass"?u:M);Q.name=F,Q.frustumCulled=!!le.draws,Q.renderOrder=F==="glass"?2:F==="out"?1:0,e.add(Q),ze.push(Q)}le.parts.length=0,v("mesh"),await w();const It=la(e,l,ke,L);let Pe,Oe=null;const Ut=new _e;async function Zn(F){let Y=performance.now();Oe=new _e,e.add(Oe),Oe.add(Ut),Pe=ca(F,o);for(let[Q,ne,re,ae,ce=0,de=0,bt=0]of le.labels){performance.now()-Y>25&&(await w(),Y=performance.now());const wt=ke({...l,luminous:Z(/^(skyway-|nine-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(Q)?2.2:0),print:Z(null)},B+`uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;out vec4 c;
   void main(){
    vec4 p=texture(print,tc); if(p.a<.025)discard;
    vec3 N=normalize(wn);vec3 l=probeGI(wp,N,shed)+.3183*sunlight*sunVisibility(wp,N)*max(0.,dot(N,sun));
    float beam=smoothstep(.824,.989,dot(front,normalize(wp-eye)));l+=lamp*beam*vec3(10.,11.,12.)/(.28+dot(wp-eye,wp-eye));
    l+=vec3(.16,.156,.141)/(1.+.23*distance(wp,eye));
    c=vec4(pow(p.rgb,vec3(2.2))*(l+luminous*feeder(wp)*(1.-.32*shed)),p.a);
   }`,"out vec3 wp,wn;out vec2 tc;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let Fe=new we(new jt(re,ae),wt);Fe.position.set(...ne),Fe.rotation.set(bt,ce,de),Fe.renderOrder=1,(ne[1]+ae*.5<7?Ut:Oe).add(Fe),Pe.bind(Fe,Q,ne[1]>3.2)}v("print"),await an()}let Kn;function an(){return Kn??(Kn=Qn())}async function Qn(){const F=await d;if(d=null,F.error)throw F.error;const[Y,Q]=F;rn(Y,Q),await vo,v("gpu"),await w()}function rn(F,Y){for(const[Q,ne]of Object.entries({...F.uniforms,...Y}))l[Q].value=fe(ne.value);U.refine=F.refine,U.meta=F.meta}let Be=0,Ze=o.capture?o.tier:0,dt=!1,mt=0,Ke=!1;const Ct=new Set;function $n(F){if(o.capture||!U.refine||Ct.has(F))return;Ct.add(F);const Y=Re;U.refine(F).then(Q=>{if(!Q||Y!==Re)return;const{prefix:ne,t:re,meta:ae}=Q,ce=l[ne+"fcProbeVolume"];ce.value.dispose(),ce.value=fe(re),l[ne+"fcProbeSize"].value.set(...ae.grid),l[ne+"fcProbeStep"].value=ae.step}).catch(Q=>{console.warn("Using compact lighting.",Q.message)})}function Jn(){o.capture||!o.body||(o.tier&&$n(o.night>=.5?1:0),Ze!==o.tier&&!Ke&&Rt(o.tier).catch(F=>{F.name!=="AbortError"&&(console.warn("Keeping current materials.",F.message),o.tier=Ze,Qe())}))}async function Rt(F,Y=!1){const Q=++Be;Ke=!0;try{await eo(F,Q,Re,Y)}finally{Q===Be&&(Ke=!1)}}async function eo(F,Y,Q,ne){if($e)throw Error("Restoring graphics");if(F===Ze){!ne&&o.tier!==F&&(o.tier=F,Qe());return}const re=()=>{if(Q!==Re||Y!==Be)throw new DOMException("Detail selection changed","AbortError")},ae=async de=>{re(),de&&t.initTexture(fe(de)),await w(),re()},ce=F===0?await Kt():await on([512,1024,2048][F],ae,t);if(Q!==Re||Y!==Be){Object.values(ce).forEach(de=>de.value.dispose());return}for(const de of Object.keys(ce))l[de].value.dispose(),l[de].value=fe(ce[de].value);Ze=F,!ne&&o.tier!==F&&(o.tier=F,Qe())}const sn=ea(),to=Ho();let vt=1,ht=!1;function Qe(F=!1){F!==!0&&(sn.reset(),vt=1);const Y=Math.max(1,n.clientWidth),Q=Math.max(1,n.clientHeight),[ne,re]=Go(Y,Q,devicePixelRatio,o.tier,vt,o.capture,o.adaptive);H.set(ne,re),a.aspect=Y/Q,a.fov=Io.radToDeg(2*Math.atan(1.196/Math.max(1.12,a.aspect))),a.updateProjectionMatrix(),(n.width!==ne||n.height!==re)&&t.setSize(ne,re,!1),f.setSize(ne,re);const ae=[.33,.485,.705][o.tier],ce=o.capture?ae:[.32,.43,.54][o.tier];j.setSize(Math.ceil(ne*ae),Math.ceil(re*ae)),h.setSize(Math.ceil(ne*ce),Math.ceil(re*ce)),m.setSize(Math.ceil(ne/3),Math.ceil(re/3));const de=o.capture?4096:[2048,3072,4096][o.tier];c.setSize(de,de*.75),F?l.reflectOn.value=0:(O=!0,W=!0)}const no=Pa(e,M);da(e,l);const cn=Ko(e,l,B,!!le.draws&&!o.capture),Lt=e.getObjectByName("Shift workers"),oo=za(Lt,M);function ao(){Lt.visible=It.group.visible=!1;const F=ht?Le(-45,6,36):Le(7,4,0);I.position.copy(F).addScaledVector(_,40),I.lookAt(F),I.updateMatrixWorld(),C.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Ue.visible=g.visible=x.visible=!1,Oe&&(Oe.visible=!1),e.overrideMaterial=R,ze.forEach(Y=>Y.visible=Y.name!=="glass"),t.setRenderTarget(c),t.render(e,I),e.overrideMaterial=null,ze.forEach(Y=>Y.visible=!0),Ue.visible=g.visible=x.visible=!0,Oe&&(Oe.visible=!0),O=!1,It.group.visible=!0}const gt=new wn,ro=new wn,io=new Ne,so=Le();function ln(F,Y){var ne,re;const Q=Y?ro.setFromProjectionMatrix(E):gt;Ue.visible=!Y&&F.position.y>5.5,Ut.visible=F.position.y<15||l.front.value.y<-.54||!((re=(ne=o.body)==null?void 0:ne.bike)!=null&&re.sky);for(const ae of ze){const ce=ae.geometry.boundingBox;ae.visible=!(Y&&(ae.name==="glass"||ae.name==="detail"))&&!(ae.name==="detail"&&ce&&F.position.y>16&&ce.max.y<5)&&(!le.draws||!ce||(ce.max.x>-30||F.position.x<-17||ce.min.z<26||F.position.y>7)&&Q.intersectsBox(ce))}}const Vt=Le(),co=Le(),lo=new bn,Ce=new Pt,fn=new Pt;function fo(){ve.copy(a),ve.position.y=-2*Ye.constant-a.position.y,a.getWorldDirection(Vt),Vt.y*=-1,ve.up.set(0,1,0).applyQuaternion(a.quaternion),ve.up.y*=-1,ve.lookAt(co.copy(ve.position).add(Vt)),ve.updateMatrixWorld();const F=lo.copy(Ye).applyMatrix4(ve.matrixWorldInverse);Ce.set(F.normal.x,F.normal.y,F.normal.z,F.constant);const Y=ve.projectionMatrix.elements;fn.set((Math.sign(Ce.x)+Y[8])/Y[0],(Math.sign(Ce.y)+Y[9])/Y[5],-1,(1+Y[10])/Y[14]),Ce.multiplyScalar(2/Ce.dot(fn)),Y[2]=Ce.x,Y[6]=Ce.y,Y[10]=Ce.z+1,Y[14]=Ce.w,E.multiplyMatrices(ve.projectionMatrix,ve.matrixWorldInverse),l.mirror.value=null,l.reflectOn.value=0,g.visible=!1,ln(ve,!0),t.setRenderTarget(j),t.render(e,ve),g.visible=!0,l.mirror.value=j.texture,l.reflectOn.value=1}let Re=0,$e=!1;le.draws&&(n.addEventListener("webglcontextlost",F=>{F.preventDefault(),Re++,$e=!0,Be++,Ke=!1,clearTimeout(mt)}),n.addEventListener("webglcontextrestored",async()=>{const F=Re;try{const[Y,Q,ne]=await Promise.all([qo(w,203909,!0),qn(!1),Kt()]);if(F!==Re)return;Y.draws.forEach(([,re],ae)=>{pt(re),ze[ae].geometry=re}),cn.restore(),le.draws=Y.draws,rn(Q,ne),Ze=Be=0,Ct.clear(),W=O=!0,$e=!1}catch(Y){if(F!==Re)return;console.error("Graphics recovery failed",Y);const Q=document.getElementById("fail");Q&&(Q.hidden=!1,Q.textContent="Graphics unavailable. Reload to reconnect.")}}));function uo(){if(!$e){dt=!0,Be++,Ke=!1,clearTimeout(mt),Ze>0&&(mt=setTimeout(()=>{dt&&!$e&&Rt(0,!0).catch(F=>{F.name!=="AbortError"&&console.warn("Could not park materials.",F.message)})},3e3)),l.mirror.value=null,l.reflectOn.value=0,Pe==null||Pe.trim(!0);for(const F of[f,j,c,h,m,P,V,N])F.dispose();W=O=!0}}function po(F,Y,Q){var Et,un,pn,dn;if($e)return;dt&&(dt=!1,clearTimeout(mt),Be++,Ke=!1),G>=3&&Jn();const ne=sn.step(o.pacingDt??Y,!o.capture&&!!o.adaptive);ne!==vt&&(vt=ne,Qe(!0));const re=a.position.x<(ht?-22:-24)&&a.position.z>23;re!==ht&&(ht=re,O=!0);const ae=l.feed.value,ce=W?1:1-Math.exp(-Y*9);ae.x+=((((Et=Q.served)==null?void 0:Et.B)===!1?.035:1)-ae.x)*ce,ae.y+=((((un=Q.served)==null?void 0:un.C)===!1?.025:1)-ae.y)*ce,Xe.update(a.position,Q,Y,W),Me.update((pn=o.body)==null?void 0:pn.bike),no(a.position),a.updateMatrixWorld(),a.getWorldDirection(l.front.value),z.multiplyMatrices(a.matrixWorld,a.projectionMatrixInverse),W&&q.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),l.night.value=o.night??0,l.supply.value=o.supply??1,Pe==null||Pe.begin(G,F,{state:Q,copies:o.copies,licensed:o.licensed,posted:o.posted,cargo:o.cargo,lease:o.lease,exportMW:o.exportMW,arrayMW:o.arrayMW,punk:o.punk,net:o.net,rack:l.supply.value,night:l.night.value,fab:o.fab||{},supply:l.supply.value}),l.rain.value=o.rain||0,l.shower.value=+!!o.shower,It.update(),l.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-l.night.value)*(1-.83*(o.cloud||0))),l.rotor.value=to.step(l.supply.value,Y),l.shutterMix.value=W?0:Do(Y),l.time.value=l.t.value=F,l.heat.value=Math.max(0,(Q.temp-90)/60),l.shed.value+=((o.dark??Q.dark)-l.shed.value)*(W?1:1-Math.exp(-Y*2.4)),l.flicker.value=.981+.017*Math.sin(47*F)-.25*Math.pow(.5+.5*Math.sin(16.32*F),23)*l.shed.value,l.lamp.value=o.lamp&&!a.userData.monitor?1:0,l.wet.value=Math.min(1,o.wet*(1-.985*(o.summer||0))+l.rain.value),l.ev.value=o.ev+(a.userData.monitorEV||0)+.17*(o.summer||0),l.fog.value=o.fog+.71*l.rain.value,l.quality.value=o.tier,l.speed.value=o.motion??.5,l.focus.value=o.focus||6,l.edge.value=o.lens?1:0,l.splash.value=Math.max(0,1-Math.abs(F%23-8)*.5);const de=o.sunset||0;Math.abs(_.y-(.41-de*.115)/Math.hypot(.84,.41-de*.115,.32))>.0018&&(_.set(-.84,.41-de*.115,-.32).normalize(),O=!0),At(F),Nt(F,o),Tt((dn=o.body)==null?void 0:dn.doors)&&(O=!0),O&&ao(),Lt.visible=!0,gt.setFromProjectionMatrix(io.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)),oo(o.body,F,a,gt.planes);const bt=o.reflect&&l.wet.value>.015&&a.position.y>=0&&a.position.y<5.6&&!(a.position.z>15&&a.position.y>3.2),wt=bt&&(W||!l.reflectOn.value||G%Dn(o.tier)===0);cn(o.body??null,!!o.third||!!a.userData.monitor,F,l.night.value,o.capture?null:gt.planes,wt?-Ye.constant:null);const Fe=so.copy(a.position).addScaledVector(_,50).project(a);l.sunUV.value.set(.5+.5*Fe.x,.5+.5*Fe.y),l.flare.value=a.position.x<7.8&&l.front.value.dot(_)>.48?.087*l.sunlight.value.x/10.6:0,!o.reflect&&l.mirror.value&&(l.mirror.value=null,l.reflectOn.value=0,j.dispose()),wt?fo():bt||(l.reflectOn.value=0),ln(a,!1),t.setRenderTarget(f),t.render(e,a),oe(A,h),oe(ie,m),oe(pe,P),ge.uniforms.old.value=V.texture,ge.uniforms.dt.value=W?12:Y,oe(ge,N),l.meter.value=N.texture,[N,V]=[V,N],oe(He,null),Pe==null||Pe.trim(),q.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),W=!1,G++}Qe(),t.setRenderTarget(f);const mo=t.compileAsync(e,a);t.setRenderTarget(null);const vo=Promise.all([mo,Ee,We]);return o.capture&&await an(),await w(),{cam:a,renderer:t,render:po,resize:Qe,quality:Rt,park:uo,get gi(){return U.meta},addDecals:Zn,uniforms:l,resetMeter(){W=!0},triangles:ze.reduce((F,Y)=>F+Y.geometry.index.count/3,0)}}export{Ya as engine,La as preload};
